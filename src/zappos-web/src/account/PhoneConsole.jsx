import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Icon, { Logo } from '../components/Icons.jsx'
import { ThemeToggle } from '../components/Sections.jsx'
import { dateFmt, rs, supabase, timeAgo } from '../admin/biz.js'
import BarcodeScan from './BarcodeScan.jsx'
import { ApiKeys, ChainMenu } from './ChainTools.jsx'
import InstallHint from './InstallHint.jsx'
import { addDays, clock, displayName, fill, greet, helloName, isOnline, pkDay, qty } from './ownerData.js'

// The owner app on a phone (and when installed on the home screen). Card layout with five tabs at the bottom:
// Home (the day at a glance), Branches, Sales (every bill, by dates), Stock, Me (shifts, transfers, support, plan, log out).
// A branch picker under the title narrows Home, Sales and Stock to one branch.
// Data: my_branches / my_transfers come from OwnerConsole (kept on the phone for offline use); this screen also asks for
// my_sales, my_shifts, my_support and my_licence (supabase/schema.sql §24), which need internet.
// Texts: account.owner.app in landing-content.json. Styles: "Owner app on a phone" block at the end of admin/admin.css.

const TABS = [['all', 'home'], ['branches', 'server'], ['sales', 'receipt'], ['stock', 'box'], ['me', 'user']]
const TYPES = [null, 'standard', 'weighted', 'variant']   // product filter pills (a.types)
const SUBS = ['plan', 'shifts', 'transfers', 'support', 'customers', 'suppliers', 'purchases', 'categories', 'chainmenu', 'apikeys']   // screens opened from Me, with a back button
const pkDate = (iso) => (iso ? new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Asia/Karachi' }) : '')
const dayTitle = (day) => new Date(`${day}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })

// One RPC whose answer depends on some arguments; `key` changes when they do. Returns [data, reload].
function useRpc(name, args, key, on = true) {
  const [res, setRes] = useState(null)
  const load = useCallback(() => (on ? supabase.rpc(name, args).then(({ data, error }) => setRes(error ? { error: true } : { data })) : Promise.resolve()),
    [name, key, on])   // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { setRes(null); load() }, [load])
  return [res, load]
}

// A photo taken or picked on the phone, made small before it is sent (the main PC keeps photos under 400 KB):
// at most 900 px on its longest side, as JPEG, lowering the quality until it fits. Resolves to base64 without the data: prefix.
async function shrinkPhoto(file) {
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = url })
    const scale = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight))
    const c = document.createElement('canvas')
    c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale)
    const g = c.getContext('2d')
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height)   // a transparent PNG gets a white background, not black
    g.drawImage(img, 0, 0, c.width, c.height)
    for (const q of [0.82, 0.7, 0.55, 0.4]) {
      const data = c.toDataURL('image/jpeg', q).split(',')[1]
      if (data.length <= 520000) return data
    }
    return null
  } finally { URL.revokeObjectURL(url) }
}

function PhotoPick({ label, value, onPick, busyText }) {
  const [busy, setBusy] = useState(false)
  return (
    <label className="pa-photo">
      {value ? <img src={`data:image/jpeg;base64,${value}`} alt="" /> : <Icon name="camera" size={22} />}
      <span>{busy ? busyText : label}</span>
      <input type="file" accept="image/*" onChange={async (e) => {
        const f = e.target.files?.[0]; e.target.value = ''
        if (!f) return
        setBusy(true)
        try { onPick(await shrinkPhoto(f)) } catch { onPick(null) } finally { setBusy(false) }
      }} />
    </label>
  )
}

function Empty({ icon, title, text }) {
  return <div className="pa-empty"><Icon name={icon} size={44} /><b>{title}</b><p>{text}</p></div>
}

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

// Pull down at the top to load fresh figures (an installed iPhone app has no browser refresh).
function usePull(refresh) {
  const [pull, setPull] = useState(0)
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    let y0 = null, d = 0
    const start = (e) => { y0 = window.scrollY <= 0 && !busy && !document.querySelector('.own-sheet') ? e.touches[0].clientY : null }
    const move = (e) => { if (y0 === null) return; d = Math.max(0, Math.min(110, (e.touches[0].clientY - y0) * 0.5)); setPull(d) }
    const end = async () => {
      if (y0 === null) return
      y0 = null
      if (d >= 64) { setBusy(true); setPull(56); await refresh().catch(() => {}); setBusy(false) }
      setPull(0); d = 0
    }
    window.addEventListener('touchstart', start, { passive: true })
    window.addEventListener('touchmove', move, { passive: true })
    window.addEventListener('touchend', end)
    return () => { window.removeEventListener('touchstart', start); window.removeEventListener('touchmove', move); window.removeEventListener('touchend', end) }
  }, [refresh, busy])
  return { pull, busy }
}

function Row({ icon, tone, label, value, onClick, href, danger }) {
  const inner = <><i className={`pa-ico ${tone ?? ''}`}><Icon name={icon} size={17} /></i><span>{label}</span>{value != null && <em>{value}</em>}{(onClick || href) && <Icon name="chevD" size={16} className="pa-chev" />}</>
  return href
    ? <a className={`pa-row${danger ? ' danger' : ''}`} href={href}>{inner}</a>
    : <button className={`pa-row${danger ? ' danger' : ''}`} onClick={onClick}>{inner}</button>
}

export default function PhoneConsole({ acc, o, t, links, data, transfers, loadedAt, offline, refresh, view, go, children }) {
  const a = o.app
  const branches = data?.branches ?? []
  const branch = branches.find((b) => b.id === view)
  const partyId = view.startsWith('party:') ? view.slice(6) : null   // a customer's or supplier's ledger
  const sub = SUBS.includes(view) ? view : partyId ? 'ledger' : null
  const tab = branch ? 'branches' : sub ? 'me' : TABS.some(([id]) => id === view) ? view : 'all'
  const [pick, setPick] = useState(null)   // branch id the figures are narrowed to, null = all
  const [picker, setPicker] = useState(false)
  const [openForm, setOpenForm] = useState(null)    // { branchId, code, cash } while the Open shift sheet is up
  const [closeForm, setCloseForm] = useState(null)  // { shift, cash } while the Close shift sheet is up
  const [editForm, setEditForm] = useState(null)  // { x (the product row), branchId, price, change, reason, note } while the Edit product sheet is up
  const [prodForm, setProdForm] = useState(null)  // { branchId, name, category, price, cost, barcode, stock } while the Add product sheet is up
  const [scanning, setScanning] = useState(false)  // the camera is open to read the product's barcode
  const barcodeBox = useRef(null)
  const [catForm, setCatForm] = useState(null)    // { branchId, name, parent, forProduct, sub } while the New category / sub-category sheet is up
  const [newCats, setNewCats] = useState([])      // categories added from this phone, shown until the main PC's next sync lists them
  const [cmd, setCmd] = useState(null)              // the command just sent: { id, status, result, error }
  const [prodQ, setProdQ] = useState('')
  const [prodQd, setProdQd] = useState('')          // the search, a moment after typing stops
  const [prodType, setProdType] = useState(0)
  const [prodStock, setProdStock] = useState(null)
  const [partyQ, setPartyQ] = useState('')
  const [buyAll, setBuyAll] = useState(false)
  const [buy, setBuy] = useState(null)              // a purchase open in its sheet
  const [salesAll, setSalesAll] = useState(false)
  const [range, setRange] = useState(0)    // index into a.ranges: Today, Week, Month, All, Pick dates
  const today = pkDay()
  const [custom, setCustom] = useState({ from: addDays(today, -6), to: today })
  const [bill, setBill] = useState(null)
  useEffect(() => { const t = setTimeout(() => setProdQd(prodQ.trim()), 350); return () => clearTimeout(t) }, [prodQ])
  const [copied, setCopied] = useState(false)
  const picked = branches.find((b) => b.id === pick)
  const scope = picked ? [picked] : branches

  const from = [today, addDays(today, -6), `${today.slice(0, 8)}01`, null, custom.from][range]
  const to = range === 3 ? null : range === 4 ? custom.to : today
  const online = !offline
  const [sales, reloadSales] = useRpc('my_sales', { p_from: from, p_to: to, p_branch: pick, p_limit: 300 }, `${from}|${to}|${pick}`, online && tab === 'sales')
  const [recent, reloadRecent] = useRpc('my_sales', { p_from: today, p_to: today, p_branch: pick, p_limit: 5 }, `${today}|${pick}`, online && tab === 'all')
  const [allTime, reloadAllTime] = useRpc('my_sales', { p_from: null, p_to: null, p_branch: pick, p_limit: 1 }, `all|${pick}`, online && tab === 'all' && salesAll)
  const [shifts, reloadShifts] = useRpc('my_shifts', { p_days: 1, p_branch: pick }, `${pick}`, online)
  const [support, reloadSupport] = useRpc('my_support', { p_limit: 30 }, 'x', online)
  const [licence, reloadLicence] = useRpc('my_licence', {}, 'x', online && tab === 'me')
  const [products, reloadProducts] = useRpc('my_products', { p_branch: pick, p_q: prodQd || null, p_type: TYPES[prodType], p_stock: prodStock, p_limit: 200 },
    `${pick}|${prodQd}|${prodType}|${prodStock}`, online && (tab === 'stock' || tab === 'all'))
  const [saleForm, setSaleForm] = useState(null)   // a sale being billed from the phone: { branchId, code, lines, method, discount }
  const [saleQ, setSaleQ] = useState('')
  const [saleQd, setSaleQd] = useState('')
  useEffect(() => { const t = setTimeout(() => setSaleQd(saleQ.trim()), 350); return () => clearTimeout(t) }, [saleQ])
  const [saleRes] = useRpc('my_products', { p_branch: saleForm?.branchId ?? null, p_q: saleQd || null, p_type: null, p_stock: null, p_limit: 8 }, `sale|${saleForm?.branchId}|${saleQd}`, online && !!saleForm && saleQd.length > 0)
  const [buyOpen, setBuyOpen] = useState(false)   // the Buying list sheet on the Stock tab
  const [lowRes] = useRpc('my_products', { p_branch: pick, p_q: null, p_type: null, p_stock: 'low', p_limit: 500 }, `buy-low|${pick}`, online && buyOpen)
  const [outRes] = useRpc('my_products', { p_branch: pick, p_q: null, p_type: null, p_stock: 'out', p_limit: 500 }, `buy-out|${pick}`, online && buyOpen)
  const partyKind = sub === 'suppliers' ? 'supplier' : 'customer'
  const [parties, reloadParties] = useRpc('my_parties', { p_kind: partyKind, p_q: partyQ.trim() || null, p_limit: 300 }, `${partyKind}|${partyQ.trim()}`, online && (sub === 'customers' || sub === 'suppliers'))
  const [ledger, reloadLedger] = useRpc('my_ledger', { p_party: partyId, p_limit: 200 }, `${partyId}`, online && !!partyId)
  const monthStart = `${today.slice(0, 8)}01`
  const [purchases, reloadPurchases] = useRpc('my_purchases', { p_from: buyAll ? null : monthStart, p_to: null, p_branch: pick, p_limit: 200 }, `${buyAll}|${pick}`, online && sub === 'purchases')
  const [categories, reloadCategories] = useRpc('my_categories', { p_branch: pick }, `${pick}`, online && sub === 'categories')
  // one branch's categories with their ids, for the Add product and New category forms (ids belong to that branch's main PC)
  const catBranch = catForm?.branchId ?? prodForm?.branchId ?? null
  const [branchCats] = useRpc('my_branch_categories', { p_branch: catBranch }, `${catBranch}`, online && !!catBranch)
  const catOptions = (bid) => {
    const list = [...(branchCats?.data ?? [])]
    for (const c of newCats) if (c.branchId === bid && !list.some((x) => x.id === c.id)) list.push(c)
    const byId = Object.fromEntries(list.map((c) => [c.id, c]))
    return list.map((c) => ({ id: c.id, parentId: c.parentId, label: c.parentId && byId[c.parentId] ? `${byId[c.parentId].name} › ${c.name}` : c.name }))
      .sort((p, q) => p.label.localeCompare(q.label))
  }

  // A command to a branch's main PC (open or close a shift). The main PC picks it up at its next sync (within about 30 s),
  // so the sheet watches its status for up to 2 minutes, then refreshes the drawers.
  const send = async (kind, branchId, payload) => {
    setCmd({ status: 'sending' })
    const { data: id, error } = await supabase.rpc('my_command', { p_branch: branchId, p_kind: kind, p_payload: payload })
    if (error) { setCmd({ status: 'error', error: error.message }); return }
    setCmd({ id, status: 'waiting' })
    const started = Date.now()
    const poll = async () => {
      const { data: list } = await supabase.rpc('my_commands', { p_limit: 10 })
      const c = (list ?? []).find((x) => x.id === id)
      if (c && c.status !== 'waiting') { setCmd({ id, status: c.status, result: c.result }); reloadShifts(); reloadProducts(); return }
      if (Date.now() - started > 120000) { setCmd({ id, status: 'slow' }); return }
      setTimeout(poll, 3000)
    }
    setTimeout(poll, 3000)
  }

  // a category the main PC just added is listed in the forms at once (the cloud lists it after the next sync)
  useEffect(() => {
    if (cmd?.status !== 'done' || !cmd.result?.category || !catForm) return
    const c = { id: cmd.result.category, name: cmd.result.name ?? catForm.name.trim(), parentId: catForm.parent || null, branchId: catForm.branchId }
    setNewCats((list) => list.some((x) => x.id === c.id) ? list : [...list, c])
  }, [cmd, catForm])

  const refreshAll = useCallback(() => Promise.all([refresh(), reloadSales(), reloadRecent(), reloadAllTime(), reloadShifts(), reloadSupport(), reloadLicence(),
    reloadProducts(), reloadParties(), reloadLedger(), reloadPurchases(), reloadCategories()]),
    [refresh, reloadSales, reloadRecent, reloadAllTime, reloadShifts, reloadSupport, reloadLicence, reloadProducts, reloadParties, reloadLedger, reloadPurchases, reloadCategories])
  const { pull, busy } = usePull(refreshAll)

  const rows = (bs) => (data?.days ?? []).filter((d) => bs.some((b) => b.id === d.branch))
  const sum = (bs, day, k) => rows(bs).filter((d) => d.businessDay === day).reduce((s, d) => s + Number(d[k] ?? 0), 0)
  const week = (bs) => Array.from({ length: 7 }, (_, i) => {
    const day = addDays(today, i - 6)
    return { day, value: sum(bs, day, 'sales'), short: new Date(`${day}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' }).slice(0, 2) }
  })
  const stockItems = useMemo(() => scope.filter((b) => b.stock).flatMap((b) => b.stock.items.map((x) => ({ ...x, where: b.name }))), [scope])
  const outN = stockItems.filter((x) => Number(x.stock) <= 0).length, lowN = stockItems.length - outN
  const openShifts = (shifts?.data?.shifts ?? []).filter((s) => s.status === 'open')
  const waiting = (support?.data ?? []).filter((s) => s.status !== 'closed' && !s.last?.fromZap).length
  const stamp = loadedAt ? clock(loadedAt) : ''
  const needNet = <Empty icon="wifiOff" title={a.needsNetTitle} text={a.needsNet} />

  const counterList = shifts?.data?.counterList ?? []
  const startOpen = () => {
    setCmd(null)
    const free = counterList.find((c) => !c.open && (!pick || c.branchId === pick)) ?? counterList[0]
    setOpenForm({ branchId: free?.branchId ?? branches[0]?.id, code: free?.code ?? '', cash: '' })
  }
  const startProduct = () => { setCmd(null); setScanning(false); setProdForm({ branchId: pick ?? branches[0]?.id, name: '', category: '', price: '', cost: '', barcode: '', stock: '', description: '', photo: null }) }
  const startCategory = (forProduct, sub = false) => { setCmd(null); setCatForm({ branchId: (forProduct ? prodForm?.branchId : pick) ?? branches[0]?.id, name: '', parent: '', forProduct, sub }) }
  const buyCount = products?.data?.total ? Number(products.data.low ?? 0) + Number(products.data.out ?? 0) : outN + lowN
  const startEdit = (x) => { setCmd(null); setEditForm({ x, branchId: branches.find((b) => b.name === x.branch)?.id ?? branches[0]?.id, price: String(x.price ?? ''), change: '', reason: 'adjust', note: '', description: x.description ?? '' }) }
  const balance = (n) => { const v = Number(n ?? 0); return v === 0 ? a.settled : fill(v > 0 ? a.owesYou : a.youOwe, { amt: rs(Math.abs(v)) }) }

  // ---------- the screens ----------
  const weekCard = (bs) => {
    const w = week(bs), max = Math.max(1, ...w.map((d) => d.value))
    return (
      <section className="pa-card">
        <h3 className="pa-h">{a.week}</h3>
        <div className="pa-week">{w.map((d, i) => (
          <span key={d.day} className={i === 6 ? 'today' : ''} style={{ '--h': `${Math.max(4, (d.value / max) * 100)}%`, '--i': i }} title={`${d.day}: ${rs(d.value)}`}>
            <i /><small>{i === 6 ? a.today : d.short}</small>
          </span>
        ))}</div>
      </section>
    )
  }

  const billRow = (b) => (
    <button key={b.id} className="pa-bill" onClick={() => setBill(b)}>
      <span><b>{b.no}</b><small>{clock(new Date(b.at).getTime())} · {[b.branch, b.counter, a.service[b.service], b.customer].filter(Boolean).join(' · ')}</small></span>
      <span className="pa-bill-amt"><em>{rs(b.total)}</em><small>{b.methods.map((m) => a.methods[m] ?? m).join(', ')}</small></span>
    </button>
  )

  const billList = (bills) => {
    const days = []
    bills.forEach((b) => { const d = pkDate(b.at); const last = days[days.length - 1]; if (last?.day === d) last.bills.push(b); else days.push({ day: d, bills: [b] }) })
    return days.map((g) => (
      <section key={g.day} className="pa-group">
        <h3 className="pa-day">{g.day === today ? a.today : dayTitle(g.day)}</h3>
        <div className="pa-card pa-list">{g.bills.map(billRow)}</div>
      </section>
    ))
  }

  let body
  if (sub === 'plan') {
    body = <div className="pa-plan">{children}</div>
  } else if (sub === 'shifts') {
    const list = shifts?.data?.shifts ?? []
    const open = list.filter((s) => s.status === 'open'), closed = list.filter((s) => s.status !== 'open')
    body = !online ? needNet : !shifts ? <div className="pa-wait"><i /><i /></div> : (
      <>
        <button className="pa-action wide" onClick={() => startOpen()}><Icon name="plus" size={18} /> {a.openButton}</button>
        <h3 className="pa-day">{a.openNow}</h3>
        {open.length ? <div className="pa-card pa-list">{open.map((s) => (
          <div key={s.id} className="pa-shift">
            <span><b><i className="pa-live" />{s.branch} · {s.counter ?? '–'}</b><small>{fill(a.openedAt, { time: clock(new Date(s.openedAt).getTime()), cash: rs(s.openingCash) })} · {fill(a.cashTaken, { cash: rs(s.cashTaken) })}</small></span>
            <span className="pa-bill-amt"><em>{rs(Number(s.openingCash) + Number(s.cashTaken))}</em><small>{a.inDrawer}</small>
              <button className="pa-mini" onClick={() => { setCmd(null); setSaleQ(''); setSaleForm({ branchId: s.branchId, code: s.counter, lines: [], method: 'cash', discount: '' }) }}>{a.sellButton}</button>
              <button className="pa-mini" onClick={() => { setCmd(null); setCloseForm({ shift: s, cash: '' }) }}>{a.closeButton}</button></span>
          </div>
        ))}</div> : <p className="pa-note">{a.noOpen}</p>}
        <p className="pa-note"><Icon name="zap" size={13} /> {a.phoneNote}</p>
        {closed.length > 0 && (
          <>
            <h3 className="pa-day">{a.closedToday}</h3>
            <div className="pa-card pa-list">{closed.map((s) => {
              const v = Number(s.variance ?? 0)
              return (
                <div key={s.id} className="pa-shift">
                  <span><b>{s.branch} · {s.counter ?? '–'}</b><small>{fill(a.closedLine, { time: s.closedAt ? clock(new Date(s.closedAt).getTime()) : '', counted: rs(s.counted), expected: rs(s.expected) })}</small></span>
                  <span className="pa-bill-amt"><em className={v < 0 ? 'bad' : v > 0 ? 'good' : ''}>{v === 0 ? a.exact : `${v < 0 ? '−' : '+'}${rs(Math.abs(v))}`}</em><small>{v < 0 ? a.short : v > 0 ? a.over : ''}</small></span>
                </div>
              )
            })}</div>
          </>
        )}
      </>
    )
  } else if (sub === 'customers' || sub === 'suppliers') {
    const res = parties?.data
    body = (
      <>
        <label className="pa-search"><Icon name="search" size={18} /><input type="search" value={partyQ} onChange={(e) => setPartyQ(e.target.value)} placeholder={a.partySearch} /></label>
        {!online ? needNet : !parties ? <div className="pa-wait"><i /><i /></div> : parties.error ? <Empty icon="users" title={a.needsNetTitle} text={t.error} /> : (
          <>
            <div className="pa-grid">
              <div className="pa-stat amber"><small>{sub === 'customers' ? a.theyOweYou : a.youOweThem}</small><b>{rs(sub === 'customers' ? res.owed : res.owing)}</b></div>
              <div className="pa-stat"><small>{sub === 'customers' ? a.customersN : a.suppliersN}</small><b>{res.count}</b></div>
            </div>
            {res.items.length ? <div className="pa-card pa-list">{res.items.map((x) => (
              <button key={x.id} className="pa-bill" onClick={() => go(`party:${x.id}`)}>
                <span><b>{x.name}</b><small>{[x.code, x.phone, branches.length > 1 ? x.branch : null].filter(Boolean).join(' · ')}</small></span>
                <span className="pa-bill-amt"><em className={Number(x.balance) > 0 ? 'bad' : Number(x.balance) < 0 ? 'good' : ''}>{rs(Math.abs(Number(x.balance)))}</em><small>{Number(x.balance) > 0 ? a.owesYouShort : Number(x.balance) < 0 ? a.youOweShort : a.settled}</small></span>
              </button>
            ))}</div> : <Empty icon="users" title={sub === 'customers' ? a.noCustomersTitle : a.noSuppliersTitle} text={a.noPartiesText} />}
          </>
        )}
      </>
    )
  } else if (sub === 'ledger') {
    const res = ledger?.data
    body = !online ? needNet : !ledger ? <div className="pa-wait"><i /><i /></div> : !res ? <Empty icon="users" title={a.notFound} text={a.notFoundText} /> : (
      <>
        <div className="pa-hero"><small>{res.party.name}{res.party.phone ? ` · ${res.party.phone}` : ''}</small><b>{rs(Math.abs(Number(res.party.balance)))}</b><span>{balance(res.party.balance)}</span></div>
        {res.entries.length ? <div className="pa-card pa-list">{res.entries.map((e) => (
          <div key={e.id} className="pa-shift">
            <span><b>{a.ledgerKinds[e.kind] ?? e.kind}{e.ref ? ` · ${e.ref}` : ''}</b><small>{dateFmt(pkDate(e.at))}{e.method ? ` · ${a.methods[e.method] ?? e.method}` : ''}{e.note ? ` · ${e.note}` : ''}</small></span>
            <span className="pa-bill-amt"><em className={Number(e.debit) > 0 ? 'bad' : 'good'}>{Number(e.debit) > 0 ? `+${rs(e.debit)}` : `−${rs(e.credit)}`}</em><small>{fill(a.runningN, { amt: rs(e.running) })}</small></span>
          </div>
        ))}</div> : <Empty icon="receipt" title={a.noEntries} text={a.noEntriesText} />}
      </>
    )
  } else if (sub === 'purchases') {
    const res = purchases?.data
    body = (
      <>
        <div className="pa-pills">{a.buyRanges.map((r, i) => <button key={r} className={buyAll === (i === 1) ? 'on' : ''} onClick={() => setBuyAll(i === 1)}>{r}</button>)}</div>
        {!online ? needNet : !purchases ? <div className="pa-wait"><i /><i /></div> : purchases.error ? <Empty icon="cart" title={a.needsNetTitle} text={t.error} /> : (
          <>
            <div className="pa-grid">
              <div className="pa-stat tint"><small>{fill(a.purchasesN, { n: res.count })}</small><b>{rs(res.total)}</b></div>
              <div className="pa-stat amber"><small>{a.unpaid}</small><b>{rs(res.unpaid)}</b></div>
            </div>
            {res.items.length ? <div className="pa-card pa-list">{res.items.map((x) => (
              <button key={x.id} className="pa-bill" onClick={() => setBuy(x)}>
                <span><b>{x.supplier}</b><small>{[x.billNo, dateFmt(x.receivedOn), branches.length > 1 ? x.branch : null].filter(Boolean).join(' · ')}</small></span>
                <span className="pa-bill-amt"><em>{rs(x.total)}</em><small>{Number(x.paid) >= Number(x.total) ? a.paidFull : fill(a.leftToPay, { amt: rs(Number(x.total) - Number(x.paid)) })}</small></span>
              </button>
            ))}</div> : <Empty icon="cart" title={a.noPurchasesTitle} text={a.noPurchasesText} />}
          </>
        )}
      </>
    )
  } else if (sub === 'categories') {
    body = !online ? needNet : (
      <>
        <div className="pa-actions">
          <button className="pa-action blue" onClick={() => startCategory(false)}><Icon name="plus" size={18} /> {a.addCategory}</button>
          <button className="pa-action blue" onClick={() => startCategory(false, true)}><Icon name="layers" size={18} /> {a.addSubCategory}</button>
        </div>
        {!categories ? <div className="pa-wait"><i /><i /></div> : categories.data?.length ? (
          <div className="pa-card pa-list">{categories.data.map((c) => (
            <div key={`${c.parent ?? ''}|${c.name}`} className={`pa-shift${c.parent ? ' pa-sub' : ''}`}>
              <span><b>{c.name}</b>{(c.parent || branches.length > 1) && <small>{[c.parent && fill(a.underCategory, { name: c.parent }), branches.length > 1 && c.branches.join(', ')].filter(Boolean).join(' · ')}</small>}</span>
              <span className="pa-chip">{fill(a.productsN, { n: c.products })}</span></div>
          ))}</div>) : <Empty icon="layers" title={a.noCategoriesTitle} text={a.noUpdateText} />}
      </>
    )
  } else if (sub === 'chainmenu') {
    body = <ChainMenu a={a} online={online} branches={branches} />
  } else if (sub === 'apikeys') {
    body = <ApiKeys a={a} online={online} />
  } else if (sub === 'transfers') {
    const chip = (x) => x.status === 'sent' ? <span className="pa-chip low">{o.trSent}</span>
      : x.status === 'received' ? (Number(x.units) - Number(x.received) > 0 ? <span className="pa-chip out">{fill(o.trShort, { n: qty(Number(x.units) - Number(x.received)) })}</span> : <span className="pa-chip ok">{o.trReceived}</span>)
      : <span className="pa-chip">{x.status === 'returned' ? o.trReturned : o.trCancelled}</span>
    body = transfers.length ? <div className="pa-card pa-list">{transfers.map((x) => (
      <div key={x.id} className="pa-shift">
        <span><b>{x.no} · {fill(a.units, { n: qty(x.units) })}</b><small>{x.from.name} → {x.to.name} · {timeAgo(x.updatedAt ?? x.createdAt)}</small></span>{chip(x)}
      </div>
    ))}</div> : <Empty icon="swap" title={a.transfers} text={a.noTransfers} />
  } else if (sub === 'support') {
    const list = support?.data ?? []
    body = !online ? needNet : !support ? <div className="pa-wait"><i /><i /></div> : list.length ? <div className="pa-card pa-list">{list.map((s) => (
      <div key={s.id} className="pa-shift">
        <span><b>#{s.no} {s.subject}</b><small>{s.branch} · {timeAgo(s.updatedAt)}{s.last?.body ? ` · ${s.last.fromZap ? a.zapSaid : ''}${s.last.body}` : ''}</small></span>
        <span className={`pa-chip ${s.status === 'closed' ? '' : s.last?.fromZap ? 'ok' : 'low'}`}>{s.status === 'closed' ? a.stClosed : s.last?.fromZap ? a.stAnswered : a.stWaiting}</span>
      </div>
    ))}</div> : <Empty icon="headset" title={a.support} text={a.noSupport} />
  } else if (!data) {
    body = offline ? <Empty icon="wifiOff" title={a.needsNetTitle} text={a.offlineNone} /> : <div className="pa-wait"><i /><i /><i /></div>
  } else if (!branches.length && tab !== 'me') {
    body = (
      <section className="pa-card pa-first">
        <h3 className="pa-h">{o.emptyTitle}</h3>
        <p>{o.emptyText}</p>
        <ol>{o.emptySteps.map((s) => <li key={s}>{s}</li>)}</ol>
        <a className="btn btn-outline btn-block" href={links.whatsapp}><Icon name="whatsapp" size={16} /> {o.help}</a>
      </section>
    )
  } else if (branch) {
    const one = [branch], top = branch.top ?? [], stock = branch.stock
    body = (
      <>
        <div className="pa-hero"><small>{a.salesToday}</small><b>{rs(sum(one, today, 'sales'))}</b>
          <span>{fill(a.billsN, { n: sum(one, today, 'bills') })} · {fill(a.cashN, { cash: rs(sum(one, today, 'cash')) })}</span></div>
        <div className="pa-grid">
          <div className="pa-stat"><small>{a.refunds}</small><b>{rs(sum(one, today, 'refunds'))}</b></div>
          <div className="pa-stat"><small>{a.discounts}</small><b>{rs(sum(one, today, 'discounts'))}</b></div>
        </div>
        {weekCard(one)}
        {top.length > 0 && (
          <section className="pa-card">
            <h3 className="pa-h">{o.topTitle}</h3>
            <ol className="pa-top">{top.map((x, i) => (
              <li key={x.name}><span>{i + 1}</span><b>{x.name}</b><small>{qty(x.qty)} ×</small><em>{rs(Number(x.amount))}</em></li>
            ))}</ol>
          </section>
        )}
        {stock && stock.items.length > 0 && (
          <section className="pa-card pa-list">
            <h3 className="pa-h">{o.lowTitle}</h3>
            {stock.items.map((x) => (
              <div key={x.name} className="pa-shift"><span><b>{x.name}</b></span>{Number(x.stock) <= 0 ? <span className="pa-chip out">{o.outChip}</span> : <span className="pa-chip low">{fill(o.leftChip, { n: qty(x.stock) })}</span>}</div>
            ))}
          </section>
        )}
      </>
    )
  } else if (tab === 'branches') {
    body = <div className="pa-stack">{branches.map((b) => {
      const v = sum([b], today, 'sales')
      return (
        <button key={b.id} className="pa-card pa-branch" onClick={() => go(b.id)}>
          <span className="pa-branch-top"><b>{b.name}</b><small className={b.lastSeen && !isOnline(b) ? 'off' : ''}><i className={`pa-live${isOnline(b) ? '' : ' off'}`} />
            {!b.lastSeen ? o.waitingFirst : isOnline(b) ? fill(o.synced, { ago: timeAgo(b.lastSeen) }) : fill(o.internetOff, { ago: timeAgo(b.lastSeen) })}</small></span>
          <em>{rs(v)}</em>
          <span className="pa-branch-foot">
            <small>{fill(a.billsN, { n: sum([b], today, 'bills') })} · {b.code}</small>
            {b.stock && (Number(b.stock.out) + Number(b.stock.low) === 0 ? <span className="pa-chip ok">{o.stockOk}</span> : <span className={`pa-chip ${Number(b.stock.out) ? 'out' : 'low'}`}>{fill(o.lowCount, { out: b.stock.out, low: b.stock.low })}</span>)}
          </span>
        </button>
      )
    })}</div>
  } else if (tab === 'sales') {
    const res = sales?.data
    body = (
      <>
        <div className="pa-pills" role="tablist">{a.ranges.map((r, i) => <button key={r} role="tab" aria-selected={range === i} className={range === i ? 'on' : ''} onClick={() => setRange(i)}>{r}</button>)}</div>
        {range === 4 && (
          <div className="pa-dates">
            <label><span>{a.from}</span><input type="date" value={custom.from} max={custom.to} onChange={(e) => e.target.value && setCustom({ ...custom, from: e.target.value })} /></label>
            <label><span>{a.to}</span><input type="date" value={custom.to} min={custom.from} max={today} onChange={(e) => e.target.value && setCustom({ ...custom, to: e.target.value })} /></label>
          </div>
        )}
        {!online ? needNet : !sales ? <div className="pa-wait"><i /><i /></div> : sales.error ? <Empty icon="receipt" title={a.noSalesTitle} text={t.error} /> : (
          <>
            <div className="pa-grid">
              <div className="pa-stat"><i className="pa-ico"><Icon name="receipt" size={17} /></i><small>{a.bills}</small><b>{res.count}</b></div>
              <div className="pa-stat tint"><i className="pa-ico"><Icon name="card" size={17} /></i><small>{a.revenue}</small><b>{rs(res.total)}</b></div>
            </div>
            {res.bills.length ? billList(res.bills) : <Empty icon="receipt" title={a.noSalesTitle} text={a.noSalesText} />}
            {res.count > res.bills.length && <p className="pa-note">{fill(a.newest, { n: res.bills.length, total: res.count })}</p>}
          </>
        )}
      </>
    )
  } else if (tab === 'stock') {
    const res = products?.data
    const old = res && res.total === 0 && scope.some((b) => b.stock)   // main PCs older than 1.9.150 send only the low-stock list
    const moving = transfers.filter((x) => x.status === 'sent' && (!picked || x.from.code === picked.code || x.to.code === picked.code))
    body = (
      <>
        <div className="pa-grid three">
          <button className={`pa-stat${prodStock === null ? ' sel' : ''}`} onClick={() => setProdStock(null)}><small>{a.total}</small><b>{res ? res.total : '–'}</b></button>
          <button className={`pa-stat amber${prodStock === 'low' ? ' sel' : ''}`} onClick={() => setProdStock(prodStock === 'low' ? null : 'low')}><small>{a.low}</small><b>{res ? res.low : '–'}</b></button>
          <button className={`pa-stat red${prodStock === 'out' ? ' sel' : ''}`} onClick={() => setProdStock(prodStock === 'out' ? null : 'out')}><small>{a.out}</small><b>{res ? res.out : '–'}</b></button>
        </div>
        {online && <button className="pa-action wide" onClick={() => setBuyOpen(true)}><Icon name="box" size={18} /> {a.buyingList}{buyCount > 0 ? ` (${buyCount})` : ''}</button>}
        {online && <button className="pa-action wide" onClick={startProduct}><Icon name="plus" size={18} /> {a.addProduct}</button>}
        <label className="pa-search"><Icon name="search" size={18} /><input type="search" value={prodQ} onChange={(e) => setProdQ(e.target.value)} placeholder={a.search} /></label>
        <div className="pa-pills">{a.types.map((f, i) => <button key={f} className={prodType === i ? 'on' : ''} onClick={() => setProdType(i)}>{f}</button>)}</div>
        {!online ? needNet : !products ? <div className="pa-wait"><i /><i /></div> : products.error ? <Empty icon="box" title={a.needsNetTitle} text={t.error} />
          : old ? (
            <>
              <div className="pa-card pa-list">{stockItems.map((x) => (
                <div key={`${x.where}-${x.name}`} className="pa-shift"><span><b>{x.name}</b><small>{x.where}</small></span>
                  {Number(x.stock) <= 0 ? <span className="pa-chip out">{o.outChip}</span> : <span className="pa-chip low">{fill(o.leftChip, { n: qty(x.stock) })}</span>}</div>
              ))}</div>
              <p className="pa-note"><Icon name="zap" size={13} /> {a.noUpdateText}</p>
            </>
          )
          : res.items.length ? <div className="pa-card pa-list">{res.items.map((x) => (
            <div key={`${x.branch}-${x.id}`} className="pa-shift" role={online ? 'button' : undefined} tabIndex={online ? 0 : undefined}
              onClick={online ? () => startEdit(x) : undefined} onKeyDown={online ? (e) => { if (e.key === 'Enter') startEdit(x) } : undefined}>
              <span><b>{x.name}</b><small>{[x.category, a.typeNames[x.type], branches.length > 1 ? x.branch : null].filter(Boolean).join(' · ')}</small></span>
              <span className="pa-bill-amt"><em>{rs(x.price)}</em>
                {x.state === 'none' ? <small>{a.notCounted}</small>
                  : <span className={`pa-chip ${x.state === 'out' ? 'out' : x.state === 'low' ? 'low' : 'ok'}`}>{x.state === 'out' ? o.outChip : fill(a.inStock, { n: qty(x.stock), unit: x.unit === 'pcs' ? '' : x.unit })}</span>}</span>
            </div>
          ))}</div> : <Empty icon="box" title={res.total ? a.noMatchTitle : a.noListTitle} text={res.total ? a.noMatchText : a.noUpdateText} />}
        {res && res.count > res.items.length && <p className="pa-note">{fill(a.newestProducts, { n: res.items.length, total: res.count })}</p>}
        {moving.length > 0 && <button className="pa-action wide" onClick={() => go('transfers')}><Icon name="swap" size={18} /> {fill(a.onWayN, { n: moving.length })}</button>}
      </>
    )
  } else if (tab === 'me') {
    const lic = licence?.data
    const copy = async () => { try { await navigator.clipboard.writeText(lic.code); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* no clipboard: the key is on screen */ } }
    const me = displayName(acc)
    const del = `${links.whatsapp}${links.whatsapp.includes('?') ? '&' : '?'}text=${encodeURIComponent(fill(a.deleteText, { email: acc.email }))}`
    body = (
      <>
        <div className="pa-me">
          <span className="pa-avatar">{(me || acc.email || '?')[0].toUpperCase()}</span>
          <span className="pa-me-text">
            <b>{me || acc.email}</b>
            {me && <small>{acc.email}</small>}
            <span className={`pa-chip ${acc.active ? 'ok' : 'out'}`}>{acc.plan ? `${acc.plan} · ${acc.paid_until ? fill(acc.active ? a.until : a.ended, { date: dateFmt(acc.paid_until) }) : ''}` : a.noPlan}</span>
          </span>
        </div>
        <h3 className="pa-group-h">{a.shop}</h3>
        <div className="pa-card pa-menu">
          <Row icon="drawer" tone="green" label={a.shifts} value={shifts?.data ? fill(a.openN, { n: openShifts.length }) : null} onClick={() => go('shifts')} />
          <Row icon="users" tone="teal" label={a.customers} onClick={() => go('customers')} />
          <Row icon="cart" tone="pink" label={a.suppliers} onClick={() => go('suppliers')} />
          <Row icon="receipt" tone="violet" label={a.purchases} onClick={() => go('purchases')} />
          <Row icon="layers" tone="amber" label={a.categories} onClick={() => go('categories')} />
          <Row icon="grid" tone="teal" label={a.chainMenu} onClick={() => go('chainmenu')} />
          <Row icon="swap" tone="blue" label={a.transfers} value={transfers.length || null} onClick={() => go('transfers')} />
          <Row icon="headset" tone="violet" label={a.support} value={waiting || null} onClick={() => go('support')} />
          <Row icon="server" tone="amber" label={a.tabs.branches} value={branches.length} onClick={() => go('branches')} />
        </div>
        <h3 className="pa-group-h">{a.account}</h3>
        <div className="pa-card pa-menu">
          <Row icon="card" tone="blue" label={a.plan} onClick={() => go('plan')} />
          <Row icon="key" tone="violet" label={a.apiKeys} onClick={() => go('apikeys')} />
          {lic?.code && <Row icon="key" tone="amber" label={a.licence} value={copied ? a.copied : lic.code} onClick={copy} />}
          <Row icon="whatsapp" tone="green" label={o.help} href={links.whatsapp} />
        </div>
        <h3 className="pa-group-h">{a.more}</h3>
        <div className="pa-card pa-menu">
          <div className="pa-row static"><i className="pa-ico"><Icon name="moon" size={17} /></i><span>{a.theme}</span><ThemeToggle /></div>
          <Row icon="trash" tone="red" label={a.deleteAccount} href={del} />
          <Row icon="logout" tone="red" label={t.signOut} danger onClick={() => supabase.auth.signOut()} />
        </div>
        <p className="pa-foot"><Logo size={22} /> {a.footer}</p>
      </>
    )
  } else {
    // Home
    const bs = scope
    const todaySales = sum(bs, today, 'sales'), todayBills = sum(bs, today, 'bills')
    const shownSales = salesAll ? allTime?.data : { total: todaySales, count: todayBills }
    const first = helloName(acc)
    body = (
      <>
        <h2 className="pa-hello">{greet(o)}{first && <span>{first}</span>}</h2>
        <div className="pa-actions">
          <button className="pa-action green" onClick={() => go('shifts')}><Icon name="drawer" size={19} /> {a.cashDrawers}</button>
          <button className="pa-action blue" onClick={() => startOpen()}><Icon name="plus" size={19} /> {a.openShift}</button>
        </div>
        <InstallHint o={o} />
        <div className="pa-grid pa-tiles">
          <button className="pa-tile" onClick={() => go('branches')}>
            <span className="pa-tile-top"><i className="pa-ico green"><Icon name="server" size={17} /></i><small>{a.tabs.branches}</small></span>
            <b>{bs.length}</b><small>{shifts?.data ? fill(a.countersN, { n: shifts.data.counters }) : `${bs.filter(isOnline).length} ${a.onlineWord}`}</small>
          </button>
          <div className="pa-tile">
            <span className="pa-tile-top"><i className="pa-ico teal"><Icon name="card" size={17} /></i>
              <span className="pa-toggle"><button className={salesAll ? '' : 'on'} onClick={() => setSalesAll(false)}>{a.today}</button><button className={salesAll ? 'on' : ''} onClick={() => setSalesAll(true)}>{a.all}</button></span></span>
            <b>{shownSales ? rs(shownSales.total) : '…'}</b><small>{shownSales ? fill(a.billsN, { n: shownSales.count }) : ''}</small>
          </div>
          <button className="pa-tile" onClick={() => go('stock')}>
            <span className="pa-tile-top"><i className="pa-ico blue"><Icon name="box" size={17} /></i><small>{a.tabs.stock}</small></span>
            {products?.data?.total
              ? <><b>{products.data.total}</b><small>{fill(a.stockSub, { out: products.data.out, low: products.data.low })}</small></>
              : <><b>{outN + lowN}</b><small>{fill(a.stockSub, { out: outN, low: lowN })}</small></>}
          </button>
          <button className="pa-tile" onClick={() => go('shifts')}>
            <span className="pa-tile-top"><i className="pa-ico pink"><Icon name="drawer" size={17} /></i><small>{a.cashDrawers}</small></span>
            <b>{shifts?.data ? openShifts.length : '–'}</b><small>{shifts?.data ? fill(a.inDrawers, { cash: rs(openShifts.reduce((s, x) => s + Number(x.openingCash) + Number(x.cashTaken), 0)) }) : a.openWord}</small>
          </button>
          <button className="pa-tile" onClick={() => go('plan')}>
            <span className="pa-tile-top"><i className="pa-ico amber"><Icon name="key" size={17} /></i><small>{a.planWord}</small></span>
            <b>{acc.plan ?? '–'}</b><small>{acc.paid_until ? fill(acc.active ? a.until : a.ended, { date: dateFmt(acc.paid_until) }) : a.noPlan}</small>
          </button>
          <button className="pa-tile" onClick={() => go('support')}>
            <span className="pa-tile-top"><i className="pa-ico violet"><Icon name="headset" size={17} /></i><small>{a.supportWord}</small></span>
            <b>{support?.data ? waiting : '–'}</b><small>{a.waitingWord}</small>
          </button>
        </div>
        {online && buyCount > 0 && <button className="pa-action wide" onClick={() => { go('stock'); setBuyOpen(true) }}><Icon name="box" size={18} /> {fill(a.toBuyN, { n: buyCount })}</button>}
        {weekCard(bs)}
        <div className="pa-h-row"><h3 className="pa-h">{a.recent}</h3>{recent?.data?.bills.length > 0 && <button onClick={() => { setRange(0); go('sales') }}>{a.seeAll}</button>}</div>
        {!online ? <p className="pa-note">{a.needsNet}</p> : !recent ? <div className="pa-wait"><i /></div>
          : recent.data?.bills.length ? <div className="pa-card pa-list">{recent.data.bills.map(billRow)}</div>
          : <Empty icon="receipt" title={a.noBillsTitle} text={a.noBillsText} />}
      </>
    )
  }

  const cmdState = cmd && (
    <div className={`pa-cmd ${cmd.status}`} role="status">
      {cmd.status === 'sending' || cmd.status === 'waiting' ? <><i className="pa-spin" />{a.cmdWaiting}</>
        : cmd.status === 'done' ? <><Icon name="check" size={18} />{cmd.result?.alreadyOpen ? a.cmdAlreadyOpen : cmd.result?.alreadyClosed ? a.cmdAlreadyClosed : cmd.result?.alreadyAdded || cmd.result?.alreadyDone ? a.cmdAlreadyAdded : cmd.result?.new !== undefined || cmd.result?.change !== undefined ? a.cmdChanged : cmd.result?.photo ? a.cmdPhotoSaved : cmd.result?.described ? a.cmdChanged : cmd.result?.item ? a.cmdProductAdded : cmd.result?.category ? a.cmdCategoryAdded : a.cmdDone}</>
        : cmd.status === 'refused' && /unknown command/i.test(cmd.result?.message ?? '') ? <span>{a.cmdUpdatePc}</span>
        : cmd.status === 'refused' ? <span>{a.cmdRefused} {cmd.result?.message}{cmd.result?.next ? `. ${cmd.result.next}` : ''}</span>
        : cmd.status === 'expired' ? <span>{a.cmdExpired}</span>
        : cmd.status === 'slow' ? <span>{a.cmdSlow}</span>
        : <span>{a.cmdError} {cmd.error}</span>}
    </div>
  )
  const titles = { all: a.tabs.home, branches: a.tabs.branches, sales: a.tabs.sales, stock: a.tabs.stock, me: a.tabs.me, plan: o.planTab, shifts: a.shifts, transfers: a.transfers, support: a.support,
    customers: a.customers, suppliers: a.suppliers, purchases: a.purchases, categories: a.categories, chainmenu: a.chainMenu, apikeys: a.apiKeys, ledger: ledger?.data?.party?.name ?? a.ledger }
  const title = branch ? branch.name : titles[sub ?? tab]
  const back = branch ? 'branches' : sub === 'ledger' ? (ledger?.data?.party?.kind === 'supplier' ? 'suppliers' : 'customers') : sub ? 'me' : null
  const showPicker = !back && ['all', 'sales', 'stock'].includes(tab) && branches.length > 1
  return (
    <div className="pa">
      <div className={`pa-pull${busy ? ' busy' : ''}`} style={{ '--pull': `${pull}px` }} aria-live="polite">
        <i />{busy ? a.refreshing : pull >= 64 ? a.release : a.pull}
      </div>
      <header className="pa-head">
        {back && <button className="pa-back" onClick={() => go(back)} aria-label={a.back}><Icon name="chevL" size={20} /></button>}
        <div className="pa-head-text">
          <h1>{title}</h1>
          {showPicker
            ? <button className="pa-picker" onClick={() => setPicker(true)}><i className="pa-live" />{picked ? picked.name : a.allBranches}<Icon name="chevD" size={15} /></button>
            : <p>{branch ? branch.code : sub ? '' : acc.shop || ''}</p>}
        </div>
        <button className="pa-refresh" onClick={() => refreshAll()} aria-label={a.refreshing}><Logo size={30} /></button>
      </header>
      {offline && data && <p className="pa-offline" role="status"><Icon name="wifiOff" size={16} /> {fill(a.offline, { time: stamp })}</p>}
      <main className="pa-body" key={view}>{body}</main>
      {online && stamp && <p className="pa-stamp">{fill(a.asOf, { time: stamp })}</p>}
      <nav className="pa-tabs" aria-label={o.console} style={{ '--at': TABS.findIndex(([id]) => id === tab) }}>
        <span className="pa-tabs-pill" aria-hidden="true" />
        {TABS.map(([id, icon]) => (
          <button key={id} className={tab === id ? 'on' : ''} aria-current={tab === id ? 'page' : undefined} onClick={() => go(id)}>
            <Icon name={icon} size={21} /><span>{a.tabs[id === 'all' ? 'home' : id]}</span>
          </button>
        ))}
      </nav>
      {picker && (
        <Sheet title={a.pickBranch} onClose={() => setPicker(false)}>
          <div className="pa-card pa-menu">
            {[null, ...branches.map((b) => b.id)].map((id) => {
              const b = branches.find((x) => x.id === id)
              return <button key={id ?? 'all'} className={`pa-row${pick === id ? ' sel' : ''}`} onClick={() => { setPick(id); setPicker(false) }}>
                <i className="pa-ico"><Icon name={b ? 'server' : 'grid'} size={17} /></i><span>{b ? b.name : a.allBranches}</span>{pick === id && <Icon name="check" size={18} />}
              </button>
            })}
          </div>
        </Sheet>
      )}
      {openForm && (
        <Sheet title={a.openShift} onClose={() => setOpenForm(null)}>
          {cmd ? <>{cmdState}<button className="btn btn-outline btn-block" onClick={() => { setOpenForm(null); setCmd(null) }}>{a.close}</button></> : (
            <form className="pa-form" onSubmit={(e) => { e.preventDefault(); send('open_shift', openForm.branchId, { counter: openForm.code, openingCash: Number(openForm.cash || 0) }) }}>
              {branches.length > 1 && (
                <label><span>{a.branchLabel}</span>
                  <select value={openForm.branchId} onChange={(e) => setOpenForm({ ...openForm, branchId: e.target.value, code: counterList.find((c) => c.branchId === e.target.value && !c.open)?.code ?? '' })}>
                    {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select></label>
              )}
              <label><span>{a.counterLabel}</span>
                {counterList.some((c) => c.branchId === openForm.branchId)
                  ? <select required value={openForm.code} onChange={(e) => setOpenForm({ ...openForm, code: e.target.value })}>
                      <option value="" disabled>{a.pickCounter}</option>
                      {counterList.filter((c) => c.branchId === openForm.branchId).map((c) => <option key={c.code} value={c.code}>{c.code} · {c.name}{c.open ? ` (${a.alreadyOpenWord})` : ''}</option>)}
                    </select>
                  : <input required value={openForm.code} onChange={(e) => setOpenForm({ ...openForm, code: e.target.value.toUpperCase() })} placeholder="C1" maxLength={3} />}
              </label>
              <label><span>{a.openingCash}</span><input required inputMode="numeric" pattern="[0-9]*" value={openForm.cash} onChange={(e) => setOpenForm({ ...openForm, cash: e.target.value.replace(/[^0-9]/g, '') })} placeholder="5000" /></label>
              <p className="pa-sheet-p">{a.openHelp}</p>
              <button className="btn btn-primary btn-block" disabled={!online}>{a.openButton}</button>
            </form>
          )}
        </Sheet>
      )}
      {buyOpen && (() => {
        const loaded = lowRes && outRes
        const rows = loaded ? [...(outRes.data?.items ?? []), ...(lowRes.data?.items ?? [])] : []
        const groups = {}
        rows.forEach((x) => {
          const need = Math.max(1, Math.ceil(2 * Number(x.lowAt ?? 0) - Number(x.stock ?? 0)))
          const who = x.supplier || a.noVendor
          ;(groups[who] ??= []).push({ ...x, need })
        })
        const names = Object.keys(groups).sort((p, q) => (p === a.noVendor) - (q === a.noVendor) || p.localeCompare(q))
        const text = names.map((n) => `${n}\n${groups[n].map((x) => `- ${x.name}: ${x.need} ${x.unit === 'pcs' ? '' : x.unit}`.trimEnd()).join('\n')}`).join('\n\n')
        return (
          <Sheet title={a.buyingList} onClose={() => setBuyOpen(false)}>
            {!loaded ? <div className="pa-wait"><i /><i /></div> : !names.length ? <p className="pa-sheet-p">{a.buyNothing}</p> : (
              <>
                {names.map((n) => (
                  <section key={n} className="pa-card">
                    <h3 className="pa-h">{n}</h3>
                    <div className="pa-list">{groups[n].map((x) => (
                      <div key={`${x.branch}-${x.id}`} className="pa-shift"><span><b>{x.name}</b><small>{fill(a.buyHave, { n: qty(x.stock) })}</small></span><span className="pa-chip low">{fill(a.buyN, { n: x.need })}</span></div>
                    ))}</div>
                  </section>
                ))}
                <p className="pa-sheet-p">{a.buyHelp}</p>
                <button className="btn btn-outline btn-block" onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* no clipboard */ } }}>{copied ? a.copied : a.buyCopy}</button>
              </>
            )}
          </Sheet>
        )
      })()}
      {saleForm && (
        <Sheet title={fill(a.sellTitle, { counter: saleForm.code })} onClose={() => { setSaleForm(null); setCmd(null) }}>
          {cmd ? <>{cmdState}<button className="btn btn-outline btn-block" onClick={() => { setSaleForm(null); setCmd(null) }}>{a.close}</button></> : (() => {
            const lines = saleForm.lines
            const total = lines.reduce((t, l) => t + Number(l.price) * Number(l.qty || 0), 0)
            const add = (x) => setSaleForm({ ...saleForm, lines: lines.some((l) => l.id === x.id) ? lines.map((l) => l.id === x.id ? { ...l, qty: String(Number(l.qty || 0) + 1) } : l) : [...lines, { id: x.id, name: x.name, price: x.price, qty: '1' }] })
            const ready = lines.length > 0 && lines.every((l) => Number(l.qty) > 0)
            return (
              <form className="pa-form" onSubmit={(e) => {
                e.preventDefault()
                if (!ready) return
                send('quick_sale', saleForm.branchId, { counter: saleForm.code, method: saleForm.method, discount: Number(saleForm.discount || 0) || undefined, lines: lines.map((l) => ({ item: l.id, qty: Number(l.qty) })) })
              }}>
                <label className="pa-search"><Icon name="search" size={18} /><input type="search" value={saleQ} onChange={(e) => setSaleQ(e.target.value)} placeholder={a.search} /></label>
                {saleQd && saleRes?.data?.items?.length > 0 && <div className="pa-card pa-list">{saleRes.data.items.map((x) => (
                  <button type="button" key={x.id} className="pa-bill" onClick={() => { add(x); setSaleQ('') }}>
                    <span><b>{x.name}</b></span><span className="pa-bill-amt"><em>{rs(x.price)}</em></span>
                  </button>
                ))}</div>}
                {lines.length > 0 && <div className="pa-card pa-list">{lines.map((l) => (
                  <div key={l.id} className="pa-shift"><span><b>{l.name}</b><small>{rs(l.price)}</small></span>
                    <span className="pa-bill-amt"><input inputMode="decimal" style={{ width: 64, textAlign: 'right' }} value={l.qty} onChange={(e) => setSaleForm({ ...saleForm, lines: lines.map((m) => m.id === l.id ? { ...m, qty: e.target.value.replace(/[^0-9.]/g, '') } : m) })} />
                      <button type="button" className="pa-mini" onClick={() => setSaleForm({ ...saleForm, lines: lines.filter((m) => m.id !== l.id) })}>{a.removeLine}</button></span></div>
                ))}</div>}
                <p className="pa-sheet-p"><b>{a.saleAbout}: {rs(total)}</b></p>
                <label><span>{a.saleMethod}</span>
                  <select value={saleForm.method} onChange={(e) => setSaleForm({ ...saleForm, method: e.target.value })}>
                    {['cash', 'card', 'jazzcash', 'easypaisa', 'bank'].map((m) => <option key={m} value={m}>{a.methods[m] ?? m}</option>)}
                  </select></label>
                <label><span>{a.saleDiscount}</span><input inputMode="decimal" value={saleForm.discount} onChange={(e) => setSaleForm({ ...saleForm, discount: e.target.value.replace(/[^0-9.]/g, '') })} placeholder="0" /></label>
                <p className="pa-sheet-p">{a.saleHelp}</p>
                <button className="btn btn-primary btn-block" disabled={!online || !ready}>{a.saleButton}</button>
              </form>
            )
          })()}
        </Sheet>
      )}
      {editForm && (
        <Sheet title={editForm.x.name} onClose={() => setEditForm(null)}>
          {cmd ? <>{cmdState}<button className="btn btn-outline btn-block" onClick={() => { setEditForm(null); setCmd(null) }}>{a.close}</button></> : (
            <form className="pa-form" onSubmit={(e) => {
              e.preventDefault()
              const priceChanged = Number(editForm.price) !== Number(editForm.x.price)
              if (editForm.change !== '' && Number(editForm.change) !== 0) {
                const n = Math.abs(Number(editForm.change)) * (editForm.reason === 'waste' ? 1 : (editForm.sign === '-' ? -1 : 1))
                send('adjust_stock', editForm.branchId, { item: editForm.x.id, change: n, reason: editForm.reason, note: editForm.note.trim() || undefined })
              } else if (priceChanged) send('set_price', editForm.branchId, { item: editForm.x.id, price: Number(editForm.price || 0) })
              else if (editForm.description.trim() !== (editForm.x.description ?? '')) send('set_description', editForm.branchId, { item: editForm.x.id, description: editForm.description.trim() })
            }}>
              <PhotoPick label={editForm.x.hasPhoto ? a.photoReplace : a.photoAdd} busyText={a.photoWorking} value={null}
                onPick={(photo) => { if (photo) send('set_photo', editForm.branchId, { item: editForm.x.id, photo }); else setCmd({ status: 'error', error: a.photoBad }) }} />
              <label><span>{a.productPrice}</span><input inputMode="decimal" value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value.replace(/[^0-9.]/g, '') })} /></label>
              <label><span>{a.productDescription}</span><textarea rows={3} maxLength={500} value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} placeholder={a.descriptionHint} /></label>
              <p className="pa-sheet-p">{a.editOneAtATime}</p>
              <label><span>{a.stockFix}</span>
                <select value={`${editForm.reason}${editForm.sign ?? '+'}`} onChange={(e) => setEditForm({ ...editForm, reason: e.target.value.slice(0, -1), sign: e.target.value.slice(-1) })}>
                  <option value="adjust+">{a.stockMore}</option>
                  <option value="adjust-">{a.stockFewer}</option>
                  <option value="waste-">{a.stockBroken}</option>
                </select></label>
              <label><span>{a.stockHowMany}</span><input inputMode="decimal" value={editForm.change} onChange={(e) => setEditForm({ ...editForm, change: e.target.value.replace(/[^0-9.]/g, '') })} placeholder="0" /></label>
              <label><span>{a.stockNote}</span><input maxLength={80} value={editForm.note} onChange={(e) => setEditForm({ ...editForm, note: e.target.value })} /></label>
              <button className="btn btn-primary btn-block" disabled={!online}>{a.saveChange}</button>
            </form>
          )}
        </Sheet>
      )}
      {prodForm && !catForm && (
        <Sheet title={a.addProduct} onClose={() => setProdForm(null)}>
          {cmd ? <>{cmdState}<button className="btn btn-outline btn-block" onClick={() => { setProdForm(null); setCmd(null) }}>{a.close}</button></> : (
            <form className="pa-form" onSubmit={(e) => {
              e.preventDefault()
              const num = (v) => (v === '' ? undefined : Number(v))
              send('save_product', prodForm.branchId, { name: prodForm.name.trim(), price: Number(prodForm.price || 0), cost: num(prodForm.cost), barcode: prodForm.barcode.trim() || undefined, openingStock: num(prodForm.stock), category: prodForm.category || undefined,
                description: prodForm.description.trim() || undefined, photo: prodForm.photo || undefined })
            }}>
              {branches.length > 1 && (
                <label><span>{a.branchLabel}</span>
                  <select value={prodForm.branchId} onChange={(e) => setProdForm({ ...prodForm, branchId: e.target.value, category: '' })}>
                    {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select></label>
              )}
              <label><span>{a.productName}</span><input required maxLength={120} value={prodForm.name} onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })} /></label>
              <label><span>{a.productCategory}</span>
                <span className="pa-inline">
                  <select value={prodForm.category} onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}>
                    <option value="">{a.noCategory}</option>
                    {catOptions(prodForm.branchId).map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                  <button type="button" className="pa-link" onClick={() => startCategory(true)}>{a.newCategoryShort}</button>
                </span></label>
              <label><span>{a.productPrice}</span><input required inputMode="decimal" value={prodForm.price} onChange={(e) => setProdForm({ ...prodForm, price: e.target.value.replace(/[^0-9.]/g, '') })} placeholder="0" /></label>
              <label><span>{a.productCost}</span><input inputMode="decimal" value={prodForm.cost} onChange={(e) => setProdForm({ ...prodForm, cost: e.target.value.replace(/[^0-9.]/g, '') })} /></label>
              <label><span>{a.productBarcode}</span>
                <span className="pa-inline">
                  <input ref={barcodeBox} value={prodForm.barcode} onChange={(e) => setProdForm({ ...prodForm, barcode: e.target.value })} maxLength={40} />
                  <button type="button" className="pa-scan-btn" onClick={() => setScanning(true)}><Icon name="scan" size={20} />{a.scanButton}</button>
                </span></label>
              {scanning && <BarcodeScan a={a}
                onCode={(code) => { setScanning(false); setProdForm((f) => ({ ...f, barcode: code })) }}
                onClose={(type) => { setScanning(false); if (type) barcodeBox.current?.focus() }} />}
              <label><span>{a.productStock}</span><input inputMode="decimal" value={prodForm.stock} onChange={(e) => setProdForm({ ...prodForm, stock: e.target.value.replace(/[^0-9.]/g, '') })} placeholder="0" /></label>
              <label><span>{a.productDescription}</span><textarea rows={3} maxLength={500} value={prodForm.description} onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })} placeholder={a.descriptionHint} /></label>
              <PhotoPick label={prodForm.photo ? a.photoChange : a.photoAdd} busyText={a.photoWorking} value={prodForm.photo} onPick={(photo) => setProdForm((f) => ({ ...f, photo }))} />
              <p className="pa-sheet-p">{a.addProductHelp}</p>
              <button className="btn btn-primary btn-block" disabled={!online}>{a.addProductButton}</button>
            </form>
          )}
        </Sheet>
      )}
      {catForm && (
        <Sheet title={catForm.sub ? a.newSubCategory : a.newCategory} onClose={() => { setCatForm(null); setCmd(null) }}>
          {cmd ? <>{cmdState}
            {cmd.status === 'done' && catForm.forProduct
              ? <button className="btn btn-primary btn-block" onClick={() => { setProdForm((f) => ({ ...f, category: cmd.result?.category ?? f.category })); setCatForm(null); setCmd(null) }}>{a.backToProduct}</button>
              : <button className="btn btn-outline btn-block" onClick={() => { setCatForm(null); setCmd(null) }}>{a.close}</button>}</> : (
            <form className="pa-form" onSubmit={(e) => {
              e.preventDefault()
              send('save_category', catForm.branchId, { name: catForm.name.trim(), parent: catForm.parent || undefined })
            }}>
              {branches.length > 1 && !catForm.forProduct && (
                <label><span>{a.branchLabel}</span>
                  <select value={catForm.branchId} onChange={(e) => setCatForm({ ...catForm, branchId: e.target.value, parent: '' })}>
                    {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select></label>
              )}
              <label><span>{catForm.sub ? a.subCategoryName : a.categoryName}</span><input required maxLength={60} value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} /></label>
              <label><span>{catForm.sub ? a.mainCategoryLabel : a.categoryUnder}</span>
                <select required={catForm.sub} value={catForm.parent} onChange={(e) => setCatForm({ ...catForm, parent: e.target.value })}>
                  <option value="">{catForm.sub ? a.pickMainCategory : a.mainCategory}</option>
                  {catOptions(catForm.branchId).filter((c) => !c.parentId).map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select></label>
              <p className="pa-sheet-p">{a.addCategoryHelp}</p>
              <button className="btn btn-primary btn-block" disabled={!online || (catForm.sub && !catForm.parent)}>{a.addCategoryButton}</button>
            </form>
          )}
        </Sheet>
      )}
      {closeForm && (
        <Sheet title={`${a.closeShift} · ${closeForm.shift.branch} ${closeForm.shift.counter ?? ''}`} onClose={() => setCloseForm(null)}>
          {cmd ? <>{cmdState}<button className="btn btn-outline btn-block" onClick={() => { setCloseForm(null); setCmd(null) }}>{a.close}</button></> : (
            <form className="pa-form" onSubmit={(e) => { e.preventDefault(); send('close_shift', closeForm.shift.branchId, { shift: closeForm.shift.id, countedCash: Number(closeForm.cash || 0) }) }}>
              <dl className="pa-receipt">
                <div><dt>{a.openingCash}</dt><dd>{rs(closeForm.shift.openingCash)}</dd></div>
                <div><dt>{a.cashTakenWord}</dt><dd>{rs(closeForm.shift.cashTaken)}</dd></div>
                <div className="total"><dt>{a.shouldBe}</dt><dd>{rs(Number(closeForm.shift.openingCash) + Number(closeForm.shift.cashTaken))}</dd></div>
              </dl>
              <label><span>{a.countedCash}</span><input required inputMode="numeric" pattern="[0-9]*" value={closeForm.cash} onChange={(e) => setCloseForm({ ...closeForm, cash: e.target.value.replace(/[^0-9]/g, '') })} placeholder="0" /></label>
              <p className="pa-sheet-p">{a.closeHelp}</p>
              <button className="btn btn-primary btn-block" disabled={!online}>{a.closeButton}</button>
            </form>
          )}
        </Sheet>
      )}
      {buy && (
        <Sheet title={`${buy.supplier} · ${buy.billNo}`} onClose={() => setBuy(null)}>
          <dl className="pa-receipt">
            {buy.lines.map((l, i) => <div key={i}><dt>{l.name} · {qty(l.qty)} × {rs(l.unitCost)}</dt><dd>{rs(l.total)}</dd></div>)}
            {Number(buy.discount) > 0 && <div className="line"><dt>{a.discount}</dt><dd>−{rs(buy.discount)}</dd></div>}
            {Number(buy.tax) > 0 && <div><dt>{a.tax}</dt><dd>{rs(buy.tax)}</dd></div>}
            <div className="total"><dt>{a.total}</dt><dd>{rs(buy.total)}</dd></div>
            <div><dt>{a.paidWord}</dt><dd>{rs(buy.paid)}{buy.method ? ` · ${a.methods[buy.method] ?? buy.method}` : ''}</dd></div>
          </dl>
          <button className="btn btn-outline btn-block" onClick={() => setBuy(null)}>{a.close}</button>
        </Sheet>
      )}
      {bill && (
        <Sheet title={bill.no} onClose={() => setBill(null)}>
          <dl className="pa-receipt">
            <div><dt>{a.when}</dt><dd>{new Date(bill.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Karachi' })}</dd></div>
            <div><dt>{a.where}</dt><dd>{[bill.branch, bill.counter].filter(Boolean).join(' · ')}</dd></div>
            {bill.service && <div><dt>{a.type}</dt><dd>{a.service[bill.service] ?? bill.service}{bill.customer ? ` · ${bill.customer}` : ''}</dd></div>}
            <div className="line"><dt>{a.subtotal}</dt><dd>{rs(bill.subtotal)}</dd></div>
            {Number(bill.discount) > 0 && <div><dt>{a.discount}</dt><dd>−{rs(bill.discount)}</dd></div>}
            {Number(bill.tax) > 0 && <div><dt>{a.tax}</dt><dd>{rs(bill.tax)}</dd></div>}
            <div className="total"><dt>{a.total}</dt><dd>{rs(bill.total)}</dd></div>
            <div><dt>{a.paidBy}</dt><dd>{bill.methods.map((m) => a.methods[m] ?? m).join(', ') || '–'}</dd></div>
          </dl>
          <button className="btn btn-outline btn-block" onClick={() => setBill(null)}>{a.close}</button>
        </Sheet>
      )}
    </div>
  )
}
