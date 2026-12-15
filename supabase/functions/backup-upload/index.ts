// backup-upload: the main PC's nightly cloud backup (ZAP POS 1.9.182).
// The main PC proves who it is with its branch key. Three steps, all POST:
//   {action:'begin',  branch, key, bytes, sha256, parts, version}  -> {id, uploads:[{path, url}]}  (one short-lived upload link per part)
//   {action:'finish', branch, key, id}                              -> {ok:true}  (also deletes the files of backups that just expired)
//   {action:'list',   branch, key}                                  -> {backups:[...]}  (what this branch has in the cloud)
// The rules (whose backup, how many to keep, size limit, paused plan) live in the database functions zap_backup_*.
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
  let b: Record<string, unknown>
  try { b = await req.json() } catch { return reply(400, { error: 'Send JSON.' }) }
  const branch = String(b.branch ?? ''), key = String(b.key ?? '')
  if (!/^[0-9a-f-]{36}$/i.test(branch) || key.length < 8) return reply(400, { error: 'The branch id or key is missing.' })

  const url = Deno.env.get('SUPABASE_URL')!
  const db = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!)                 // the database functions check the branch key
  const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)       // only this function touches the private bucket
  const fail = (e: { message: string; code?: string }) =>
    reply(e.code === '28000' ? 401 : e.code === '42501' ? 403 : 400, { error: e.message.replace(/^ZAP cloud: /, '') })

  if (b.action === 'begin') {
    const { data, error } = await db.rpc('zap_backup_begin', {
      p_branch: branch, p_key: key, p_bytes: Number(b.bytes), p_sha256: String(b.sha256 ?? ''),
      p_parts: Number(b.parts), p_version: b.version ? String(b.version) : null })
    if (error) return fail(error)
    const uploads = []
    for (const path of data.paths as string[]) {
      const { data: s, error: e } = await admin.storage.from(BUCKET).createSignedUploadUrl(path)
      if (e || !s) return reply(500, { error: `Couldn't prepare the upload: ${e?.message ?? 'unknown'}` })
      uploads.push({ path, url: s.signedUrl })
    }
    return reply(200, { id: data.id, uploads })
  }
  if (b.action === 'finish') {
    const id = String(b.id ?? '')
    // every part must really be in storage before the backup counts as complete
    const { data: parts } = await db.rpc('zap_backup_paths', { p_branch: branch, p_key: key, p_backup: id })
    for (const path of (parts ?? []) as string[]) {
      const dir = path.substring(0, path.lastIndexOf('/')), name = path.substring(path.lastIndexOf('/') + 1)
      const { data: found } = await admin.storage.from(BUCKET).list(dir, { search: name, limit: 1 })
      if (!found?.some((f) => f.name === name)) return reply(409, { error: 'A part of the backup did not arrive. It will be sent again.' })
    }
    const { data, error } = await db.rpc('zap_backup_finish', { p_branch: branch, p_key: key, p_backup: id })
    if (error) return fail(error)
    const old = (data?.expiredPaths ?? []) as string[]
    if (old.length) await admin.storage.from(BUCKET).remove(old)
    return reply(200, { ok: true, removed: old.length })
  }
  if (b.action === 'list') {
    const { data, error } = await db.rpc('zap_backup_list', { p_branch: branch, p_key: key })
    if (error) return fail(error)
    return reply(200, { backups: data })
  }
  return reply(400, { error: 'Unknown action.' })
})
