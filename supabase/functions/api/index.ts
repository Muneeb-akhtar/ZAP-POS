// api: ZAP POS's API for other software (Brand plan; schema §32). Read only.
//   GET /functions/v1/api/v1/branches
//   GET /functions/v1/api/v1/products?branch=GLB
//   GET /functions/v1/api/v1/sales?from=2026-12-01&to=2026-12-22[&branch=GLB]
//   GET /functions/v1/api/v1/daily-totals?from=…&to=…[&branch=…]
//   GET /functions/v1/api/v1/low-stock[?branch=…]
//   GET /functions/v1/api/v1/menu        (the chain's one menu)
// The caller sends the shop's key in the X-Zap-Key header (or Authorization: Bearer <key>). The key is hashed here, so it never
// reaches the database or its logs; public.api_v1() checks the hash, the plan and the 120-calls-a-minute limit.
// Deploy with JWT checking off (callers are other programs, not signed-in Supabase users):
//   supabase functions deploy api --no-verify-jwt
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'x-zap-key, authorization, content-type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
}
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } })

const CALLS = new Set(['branches', 'products', 'sales', 'daily-totals', 'low-stock', 'menu'])

async function sha256Hex(text: string) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, '0')).join('')
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'GET') return reply(405, { error: 'UseGet', message: 'The API is read only: use GET.' })
  const url = new URL(req.url)
  // the path after the function's own name: /api/v1/products -> ["v1", "products"]
  const parts = url.pathname.split('/').filter(Boolean)
  const at = parts.lastIndexOf('api')
  const [version, what] = parts.slice(at + 1)
  if (version !== 'v1' || !CALLS.has(what ?? '')) {
    return reply(404, { error: 'NoSuchCall', message: 'Use /v1/branches, /v1/products, /v1/sales, /v1/daily-totals, /v1/low-stock or /v1/menu.' })
  }
  const bearer = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '')
  const key = (req.headers.get('x-zap-key') ?? bearer).trim()
  if (!/^zap_[0-9a-f]{48}$/.test(key)) {
    return reply(401, { error: 'BadKey', message: 'The API key is missing, wrong or switched off. Ask the shop owner for a key.' })
  }
  const params: Record<string, string> = {}
  for (const p of ['branch', 'from', 'to']) {
    const v = url.searchParams.get(p)
    if (v) params[p] = v.slice(0, 64)
  }
  const res = await fetch(`${Deno.env.get('SUPABASE_URL')}/rest/v1/rpc/api_v1`, {
    method: 'POST',
    headers: {
      apikey: Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
      Authorization: `Bearer ${Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ p_hash: await sha256Hex(key), p_what: what, p_params: params }),
  })
  if (!res.ok) return reply(503, { error: 'TryAgain', message: 'ZAP cloud could not answer just now. Try again in a minute.' })
  const out = await res.json() as { ok: boolean; status?: number; error?: string; message?: string; data?: unknown }
  if (!out.ok) return reply(out.status ?? 400, { error: out.error, message: out.message })
  return reply(200, { data: out.data })
})
