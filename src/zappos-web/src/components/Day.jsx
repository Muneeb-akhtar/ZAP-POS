import { useEffect, useRef, useState } from 'react'
import Icon from './Icons.jsx'
import { Kicker } from './Bits.jsx'

// "A day at your counter": the day's moments listed on the left, one realistic ZAP POS window on the right.
// It plays by itself while on screen (a moment every DWELL ms, looping). Hovering a moment opens it (play waits
// until the mouse leaves the list); clicking a moment jumps there and stops the play. Under the window a thin 6 AM to midnight bar shows where in the day we are.
// Reduced motion: nothing advances on its own. Texts come from content.day; the figures inside the window are
// fixed sample data.

// desktop: 5 s a moment (owner request, 16 Dec 2026); the beats inside a moment run at 0.7x so all of them show in time
const DWELL = 5000, DESK_BEATS = 0.7
// phones: new visitors scroll past quickly, so each moment is shorter and its little beats run faster
const FAST_DWELL = 4200, FAST_BEATS = 0.55
const DAY_FROM = 6, DAY_TO = 24
const hourOf = (t) => { const [hm, ap] = t.split(' '); const [h, m] = hm.split(':').map(Number); return (h % 12) + (ap === 'PM' ? 12 : 0) + m / 60 }

const NOTES = [['1,000', 3, '3,000'], ['500', 2, '1,000'], ['100', 8, '800'], ['50', 4, '200']]
const QUEUE = [['#0451', '3:04 PM', '2,350'], ['#0452', '3:11 PM', '890'], ['#0453', '3:26 PM', '6,400'], ['#0454', '3:47 PM', '1,150']]
// Sneakers on the shelf through the day (9 AM to 6 PM), drawn as a line that crosses the reorder level
const SHELF = [24, 22, 19, 17, 14, 12, 9, 6, 4, 3]
const SHELF_X = (i) => 20 + i * 40
const shelfY = (v) => 100 - v * 3.6
const SHELF_PATH = SHELF.map((v, i) => `${i ? 'L' : 'M'}${SHELF_X(i)} ${shelfY(v)}`).join(' ')
// the order counters sell the Denim Jacket in (index = counter); the 4th try finds it sold out
const SALES = [1, 0, 2, 1]
const BRANCHES = [['Gulberg', 486900], ['Main Branch', 412600], ['DHA', 340500]]
const SIDE = { open: 'drawer', counters: 'receipt', offline: 'receipt', stock: 'box', phone: 'chart' }
const CRUMB = { open: 'Shift', counters: 'Billing', offline: 'Bills', stock: 'Inventory', phone: 'Reports' }
const TICKS = Array.from({ length: DAY_TO - DAY_FROM + 1 }, (_, i) => DAY_FROM + i)
const BEATS = { open: [1900], counters: [1200, 2500, 3800, 5000], offline: [900, 3600, 4300, 4700, 5100], stock: [1700, 3300, 4700], phone: [700] }

const fmt = (n) => n.toLocaleString('en-US')

