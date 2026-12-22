import { useCallback, useEffect, useMemo, useState } from 'react'
import Icon from '../components/Icons.jsx'
import { rs, supabase, timeAgo } from '../admin/biz.js'
import { fill } from './ownerData.js'

// Two owner screens for chains (Brand plan), used by PhoneConsole (Me) and OwnerConsole (computer):
//   ChainMenu: one menu for all branches (desktop repo cloud/0017: my_chain_menu, my_chain_save, my_chain_from_branch).
//              Each branch's main PC brings the changes in at its next sync and applies name, category, price and on/off.
//   ApiKeys:   keys for other software (supabase/schema.sql §32: my_api_keys, my_api_key_create, my_api_key_revoke) and
//              the short developer help (docs/API.md). The key is shown once.
// Texts: account.owner.app.chain and .api in landing-content.json. Styles: the phone app's pa-* classes (admin/admin.css).

function Sheet({ title, onClose, children }) {
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onClose])
  return (
    <div className="own-sheet" onClick={onClose}>
      <div className="own-sheet-card" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <span className="own-sheet-grab" />
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  )
}

function useLoad(name, on) {
  const [res, setRes] = useState(null)
  const load = useCallback(() => (on ? supabase.rpc(name).then(({ data, error }) => setRes(error ? { error: error.message } : { data })) : Promise.resolve()), [name, on])
  useEffect(() => { load() }, [load])
  return [res, load]
}

const money = (v) => String(v ?? '').replace(/[^0-9.]/g, '')
const blank = { id: null, name: '', category: '', kind: 'menu', price: '', taxRate: '', barcode: '', available: true, active: true }

