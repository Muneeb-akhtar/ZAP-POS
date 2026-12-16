import { useCallback, useEffect, useMemo, useState } from 'react'
import Icon from '../components/Icons.jsx'
import { supabase, timeAgo, useBiz } from './biz.js'
import { Stat } from './Charts.jsx'
import { ConfirmButton, Field, PageBar, Sheet, TableFoot, useNotify } from './ui.jsx'

// Outreach (admin → Outreach, 16 Dec 2026): a list of shops to email, message templates, a send log.
// Emails go out through the edge function send-outreach (Resend). The rules live in the database (schema §27):
// one row per email address, the same template never goes to the same person twice, and an address that unsubscribed
// or bounced is never mailed again. Day limit: 50 emails (the function's OUTREACH_DAILY_CAP) to protect the sender's name.

const DAILY_CAP = 50
const STATUS = {
  new: 'New', sent: 'Emailed', replied: 'Replied', interested: 'Interested', not_interested: 'Not interested', unsubscribed: 'Unsubscribed', bounced: 'Bounced',
}
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
const STARTER = {
  name: 'First hello',
  subject: 'Billing that keeps working when the internet drops, {shop}',
  body: `Assalam o Alaikum {name},

I am writing from ZAP POS, billing software made for shops in Pakistan. It keeps billing when the internet goes down, prints receipts, tracks stock and helps with FBR invoicing.

You can try it free before you pay anything. If you would like a short demo for {shop}, just reply to this email and tell me a good time.

Regards,
ZAP POS team`,
}
const GUARD = {
  outreach_keep_unsubscribed: 'This person unsubscribed. They can never be switched back on.',
  outreach_log_guard: 'This address unsubscribed or bounced, so it is never emailed again.',
  outreach_log_template_id_fkey: 'This template has been used in emails, so it is kept for the history.',
  outreach_log_prospect_id_fkey: 'This person already has email history, so they stay on the list.',
}
const friendly = (msg = '') => Object.entries(GUARD).find(([k]) => msg.includes(k))?.[1] ?? msg
const fnError = async (error) => { let m = error.message; try { m = (await error.context.json()).error ?? m } catch { /* not JSON */ } return m }

// Pasted text or a CSV file → rows { email, name, shop, city }. A header line (email, name, shop, city) is understood;
// without one, each line is: email, name, shop, city (the email can be in any column). A line of only emails is fine too.
function parseProspects(text) {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
  const cut = (l) => l.split(/\t|,|;/).map((c) => c.trim().replace(/^"|"$/g, '').trim())
  let cols = null
  let body = lines
  if (lines.length && !lines[0].includes('@')) { cols = cut(lines[0]).map((c) => c.toLowerCase()); body = lines.slice(1) }
  return body.flatMap((l) => {
    const cells = cut(l)
    if (cols) {
      const o = Object.fromEntries(cols.map((c, i) => [c, cells[i]]))
      return [{ email: (o.email ?? '').toLowerCase(), name: o.name, shop: o.shop ?? o.business, city: o.city }]
    }
    const mails = cells.filter((c) => c.includes('@'))
    if (mails.length > 1) return mails.map((m) => ({ email: m.toLowerCase() }))
    const rest = cells.filter((c) => !c.includes('@'))
    return [{ email: (mails[0] ?? '').toLowerCase(), name: rest[0], shop: rest[1], city: rest[2] }]
  })
}

const LEAD_STAGES = { new: 'New', contacted: 'Contacted', demo: 'Demo', lost: 'Lost', won: 'Customers' }

