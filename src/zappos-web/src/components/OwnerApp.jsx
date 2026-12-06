import { useEffect, useRef, useState } from 'react'
import Icon, { Logo } from './Icons.jsx'
import { Kicker } from './Bits.jsx'

// "Every branch, in your pocket": the owner app (zappos.pk/account) drawn as its real Home screen on a phone.
// It is a picture, not the live app: every figure comes from `data.phone` in landing-content.json and is example data.
// The look copies account/PhoneConsole.jsx (Home tab); styles are the "Owner app on a phone" block of styles.css.
// Motion, all calm: when the phone scrolls into view its cards rise in one by one and the bars grow; while the page keeps
// scrolling, the phone's own screen glides up a little (as if the owner were scrolling it). Without JavaScript, or with
// reduced motion, the screen is simply shown finished.
export default function OwnerApp({ data, links }) {
  const phone = useRef(null)
  const [phase, setPhase] = useState('static')   // static (server HTML) → ready (hidden, waiting) → in (playing)

  useEffect(() => {
    const el = phone.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setPhase('ready')
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { setPhase('in'); io.disconnect() } }, { threshold: 0.3 })
    io.observe(el)
    let raf = 0
    const glide = () => {
      raf = 0
      const r = el.getBoundingClientRect(), vh = window.innerHeight
      el.style.setProperty('--oa-p', Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.95))).toFixed(3))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(glide) }
    glide()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])

  if (!data?.title) return null
  const p = data.phone
  const max = Math.max(1, ...p.week.map((d) => d.v))

  return (
    <section id="owner-app" className="section oa-sec">
      <div className="container oa-grid">
        <div className="oa-copy">
          <Kicker icon="phone">{data.kicker}</Kicker>
          <h2>{data.title} <span className="hl">{data.titleHighlight}</span></h2>
          <p className="oa-lead">{data.description}</p>
          <ul className="oa-points">
            {data.points.map((x) => (
              <li key={x.title}>
                <span className="oa-pi"><Icon name={x.icon} size={20} /></span>
                <span><b>{x.title}</b><span className="oa-pt">{x.text}</span></span>
              </li>
            ))}
          </ul>
          <div className="oa-cta">
            <a href={links.portal} data-track="owner-app" className="btn btn-primary btn-lg">{data.cta} <Icon name="arrow" size={16} /></a>
            <small>{data.ctaNote}</small>
          </div>
        </div>

        <div className="oa-stage">
          <div ref={phone} className={`oa-phone${phase === 'static' ? '' : ' oa-ready'}${phase === 'in' ? ' in' : ''}`} role="img" aria-label={data.phoneLabel}>
            <i className="oa-key k1" aria-hidden="true" /><i className="oa-key k2" aria-hidden="true" /><i className="oa-key k3" aria-hidden="true" /><i className="oa-key kr" aria-hidden="true" />
            <div className="oa-screen" aria-hidden="true">
              <div className="oa-status">
                <b>9:41</b>
                <span className="oa-sicons">
                  <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.5" y="5" width="3" height="6" rx="1" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" /><rect x="13.5" y="0" width="3" height="11" rx="1" /></svg>
                  <svg width="16" height="11" viewBox="0 0 16 11"><path d="M8 10.2 5.9 8a3 3 0 0 1 4.2 0L8 10.2Zm-4-4.1a6 6 0 0 1 8 0l-1.3 1.4a4.1 4.1 0 0 0-5.4 0L4 6.1ZM1.3 3.3a9.8 9.8 0 0 1 13.4 0l-1.3 1.4a7.9 7.9 0 0 0-10.8 0L1.3 3.3Z" /></svg>
                  <svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="17" height="8" rx="2.2" /><path d="M24 4v4c.9-.3 1.5-1.1 1.5-2S24.900 4.300 24 4Z" opacity=".5" /></svg>
                </span>
              </div>
              <span className="oa-island" />
              <header className="oa-head">
                <div>
                  <h3>{p.title}</h3>
                  <span className="oa-picker"><i className="oa-live" />{p.branchLabel}<Icon name="chevD" size={13} /></span>
                </div>
                <span className="oa-logo"><Logo size={24} /></span>
              </header>

              <div className="oa-scroll"><div className="oa-body">
                <p className="oa-hello">{p.greeting}<span>{p.name}</span></p>
                <div className="oa-actions">
                  <span className="oa-act green"><Icon name="drawer" size={15} /> {p.cashDrawers}</span>
                  <span className="oa-act blue"><Icon name="plus" size={15} /> {p.openShift}</span>
                </div>
                <div className="oa-tiles">
                  {p.tiles.map((t) => (
                    <div className="oa-tile" key={t.label}>
                      <span className="oa-tile-top"><i className={`oa-ico ${t.tone}`}><Icon name={t.icon} size={14} /></i><small>{t.label}</small></span>
                      <b>{t.value}</b>
                      <small>{t.sub}</small>
                    </div>
                  ))}
                </div>
                <section className="oa-card">
                  <h4>{p.weekTitle}</h4>
                  <div className="oa-week">
                    {p.week.map((d, i) => (
                      <span key={i} className={i === p.week.length - 1 ? 'today' : ''} style={{ '--h': `${Math.max(6, (d.v / max) * 100)}%`, '--i': i }}>
                        <i /><small>{i === p.week.length - 1 ? p.today : d.d}</small>
                      </span>
                    ))}
                  </div>
                </section>
                <div className="oa-row-h"><h4>{p.recentTitle}</h4><span>{p.seeAll}</span></div>
                <div className="oa-card oa-list">
                  {p.bills.map((b) => (
                    <div className="oa-bill" key={b.no}>
                      <span><b>{b.no}</b><small>{b.meta}</small></span>
                      <span className="oa-amt"><em>{b.amount}</em><small>{b.pay}</small></span>
                    </div>
                  ))}
                </div>
              </div></div>

              <nav className="oa-tabs">
                <span className="oa-pill" />
                {p.tabs.map((t, i) => (
                  <span key={t.label} className={i === 0 ? 'on' : ''}><Icon name={t.icon} size={17} />{t.label}</span>
                ))}
              </nav>
              <span className="oa-home" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