// counts a figure up from 0 each time `run` changes to a new value (instant with reduced motion)
function useCount(to, run, reduced, ms = 1100) {
  const [at, setAt] = useState({ run: '', v: to })
  useEffect(() => {
    if (reduced || !run) return undefined
    const t0 = performance.now()
    let raf = requestAnimationFrame(function step(now) {
      const p = Math.min(1, (now - t0) / ms)
      setAt({ run, v: Math.round(to * (1 - (1 - p) ** 4)) })
      if (p < 1) raf = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(raf)
  }, [to, run, reduced, ms])
  // the first frame of a new run is already 0, so the old total never flashes
  if (reduced || !run) return to
  return at.run === run ? at.v : 0
}

export default function Day({ data }) {
  const stops = data.stops
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [inView, setInView] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [fast, setFast] = useState(false)
  const [hover, setHover] = useState(false) // mouse over the list: hovered moment shows, play waits
  const [beat, setBeat] = useState({ at: 0, n: 0 }) // quiet beats inside a scene (0, 1, 2, …), kept with the moment they belong to
  const step = beat.at === active ? beat.n : 0 // so a new moment never shows the old one's beats, not even for one frame
  const scene = stops[active]?.visual

  useEffect(() => {
    setReduced(matchMedia('(prefers-reduced-motion: reduce)').matches)
    setFast(matchMedia('(max-width: 900px)').matches)
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const running = playing && inView && !reduced && !hover
  const dwell = fast ? FAST_DWELL : DWELL
  useEffect(() => {
    if (!running) return undefined
    const t = setTimeout(() => setActive((a) => (a + 1) % stops.length), dwell)
    return () => clearTimeout(t)
  }, [running, active, stops.length, dwell])

  useEffect(() => {
    const beats = BEATS[scene] ?? []
    if (reduced) { setBeat({ at: active, n: beats.length }); return undefined }
    setBeat({ at: active, n: 0 })
    const timers = beats.map((ms, i) => setTimeout(() => setBeat({ at: active, n: i + 1 }), ms * (fast ? FAST_BEATS : DESK_BEATS)))
    return () => timers.forEach(clearTimeout)
  }, [scene, active, reduced, fast])

  const opening = useCount(5000, scene === 'open' ? `o${active}` : '', reduced, 1400)
  const zSales = useCount(412600, scene === 'phone' ? `z${active}` : '', reduced, 1400)
  const zAll = useCount(1240000, scene === 'phone' && step >= 1 ? `p${active}` : '', reduced, 1500)
  // three counters, one stock: each beat one counter sells a jacket; the last try is refused
  const left = 3 - Math.min(step, 3)
  const lastSale = scene === 'counters' && step >= 1 && step <= 3 ? SALES[step - 1] : -1
  const counterState = (i) => {
    if (step >= 4 && i === SALES[3]) return 'blocked'
    if (step < 4 && SALES[step] === i) return 'billing'
    return SALES.slice(0, Math.min(step, 3)).includes(i) ? 'sold' : 'idle'
  }
  const order = stops.map((x) => x.visual)
  const pane = (v) => (v === scene ? 'on' : order.indexOf(v) < active ? 'was' : '')
  const pick = (i) => { setActive(i); setPlaying(false) }
  // pointer devices only: hovering a moment opens it; leaving the list lets the day play on from there
  // (after a short rest on it, so moving the mouse across the list does not make it flicker)
  const rest = useRef(0)
  const peek = (i) => {
    clearTimeout(rest.current)
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) rest.current = setTimeout(() => { setHover(true); setActive(i) }, 160)
  }
  useEffect(() => () => clearTimeout(rest.current), [])
  const pos = (h) => `${((h - DAY_FROM) / (DAY_TO - DAY_FROM)) * 100}%`
  const offline = scene === 'offline' && step < 2
  const synced = scene === 'offline' ? Math.max(0, step - 1) : 0
  const waiting = offline ? 46 : Math.max(0, 46 - synced * 12)

  return (
    <section id="day" className="day" ref={ref}>
      <div className="container">
        <div className="day-head">
          <div>
            <Kicker icon="sun">{data.kicker}</Kicker>
            <h2>{data.title} <span className="hl">{data.titleHighlight}</span></h2>
          </div>
          <p>{data.description}</p>
        </div>

        <div className="dw">
          <ol className="dw-list" onMouseLeave={() => { clearTimeout(rest.current); setHover(false) }}>
            {stops.map((s, i) => (
              <li key={s.time} className={i === active ? 'on' : ''} onMouseEnter={() => peek(i)}>
                <button type="button" onClick={() => pick(i)} aria-expanded={i === active}>
                  <span className="dw-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="dw-ttl"><small>{s.time} · {s.period}</small>{s.title}</span>
                </button>
                <div className="dw-body"><div><p>{s.text}</p></div></div>
                {i === active && <i className={`dw-prog ${running ? 'run' : ''}`} key={`${active}-${running}`} style={{ animationDuration: `${dwell}ms` }} />}
              </li>
            ))}
          </ol>

          <div className="dw-stage">
            <div className="dw-backdrop">
              <div className="dw-win" aria-hidden="true">
                <div className="dw-title">
                  <span className="dw-logo"><Icon name="zap" size={10} fill /></span>
                  <span>ZAP POS</span><em>Main Branch · Counter 01</em>
                  <span className="dw-ctl"><i /><i /><i /></span>
                </div>
                <div className="dw-frame">
                  <nav className="dw-side">
                    {['receipt', 'box', 'drawer', 'users', 'chart'].map((n) => <span key={n} className={SIDE[scene] === n ? 'on' : ''}><Icon name={n} size={15} /></span>)}
                  </nav>
                  <div className="dw-main">
                    <div className="dw-tool">
                      <span className="dw-crumb">{CRUMB[scene]}</span>
                      <span className="dw-search"><Icon name="search" size={13} />Search item or scan barcode<kbd>F2</kbd></span>
                    </div>
                    <div className="dw-panes">

                      <div className={`dw-pane dw-open ${pane('open')}`}>
                        <div className="dw-ph"><div><b>Open shift</b><small>Counter 01 · Cashier 1</small></div><span className="dw-chip">Today</span></div>
                        <table className="dw-t">
                          <thead><tr><th>Note</th><th>Count</th><th>Amount</th></tr></thead>
                          <tbody>{NOTES.map(([n, c, a]) => <tr key={n}><td>Rs {n}</td><td>{c}</td><td>{a}</td></tr>)}</tbody>
                          <tfoot><tr><td colSpan="2">Opening cash</td><td>Rs {fmt(opening)}</td></tr></tfoot>
                        </table>
                        <div className="dw-kpis">
                          <div><small>Yesterday</small><b>Rs 182,400</b></div>
                          <div><small>New prices today</small><b>3 items</b></div>
                        </div>
                        <span className={`dw-btn ${step >= 1 ? 'ok' : ''}`}>{step >= 1 ? <><Icon name="check" size={13} /> Shift open at 9:00 AM</> : 'Start shift'}</span>
                        {scene === 'open' && !reduced && <span className="dw-cursor" key={active}><svg viewBox="0 0 16 20" width="16" height="20"><path d="M1 1v15l4-4 3 7 3-1.4-3-6.6h6z" /></svg></span>}
                      </div>

                      <div className={`dw-pane ${pane('counters')}`}>
                        <div className="dw-ph"><div><b>Shop network</b><small>3 counters · one shared stock</small></div><span className="dw-chip good">All connected</span></div>
                        <div className="dw-net">
                          <div className={`dw-hub ${left === 0 ? 'out' : ''}`}>
                            <span className="dw-hub-ic"><Icon name="server" size={16} /></span>
                            <div><b>Main PC</b><small>Stock for every counter</small></div>
                            <div className="dw-hub-n"><small>Denim Jacket</small><b key={left} className="dw-flip">{left === 0 ? 'Sold out' : `${left} left`}</b></div>
                          </div>
                          <svg className="dw-wires" viewBox="0 0 600 60" preserveAspectRatio="none">
                            {[100, 300, 500].map((x, i) => <path key={x} d={`M300 0 C300 30 ${x} 30 ${x} 60`} className={lastSale === i ? 'on' : ''} />)}
                          </svg>
                          <div className="dw-cnts">
                            {['01', '02', '03'].map((c, i) => {
                              const st = counterState(i)
                              return (
                                <div key={c} className={`dw-cnt ${st}`}>
                                  <span className="dw-cnt-h"><Icon name="monitor" size={14} />Counter {c}</span>
                                  <b>{{ idle: 'Ready', billing: 'Scanning…', sold: 'Sold', blocked: 'Out of stock' }[st]}</b>
                                  <small>{{ idle: 'Waiting for a customer', billing: 'Denim Jacket', sold: 'Denim Jacket · synced', blocked: 'Last one went on Counter 03' }[st]}</small>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      </div>

                      <div className={`dw-pane ${pane('offline')}`}>
                        <div className="dw-ph"><div><b>Today's bills</b><small>{offline ? 'Saved on this PC, will sync' : 'Back online at 4:10 PM'}</small></div><span className={`dw-chip ${waiting ? 'warn' : 'good'}`}>{waiting ? `${waiting} to sync` : 'All synced'}</span></div>
                        <table className="dw-t dw-q">
                          <thead><tr><th>Bill</th><th>Time</th><th>Rs</th><th>Cloud</th></tr></thead>
                          <tbody>{QUEUE.map(([n, t, a], i) => (
                            <tr key={n}><td>{n}</td><td>{t}</td><td>{a}</td><td className={i < synced ? 'good' : 'warn'}>{i < synced ? 'Synced' : 'On this PC'}</td></tr>
                          ))}</tbody>
                        </table>
                        <p className={`dw-note ${step >= 1 ? 'on' : ''}`}>Billing never stopped. The counter PC stayed on its UPS.</p>
                      </div>

                      <div className={`dw-pane ${pane('stock')}`}>
                        <div className="dw-ph"><div><b>Sneakers</b><small>Main Branch · reorder at 10</small></div><span className={`dw-chip ${step >= 1 ? 'warn' : ''}`}>{step >= 1 ? '3 left' : 'Stock today'}</span></div>
                        <div className="dw-chart">
                          <svg viewBox="0 0 400 112" preserveAspectRatio="none">
                            <path className="area" d={`${SHELF_PATH} L380 104 L20 104 Z`} />
                            <line className="reorder" x1="0" x2="400" y1={shelfY(10)} y2={shelfY(10)} />
                            <path className="line" d={SHELF_PATH} />
                          </svg>
                          <span className="dw-reo" style={{ top: `${(shelfY(10) / 112) * 124}px` }}>Reorder at 10</span>
                          <span className={`dw-alert ${step >= 1 ? 'on' : ''}`} style={{ left: `${(SHELF_X(6) / 400) * 100}%`, top: `${(shelfY(SHELF[6]) / 112) * 124}px` }}><i />Alert sent · 4:12 PM</span>
                          <div className="dw-axis"><span>9 AM</span><span>12 PM</span><span>3 PM</span><span>6 PM</span></div>
                        </div>
                        <div className="dw-acts">
                          <div className={step >= 2 ? 'done' : ''}>
                            <span className="dw-act-ic"><Icon name="swap" size={15} /></span>
                            <div><b>Transfer from Gulberg</b><small>14 pairs in stock there</small></div>
                            <em>{step >= 2 ? 'On the way · 10 pairs' : 'Request 10'}</em>
                          </div>
                          <div className={step >= 3 ? 'done' : ''}>
                            <span className="dw-act-ic"><Icon name="cart" size={15} /></span>
                            <div><b>Order from Star Garments</b><small>Supplier · last price Rs 2,400</small></div>
                            <em>{step >= 3 ? 'PO-0087 sent · 20 pairs' : 'Order 20'}</em>
                          </div>
                        </div>
                      </div>

                      <div className={`dw-pane ${pane('phone')}`}>
                        <div className="dw-ph"><div><b>Day closed</b><small>Z report · Counter 01</small></div><span className="dw-chip">11:00 PM</span></div>
                        <table className="dw-t dw-z">
                          <tbody>
                            <tr><td>Bills</td><td>138</td></tr>
                            <tr><td>Cash</td><td>Rs 301,200</td></tr>
                            <tr><td>Card and wallets</td><td>Rs 111,400</td></tr>
                          </tbody>
                          <tfoot><tr><td>Sales</td><td>Rs {fmt(zSales)}</td></tr></tfoot>
                        </table>
                      </div>
                    </div>

                  </div>
                </div>
                <div className={`dw-status ${offline ? 'warn' : ''} ${scene === 'offline' && !offline && synced < QUEUE.length ? 'busy' : ''}`}>
                  <span><i />{offline ? 'Internet down · billing offline' : scene === 'offline' ? 'Online · syncing' : 'Online · synced'}</span>
                  <span>{offline ? 'On UPS' : 'Shop network · 3 counters'}</span>
                </div>
              </div>

              <div className={`dw-prop dw-slip ${scene === 'open' && step >= 1 ? 'on' : ''}`} aria-hidden="true">
                <b>ZAP POS</b><span>Main Branch · Counter 01</span>
                <hr /><p><span>Shift opened</span><span>9:00 AM</span></p><p><span>Cashier</span><span>Cashier 1</span></p>
                <hr />{NOTES.map(([n, c, a]) => <p key={n}><span>{n} × {c}</span><span>{a}</span></p>)}
                <hr /><p className="tot"><span>Opening cash</span><span>5,000</span></p>
              </div>


              <div className={`dw-prop dw-router ${scene === 'offline' ? 'on' : ''} ${offline ? 'down' : ''}`} aria-hidden="true">
                <i className="ant a1" /><i className="ant a2" />
                <div className="body">
                  <span className="led pw" /><span className="led net" /><span className="led wifi" />
                  <em>{offline ? 'No internet' : 'Connected'}</em>
                </div>
              </div>


              <div className={`dw-phone ${scene === 'phone' && step >= 1 ? 'on' : ''}`} aria-hidden="true">
                <i className="dw-key k1" /><i className="dw-key k2" /><i className="dw-key k3" /><i className="dw-key kr" />
                <div className="dw-pscreen">
                  <div className="dw-pstatus">
                    <b>11:00</b>
                    <span>
                      <svg width="14" height="10" viewBox="0 0 16 11"><path d="M8 10.2 5.9 8a3 3 0 0 1 4.2 0L8 10.2Zm-4-4.1a6 6 0 0 1 8 0l-1.3 1.4a4.1 4.1 0 0 0-5.4 0L4 6.1ZM1.3 3.3a9.8 9.8 0 0 1 13.4 0l-1.3 1.4a7.9 7.9 0 0 0-10.8 0L1.3 3.3Z" /></svg>
                      <svg width="22" height="10" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="12" height="8" rx="2.2" /><path d="M24 4v4c.9-.3 1.5-1.1 1.5-2S24.9 4.3 24 4Z" opacity=".5" /></svg>
                    </span>
                  </div>
                  <span className="dw-island" />
                  <div className="dw-phead"><b>Sales</b><span>All branches <Icon name="chevD" size={11} /></span></div>
                  <div className="dw-pbody">
                    <small>Today</small>
                    <strong>Rs {fmt(zAll)}</strong>
                    <span className="dw-pmeta">412 bills · 3 branches</span>
                    <ul>
                      {BRANCHES.map(([n, v]) => <li key={n}><span>{n}</span><b>{fmt(v)}</b></li>)}
                    </ul>
                  </div>
                  <nav className="dw-ptabs">
                    {[['home', 'Home'], ['receipt', 'Bills'], ['box', 'Stock'], ['menu', 'More']].map(([ic, l], i) => <span key={l} className={i === 0 ? 'on' : ''}><Icon name={ic} size={15} />{l}</span>)}
                  </nav>
                  <span className="dw-hbar" />
                </div>
              </div>
            </div>

            <div className="dw-day">
              <div className="dw-track">
                {TICKS.map((h) => <span key={h} className={`dw-tick ${h % 6 === 0 ? 'major' : ''}`} style={{ left: pos(h) }} />)}
                {stops.map((s, i) => <button key={s.time} type="button" style={{ left: pos(hourOf(s.time)) }} className={i === active ? 'on' : ''} onClick={() => pick(i)} aria-label={`${s.time}, ${s.period}`} />)}
                <span className="dw-now" style={{ left: pos(hourOf(stops[active].time)) }} />
              </div>
              <div className="dw-scale"><span>6 AM</span><span>Noon</span><span>6 PM</span><span>Midnight</span></div>
              <button type="button" className="dw-pp" onClick={() => setPlaying((p) => !p)} aria-label={running ? 'Pause' : 'Play'}>
                {running ? <span className="dw-pause" /> : <Icon name="play" size={10} fill />}
              </button>
            </div>
            {data.sampleNote && <p className="dw-sample">{data.sampleNote}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