function AddSheet({ existing, leads, onClose, onDone }) {
  const notify = useNotify()
  const [text, setText] = useState('')
  const [source, setSource] = useState('')
  const [busy, setBusy] = useState(false)
  const [stages, setStages] = useState(['new', 'contacted', 'demo', 'lost'])
  const plan = useMemo(() => {
    const seen = new Set()
    const out = { fresh: [], invalid: 0, repeated: 0, inList: 0 }
    for (const r of parseProspects(text)) {
      if (!EMAIL.test(r.email)) { out.invalid++; continue }
      if (seen.has(r.email)) { out.repeated++; continue }
      seen.add(r.email)
      if (existing.has(r.email)) out.inList++
      else out.fresh.push(r)
    }
    return out
  }, [text, existing])
  // leads who left an email, by stage, not yet on the list (one row per address)
  const fromLeads = useMemo(() => {
    const seen = new Set()
    return leads.flatMap((l) => {
      const email = l.email?.trim().toLowerCase()
      if (!email || !EMAIL.test(email) || existing.has(email) || seen.has(email)) return []
      seen.add(email)
      return [{ email, name: l.name, shop: l.shop, city: l.city, stage: l.status }]
    })
  }, [leads, existing])
  const picked = fromLeads.filter((l) => stages.includes(l.stage))
  const toggle = (k) => setStages((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]))
  const readFile = async (e) => { const f = e.target.files?.[0]; if (f) setText(await f.text()); e.target.value = '' }
  const save = async (fromLead = false) => {
    setBusy(true)
    const rows = fromLead
      ? picked.map((r) => ({ email: r.email, name: r.name?.trim() || null, shop: r.shop?.trim() || null, city: r.city?.trim() || null, source: 'Lead' }))
      : plan.fresh.map((r) => ({ email: r.email, name: r.name?.trim() || null, shop: r.shop?.trim() || null, city: r.city?.trim() || null, source: source.trim() || null }))
    const { error } = await supabase.from('outreach_prospects').upsert(rows, { onConflict: 'email', ignoreDuplicates: true })
    setBusy(false)
    if (error) { notify(friendly(error.message), 'error'); return }
    notify(`${rows.length} added to the list`); onDone(); onClose()
  }
  return (
    <Sheet title="Add prospects" onClose={onClose}>
      <div className="adm-form">
        <div className="out-leads">
          <b>From your Leads</b>
          {fromLeads.length ? (
            <>
              <p className="adm-hint">{fromLeads.length} lead{fromLeads.length === 1 ? '' : 's'} with an email, not on the list yet. Choose which stages to add:</p>
              <div className="adm-chips">
                {Object.entries(LEAD_STAGES).map(([k, v]) => <button type="button" key={k} className={stages.includes(k) ? 'on' : ''} aria-pressed={stages.includes(k)} onClick={() => toggle(k)}>{v} <em>{fromLeads.filter((l) => l.stage === k).length}</em></button>)}
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => save(true)} disabled={busy || !picked.length}>{busy ? 'Adding…' : `Add ${picked.length} lead${picked.length === 1 ? '' : 's'} to the list`}</button>
            </>
          ) : <p className="adm-hint">Every lead that has an email is already on the list, or no lead has left an email yet.</p>}
        </div>
        <Field label="Paste emails" wide hint="One per line: email, name, shop, city. Or a CSV with a header line (email, name, shop, city). You can also choose a CSV file below.">
          <textarea rows={8} className="out-paste" value={text} onChange={(e) => setText(e.target.value)} placeholder={'ali@alistore.pk, Ali, Ali General Store, Lahore\nsara@shoes.pk, Sara, Sara Shoes, Karachi'} />
        </Field>
        <div className="adm-grid">
          <Field label="CSV file"><input type="file" accept=".csv,.txt,text/csv,text/plain" onChange={readFile} /></Field>
          <Field label="Where they came from" hint="Optional, for your own notes"><input type="text" maxLength={60} value={source} onChange={(e) => setSource(e.target.value)} placeholder="e.g. Hall Road, Facebook page" /></Field>
        </div>
        {text.trim() && (
          <p className="adm-hint out-plan">
            <b>{plan.fresh.length}</b> new to add
            {plan.inList > 0 && <> · {plan.inList} already on the list</>}
            {plan.repeated > 0 && <> · {plan.repeated} repeated</>}
            {plan.invalid > 0 && <> · {plan.invalid} not a valid email</>}
          </p>
        )}
        <p className="adm-hint">Leads asked us about ZAP POS, so a promotion is fair. For pasted emails, only add businesses that publish their email for enquiries. Everyone gets an unsubscribe link, and anyone who uses it is never emailed again.</p>
        <div className="adm-form-actions">
          <button type="button" className="btn btn-quiet" onClick={onClose}>Cancel</button>
          <button type="button" className="btn btn-primary" onClick={() => save(false)} disabled={busy || !plan.fresh.length}>{busy ? 'Adding…' : `Add ${plan.fresh.length || ''} prospect${plan.fresh.length === 1 ? '' : 's'}`}</button>
        </div>
      </div>
    </Sheet>
  )
}

