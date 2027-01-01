import { useEffect, useRef, useState } from 'react'
import Icon from './Icons.jsx'
import DownloadLink from './DownloadLink.jsx'
import { Monitor, PosBillingScreen } from './Mockups.jsx'

// the POS screen is drawn at this size, then scaled to the monitor (see Monitor)
const FIT = { w: 540, h: 334 }
import { Kicker, Scribble, Squiggle } from './Bits.jsx'
import { sizeLabel } from '../lib/release.js'

const receiptItems = [
  ['Denim Jacket', '3,450'],
  ['Cotton Shirt ×2', '2,980'],
  ['Leather Shoes', '5,990'],
  ['Sports Cap', '890'],
]

function Receipt({ phase, bills }) {
  return (
    <div className="hero-receipt" aria-hidden="true">
      <div className="paper zz">
        <div className="r-head">
          <b>ZAP POS</b>
          <small>Lahore Main · Counter 01</small>
          <small>12-11-2026 · 3:04 PM</small>
        </div>
        <div className="r-rule" />
        {receiptItems.map(([n, p], i) => (
          <div className="r-line" key={n} style={{ animationDelay: `${0.6 + i * 0.35}s` }}><span>{n}</span><span>{p}</span></div>
        ))}
        <div className="r-rule" />
        <div className="r-total"><span>TOTAL</span><span>Rs 13,310</span></div>
        <div className={`r-status ${phase}`}>
          {phase === 'offline' ? `SAVED OFFLINE · #${1042 + bills}` : phase === 'syncing' ? 'SYNCING…' : `SYNCED · #${1042 + bills}`}
        </div>
      </div>
    </div>
  )
}

// Internet demo phases: online → (switch off) offline → (auto, or switch on) syncing → synced → online.
// It's a visual demo: after a few offline bills the internet comes back by itself.
const OFFLINE_MS = 5600
const SYNCED_MS = 2600
const FLY_GAP = 0.38 // seconds between paper planes
// 03390035603 → 0339 0035603 (easier to read and dial)
const spacedPhone = (p = '') => (/^\d{11}$/.test(p) ? `${p.slice(0, 4)} ${p.slice(4)}` : p)

const slipAmounts = ['2,980', '890', '5,990', '3,450', '1,490', '2,250']

// The calm shape behind the scene (owner's choice, 24 Dec 2026): a wide curve in the page's second colour with two thin
// lines following it. Stretches with the section; not on phones and
// tablets (one column), where it cut behind the text.
const HeroCurve = () => (
  <svg className="hero-curve" viewBox="0 0 1366 850" preserveAspectRatio="none" aria-hidden="true">
    <path className="f" d="M611 -40C691 260 831 520 1071 610S1491 700 1691 690V-40Z" />
    <path className="l" d="M551 -40C639 290 791 570 1047 664S1491 756 1691 746" />
    <path className="l far" d="M491 -40C587 320 751 620 1023 718S1491 812 1691 802" />
  </svg>
)

