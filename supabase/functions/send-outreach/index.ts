// send-outreach: the admin's Outreach page calls this to email prospects (Outreach → Send).
// Only signed-in admins (public.admins) may use it. Emails go out through Resend; the secrets live only in the Edge
// Function settings: RESEND_API_KEY, OUTREACH_FROM (for example "ZAP POS <hello@zappos.pk>"), and optionally
// OUTREACH_REPLY_TO, OUTREACH_DAILY_CAP (default 50 a day) and SITE_URL (default https://zappos.pk).
// Owner rules: a log row is written BEFORE each email, so a retry can never send the same template to the same person
// twice (unique index outreach_log_once); an address that unsubscribed or bounced is refused by the database; every
// email has the sender's name and a private unsubscribe link. All database writes run as the signed-in admin (RLS).
import { createClient } from 'npm:@supabase/supabase-js@2'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

const PER_CALL = 15   // one call stays well inside the function's time limit; the page calls again for the rest
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const fill = (text: string, p: { name?: string | null; shop?: string | null; city?: string | null }) =>
  text.replace(/\{name\}/gi, p.name?.trim() || 'there').replace(/\{shop\}/gi, p.shop?.trim() || 'your shop').replace(/\{city\}/gi, p.city?.trim() || 'your city')
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

function build(text: string, unsubUrl: string, test: boolean) {
  const footerText = `\n\n--\nYou are getting this because your shop looks like a fit for ZAP POS. If you don't want emails from us, unsubscribe here: ${unsubUrl}`
  const paras = text.trim().split(/\n{2,}/).map((p) => `<p style="margin:0 0 14px">${esc(p).replace(/\n/g, '<br>')}</p>`).join('')
  const html = `<div style="font:15px/1.5 Arial,Helvetica,sans-serif;color:#1a1a1a">${test ? '<p style="color:#b45309"><b>Test email: nothing was sent to a customer.</b></p>' : ''}${paras}<p style="margin:22px 0 0;font-size:12px;color:#777;border-top:1px solid #e5e5e5;padding-top:10px">You are getting this because your shop looks like a fit for ZAP POS. If you don't want emails from us, <a href="${unsubUrl}" style="color:#777">unsubscribe here</a>.</p></div>`
  return { html, text: text.trim() + footerText }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return reply(405, { error: 'Use POST.' })

  const auth = req.headers.get('Authorization') ?? ''
  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: auth } } })
  const { data: isAdmin, error: adminError } = await db.rpc('is_admin')
  if (adminError || isAdmin !== true) return reply(403, { error: 'Only ZAP admins can send email. Sign in to the admin panel again.' })

  const key = Deno.env.get('RESEND_API_KEY')
  const from = Deno.env.get('OUTREACH_FROM')
  if (!key || !from) return reply(500, { error: 'Email sending is not set up yet. It needs the Edge Function secrets RESEND_API_KEY and OUTREACH_FROM.' })
  const replyTo = Deno.env.get('OUTREACH_REPLY_TO') || undefined
  const cap = Math.max(1, Number(Deno.env.get('OUTREACH_DAILY_CAP')) || 50)
  const site = (Deno.env.get('SITE_URL') || 'https://zappos.pk').replace(/\/$/, '')

  let body: { template_id?: string; prospect_ids?: string[]; test_to?: string }
  try { body = await req.json() } catch { return reply(400, { error: 'Choose a template and the people to email.' }) }
  if (!body.template_id) return reply(400, { error: 'Choose a template.' })
  const { data: tpl, error: tplError } = await db.from('outreach_templates').select('id, subject, body').eq('id', body.template_id).maybeSingle()
  if (tplError || !tpl) return reply(400, { error: 'That template was not found.' })

  const send = async (to: string, subject: string, content: { html: string; text: string }, unsubUrl: string, idem: string) => {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'Idempotency-Key': idem },
      body: JSON.stringify({ from, to: [to], subject, html: content.html, text: content.text, reply_to: replyTo, headers: { 'List-Unsubscribe': `<${unsubUrl}>` } }),
    })
    const j = await r.json().catch(() => ({}))
    return { ok: r.ok, status: r.status, id: (j as { id?: string }).id ?? null, error: r.ok ? null : ((j as { message?: string }).message ?? `Resend answered ${r.status}`) }
  }

  // a test goes only to the signed-in admin's own address, is not logged and counts for nobody
  if (body.test_to) {
    const { data: me } = await db.auth.getUser(auth.replace(/^Bearer /i, ''))
    if (!me.user?.email || me.user.email.toLowerCase() !== body.test_to.trim().toLowerCase()) return reply(400, { error: 'A test email can only go to your own admin email.' })
    const sample = { name: 'Ali', shop: 'Ali General Store', city: 'Lahore' }
    const url = `${site}/unsubscribe/?t=test`
    const r = await send(me.user.email, `[Test] ${fill(tpl.subject, sample)}`, build(fill(tpl.body, sample), url, true), url, `test-${crypto.randomUUID()}`)
    return r.ok ? reply(200, { test: true, sent: 1 }) : reply(502, { error: r.error })
  }

  const ids = [...new Set(body.prospect_ids ?? [])]
  if (!ids.length) return reply(400, { error: 'Choose who to email.' })

  const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString()
  const { count: used } = await db.from('outreach_log').select('id', { count: 'exact', head: true }).in('status', ['sending', 'sent']).gte('created_at', since)
  const room = cap - (used ?? 0)
  if (room <= 0) return reply(429, { error: `The daily limit of ${cap} emails is used up. Try again tomorrow. (This protects your sending address from being marked as spam.)`, remaining: 0 })

  const take = ids.slice(0, Math.min(PER_CALL, room))
  const { data: people } = await db.from('outreach_prospects').select('id, email, name, shop, city, status, unsub_token').in('id', take)
  let sent = 0, failed = 0, skipped = 0
  const errors: string[] = []
  for (const p of people ?? []) {
    if (['unsubscribed', 'bounced'].includes(p.status)) { skipped++; continue }
    const subject = fill(tpl.subject, p)
    const { data: row, error: logError } = await db.from('outreach_log').insert({ prospect_id: p.id, template_id: tpl.id, subject }).select('id').single()
    if (logError || !row) { skipped++; continue }   // already sent this template to them, or the database refused (unsubscribed)
    const url = `${site}/unsubscribe/?t=${p.unsub_token}`
    const r = await send(p.email, subject, build(fill(tpl.body, p), url, false), url, `outreach-${row.id}`)
    if (r.ok) { sent++; await db.from('outreach_log').update({ status: 'sent', provider_id: r.id }).eq('id', row.id) }
    else {
      failed++; if (errors.length < 3) errors.push(`${p.email}: ${r.error}`)
      await db.from('outreach_log').update({ status: 'failed', error: r.error }).eq('id', row.id)
      if ([401, 403, 429].includes(r.status)) break   // the key, the sending domain or the rate limit is the problem: stop instead of failing every row
    }
    await sleep(600)   // Resend allows 2 requests a second
  }
  return reply(200, { sent, failed, skipped, remaining: Math.max(0, room - sent), left: ids.length - take.length, errors })
})
