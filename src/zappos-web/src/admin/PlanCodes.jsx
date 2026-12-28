import { useEffect, useMemo, useState } from 'react'
import Icon from '../components/Icons.jsx'
import { Stat } from './Charts.jsx'
import { addMonths, customersOf, dateFmt, daysUntil, supabase, timeAgo, today, useBiz, waLink } from './biz.js'
import { Card, ConfirmButton, Field, PageBar, Sheet, useNotify, TableFoot } from './ui.jsx'

// Licence keys (Plans page). A key unlocks ZAP POS for one shop: how many counters, from when to when.
// It is signed by the edge function make-plan-code (the secret key never reaches the browser). A new key replaces the
// shop's old one (trigger plan_codes_replace). The shop's main PC checks licence_status() every 30 minutes: it picks up
// the newest key by itself, and locks when its key is revoked. When a key's end date has passed, ZAP POS locks the
// next day until a new key is entered; from 7 days before, every PC in the shop shows a warning.
// Plans (ZAP POS 1.9.199): a key is a Dukan plan (the main PC only) or a Brand plan (the main PC and no limit on counters).
// Keys made before plans have no plan and keep their own number of counters ("Licence").
const DURATIONS = [1, 3, 6, 12]
const label = (n) => (n === 12 ? '1 year' : `${n} month${n === 1 ? '' : 's'}`)

// What a key means right now: Active / N days left / Expired / Replaced / Revoked.
export function keyState(k) {
  if (k.status === 'replaced') return { id: 'replaced', text: 'Replaced' }
  if (k.status === 'revoked') return { id: 'revoked', text: 'Revoked' }
  const left = daysUntil(k.paid_until)
  if (left < 0) return { id: 'expired', text: 'Expired · locked' }
  if (k.test) return { id: 'active', text: 'Test key · no end' }
  if (k.demo) return { id: left <= 3 ? 'expiring' : 'active', text: left === 0 ? 'Demo · last day' : `Demo · ${left} day${left === 1 ? '' : 's'} left` }
  if (left <= 7) return { id: 'expiring', text: left === 0 ? 'Last day' : `${left} day${left === 1 ? '' : 's'} left` }
  return { id: 'active', text: 'Active' }
}

// the 12-character code is shown as ZAP-XXXX-XXXX-XXXX (setup accepts it with or without the dashes)
export const fmtCode = (c) => (c && /^[A-Z0-9]{12}$/.test(c) ? `ZAP-${c.slice(0, 4)}-${c.slice(4, 8)}-${c.slice(8)}` : c)

// what kind of key it is (Supabase's key_type: test, demo, dukan, brand or licence) and how many PCs it allows
export const PLAN_NAMES = { dukan: 'Dukan', brand: 'Brand', demo: 'Demo', test: 'Test', licence: 'Licence' }
export const kindOf = (k) => k.key_type ?? (k.test ? 'test' : k.demo ? 'demo' : k.plan_kind ?? 'licence')
export const countersText = (k) => (k.plan_kind === 'brand' ? 'No limit' : k.plan_kind === 'dukan' ? 'Main PC only' : k.counters)

