import { useEffect, useState } from 'react'

// The big monitor in the hero (owner request, 2 Jan 2027): one real ZAP POS screen for each kind of business, changing slowly.
// Every picture is the software itself (never a drawing), fitted into the monitor's curved glass and saved at two sizes in
// /media/screens: monitor-*.webp is the empty monitor, the others are only the glass, laid over it. Text: hero.screens.
const SHOW_MS = 5000
const src = (n, w) => `/media/screens/${n}-${w}.webp`
const set = (n) => ({ src: src(n, 1104), srcSet: `${src(n, 1104)} 1104w, ${src(n, 2208)} 2208w`, sizes: '(max-width: 899px) 100vw, 62vw', width: 2208, height: 1689 })

export default function HeroScreens({ screens, label }) {
  const [[at, was], setBoth] = useState([0, -1])   // the one on show, and the one before it
  const setAt = (n) => setBoth(([a, w]) => (n === a ? [a, w] : [n, a]))
  const [hold, setHold] = useState(false)     // a visitor chose one, or is looking at it: it stays
  const [all, setAll] = useState(false)       // the other screens load after the page is ready, so the first one is fast
  useEffect(() => {
    const go = () => setAll(true)
    if (document.readyState === 'complete') { const t = setTimeout(go, 600); return () => clearTimeout(t) }
    window.addEventListener('load', go, { once: true })
    return () => window.removeEventListener('load', go)
  }, [])
  useEffect(() => {
    if (!all || hold || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setAt((at + 1) % screens.length), SHOW_MS)
    return () => clearTimeout(t)
  }, [all, hold, at, screens.length])
  return (
    <div className="hs">
      <div className="hs-monitor" onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={(e) => e.pointerType === 'mouse' && setHold(false)}>
        <img className="hs-body" {...set('monitor')} alt="" />
        {screens.map((s, i) => (i === 0 || all) && (
          <img key={s.img} className={`hs-screen${i === at ? ' on' : i === was ? ' was' : ''}`} {...set(s.img)} alt={i === at ? s.alt : ''} fetchpriority={i === 0 ? 'high' : 'low'} decoding="async" />
        ))}
      </div>
      <div className="hs-tabs" role="group" aria-label={label}>
        {screens.map((s, i) => <button key={s.img} type="button" className={i === at ? 'on' : ''} aria-pressed={i === at} onClick={() => { setAt(i); setHold(true) }}>{s.label}</button>)}
      </div>
    </div>
  )
}
