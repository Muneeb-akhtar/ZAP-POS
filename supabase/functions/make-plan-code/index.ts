// make-plan-code: the admin panel calls this to make a shop's licence key (Plans → Dukan plan key or Brand plan key, or
// Customers → Plan code),
// a demo key (Plans → New demo key) or the developer's own test key (Test keys → New test key).
// A new key replaces the shop's old one (trigger plan_codes_replace).
// Only signed-in admins (public.admins) may use it. The secret signing key lives only in the Edge Function
// secret PLAN_SIGNING_KEY (base64 PKCS#8, ECDSA P-256); ZAP POS checks codes with the matching public key.
// Every code made is recorded in public.plan_codes (as the admin, so RLS applies), and the shop's ZAP POS
// branch code is remembered on the lead.
import { createClient } from 'npm:@supabase/supabase-js@2'
import { importKey, makeCode, type Plan } from './plancode.ts'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return reply(405, { error: 'Use POST.' })

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
  })
  const { data: isAdmin, error: adminError } = await db.rpc('is_admin')
  if (adminError || isAdmin !== true) return reply(403, { error: 'Only ZAP admins can make plan codes. Sign in to the admin panel again.' })

  const secret = Deno.env.get('PLAN_SIGNING_KEY')
  if (!secret) return reply(500, { error: 'The signing key is not set up yet (Edge Function secret PLAN_SIGNING_KEY).' })

  let body: { lead_id?: string; branch_code?: string; counters?: number; paid_until?: string; starts_on?: string; demo?: boolean; days?: number; test?: boolean; plan?: string }
  try { body = await req.json() } catch { return reply(400, { error: 'Send the customer, shop code, counters and paid-until date.' }) }
  const branch = (body.branch_code ?? '').trim().toUpperCase()
  const demo = body.demo === true
  const test = body.test === true
  if (demo && test) return reply(400, { error: 'A key is a demo key or a test key, not both.' })
  // the Dukan and Brand plans (ZAP POS 1.9.199): Dukan is the main PC only; Brand has no limit on counters (the key carries 50,
  // ZAP POS reads the Brand flag as no limit). A key from before plans has none and keeps its own number of counters.
  const plan: Plan = body.plan === 'dukan' || body.plan === 'brand' ? body.plan : null
  if (body.plan != null && plan === null) return reply(400, { error: 'The plan is Dukan or Brand.' })
  if (plan && (demo || test)) return reply(400, { error: 'A Dukan or Brand key is a full licence, not a demo or test key.' })
  // a demo key: one counter (the main PC), 7 to 31 days from today (Pakistan time), starting today
  let counters = Number(body.counters)
  let paidUntil = (body.paid_until ?? '').slice(0, 10)
  let startsOn = (body.starts_on ?? '').slice(0, 10) || null
  if (demo) {
    const days = Number(body.days)
    if (!Number.isInteger(days) || days < 7 || days > 31) return reply(400, { error: 'A demo key lasts 7 to 31 days.' })
    const todayPk = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Karachi' }).format(new Date())
    const end = new Date(todayPk + 'T00:00:00Z'); end.setUTCDate(end.getUTCDate() + days)
    counters = 1; startsOn = todayPk; paidUntil = end.toISOString().slice(0, 10)
  }
  // the developer's test key (ZAP POS 1.9.195): the full software with no end and no limits, for ZAP's own testing only.
  // ZAP POS shows "Test key" and the delete-everything button on it. Never a client's: it goes on ZAP's own account.
  if (test) {
    counters = 50; startsOn = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Karachi' }).format(new Date()); paidUntil = '2099-12-31'
  }
  if (plan === 'dukan') counters = 1
  if (plan === 'brand') counters = 50
  if (!body.lead_id) return reply(400, { error: 'Choose the customer.' })
  // ZAP POS's shop database only accepts 2 to 6 letters or digits (branches.code, used in invoice numbers); a longer code
  // made a key that stopped setup at "Creating the shop database" (26 Nov 2026).
  if (!/^[A-Z0-9]{2,6}$/.test(branch)) return reply(400, { error: 'Shop code: 2 to 6 letters or digits (for example BALOCH), as shown in their ZAP POS (Settings → Plan).' })
  if (!Number.isInteger(counters) || counters < 1 || counters > 50) return reply(400, { error: 'Counters must be a whole number from 1 to 50.' })
  if (!/^\d{4}-\d{2}-\d{2}$/.test(paidUntil)) return reply(400, { error: 'Choose the paid-until date.' })
  if (startsOn && (!/^\d{4}-\d{2}-\d{2}$/.test(startsOn) || startsOn >= paidUntil)) return reply(400, { error: 'The key must end after it starts.' })

  if (demo || test) {
    // a test key's shop code can't be a client's (a new key replaces the old one of the same code, and would lock that shop)
    const { data: used } = await db.from('plan_codes').select('lead_id').eq('branch_code', branch).neq('lead_id', body.lead_id).limit(1)
    if (used?.length) return reply(400, { error: test ? 'That shop code belongs to a client. Use a shop code of your own for the test key (for example ZTEST).' : 'That shop code belongs to another client. Use a different shop code for this demo.' })
  }
  if (demo) {
    // a demo never replaces a paid plan, and its shop code can't be another shop's (a new key replaces the old one of the same code)
    const { data: mine } = await db.from('plan_codes').select('demo').eq('lead_id', body.lead_id)
    if ((mine ?? []).some((k) => !k.demo)) return reply(400, { error: 'This shop already has a full licence key. A demo key can not replace a paid plan.' })
  }

  let code: string
  try { code = await makeCode(await importKey(secret), branch, counters, paidUntil, new Date(), demo, test, plan) }
  catch (e) { return reply(500, { error: `Couldn't sign the code: ${(e as Error).message}` }) }

  // the database adds the owner's short 12-character code (trigger plan_codes_short); setup asks for that one
  const { data: saved, error: saveError } = await db.from('plan_codes').insert({ lead_id: body.lead_id, branch_code: branch, counters, paid_until: paidUntil, starts_on: startsOn, code, demo, test, plan_kind: plan }).select('short_code').single()
  if (saveError || !saved) return reply(400, { error: `Couldn't record the code: ${saveError?.message ?? 'no answer'}` })
  if (!test) await db.from('leads').update({ pos_branch_code: branch }).eq('id', body.lead_id)   // a test key leaves the account's own shop code as it is

  return reply(200, { code, short_code: saved.short_code, branch_code: branch, counters, paid_until: paidUntil, demo, test, plan })
})