function TemplateSheet({ tpl, onClose, onDone }) {
  const notify = useNotify()
  const [f, setF] = useState(() => ({ name: '', subject: '', body: '', ...tpl }))
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const sample = (t) => t.replace(/\{name\}/gi, 'Ali').replace(/\{shop\}/gi, 'Ali General Store').replace(/\{city\}/gi, 'Lahore')
  const save = async (e) => {
    e.preventDefault(); setBusy(true)
    const row = { name: f.name.trim(), subject: f.subject.trim(), body: f.body.trim() }
    const { error } = f.id ? await supabase.from('outreach_templates').update(row).eq('id', f.id) : await supabase.from('outreach_templates').insert(row)
    setBusy(false)
    if (error) { notify(friendly(error.message), 'error'); return }
    notify('Template saved'); onDone(); onClose()
  }
  return (
    <Sheet title={f.id ? 'Edit template' : 'New template'} onClose={onClose}>
      <form className="adm-form" onSubmit={save}>
        <Field label="Template name" hint="Only you see this"><input type="text" required maxLength={80} value={f.name} onChange={set('name')} /></Field>
        <Field label="Subject"><input type="text" required maxLength={150} value={f.subject} onChange={set('subject')} /></Field>
        <Field label="Message" wide hint="You can use {name}, {shop} and {city}. The unsubscribe link is added at the bottom automatically.">
          <textarea rows={12} required value={f.body} onChange={set('body')} />
        </Field>
        {f.body && <div className="out-preview"><small>Preview for a shop called Ali General Store</small><b>{sample(f.subject)}</b><p>{sample(f.body)}</p></div>}
        <div className="adm-form-actions">
          <button type="button" className="btn btn-quiet" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save template'}</button>
        </div>
      </form>
    </Sheet>
  )
}