export function ChainMenu({ a, online, branches }) {
  const c = a.chain
  const [res, reload] = useLoad('my_chain_menu', online)
  const [form, setForm] = useState(null)        // the item being added or changed
  const [copying, setCopying] = useState(false) // the "Start from a branch" sheet
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const [q, setQ] = useState('')
  const menu = res?.data
  const items = menu?.items ?? []
  const cats = useMemo(() => [...new Set(items.map((x) => x.category).filter(Boolean))].sort(), [items])
  const shown = items.filter((x) => !q || `${x.name} ${x.category ?? ''} ${x.barcode ?? ''}`.toLowerCase().includes(q.toLowerCase()))

  const save = async (patch) => {
    setBusy(true); setMsg('')
    const item = { ...form, ...patch }
    const { error } = await supabase.rpc('my_chain_save', { p_item: {
      id: item.id ?? undefined, name: item.name.trim(), category: item.category.trim(), kind: item.kind,
      price: Number(item.price || 0), taxRate: item.taxRate === '' ? undefined : Number(item.taxRate), barcode: item.barcode.trim(),
      available: item.available, active: item.active } })
    setBusy(false)
    if (error) { setMsg(`${c.notSaved} ${error.message}`); return }
    setForm(null); setMsg(c.saved); reload()
  }
  const copyFrom = async (branchId) => {
    setBusy(true); setMsg('')
    const { data, error } = await supabase.rpc('my_chain_from_branch', { p_branch: branchId })
    setBusy(false); setCopying(false)
    setMsg(error ? `${c.notSaved} ${error.message}` : fill(c.copied, { n: data.added, skipped: data.skipped }))
    reload()
  }

  if (!online) return <p className="pa-note">{a.needsNet}</p>
  if (!res) return <div className="pa-wait"><i /><i /></div>
  if (res.error) return <p className="pa-note">{c.cantLoad}</p>
  return (
    <>
      <p className="pa-note">{c.intro}</p>
      <div className="pa-actions">
        <button className="pa-action blue" onClick={() => { setMsg(''); setForm({ ...blank }) }}><Icon name="plus" size={18} /> {c.add}</button>
        <button className="pa-action blue" onClick={() => { setMsg(''); setCopying(true) }}><Icon name="layers" size={18} /> {c.fromBranch}</button>
      </div>
      {msg && <p className="pa-note" role="status">{msg}</p>}

      <h3 className="pa-group-h">{c.branchesHead}</h3>
      <div className="pa-card pa-list">{(menu.branches ?? []).map((b) => (
        <div key={b.id}>
          <div className="pa-shift">
            <span><b>{b.name}</b><small>{b.seenAt ? fill(c.checked, { ago: timeAgo(b.seenAt) }) : c.neverChecked}</small></span>
            {b.upToDate ? <span className="pa-chip ok">{c.upToDate}</span> : <span className="pa-chip low">{c.waiting}</span>}
          </div>
          {(b.problems ?? []).map((p) => (
            <p key={p.id} className="pa-note">{fill(c.problem, { name: p.name, reason: p.message })}</p>
          ))}
        </div>
      ))}</div>

      <div className="pa-h-row"><h3 className="pa-h">{fill(c.itemsHead, { n: items.filter((x) => x.active).length })}</h3></div>
      {items.length > 8 && <label className="pa-search"><Icon name="search" size={18} /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.search} /></label>}
      {items.length === 0 ? (
        <div className="pa-empty"><Icon name="layers" size={44} /><b>{c.emptyTitle}</b><p>{c.emptyText}</p></div>
      ) : (
        <div className="pa-card pa-list">{shown.map((x) => (
          <button key={x.id} className="pa-shift" onClick={() => { setMsg(''); setForm({ ...blank, ...x, category: x.category ?? '', barcode: x.barcode ?? '', price: String(x.price), taxRate: String(x.taxRate ?? '') }) }}>
            <span><b>{x.name}</b><small>{[x.category, x.kind === 'menu' ? c.dish : c.product].filter(Boolean).join(' · ')}</small></span>
            {!x.active ? <span className="pa-chip">{c.removed}</span> : !x.available ? <span className="pa-chip out">{c.offMenu}</span> : <span className="pa-chip ok">{rs(x.price)}</span>}
          </button>
        ))}</div>
      )}

      {form && (
        <Sheet title={form.id ? c.editTitle : c.addTitle} onClose={() => setForm(null)}>
          <form className="pa-form" onSubmit={(e) => { e.preventDefault(); save(form.id && !form.active ? { active: true } : {}) }}>
            <label><span>{c.name}</span><input required maxLength={120} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
            <label><span>{c.category}</span><input list="chain-cats" maxLength={60} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder={c.categoryHint} /></label>
            <datalist id="chain-cats">{cats.map((x) => <option key={x} value={x} />)}</datalist>
            <label><span>{c.kind}</span>
              <select value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })}>
                <option value="menu">{c.dishLong}</option>
                <option value="product">{c.productLong}</option>
              </select></label>
            <label><span>{c.price}</span><input required inputMode="decimal" value={form.price} onChange={(e) => setForm({ ...form, price: money(e.target.value) })} placeholder="0" /></label>
            <label><span>{c.tax}</span><input inputMode="decimal" value={form.taxRate} onChange={(e) => setForm({ ...form, taxRate: money(e.target.value) })} placeholder="0" /></label>
            <label><span>{c.barcode}</span><input maxLength={64} value={form.barcode} onChange={(e) => setForm({ ...form, barcode: e.target.value })} /></label>
            <label className="pa-check"><input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} /> <span>{c.available}</span></label>
            <p className="pa-sheet-p">{c.formHelp}</p>
            <button className="btn btn-primary btn-block" disabled={busy || !form.name.trim() || form.price === ''}>{form.id && !form.active ? c.putBack : c.save}</button>
            {form.id && form.active && <button type="button" className="btn btn-outline btn-block" disabled={busy} onClick={() => save({ active: false })}>{c.remove}</button>}
          </form>
          {form.id && !form.active && <p className="pa-sheet-p">{c.removedHelp}</p>}
          {msg && <p className="pa-sheet-p" role="status">{msg}</p>}
        </Sheet>
      )}
      {copying && (
        <Sheet title={c.fromBranch} onClose={() => setCopying(false)}>
          <p className="pa-sheet-p">{c.fromBranchHelp}</p>
          <div className="pa-card pa-list">{branches.map((b) => (
            <button key={b.id} className="pa-shift" disabled={busy} onClick={() => copyFrom(b.id)}>
              <span><b>{b.name}</b><small>{b.code}</small></span><Icon name="chevD" size={16} />
            </button>
          ))}</div>
        </Sheet>
      )}
    </>
  )
}

const API_BASE = `${import.meta.env.VITE_SUPABASE_URL ?? ''}/functions/v1/api/v1/`

