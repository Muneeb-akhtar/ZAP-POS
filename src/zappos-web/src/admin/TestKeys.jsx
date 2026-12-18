import { useEffect, useMemo, useState } from 'react'
import Icon from '../components/Icons.jsx'
import { dateFmt, supabase, timeAgo, useBiz } from './biz.js'
import { fmtCode, keyState } from './PlanCodes.jsx'
import { Card, ConfirmButton, Field, PageBar, Sheet, useNotify, TableFoot } from './ui.jsx'

// Test keys (ZAP POS 1.9.195): the developer's own licence keys, for testing ZAP POS with every feature. A test key runs
// the full software with 50 PCs and no end, and none of a demo key's limits. ZAP POS shows "Test key" on every PC, prints
// TEST on receipts and has Settings › Test key with the delete-everything button. Clients never get one: a client's key
// never shows any of that. Made by the edge function make-plan-code (test: true); listed apart from the clients' keys.
export default function TestKeys({ onNew }) {
  const { leads } = useBiz()
  const notify = useNotify()
  const [keys, setKeys] = useState(null)
  const byLead = useMemo(() => Object.fromEntries(leads.map((l) => [l.id, l])), [leads])

  const load = () => supabase.from('plan_codes').select('*').eq('test', true).order('created_at', { ascending: false }).then(({ data, error }) => {
    if (error) notify(error.message, 'error'); else setKeys(data ?? [])
  })
  useEffect(() => { load() }, [])
  useEffect(() => { const again = () => load(); window.addEventListener('zap:keys-changed', again); return () => window.removeEventListener('zap:keys-changed', again) }, [])

  const copy = async (code) => { try { await navigator.clipboard.writeText(code); notify('Code copied') } catch { notify('Select the code and copy it by hand.', 'error') } }
  const revoke = async (k) => {
    const { error } = await supabase.from('plan_codes').update({ status: 'revoked', changed_at: new Date().toISOString() }).eq('id', k.id)
    if (error) notify(error.message, 'error'); else { notify('Test key revoked. That test shop locks when its main PC is next online.'); load() }
  }
  const shown = keys ?? []

  return (
    <>
      <PageBar icon="key" title="Test keys" sub="Your own keys for testing ZAP POS with every feature. Never for clients.">
        <button className="btn btn-primary btn-sm" onClick={onNew}><Icon name="plus" size={14} /> New test key</button>
      </PageBar>
      <Card>
        <p className="adm-hint">A test key opens the full software: every feature, 50 PCs, no end date and no demo limits. ZAP POS shows "Test key" on every PC, prints TEST on receipts, and Settings › Test key has the button that deletes everything and starts fresh. Use FBR's sandbox in that shop's FBR settings.</p>
        {!keys ? <p className="adm-hint">Loading…</p> : !shown.length ? (
          <div className="adm-blank"><Icon name="key" size={28} /><p>No test keys yet. Press New test key to make one for your own account.</p></div>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead><tr><th>Account</th><th>Shop code</th><th>Made</th><th>Status</th><th /></tr></thead>
              <tbody>
                {shown.map((k) => {
                  const lead = byLead[k.lead_id]
                  const s = keyState(k)
                  return (
                    <tr key={k.id} className={s.id === 'replaced' ? 'adm-row-faded' : ''}>
                      <td className="lead-cell"><b>{lead?.shop || lead?.name || 'Account'}</b>{lead?.email && <small>{lead.email}</small>}{k.short_code && <small className="adm-short">{fmtCode(k.short_code)}</small>}</td>
                      <td data-label="Shop code">{k.branch_code}</td>
                      <td data-label="Made">{dateFmt(k.created_at.slice(0, 10))}<small>{timeAgo(k.created_at)}</small></td>
                      <td data-label="Status"><span className={`adm-key ${s.id}`}>{s.text}</span></td>
                      <td className="adm-td-actions">
                        {s.id === 'active' && <button className="btn btn-quiet btn-sm" onClick={() => copy(fmtCode(k.short_code) ?? k.code)}><Icon name="check" size={14} /> Copy code</button>}
                        {s.id === 'active' && <ConfirmButton onConfirm={() => revoke(k)} confirmText="Sure? Revoke">Revoke</ConfirmButton>}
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
    </>
  )
}

// New test key: goes on the account you sign in with in ZAP POS setup (setup only accepts a key made for the signed-in
// account), with a shop code of your own (never a client's: the edge function and the database refuse one).
export function TestKeySheet({ onClose }) {
  const { leads } = useBiz()
  const notify = useNotify()
  // accounts that can sign in to ZAP POS first (setup needs the key's account), then the rest
  const people = useMemo(() => [...leads].sort((a, b) => (b.user_id ? 1 : 0) - (a.user_id ? 1 : 0) || (a.shop || a.name).localeCompare(b.shop || b.name)), [leads])
  const [lead, setLead] = useState('')
  const [branch, setBranch] = useState('ZTEST')
  const [busy, setBusy] = useState(false)
  const [made, setMade] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    if (!lead) { notify('Choose your account.', 'error'); return }
    setBusy(true)
    const { data, error } = await supabase.functions.invoke('make-plan-code', { body: { lead_id: lead, branch_code: branch, test: true } })
    setBusy(false)
    if (error) { let msg = error.message; try { msg = (await error.context.json()).error ?? msg } catch { /* not JSON */ } notify(msg, 'error'); return }
    setMade(data)
    window.dispatchEvent(new Event('zap:keys-changed'))
    notify('Test key made.')
  }
  const copy = async () => { try { await navigator.clipboard.writeText(fmtCode(made.short_code) ?? made.code); notify('Code copied') } catch { notify('Select the code and copy it by hand.', 'error') } }

  return (
    <Sheet title={made ? 'Test key ready' : 'New test key'} onClose={onClose}>
      {made ? (
        <div className="adm-form">
          <p className="adm-hint">Test key for shop <b>{made.branch_code}</b>: every feature, 50 PCs, no end. Type this code in ZAP POS setup (signed in with the same account) or in Settings › Plan. It needs ZAP POS 1.9.195 or newer.</p>
          <input className="adm-plancode adm-plancode-short" readOnly value={fmtCode(made.short_code) ?? made.code} onFocus={(e) => e.target.select()} />
          <div className="adm-form-actions">
            <button type="button" className="btn btn-quiet btn-sm" onClick={onClose}>Done</button>
            <button type="button" className="btn btn-primary btn-sm" onClick={copy}>Copy code</button>
          </div>
        </div>
      ) : (
        <form className="adm-form" onSubmit={submit}>
          <div className="adm-grid">
            <Field label="Your account" wide hint="The account you sign in with in ZAP POS setup. Never a client's.">
              <select required value={lead} onChange={(e) => setLead(e.target.value)}>
                <option value="" disabled>Choose your account…</option>
                {people.map((l) => <option key={l.id} value={l.id}>{l.shop || l.name}{l.email ? ` · ${l.email}` : ''}{l.user_id ? '' : ' (no login yet)'}</option>)}
              </select>
            </Field>
            <Field label="Shop code" hint="2 to 6 letters or digits of your own, not a client's.">
              <input type="text" required minLength={2} maxLength={6} pattern="[A-Z0-9]{2,6}" value={branch} onChange={(e) => setBranch(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} placeholder="ZTEST" />
            </Field>
          </div>
          <p className="adm-keyline">Every feature · 50 PCs · no end date · the delete-everything button in Settings › Test key.</p>
          <div className="adm-form-actions">
            <button type="button" className="btn btn-quiet btn-sm" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary btn-sm" disabled={busy}>{busy ? 'Making…' : 'Make test key'}</button>
          </div>
        </form>
      )}
    </Sheet>
  )
}