export default function Outreach() {
  const notify = useNotify()
  const { leads } = useBiz()
  const [tab, setTab] = useState('prospects')
  const [prospects, setProspects] = useState(null)
  const [templates, setTemplates] = useState([])
  const [log, setLog] = useState([])
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')
  const [sheet, setSheet] = useState(null) // { type: 'add' | 'template', value }
  // send tab
  const [tplId, setTplId] = useState('')
  const [audience, setAudience] = useState('new')
  const [qty, setQty] = useState(10)
  const [busy, setBusy] = useState('')
  const [result, setResult] = useState(null)
  const [armed, setArmed] = useState(false) // two-step send: first click arms it
  useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 4000); return () => clearTimeout(t) }, [armed])

  const load = useCallback(async () => {
    const [p, t, l] = await Promise.all([
      supabase.from('outreach_prospects').select('*').order('created_at', { ascending: false }),
      supabase.from('outreach_templates').select('*').order('created_at', { ascending: false }),
      supabase.from('outreach_log').select('id, created_at, status, error, template_id, prospect_id, outreach_prospects(email), outreach_templates(name)').order('created_at', { ascending: false }).limit(300),
    ])
    const err = p.error || t.error || l.error
    if (err) { notify(`Couldn't load Outreach: ${err.message}. Run the latest supabase/schema.sql (section 27).`, 'error'); setProspects([]); return }
    setProspects(p.data); setTemplates(t.data); setLog(l.data)
    setTplId((cur) => cur || t.data[0]?.id || '')
  }, [notify])
  useEffect(() => { load() }, [load])

  const existing = useMemo(() => new Set((prospects ?? []).map((p) => p.email)), [prospects])
  const count = (s) => (prospects ?? []).filter((p) => p.status === s).length
  const since = Date.now() - 24 * 3600 * 1000
  const usedToday = log.filter((l) => l.status !== 'failed' && new Date(l.created_at).getTime() > since).length
  const room = Math.max(0, DAILY_CAP - usedToday)

  const shown = (prospects ?? []).filter((p) => {
    if (filter !== 'all' && p.status !== filter) return false
    const s = q.trim().toLowerCase()
    return !s || [p.email, p.name, p.shop, p.city].some((v) => v?.toLowerCase().includes(s))
  })

  const setStatus = async (p, status) => {
    const { error } = await supabase.from('outreach_prospects').update({ status }).eq('id', p.id)
    if (error) { notify(friendly(error.message), 'error'); return }
    setProspects((all) => all.map((x) => (x.id === p.id ? { ...x, status } : x)))
  }
  const removeProspect = async (p) => {
    const { error } = await supabase.from('outreach_prospects').delete().eq('id', p.id)
    if (error) { notify(friendly(error.message), 'error'); return }
    setProspects((all) => all.filter((x) => x.id !== p.id)); notify('Removed from the list')
  }
  const removeTemplate = async (t) => {
    const { error } = await supabase.from('outreach_templates').delete().eq('id', t.id)
    if (error) { notify(friendly(error.message), 'error'); return }
    notify('Template deleted'); load()
  }

  // who can get the chosen template now: never someone who already got it, never unsubscribed / bounced
  const eligible = useMemo(() => {
    if (!tplId) return []
    const got = new Set(log.filter((l) => l.template_id === tplId && l.status !== 'failed').map((l) => l.prospect_id))
    const week = Date.now() - 7 * 24 * 3600 * 1000
    return (prospects ?? []).filter((p) => !got.has(p.id) && (audience === 'new' ? p.status === 'new' : p.status === 'sent' && p.last_sent_at && new Date(p.last_sent_at).getTime() <= week))
  }, [prospects, log, tplId, audience])
  const n = Math.max(0, Math.min(Number(qty) || 0, eligible.length, room))

  const sendTest = async () => {
    setBusy('test')
    const { data: u } = await supabase.auth.getUser()
    const { error } = await supabase.functions.invoke('send-outreach', { body: { template_id: tplId, test_to: u.user?.email } })
    setBusy('')
    if (error) { notify(await fnError(error), 'error'); return }
    notify(`Test email sent to ${u.user?.email}. Check your inbox.`)
  }
  const sendNow = async () => {
    setBusy('send'); setResult(null)
    let ids = eligible.slice(0, n).map((p) => p.id)
    const total = { sent: 0, failed: 0, skipped: 0, errors: [] }
    while (ids.length) {
      const { data, error } = await supabase.functions.invoke('send-outreach', { body: { template_id: tplId, prospect_ids: ids } })
      if (error) { total.errors.push(await fnError(error)); break }
      total.sent += data.sent; total.failed += data.failed; total.skipped += data.skipped; total.errors.push(...(data.errors ?? []))
      if (data.errors?.length || !data.left || data.remaining <= 0) break
      ids = ids.slice(ids.length - data.left)
    }
    setBusy(''); setResult(total); load()
    if (total.sent) notify(`${total.sent} email${total.sent === 1 ? '' : 's'} sent`)
  }

  const tabs = [['prospects', 'Prospects'], ['templates', 'Templates'], ['send', 'Send'], ['history', 'History']]
  return (
    <>
      <PageBar icon="mail" title="Outreach" sub={`${prospects?.length ?? 0} prospects · ${count('new')} not emailed yet · ${usedToday} of ${DAILY_CAP} sent in the last 24 hours`}>
        <button className="btn btn-primary btn-sm" onClick={() => setSheet({ type: 'add' })}><Icon name="plus" size={14} /> Add prospects</button>
      </PageBar>

      <div className="adm-panel wide">
        <div className="adm-stats">
          <Stat icon="users" label="On the list" value={prospects?.length ?? 0} sub={`${count('new')} new`} />
          <Stat icon="mail" label="Emailed" value={(prospects ?? []).filter((p) => p.sent_count > 0).length} sub="people so far" />
          <Stat icon="check" label="Replied or interested" value={count('replied') + count('interested')} sub="mark them yourself" />
          <Stat icon="close" label="Unsubscribed or bounced" value={count('unsubscribed') + count('bounced')} sub="never emailed again" />
        </div>

        <div className="adm-chips out-tabs" role="tablist">
          {tabs.map(([id, label]) => <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>)}
        </div>

        {!prospects ? <div className="adm-skel short" /> : tab === 'prospects' && (
          <>
            <div className="adm-toolbar">
              <div className="adm-search"><Icon name="search" size={16} /><input type="search" placeholder="Search email, name, shop, city…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
              <div className="adm-chips" role="tablist">
                {['all', ...Object.keys(STATUS)].map((s) => <button key={s} role="tab" aria-selected={filter === s} className={filter === s ? 'on' : ''} onClick={() => setFilter(s)}>{s === 'all' ? 'All' : STATUS[s]} <em>{s === 'all' ? prospects.length : count(s)}</em></button>)}
              </div>
            </div>
            {!shown.length ? (
              <div className="adm-blank"><Icon name="mail" size={28} /><p>{prospects.length ? 'Nobody matches this filter.' : 'No prospects yet. Add shops you would like to email: paste their emails or choose a CSV file.'}</p></div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead><tr><th>Email</th><th>Shop</th><th>City</th><th>Status</th><th>Emailed</th><th className="adm-th-actions">Actions</th></tr></thead>
                  <tbody>
                    {shown.map((p) => (
                      <tr key={p.id}>
                        <td data-label="Email" className="lead-cell"><b>{p.email}</b>{p.name && <small> {p.name}</small>}</td>
                        <td data-label="Shop">{p.shop ?? '–'}</td>
                        <td data-label="City">{p.city ?? '–'}</td>
                        <td data-label="Status">
                          <select className="out-status" value={p.status} disabled={p.status === 'unsubscribed'} onChange={(e) => setStatus(p, e.target.value)} aria-label={`Status of ${p.email}`}>
                            {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                          </select>
                        </td>
                        <td data-label="Emailed">{p.sent_count ? `${p.sent_count}× · ${timeAgo(p.last_sent_at)}` : '–'}</td>
                        <td className="adm-td-actions">{!p.sent_count && <ConfirmButton onConfirm={() => removeProspect(p)} confirmText="Sure? Remove">Remove</ConfirmButton>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <TableFoot count={shown.length} noun="prospects" />
              </div>
            )}
          </>
        )}

        {prospects && tab === 'templates' && (
          <>
            <div className="out-row-actions">
              <button className="btn btn-primary btn-sm" onClick={() => setSheet({ type: 'template', value: {} })}><Icon name="plus" size={14} /> New template</button>
              {!templates.length && <button className="btn btn-outline btn-sm" onClick={() => setSheet({ type: 'template', value: STARTER })}>Start from an example</button>}
            </div>
            {!templates.length ? (
              <div className="adm-blank"><Icon name="mail" size={28} /><p>No templates yet. A template is the email you send: a subject and a short message.</p></div>
            ) : (
              <ul className="out-templates">
                {templates.map((t) => (
                  <li key={t.id} className="adm-block">
                    <div className="adm-block-head"><h2>{t.name}</h2>
                      <span><button className="btn btn-quiet btn-sm" onClick={() => setSheet({ type: 'template', value: t })}>Edit</button><ConfirmButton onConfirm={() => removeTemplate(t)} confirmText="Sure? Delete">Delete</ConfirmButton></span>
                    </div>
                    <p className="out-subject"><b>{t.subject}</b></p>
                    <p className="out-body">{t.body}</p>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {prospects && tab === 'send' && (
          <section className="adm-block out-send">
            {!templates.length ? <p className="adm-muted">Make a template first (Templates tab), then come back here.</p> : (
              <>
                <div className="adm-grid">
                  <Field label="Template"><select value={tplId} onChange={(e) => { setTplId(e.target.value); setResult(null) }}>{templates.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></Field>
                  <Field label="Who gets it">
                    <select value={audience} onChange={(e) => { setAudience(e.target.value); setResult(null) }}>
                      <option value="new">People never emailed before</option>
                      <option value="followup">Emailed 7+ days ago, no reply (follow-up)</option>
                    </select>
                  </Field>
                  <Field label="How many now" hint={`${eligible.length} can get this template. ${room} left in today's limit of ${DAILY_CAP}.`}>
                    <input type="number" min={1} max={Math.max(1, Math.min(eligible.length, room))} value={qty} onChange={(e) => setQty(e.target.value)} />
                  </Field>
                </div>
                <p className="adm-hint">Emails go out from your ZAP address, 15 at a time. Each one has your template, an unsubscribe link, and replies come to your inbox. Nobody gets the same template twice. Send a test to yourself first.</p>
                <div className="out-row-actions">
                  <button className="btn btn-outline btn-sm" onClick={sendTest} disabled={!!busy || !tplId}>{busy === 'test' ? 'Sending test…' : 'Send a test to me'}</button>
                  <button className={`btn btn-sm ${armed ? 'adm-danger' : 'btn-primary'}`} disabled={!!busy || !n || !tplId} onClick={() => (armed ? (setArmed(false), sendNow()) : setArmed(true))}>
                    <Icon name="mail" size={14} /> {busy === 'send' ? 'Sending…' : armed ? `Sure? Send ${n} email${n === 1 ? '' : 's'} now` : `Send ${n} email${n === 1 ? '' : 's'}`}
                  </button>
                </div>
                {result && (
                  <div className={`out-result ${result.failed || result.errors.length ? 'bad' : 'good'}`} role="status">
                    <b>{result.sent} sent</b>{result.failed > 0 && <> · {result.failed} failed</>}{result.skipped > 0 && <> · {result.skipped} skipped</>}
                    {result.errors.map((e, i) => <p key={i}>{e}</p>)}
                  </div>
                )}
              </>
            )}
          </section>
        )}

        {prospects && tab === 'history' && (
          !log.length ? <div className="adm-blank"><Icon name="mail" size={28} /><p>Nothing sent yet.</p></div> : (
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead><tr><th>When</th><th>To</th><th>Template</th><th>Result</th></tr></thead>
                <tbody>
                  {log.map((l) => (
                    <tr key={l.id}>
                      <td data-label="When">{timeAgo(l.created_at)}</td>
                      <td data-label="To">{l.outreach_prospects?.email}</td>
                      <td data-label="Template">{l.outreach_templates?.name ?? '–'}</td>
                      <td data-label="Result"><span className={`adm-bill ${l.status === 'sent' ? 'paid' : l.status === 'failed' ? 'late' : 'open'}`} title={l.error ?? ''}>{l.status === 'sent' ? 'Sent' : l.status === 'failed' ? 'Failed' : 'Sending'}</span>{l.error && <small className="out-err"> {l.error}</small>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <TableFoot count={log.length} noun="emails" />
            </div>
          )
        )}
      </div>

      {sheet?.type === 'add' && <AddSheet existing={existing} leads={leads} onClose={() => setSheet(null)} onDone={load} />}
      {sheet?.type === 'template' && <TemplateSheet tpl={sheet.value} onClose={() => setSheet(null)} onDone={load} />}
    </>
  )
}
