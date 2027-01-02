import { useEffect, useState } from 'react'
import Icon from './Icons.jsx'

// The big monitor in the hero (owner request, 2 Jan 2027): one real ZAP POS screen for each kind of business. It moves on by itself and the
// name of the business above it changes with it; the dots go straight to one. The feature boxes (hero.floatCards) float over and under it.
// Every picture is the software itself (never a drawing), fitted into the monitor's curved glass and saved at two sizes in
// /media/screens: monitor-*.webp is the empty monitor, the others are only the glass, laid over it. Text: hero.screens.
const SHOW_MS = 4500
const src = (n, w) => `/media/screens/${n}-${w}.webp`
const set = (n) => ({ src: src(n, 1104), srcSet: `${src(n, 1104)} 1104w, ${src(n, 2208)} 2208w`, sizes: '(max-width: 999px) 100vw, 60vw', width: 2208, height: 1689 })

const Boxes = ({ cards, from, className }) => (
  <div className={`hs-boxes ${className}`} aria-hidden="true">
    {cards.map((c, i) => (
      <div className="hs-box" key={c.title} style={{ '--d': `${(from + i) * -0.9}s` }}>
        <img src={`/media/features/${c.icon}.svg`} alt="" width="64" height="64" decoding="async" />
        <b>{c.title}</b><small>{c.sub}</small>
      </div>
    ))}
  </div>
)

// The ZAP receipt under the monitor prints the bill that is on the screen; its stamp follows the Internet switch.
function Receipt({ screen, phase, bills }) {
  return (
    <div className="hero-receipt" aria-hidden="true">
      <div className="paper zz">
        <div className="r-head">
          <b>ZAP POS</b>
          <small>{screen.shop}</small>
          <small>Counter 01 · 3:04 PM</small>
        </div>
        <div className="r-rule" />
        <div className="r-lines" key={screen.img}>
          {screen.bill.map(([n, p], i) => <div className="r-line" key={n} style={{ animationDelay: `${0.5 + i * 0.3}s` }}><span>{n}</span><span>{p}</span></div>)}
        </div>
        <div className="r-rule" />
        <div className="r-total"><span>TOTAL</span><span>Rs {screen.total}</span></div>
        <div className={`r-status ${phase}`}>
          {phase === 'offline' ? `SAVED OFFLINE · #${1042 + bills}` : phase === 'syncing' ? 'SYNCING…' : `SYNCED · #${1042 + bills}`}
        </div>
      </div>
    </div>
  )
}

export default function HeroScreens({ screens, label, cards = [], phase, bills, children }) {
  const [[at, was], setBoth] = useState([0, -1])   // the one on show, and the one before it
  const show = (n) => setBoth(([a, w]) => (n === a ? [a, w] : [n, a]))
  const [all, setAll] = useState(false)            // the other screens load after the page is ready, so the first one is fast
  useEffect(() => {
    const go = () => setAll(true)
    if (document.readyState === 'complete') { const t = setTimeout(go, 600); return () => clearTimeout(t) }
    window.addEventListener('load', go, { once: true })
    return () => window.removeEventListener('load', go)
  }, [])
  useEffect(() => {
    if (!all || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => show((at + 1) % screens.length), SHOW_MS)
    return () => clearTimeout(t)
  }, [all, at, screens.length])
  return (
    <div className="hs">
      <Boxes cards={cards.slice(0, 5)} from={0} className="top" />
      <div className="hs-head">
        <p className="hs-name" key={at}><Icon name="zap" size={20} fill /> {screens[at].label}</p>
        <div className="hs-dots" role="group" aria-label={label}>
          {screens.map((s, i) => <button key={s.img} type="button" className={i === at ? 'on' : ''} aria-label={s.label} aria-pressed={i === at} onClick={() => show(i)} />)}
        </div>
      </div>
      <div className="hs-monitor">
        <img className="hs-body" {...set('monitor')} alt="" />
        {screens.map((s, i) => (i === 0 || all) && (
          <img key={s.img} className={`hs-screen${i === at ? ' on' : i === was ? ' was' : ''}`} {...set(s.img)} alt={i === at ? s.alt : ''} fetchpriority={i === 0 ? 'high' : 'low'} decoding="async" />
        ))}
        <Receipt screen={screens[at]} phase={phase} bills={bills} />
        {children}
      </div>
      <Boxes cards={cards.slice(5)} from={5} className="low" />
    </div>
  )
}