export function ApiKeys({ a, online }) {
  const k = a.api
  const [res, reload] = useLoad('my_api_keys', online)
  const [making, setMaking] = useState(null)   // { name } while the Make a key sheet is up; { key } once made
  const [ending, setEnding] = useState(null)   // the key about to be switched off
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [copied, setCopied] = useState('')
  const copy = async (text, what) => { try { await navigator.clipboard.writeText(text); setCopied(what); setTimeout(() => setCopied(''), 1800) } catch { /* the text is on screen */ } }

  const make = async () => {
    setBusy(true); setErr('')
    const { data, error } = await supabase.rpc('my_api_key_create', { p_name: making.name.trim() })
    setBusy(false)
    if (error) { setErr(error.message); return }
    setMaking({ key: data.key }); reload()
  }
  const end = async () => {
    setBusy(true); setErr('')
    const { error } = await supabase.rpc('my_api_key_revoke', { p_id: ending.id })
    setBusy(false)
    if (error) { setErr(error.message); return }
    setEnding(null); reload()
  }

  if (!online) return <p className="pa-note">{a.needsNet}</p>
  if (!res) return <div className="pa-wait"><i /><i /></div>
  if (res.error) return <p className="pa-note">{k.cantLoad}</p>
  const keys = res.data ?? []
  return (
    <>
      <p className="pa-note">{k.intro}</p>
      <div className="pa-actions">
        <button className="pa-action blue" onClick={() => { setErr(''); setMaking({ name: '' }) }}><Icon name="plus" size={18} /> {k.make}</button>
      </div>
      {keys.length === 0 ? (
        <div className="pa-empty"><Icon name="key" size={44} /><b>{k.emptyTitle}</b><p>{k.emptyText}</p></div>
      ) : (
        <div className="pa-card pa-list">{keys.map((x) => (
          <div key={x.id} className="pa-shift">
            <span><b>{x.name}</b><small>{[fill(k.endsWith, { hint: x.hint }), x.lastUsedAt ? fill(k.used, { ago: timeAgo(x.lastUsedAt) }) : k.neverUsed].join(' · ')}</small></span>
            {x.active ? <button className="pa-link" onClick={() => { setErr(''); setEnding(x) }}>{k.switchOff}</button> : <span className="pa-chip">{k.off}</span>}
          </div>
        ))}</div>
      )}

      <h3 className="pa-group-h">{k.helpHead}</h3>
      <div className="pa-card pa-help">
        <p className="pa-sheet-p">{k.helpText}</p>
        <p className="pa-sheet-p"><b>{k.address}</b><br /><code>{API_BASE}</code>
          {' '}<button className="pa-link" onClick={() => copy(API_BASE, 'base')}>{copied === 'base' ? a.copied : k.copy}</button></p>
        <p className="pa-sheet-p"><b>{k.header}</b><br /><code>X-Zap-Key: zap_…</code></p>
        <ul className="pa-sheet-p">{(k.calls ?? []).map((x) => <li key={x.path}><code>GET {x.path}</code>: {x.what}</li>)}</ul>
        <p className="pa-sheet-p">{k.limits}</p>
      </div>

      {making && (
        <Sheet title={making.key ? k.madeTitle : k.makeTitle} onClose={() => setMaking(null)}>
          {making.key ? (
            <>
              <p className="pa-sheet-p">{k.madeHelp}</p>
              <p className="pa-sheet-p"><code className="pa-key">{making.key}</code></p>
              <button className="btn btn-primary btn-block" onClick={() => copy(making.key, 'key')}>{copied === 'key' ? a.copied : k.copyKey}</button>
              <button className="btn btn-outline btn-block" onClick={() => setMaking(null)}>{a.close}</button>
            </>
          ) : (
            <form className="pa-form" onSubmit={(e) => { e.preventDefault(); make() }}>
              <label><span>{k.name}</span><input required maxLength={60} value={making.name} onChange={(e) => setMaking({ name: e.target.value })} placeholder={k.nameHint} /></label>
              <p className="pa-sheet-p">{k.makeHelp}</p>
              {err && <p className="pa-sheet-p" role="status">{err}</p>}
              <button className="btn btn-primary btn-block" disabled={busy || !making.name.trim()}>{k.make}</button>
            </form>
          )}
        </Sheet>
      )}
      {ending && (
        <Sheet title={fill(k.offTitle, { name: ending.name })} onClose={() => setEnding(null)}>
          <p className="pa-sheet-p">{k.offHelp}</p>
          {err && <p className="pa-sheet-p" role="status">{err}</p>}
          <button className="btn btn-primary btn-block" disabled={busy} onClick={end}>{k.switchOff}</button>
          <button className="btn btn-outline btn-block" onClick={() => setEnding(null)}>{a.close}</button>
        </Sheet>
      )}
    </>
  )
}
