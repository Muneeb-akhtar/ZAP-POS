// backup-download: an owner restores a cloud backup (ZAP POS 1.9.182). The owner signs in with their ZAP account.
//   {backup: <id>}  -> {parts:[{path, url}], bytes, sha256}  (short-lived download links, one per part)
// Only backups of the owner's own branches are found (public.my_backups() checks the login). The main PC joins the
// parts, checks the SHA-256 and restores them.
import { createClient } from 'npm:@supabase/supabase-js@2'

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
  const url = Deno.env.get('SUPABASE_URL')!
  const db = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } } })
  let b: { backup?: string }
  try { b = await req.json() } catch { return reply(400, { error: 'Send the backup id.' }) }

  const { data: mine, error } = await db.rpc('my_backups', { p_branch: null })
  if (error) return reply(401, { error: 'Sign in with your ZAP account again.' })
  const list = (mine ?? []) as Array<{ id: string; branch: string; org: string; sha256: string; bytes: number; parts: number }>
  if (!b.backup) return reply(200, { backups: list })                                // no id: just list this owner's backups
  const one = list.find((x) => x.id === b.backup)
  if (!one) return reply(404, { error: 'That backup was not found on your account.' })

  const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const parts = []
  for (let n = 1; n <= one.parts; n++) {
    const path = `${one.org}/${one.branch}/${one.id}/part-${String(n).padStart(3, '0')}`
    const { data, error: e } = await admin.storage.from('branch-backups').createSignedUrl(path, 3600)
    if (e || !data) return reply(500, { error: 'Part of this backup is missing in the cloud. Choose an older one.' })
    parts.push({ path, url: data.signedUrl })
  }
  return reply(200, { parts, bytes: one.bytes, sha256: one.sha256 })
})