export default function Plans({ onNewKey, onNewDemo }) {
  const [countersOf, setCountersOf] = useState(null)
  const [cloudOf, setCloudOf] = useState(null)   // the key row whose cloud switch is open
  const { leads, reload } = useBiz()
  const notify = useNotify()
  const [keys, setKeys] = useState(null)
  const [show, setShow] = useState('current')
  const byLead = useMemo(() => Object.fromEntries(leads.map((l) => [l.id, l])), [leads])

  const load = () => supabase.from('plan_codes').select('*').order('created_at', { ascending: false }).then(({ data, error }) => {
    if (error) notify(error.message, 'error'); else setKeys((data ?? []).filter((k) => !k.test))   // the developer's test keys are on Test keys
  })
  useEffect(() => { load() }, [])
  useEffect(() => { const again = () => load(); window.addEventListener('zap:keys-changed', again); return () => window.removeEventListener('zap:keys-changed', again) }, [])

  const all = keys ?? []
  const states = all.map((k) => ({ k, s: keyState(k) }))
  const count = (id) => states.filter((x) => x.s.id === id).length
  const shown = states.filter(({ s }) => show === 'all' || (show === 'current' ? ['active', 'expiring', 'expired'].includes(s.id) : s.id === show))

  const copy = async (code) => { try { await navigator.clipboard.writeText(code); notify('Key copied') } catch { notify('Select the key and copy it by hand.', 'error') } }
  const revoke = async (k) => {
    const { error } = await supabase.from('plan_codes').update({ status: 'revoked', changed_at: new Date().toISOString() }).eq('id', k.id)
    if (error) notify(error.message, 'error'); else { notify('Key revoked. The shop locks when its main PC is next online.'); load() }
  }
  const restore = async (k) => {
    if (all.some((x) => x.branch_code === k.branch_code && x.status === 'active')) { notify('This shop already has a newer active key.', 'error'); return }
    const { error } = await supabase.from('plan_codes').update({ status: 'active', changed_at: new Date().toISOString() }).eq('id', k.id)
    if (error) notify(error.message, 'error'); else { notify('Key restored'); load() }
  }

  return (
    <>
      <PageBar icon="lock" title="Plans" sub="Licence keys: what each shop paid for, and until when.">
        <button className="btn btn-outline btn-sm" onClick={() => onNewDemo(null)}><Icon name="plus" size={14} /> New demo key</button>
        <button className="btn btn-primary btn-sm" onClick={() => onNewKey(null, 'dukan')}><Icon name="plus" size={14} /> Dukan plan key</button>
        <button className="btn btn-primary btn-sm" onClick={() => onNewKey(null, 'brand')}><Icon name="plus" size={14} /> Brand plan key</button>
      </PageBar>
      <div className="adm-stats">
        <Stat icon="check" label="Active keys" value={count('active') + count('expiring')} sub="shops that can bill" />
        <Stat icon="calendar" label="Expiring in 7 days" value={count('expiring')} sub="they see a warning now" />
        <Stat icon="lock" label="Expired (locked)" value={count('expired')} sub="waiting for a new key" />
        <Stat icon="close" label="Revoked" value={count('revoked')} sub="switched off early" />
      </div>
      <Card>
        <div className="adm-chips">
          {[['current', 'Current'], ['expiring', 'Expiring'], ['expired', 'Expired'], ['revoked', 'Revoked'], ['all', 'All, with replaced']].map(([id, t]) => (
            <button key={id} className={`adm-chip ${show === id ? 'on' : ''}`} onClick={() => setShow(id)}>{t}</button>
          ))}
        </div>
        {!keys ? <p className="adm-hint">Loading…</p> : !shown.length ? (
          <div className="adm-blank"><Icon name="lock" size={28} /><p>{all.length ? 'No keys here.' : 'No licence keys yet. Press Dukan plan key or Brand plan key to make the first one.'}</p></div>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead><tr><th>Client</th><th className="num">Counters</th><th>Valid</th><th>Status</th><th /></tr></thead>
              <tbody>
                {shown.map(({ k, s }) => {
                  const lead = byLead[k.lead_id]
                  return (
                    <tr key={k.id} className={s.id === 'replaced' ? 'adm-row-faded' : ''}>
                      <td className="lead-cell"><b>{lead?.shop || lead?.name || 'Client'}</b><small>{kindOf(k) === 'licence' ? '' : `${PLAN_NAMES[kindOf(k)]} · `}{k.branch_code}{lead?.name && lead?.shop ? ` · ${lead.name}` : ''}</small>{k.short_code && <small className="adm-short">{fmtCode(k.short_code)}</small>}</td>
                      <td data-label="Counters" className="num">{countersText(k)}</td>
                      <td data-label="Valid">{k.starts_on ? `${dateFmt(k.starts_on)} → ` : ''}{dateFmt(k.paid_until)}<small>made {timeAgo(k.created_at)}</small></td>
                      <td data-label="Status"><span className={`adm-key ${s.id}`}>{s.text}</span></td>
                      <td className="adm-td-actions">
                        {s.id !== 'replaced' && s.id !== 'revoked' && <button className="btn btn-quiet btn-sm" onClick={() => copy(fmtCode(k.short_code) ?? k.code)}><Icon name="check" size={14} /> Copy code</button>}
                        {(s.id === 'expiring' || s.id === 'expired' || s.id === 'active') && <button className="btn btn-outline btn-sm" onClick={() => onNewKey(k.lead_id, k.demo ? 'dukan' : k.plan_kind ?? null)}>{k.demo ? 'Make full key' : 'Renew'}</button>}
                        {k.plan_kind === 'dukan' && (s.id === 'active' || s.id === 'expiring') && <button className="btn btn-outline btn-sm" onClick={() => onNewKey(k.lead_id, 'brand', true)}>Upgrade to Brand</button>}
                        {k.plan_kind === 'brand' && s.id !== 'replaced' && <button className="btn btn-quiet btn-sm" onClick={() => setCountersOf(k)}>Counters</button>}
                        {s.id !== 'replaced' && s.id !== 'revoked' && !k.demo && <button className={`btn btn-sm ${lead?.cloud_off ? 'btn-outline' : 'btn-quiet'}`} onClick={() => setCloudOf(k)}>{lead?.cloud_off ? 'Cloud: off' : 'Cloud'}</button>}
                        {(s.id === 'active' || s.id === 'expiring') && <ConfirmButton onConfirm={() => revoke(k)} confirmText="Sure? Revoke">Revoke</ConfirmButton>}
                        {s.id === 'revoked' && <button className="btn btn-quiet btn-sm" onClick={() => restore(k)}>Restore</button>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <TableFoot count={shown.length} noun="keys" />
          </div>
        )}
      </Card>
      {countersOf && <CountersSheet keyRow={countersOf} shop={byLead[countersOf.lead_id]} onClose={() => setCountersOf(null)} />}
      {cloudOf && <CloudSheet keyRow={cloudOf} shop={byLead[cloudOf.lead_id]} reload={reload} onClose={() => setCloudOf(null)} />}
    </>
  )
}

// The kinds of business ZAP POS knows (the same list as the app's setup). It is saved on the client, so it stays even when the
// shop's cloud copy is deleted.
const BUSINESS = [['kiryana', 'Kiryana / general store'], ['supermarket', 'Supermarket'], ['pharmacy', 'Pharmacy'], ['restaurant', 'Restaurant'], ['cafe', 'Cafe'],
  ['bakery', 'Bakery'], ['cosmetics', 'Cosmetics'], ['hardware', 'Hardware'], ['mobile', 'Mobile shop'], ['books', 'Books and stationery'],
  ['clothing', 'Clothing'], ['shoes', 'Shoes'], ['other', 'Other']]

// Cloud switch for one client (owner request 28 Dec 2026, schema §33). Off: the shop's PC can no longer send sales or backups, and
// everything it uploaded (records and backup files) is deleted for good. Kept: the client, their login, keys, payments and kind of
// business. Billing is not affected. On: only lifts the block; deleted data does not come back.
function CloudSheet({ keyRow, shop, reload, onClose }) {
  const notify = useNotify()
  const [kind, setKind] = useState(shop?.business_type ?? '')
  const [busy, setBusy] = useState(false)
  const off = !!shop?.cloud_off
  const name = shop?.shop || shop?.name || keyRow.branch_code
  const saveKind = async (v) => {
    setKind(v)
    const { error } = await supabase.from('leads').update({ business_type: v || null }).eq('id', keyRow.lead_id)
    if (error) notify(error.message, 'error'); else { notify('Kind of business saved on the client.'); reload() }
  }
  const run = async (turnOff) => {
    setBusy(true)
    const { data, error } = await supabase.functions.invoke('cloud-switch', { body: { lead_id: keyRow.lead_id, off: turnOff } })
    setBusy(false)
    const problem = error ? (await error.context?.json?.().catch(() => null))?.error ?? error.message : data?.error
    if (problem) { notify(problem, 'error'); reload(); return }
    notify(turnOff ? `Cloud switched off for ${name}. ${data.records ?? 0} records and ${data.files ?? 0} backup files deleted.` : `Cloud switched on for ${name}. Its PC starts sending again at its next try.`)
    reload()
  }
  return (
    <Sheet title={`Cloud · ${name}`} onClose={onClose}>
      <p className="adm-hint">Shop <b>{keyRow.branch_code}</b>. Cloud is <b>{off ? `off since ${dateFmt(shop.cloud_off_at)}` : 'on'}</b>. Billing and the licence are never affected.</p>
      <Field label="Kind of business (kept on the client, even after the cloud data is deleted)">
        <select value={kind} onChange={(e) => saveKind(e.target.value)}>
          <option value="">Choose…</option>
          {BUSINESS.map(([id, t]) => <option key={id} value={id}>{t}</option>)}
        </select>
      </Field>
      {off ? (
        <>
          <p className="adm-hint">The shop's PC is refused by ZAP's cloud: no sales sync, no backups, no phone app or web portal data. Its uploaded data was deleted when you switched it off. Switching on only lets it send again from now.</p>
          <button className="btn btn-outline" disabled={busy} onClick={() => run(false)}>{busy ? 'Working…' : 'Switch cloud on'}</button>
        </>
      ) : (
        <>
          <p className="adm-hint"><b>What happens:</b> the shop's PC is refused by ZAP's cloud (no sales sync, no nightly backup, no phone app or web portal). Everything it uploaded, records and backup files, is <b>deleted for good</b>. The client, their login, keys, payments and kind of business stay. Billing keeps working on their PC.</p>
          {!kind && <p className="adm-hint">Choose the kind of business first.</p>}
          <ConfirmButton onConfirm={() => run(true)} confirmText="Sure? Delete cloud data and switch off" disabled={busy || !kind}>{busy ? 'Working…' : 'Switch cloud off and delete its cloud data'}</ConfirmButton>
        </>
      )}
    </Sheet>
  )
}

// A Brand shop's counters, as its main PC registered them with ZAP's cloud (ZAP POS 1.9.199). Block one and the main PC
// refuses it at its next check of the key (every 30 minutes when online); an offline shop keeps the list it last heard.
function CountersSheet({ keyRow, shop, onClose }) {
  const notify = useNotify()
  const [list, setList] = useState(null)
  const load = () => supabase.rpc('admin_branch_counters', { p_branch_code: keyRow.branch_code }).then(({ data, error }) => {
    if (error) { notify(error.message, 'error'); setList([]) } else setList(data ?? [])
  })
  useEffect(() => { load() }, [])
  const block = async (c) => {
    const { error } = await supabase.from('blocked_counters').insert({ branch_code: keyRow.branch_code, counter_id: c.id })
    if (error) notify(error.message, 'error'); else { notify(`${c.name} blocked. The shop's main PC refuses it at its next check, when online.`); load() }
  }
  const unblock = async (c) => {
    const { error } = await supabase.from('blocked_counters').delete().eq('branch_code', keyRow.branch_code).eq('counter_id', c.id)
    if (error) notify(error.message, 'error'); else { notify(`${c.name} unblocked. It works again after the main PC's next check.`); load() }
  }
  return (
    <Sheet title={`Counters · ${shop?.shop || shop?.name || keyRow.branch_code}`} onClose={onClose}>
      <p className="adm-hint">Shop <b>{keyRow.branch_code}</b> on the Brand plan. Each PC appears here when the shop's main PC is next online after it is added.</p>
      {!list ? <p className="adm-hint">Loading…</p> : !list.length ? (
        <div className="adm-blank"><Icon name="lock" size={28} /><p>No counters registered yet. They appear once the shop runs ZAP POS 1.9.199 or newer and its main PC is online.</p></div>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead><tr><th>Counter</th><th>PC</th><th>Status</th><th /></tr></thead>
            <tbody>
              {list.map((c) => (
                <tr key={c.id} className={c.active ? '' : 'adm-row-faded'}>
                  <td className="lead-cell"><b>{c.code} · {c.name}</b><small>{c.appVersion ? `ZAP POS ${c.appVersion} · ` : ''}seen {timeAgo(c.seenAt)}</small></td>
                  <td data-label="PC">{c.machine || '—'}</td>
                  <td data-label="Status"><span className={`adm-key ${c.blocked ? 'revoked' : c.active && c.paired ? 'active' : 'replaced'}`}>{c.blocked ? 'Blocked' : !c.active ? 'Removed' : c.paired ? 'Working' : 'Not paired'}</span></td>
                  <td className="adm-td-actions">
                    {c.blocked ? <button className="btn btn-quiet btn-sm" onClick={() => unblock(c)}>Unblock</button>
                      : <ConfirmButton onConfirm={() => block(c)} confirmText="Sure? Block">Block</ConfirmButton>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Sheet>
  )
}

// New demo key: 1 week to 1 month, one PC, nothing in the cloud (ZAP POS 1.9.192 or newer). It starts today and the
// edge function refuses a demo for a shop that already has a full key. Any lead can get one (not only paying clients).
const DEMO_DAYS = [[7, '1 week'], [14, '2 weeks'], [21, '3 weeks'], [31, '1 month']]
export function DemoKeySheet({ leadId, onClose }) {
  const { leads } = useBiz()
  const notify = useNotify()
  const people = useMemo(() => [...leads].sort((a, b) => (a.shop || a.name).localeCompare(b.shop || b.name)), [leads])
  const [lead, setLead] = useState(leadId ?? '')
  const [f, setF] = useState({ branch_code: '', days: 7 })
  const [busy, setBusy] = useState(false)
  const [made, setMade] = useState(null)
  const chosen = leads.find((l) => l.id === lead)
  const pick = (id) => {
    setLead(id)
    const l = leads.find((x) => x.id === id)
    const guess = (l?.pos_branch_code || (l?.shop ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6)) ?? ''
    setF((x) => ({ ...x, branch_code: /^[A-Z0-9]{2,6}$/.test(guess) ? guess : '' }))
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!lead) { notify('Choose the client.', 'error'); return }
    setBusy(true)
    const { data, error } = await supabase.functions.invoke('make-plan-code', { body: { lead_id: lead, branch_code: f.branch_code, demo: true, days: f.days } })
    setBusy(false)
    if (error) { let msg = error.message; try { msg = (await error.context.json()).error ?? msg } catch { /* not JSON */ } notify(msg, 'error'); return }
    setMade(data)
    window.dispatchEvent(new Event('zap:keys-changed'))
    notify('Demo key made.')
  }
  const copy = async () => { try { await navigator.clipboard.writeText(fmtCode(made.short_code) ?? made.code); notify('Code copied') } catch { notify('Select the key and copy it by hand.', 'error') } }
  const message = made && `Assalam o Alaikum ${chosen?.name ?? ''}, here is your free ZAP POS demo code, valid until ${dateFmt(made.paid_until)}.\n\nInstall ZAP POS on one PC (the main PC), log in with your email and password, and type this code:\n\n${fmtCode(made.short_code) ?? made.code}\n\nThe demo works on this PC only. When you are happy, we give you the full licence.`

  return (
    <Sheet title={made ? 'Demo key ready' : 'New demo key'} onClose={onClose}>
      {made ? (
        <div className="adm-form">
          <p className="adm-hint">Demo for shop <b>{made.branch_code}</b>, valid until <b>{dateFmt(made.paid_until)}</b>. It works on one PC only: no counters, no cloud sync, no cloud backup, no phone app. It needs ZAP POS 1.9.192 or newer. A full key later replaces it.</p>
          <input className="adm-plancode adm-plancode-short" readOnly value={fmtCode(made.short_code) ?? made.code} onFocus={(e) => e.target.select()} />
          <div className="adm-form-actions">
            <button type="button" className="btn btn-quiet btn-sm" onClick={onClose}>Done</button>
            {chosen?.phone && <a className="btn btn-outline btn-sm" href={waLink(chosen.phone, message)} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={14} /> Send on WhatsApp</a>}
            <button type="button" className="btn btn-primary btn-sm" onClick={copy}>Copy code</button>
          </div>
        </div>
      ) : (
        <form className="adm-form" onSubmit={submit}>
          <div className="adm-grid">
            <Field label="Client" wide>
              <select required value={lead} onChange={(e) => pick(e.target.value)}>
                <option value="" disabled>Choose a client…</option>
                {people.map((l) => <option key={l.id} value={l.id}>{l.shop || l.name}{l.shop ? ` · ${l.name}` : ''}</option>)}
              </select>
            </Field>
            <Field label="Shop code" hint="2 to 6 letters or digits. Keep it for the full key later, so the demo's data carries over.">
              <input type="text" required minLength={2} maxLength={6} pattern="[A-Z0-9]{2,6}" value={f.branch_code} onChange={(e) => setF({ ...f, branch_code: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '') })} placeholder="BALOCH" />
            </Field>
            <Field label="Demo length" wide>
              <div className="adm-chips">
                {DEMO_DAYS.map(([n, t]) => <button type="button" key={n} className={`adm-chip ${f.days === n ? 'on' : ''}`} onClick={() => setF({ ...f, days: n })}>{t}</button>)}
              </div>
            </Field>
          </div>
          <p className="adm-keyline">One PC only · no counters, cloud sync, cloud backup or phone app · starts today, locks the day after it ends.</p>
          <div className="adm-form-actions">
            <button type="button" className="btn btn-quiet btn-sm" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary btn-sm" disabled={busy}>{busy ? 'Making…' : 'Make demo key'}</button>
          </div>
        </form>
      )}
    </Sheet>
  )
}

// Dukan plan key / Brand plan key (also Renew, Upgrade to Brand, and Customers → Plan code). The key starts when the
// shop's current key ends, so paid periods never overlap; its end comes from the duration (or a date you pick).
// Upgrade to Brand starts today and keeps the Dukan key's end date (the shop already paid until then); the main PC applies
// it by itself within 30 minutes when online, or the owner types it in Settings → Plan, and counters can be added at once.
// A key from before plans ("Licence", a number of counters) can still be renewed as it was.
export function PlanCodeSheet({ leadId, plan: planAsked = null, upgrade = false, onClose }) {
  const { leads, payments } = useBiz()
  const notify = useNotify()
  const clients = useMemo(() => customersOf(leads, payments).map((c) => c.lead).sort((a, b) => (a.shop || a.name).localeCompare(b.shop || b.name)), [leads, payments])
  const [lead, setLead] = useState(leadId ?? '')
  const [keys, setKeys] = useState([])
  const [f, setF] = useState({ branch_code: '', counters: 1, months: upgrade ? 0 : 12, paid_until: '' })
  const [plan, setPlan] = useState(planAsked ?? 'dukan')
  const [oldStyle, setOldStyle] = useState(false)   // the shop's last key was made before plans
  const [busy, setBusy] = useState(false)
  const [made, setMade] = useState(null)
  const chosen = leads.find((l) => l.id === lead)

  useEffect(() => {
    if (!lead) { setKeys([]); return }
    supabase.from('plan_codes').select('*').eq('lead_id', lead).order('created_at', { ascending: false }).limit(20).then(({ data }) => {
      const list = (data ?? []).filter((k) => !k.test)   // a test key on the same account is not this shop's paid plan
      setKeys(list)
      const last = list[0]
      const now = list.find((k) => k.status === 'active')
      setF((x) => ({ ...x, branch_code: [chosen?.pos_branch_code, last?.branch_code].find((c) => /^[A-Z0-9]{2,6}$/.test(c ?? '')) ?? '', counters: last?.counters ?? 1,
                     paid_until: upgrade && now ? now.paid_until : x.paid_until }))
      const lastOld = !!last && !last.demo && !last.plan_kind
      setOldStyle(lastOld)
      if (!planAsked) setPlan(last?.plan_kind ?? (lastOld ? 'licence' : 'dukan'))
    })
  }, [lead])

  const current = keys.find((k) => k.status === 'active')
  const startsOn = !upgrade && current && current.paid_until >= today() ? current.paid_until : today()
  const until = f.months ? addMonths(startsOn, f.months) : f.paid_until

  const submit = async (e) => {
    e.preventDefault()
    if (!lead) { notify('Choose the client.', 'error'); return }
    if (!until || until <= startsOn) { notify('The key must end after it starts.', 'error'); return }
    setBusy(true)
    const { data, error } = await supabase.functions.invoke('make-plan-code', {
      body: { lead_id: lead, branch_code: f.branch_code, counters: plan === 'licence' ? Number(f.counters) : undefined,
              plan: plan === 'licence' ? undefined : plan, starts_on: startsOn, paid_until: until },
    })
    setBusy(false)
    if (error) { let msg = error.message; try { msg = (await error.context.json()).error ?? msg } catch { /* not JSON */ } notify(msg, 'error'); return }
    setMade(data)
    window.dispatchEvent(new Event('zap:keys-changed'))
    notify(upgrade ? 'Brand key made. Their Dukan key is replaced.' : 'Licence key made. Their old key is replaced.')
  }

  const copy = async () => { try { await navigator.clipboard.writeText(fmtCode(made.short_code) ?? made.code); notify('Code copied') } catch { notify('Select the key and copy it by hand.', 'error') } }
  const planWords = (p, n) => (p === 'brand' ? 'Brand plan, no limit on counters' : p === 'dukan' ? 'Dukan plan, main PC only' : `${n} counter${n === 1 ? '' : 's'}`)
  const message = made && `Assalam o Alaikum ${chosen?.name ?? ''}, here is your ZAP POS licence code (${planWords(made.plan, made.counters)}, valid until ${dateFmt(made.paid_until)}).\n\nOpen ZAP POS setup on the main PC, log in with your ZAP email and password, and type this code:\n\n${fmtCode(made.short_code) ?? made.code}`

  return (
    <Sheet title={made ? `${PLAN_NAMES[made.plan ?? 'licence']} key ready` : upgrade ? 'Upgrade to Brand' : plan === 'licence' ? 'Renew licence key' : `${PLAN_NAMES[plan]} plan key`} onClose={onClose}>
      {made ? (
        <div className="adm-form">
          <p className="adm-hint">For shop <b>{made.branch_code}</b> · {planWords(made.plan, made.counters)} · valid until <b>{dateFmt(made.paid_until)}</b>. A shop that is already running gets the change by itself within 30 minutes when online; a new PC types this code at setup.</p>
          <input className="adm-plancode adm-plancode-short" readOnly value={fmtCode(made.short_code) ?? made.code} onFocus={(e) => e.target.select()} />
          <div className="adm-form-actions">
            <button type="button" className="btn btn-quiet btn-sm" onClick={onClose}>Done</button>
            {chosen?.phone && <a className="btn btn-outline btn-sm" href={waLink(chosen.phone, message)} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={14} /> Send on WhatsApp</a>}
            <button type="button" className="btn btn-primary btn-sm" onClick={copy}>Copy code</button>
          </div>
        </div>
      ) : (
        <form className="adm-form" onSubmit={submit}>
          <div className="adm-grid">
            <Field label="Client" wide>
              <select required value={lead} onChange={(e) => setLead(e.target.value)}>
                <option value="" disabled>Choose a client…</option>
                {clients.map((l) => <option key={l.id} value={l.id}>{l.shop || l.name}{l.shop ? ` · ${l.name}` : ''}</option>)}
              </select>
            </Field>
            <Field label="Shop code" hint="2 to 6 letters or digits, as shown in their ZAP POS: Settings → Plan → Shop code.">
              <input type="text" required minLength={2} maxLength={6} pattern="[A-Z0-9]{2,6}" value={f.branch_code} onChange={(e) => setF({ ...f, branch_code: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '') })} placeholder="BALOCH" />
            </Field>
            <Field label="Plan" wide hint={plan === 'brand' ? 'The main PC and no limit on counters. You can block a counter in Plans → Counters.' : plan === 'dukan' ? 'The main PC only, no counters. Upgrade to Brand later from the Plans list.' : 'A key from before plans: its own number of counters.'}>
              <div className="adm-chips">
                {['dukan', 'brand', ...(oldStyle ? ['licence'] : [])].map((p) => (
                  <button type="button" key={p} disabled={upgrade} className={`adm-chip ${plan === p ? 'on' : ''}`} onClick={() => setPlan(p)}>{p === 'licence' ? 'Licence (old)' : PLAN_NAMES[p]}</button>
                ))}
              </div>
            </Field>
            {plan === 'licence' && (
              <Field label="Counters allowed" hint="Every PC that bills, the main PC too.">
                <input type="number" required min={1} max={50} step={1} value={f.counters} onChange={(e) => setF({ ...f, counters: e.target.value })} />
              </Field>
            )}
            <Field label="Duration" wide>
              <div className="adm-chips">
                {DURATIONS.map((n) => <button type="button" key={n} className={`adm-chip ${f.months === n ? 'on' : ''}`} onClick={() => setF({ ...f, months: n })}>{label(n)}</button>)}
                <button type="button" className={`adm-chip ${!f.months ? 'on' : ''}`} onClick={() => setF({ ...f, months: 0, paid_until: f.paid_until || addMonths(startsOn, 1) })}>Pick a date</button>
              </div>
              {!f.months && <input type="date" required min={startsOn} value={f.paid_until} onChange={(e) => setF({ ...f, paid_until: e.target.value })} />}
            </Field>
          </div>
          <p className="adm-keyline">Starts <b>{dateFmt(startsOn)}</b>{upgrade ? ' (today: counters can be added once the main PC has it)' : current && current.paid_until >= today() ? ' (when the current key ends)' : ''} → expires <b>{dateFmt(until)}</b>. ZAP POS locks the day after.</p>
          <div className="adm-form-actions">
            <button type="button" className="btn btn-quiet btn-sm" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary btn-sm" disabled={busy}>{busy ? 'Making…' : 'Make key'}</button>
          </div>
        </form>
      )}
      {keys.length > 0 && !made && (
        <div className="adm-plancode-history">
          <h3>Keys made for this client</h3>
          <ul>{keys.map((k) => <li key={k.id}><b>{k.branch_code}</b> · {PLAN_NAMES[kindOf(k)]} · {k.plan_kind ? countersText(k) : `${k.counters} counter${k.counters === 1 ? '' : 's'}`} · until {dateFmt(k.paid_until)} <span className={`adm-key ${keyState(k).id}`}>{keyState(k).text}</span></li>)}</ul>
        </div>
      )}
    </Sheet>
  )
}