export default function Hero({ hero, brand, links, release }) {
  // the words of the description that are blue (hero.descriptionBlue); not found in it: nothing is blue
  const [before, after] = hero.descriptionBlue ? hero.description.split(hero.descriptionBlue) : [hero.description]
  const [phase, setPhase] = useState('online')
  const [bills, setBills] = useState(0)
  // phones: the stage is drawn 620px wide like on a laptop and scaled to the phone's width (CSS reads --ss); the space this frees is taken back
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const DESIGN = 620
    const fit = () => {
      if (!matchMedia('(max-width: 720px)').matches) { el.style.removeProperty('--ss'); el.style.marginBottom = ''; el.style.marginLeft = ''; return }
      const cs = getComputedStyle(el.parentElement)
      const room = el.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      const ss = Math.min(1, room / DESIGN)
      el.style.setProperty('--ss', ss)
      el.style.marginLeft = `${(room - DESIGN * ss) / 2}px`
      // the receipt and the lower tiles hang up to 136px below the stage, so keep that much room too
      el.style.marginBottom = `${-(1 - ss) * el.offsetHeight + 136 * ss}px`
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el.parentElement)
    return () => ro.disconnect()
  }, [])
  const stage = useRef(null)
  const offline = phase === 'offline'
  const slips = Math.min(bills, slipAmounts.length)

  // Hover: tilt the monitor toward the cursor; floating pieces move at different depths.
  const onMove = (e) => {
    const el = stage.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    el.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  const onLeave = () => {
    stage.current?.style.setProperty('--px', 0)
    stage.current?.style.setProperty('--py', 0)
  }

  // Every time the home page loads (refresh too, owner request): one big lightning bolt strikes down on the right, behind the POS scene (phones: a small one landing on "Pakistan" in the kicker) (the owner app's thunder look),
  // background only: nothing else moves and the page is readable throughout. Not with reduce motion.
  const [storm, setStorm] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setStorm(true)
    const t = setTimeout(() => setStorm(false), 3000)
    return () => clearTimeout(t)
  }, [])

  // Offline: the counter keeps billing locally, one bill every 1.6s.
  useEffect(() => {
    if (!offline) return
    const t = setInterval(() => setBills((b) => b + 1), 1600)
    return () => clearInterval(t)
  }, [offline])

  // Offline for a few seconds, then the internet comes back by itself (timer depends on phase only).
  useEffect(() => {
    if (phase !== 'offline') return
    const t = setTimeout(() => setPhase('syncing'), OFFLINE_MS)
    return () => clearTimeout(t)
  }, [phase])

  // Back online: planes fly (sync), then "all synced", then return to normal.
  useEffect(() => {
    if (phase === 'syncing') {
      const t = setTimeout(() => setPhase('synced'), (1.3 + FLY_GAP * Math.max(0, slips - 1)) * 1000 + 300)
      return () => clearTimeout(t)
    }
    if (phase === 'synced') {
      const t = setTimeout(() => { setPhase('online'); setBills(0) }, SYNCED_MS)
      return () => clearTimeout(t)
    }
  }, [phase, slips])

  const toggle = () => {
    if (offline) setPhase(bills > 0 ? 'syncing' : 'online')
    else if (phase === 'online') { setBills(0); setPhase('offline') }
    // while syncing / synced the demo finishes on its own
  }

  const status = {
    online: <span className="app-user"><i className="live" /> Online · synced</span>,
    offline: <span className="app-user off"><Icon name="wifiOff" size={11} /> Offline · {bills} bills saved</span>,
    syncing: <span className="app-user sync"><Icon name="cloud" size={11} /> Syncing {bills} bills…</span>,
    synced: <span className="app-user"><i className="live" /> All {bills} bills synced</span>,
  }[phase]

  const chip = {
    online: { icon: 'cloud', title: '3 branches synced', sub: 'Last sync 2s ago' },
    offline: { icon: 'wifiOff', title: 'Internet down', sub: `${bills} bills saved, will sync later` },
    syncing: { icon: 'cloud', title: 'Back online', sub: `Syncing ${bills} bills…` },
    synced: { icon: 'check', title: `All ${bills} bills synced`, sub: 'Nothing lost' },
  }[phase]

  const note = offline ? hero.offlineNote : phase === 'online' ? hero.switchNote : hero.syncedNote

  return (
    <section id="home" className={`hero is-${phase}`}>
      <HeroCurve />
      {storm && (
        <svg className="hero-bolt" viewBox="0 230 260 370" aria-hidden="true">
          <defs><filter id="hb-blur" x="-50%" y="-10%" width="200%" height="120%"><feGaussianBlur stdDeviation="7" /></filter></defs>
          <path className="hb-glow" filter="url(#hb-blur)" d="M200 0L197 10L200 20L198 29L194 39L194 48L195 58L193 68L189 77L190 87L191 97L189 107L182 116L180 126L173 134L172 144L176 154L180 164L180 174L183 184L189 192L189 202L185 212L184 223L190 232L189 242L192 252L193 263L197 272L194 283L194 293L187 301L181 310L175 318L173 328L169 338L161 344L155 352L149 360L141 366L137 375L138 386L135 396L127 403L124 413L117 420L114 431L116 441L116 451L115 462L113 471L110 481L107 491L103 501L97 509L87 513L80 522L76 531L71 540L73 550L68 560L74 569L74 580L70 590L70 600" />
          <path className="hb-core" d="M200 0L197 10L200 20L198 29L194 39L194 48L195 58L193 68L189 77L190 87L191 97L189 107L182 116L180 126L173 134L172 144L176 154L180 164L180 174L183 184L189 192L189 202L185 212L184 223L190 232L189 242L192 252L193 263L197 272L194 283L194 293L187 301L181 310L175 318L173 328L169 338L161 344L155 352L149 360L141 366L137 375L138 386L135 396L127 403L124 413L117 420L114 431L116 441L116 451L115 462L113 471L110 481L107 491L103 501L97 509L87 513L80 522L76 531L71 540L73 550L68 560L74 569L74 580L70 590L70 600" />
          <path className="hb-core hb-branch" d="M189 192L191 200L195 207L203 211L207 219L214 223L219 231L222 238L224 247L225 255L231 261L237 267L241 275L244 282L249 289L255 294L259 302" />
          <path className="hb-core hb-branch" d="M173 328L168 334L170 342L167 348L163 354L160 361L164 368L163 376L169 381L162 383L156 386L148 388L145 395L139 399L133 404L132 411L130 418" />
          <path className="hb-core hb-branch" d="M116 451L120 457L119 464L125 466L129 472L128 478L124 483L125 489L126 496L132 494L138 497L145 496L150 500L153 506L153 513L156 519L163 521" />
        </svg>
      )}
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="kicker-wrap">
            <Kicker live>{hero.kicker}</Kicker>
            {storm && (
              <svg className="hero-bolt-sm" viewBox="0 380 260 220" aria-hidden="true">
                <path className="hb-glow" d="M200 0L197 10L200 20L198 29L194 39L194 48L195 58L193 68L189 77L190 87L191 97L189 107L182 116L180 126L173 134L172 144L176 154L180 164L180 174L183 184L189 192L189 202L185 212L184 223L190 232L189 242L192 252L193 263L197 272L194 283L194 293L187 301L181 310L175 318L173 328L169 338L161 344L155 352L149 360L141 366L137 375L138 386L135 396L127 403L124 413L117 420L114 431L116 441L116 451L115 462L113 471L110 481L107 491L103 501L97 509L87 513L80 522L76 531L71 540L73 550L68 560L74 569L74 580L70 590L70 600" />
                <path className="hb-core" d="M200 0L197 10L200 20L198 29L194 39L194 48L195 58L193 68L189 77L190 87L191 97L189 107L182 116L180 126L173 134L172 144L176 154L180 164L180 174L183 184L189 192L189 202L185 212L184 223L190 232L189 242L192 252L193 263L197 272L194 283L194 293L187 301L181 310L175 318L173 328L169 338L161 344L155 352L149 360L141 366L137 375L138 386L135 396L127 403L124 413L117 420L114 431L116 441L116 451L115 462L113 471L110 481L107 491L103 501L97 509L87 513L80 522L76 531L71 540L73 550L68 560L74 569L74 580L70 590L70 600" />
              </svg>
            )}
          </span>

          {/* Headline: what the POS does; the yellow line draws under the last row */}
          <h1 className="h-rows">
            {hero.rows.map((r, i) => (
              <span className="hr-row" key={r.accent}>
                {r.lead} <span className="hl">{r.accent}</span>
                {i === hero.rows.length - 1 && <Squiggle />}
                {/* a real space between the lines, so Google and screen readers read "Pakistan for", not "Pakistanfor" */}
                {i < hero.rows.length - 1 && ' '}
              </span>
            ))}
          </h1>

          <p className="lead">{before}{after !== undefined && <strong className="hl">{hero.descriptionBlue.replace(/(\d)-(?=day)/, '$1\u2011')}</strong>}{after}</p>

          <div className="hero-actions">
            <DownloadLink href={links.windowsInstaller} className="btn btn-primary btn-lg"><Icon name="windows" size={16} fill /> {hero.primaryCta}</DownloadLink>
            <a href={links.demo} data-track="demo" className="btn btn-quiet btn-lg cta-demo"><Icon name="whatsappLogo" size={22} fill /> {hero.secondaryCta}</a>
          </div>

          {release && <p className="dl-note">{hero.downloadNote} · Version {release.version} · {sizeLabel(release.size)}</p>}

          {/* Owner app + WhatsApp number up top, so visitors see at once that there is a phone app and who to call */}
          <div className="hero-stores">
            <a href={links.googlePlay} data-track="android" className="store"><Icon name="android" size={30} fill /><span><small>{hero.appSmall}</small>{hero.android}</span></a>
            <a href={links.appStore} data-track="ios" className="store"><Icon name="apple" size={30} fill /><span><small>{hero.appSmall}</small>{hero.iphone}</span></a>
            <a href={links.whatsapp} data-track="whatsapp" className="store wa"><Icon name="whatsappLogo" size={28} fill /><span><small>{hero.whatsappSmall}</small>{spacedPhone(brand.phone)}</span></a>
          </div>

          {/* Internet switch: turn it off and the POS on the right keeps billing offline */}
          <div className="net-toggle-row">
            <button
              className={`net-toggle ${offline ? 'off' : 'on'}`}
              onClick={toggle}
              role="switch"
              aria-checked={!offline}
            >
              <Icon name={offline ? 'wifiOff' : 'wifi'} size={16} />
              <span>{hero.switchLabel}</span>
              <span className="nt-track"><span className="nt-knob" /></span>
              <b>{offline ? 'OFF' : 'ON'}</b>
            </button>
            <Scribble dir="left" className="net-note">{note}</Scribble>
          </div>

          <ul className="trust">
            {hero.trust.map((t) => <li key={t}><Icon name="check" size={13} />{t}</li>)}
          </ul>
        </div>

        <div className="hero-stage" ref={stage} onPointerMove={onMove} onPointerLeave={onLeave}>
          <Monitor className="hero-monitor" fit={FIT}><PosBillingScreen status={status} /></Monitor>
          <Receipt phase={phase} bills={bills} />
          <div className={`hero-chip ${phase}`}>
            <span className="chip-ic"><Icon name={chip.icon} size={15} /></span>
            <div>
              <b>{chip.title}</b>
              <small>{chip.sub}</small>
              {phase === 'syncing' && <span className="sync-bar"><i /></span>}
            </div>
            {offline && bills > 0 && <span className="chip-count" key={bills}>{bills}</span>}
          </div>
          {/* Offline bills pile up as paper slips; when the internet is back they fold into paper planes and fly to the cloud */}
          {(offline || phase === 'syncing') && slips > 0 && (
            <div className={`slip-stack ${phase}`} aria-hidden="true">
              {Array.from({ length: slips }, (_, i) => (
                <span
                  className="slip paper"
                  key={i}
                  style={{ '--i': i, animationDelay: phase === 'syncing' ? `${(slips - 1 - i) * FLY_GAP}s` : '0s' }}
                >
                  <small>BILL #{1043 + i}</small>
                  <b>Rs {slipAmounts[i]}</b>
                </span>
              ))}
            </div>
          )}
          {phase === 'syncing' && (
            <div className="plane-layer" aria-hidden="true">
              {Array.from({ length: slips }, (_, i) => (
                <span className="plane" key={i} style={{ animationDelay: `${i * FLY_GAP}s` }}><Icon name="plane" size={24} /></span>
              ))}
            </div>
          )}
          {/* Feature cards float around the monitor (calm bob; hidden on small screens) */}
          {hero.floatCards?.map((c, i) => (
            <div className={`fcard fc${i + 1}`} key={c.title} style={{ '--d': `${i * -0.7}s` }} aria-hidden="true">
              <img src={`/media/features/${c.icon}.svg`} alt="" width="64" height="64" decoding="async" />
              <div><b>{c.title}</b><small>{c.sub}</small></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
