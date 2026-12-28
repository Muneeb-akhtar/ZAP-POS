// cloud-switch: Admin → Plans → "Switch cloud off / on" for one client (28 Dec 2026).
// Off: (1) the database blocks every write from that shop and hands back the paths of its backup files (admin_cloud_switch),
// (2) this function deletes those files from the private bucket, (3) only then are the shop's uploaded rows deleted
// (admin_cloud_purge). If the files can't be deleted nothing else is deleted, and switching off can simply be run again.
// Kept for good: the client, their login, plan keys, payments and the kind of business. On: only lifts the block.
import { createClient } from 'npm:@supabase/supabase-js@2'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })
const BUCKET = 'branch-backups'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return reply(405, { error: 'Use POST.' })

  const url = Deno.env.get('SUPABASE_URL')!
  const db = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } } })
  const { data: isAdmin, error: adminError } = await db.rpc('is_admin')
  if (adminError || isAdmin !== true) return reply(403, { error: 'Only ZAP admins can do this. Sign in to the admin panel again.' })

  let body: { lead_id?: string; off?: boolean }
  try { body = await req.json() } catch { return reply(400, { error: 'Send the client and on or off.' }) }
  const lead = String(body.lead_id ?? '')
  if (!/^[0-9a-f-]{36}$/i.test(lead) || typeof body.off !== 'boolean') return reply(400, { error: 'Send the client and on or off.' })

  const { data: sw, error: swErr } = await db.rpc('admin_cloud_switch', { p_lead: lead, p_off: body.off })
  if (swErr) return reply(400, { error: swErr.message })
  if (!body.off) return reply(200, { off: false })

  // delete the backup files first: if this fails the rows (which know the paths) are still there for a second try
  const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const paths = (sw?.paths ?? []) as string[]
  let removed = 0
  for (let i = 0; i < paths.length; i += 100) {
    const chunk = paths.slice(i, i + 100)
    const { error } = await admin.storage.from(BUCKET).remove(chunk)
    if (error) return reply(500, { error: `The cloud is blocked, but the backup files could not be deleted yet (${error.message}). Press Switch off again to finish.` })
    removed += chunk.length
  }
  const { data: purged, error: purgeErr } = await db.rpc('admin_cloud_purge', { p_lead: lead })
  if (purgeErr) return reply(500, { error: `The cloud is blocked and the files are deleted, but the records could not be deleted yet (${purgeErr.message}). Press Switch off again to finish.` })
  return reply(200, { off: true, files: removed, ...(purged as object) })
})
