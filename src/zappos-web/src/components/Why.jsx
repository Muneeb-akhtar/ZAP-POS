import { useEffect, useRef, useState } from 'react'
import Icon from './Icons.jsx'
import { Kicker } from './Bits.jsx'

// "Why shops pick ZAP POS": reasons on the left; on the right the real billing screen on a round hub with six feature
// badges evenly spaced on a ring around it. While the section is on screen the badges light up one after another
// (a calm loop; off with reduced motion). Text comes from content.why.
const STEP = 2200
// sample figures on the little laptop and phone (illustration only)
const KPIS = [['Sales today', 'Rs 412,600', '+12%'], ['Bills', '138', '+8%'], ['Items sold', '320', '+5%'], ['Customers', '86', '+10%']]
const RECENT = [['#0412 Denim Jacket', '4,500'], ['#0411 Cotton Shirt', '1,800'], ['#0410 Sports Cap', '900'], ['#0409 Summer Kurta', '2,250']]
const CHART = 'M0 30 L16 26 L33 31 L50 18 L66 22 L83 10 L100 13'

export default function Why({ data }) {
  const ref = useRef(null)
  const [lit, setLit] = useState(-1)
  const [on, setOn] = useState(false)
  const [hops, setHops] = useState([]) // for each badge: the angles where the ring to the next badge is clear of icons and words
  const n = data?.nodes?.length ?? 0
  // start at -60deg so two badges sit left and right of the screen and none sit right above or below it
  const angle = (i) => -60 + (360 / n) * i

  useEffect(() => {
    if (!ref.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.3 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!on || !n) return undefined
    setLit((i) => Math.max(i, 0))
    const t = setInterval(() => setLit((i) => (i + 1) % n), STEP)
    return () => clearInterval(t)
  }, [on, n])

  // measure the clear stretch of ring after each badge (again when the size changes), so the ball never crosses a word
  useEffect(() => {
    const orbit = ref.current?.querySelector('.why-orbit')
    if (!on || !orbit) return undefined
    const measure = () => {
      const o = orbit.getBoundingClientRect()
      const r = (parseFloat(getComputedStyle(orbit).getPropertyValue('--r')) / 100) * o.width
      const range = document.createRange()
      const boxes = [...orbit.querySelectorAll('.why-ic, .why-node b, .why-node small')].flatMap((e) => {
        if (e.tagName !== 'SMALL') return [e.getBoundingClientRect()]
        range.selectNodeContents(e)
        return [...range.getClientRects()]
      })
      const clear = (deg) => {
        const a = (deg * Math.PI) / 180, x = o.left + o.width / 2 + r * Math.cos(a), y = o.top + o.height / 2 + r * Math.sin(a), pad = 15
        return !boxes.some((q) => q.width && x > q.left - pad && x < q.right + pad && y > q.top - pad && y < q.bottom + pad)
      }
      setHops(Array.from({ length: n }, (_, i) => {
        const free = Array.from({ length: Math.round(360 / n) + 1 }, (__, d) => angle(i) + d).filter(clear)
        return free.length > 5 ? [free[0], free[free.length - 1]] : null
      }))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(orbit)
    return () => ro.disconnect()
  }, [on, n])

  if (!data?.title) return null
  const spoke = (i) => {
    const a = (angle(i) * Math.PI) / 180
    // from the hub's edge to just short of the badge's text, so the line never runs through the words
    return { x1: 50 + 24 * Math.cos(a), y1: 50 + 24 * Math.sin(a), x2: 50 + 28.5 * Math.cos(a), y2: 50 + 28.5 * Math.sin(a) }
  }
  return (
    <section id="why" className="why">
      <div className="container why-grid">
        <div className="why-copy">
          <Kicker icon="check">{data.kicker}</Kicker>
          <h2>{data.title} <span className="hl">{data.titleHighlight}</span></h2>
          <p className="why-lead">{data.description}</p>
          <div className="why-card">
            <h3>{data.listTitle}</h3>
            <ul>
              {data.points.map((p) => <li key={p}><span className="why-tick"><Icon name="check" size={13} /></span>{p}</li>)}
            </ul>
          </div>
        </div>

        <div className={`why-visual ${on ? 'play' : ''}`} ref={ref}>
          <div className="why-orbit">
            <svg className="why-spokes" viewBox="0 0 100 100" aria-hidden="true">
              {data.nodes.map((x, i) => { const p = spoke(i); return <line key={x.title} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} className={`w${i} ${lit === i ? 'on' : ''}`} /> })}
            </svg>
            <span className="why-ring" aria-hidden="true" />
            <span className="why-ring why-ring-in" aria-hidden="true" />
            {/* the ball leaves the lit badge and fades out as it reaches the next one, which then lights up */}
            {on && hops[lit] && <span className="why-dot" key={lit} aria-hidden="true" style={{ '--from': `${hops[lit][0]}deg`, '--to': `${hops[lit][1]}deg`, animationDuration: `${STEP}ms` }} />}
            <div className="why-hub" aria-hidden="true" />
            <div className="why-devices" role="img" aria-label={data.imageAlt}>
              <div className="wl">
                <div className="wl-screen">
                  <div className="wl-top"><span className="wl-logo"><Icon name="zap" size={8} fill /></span><b>ZAP POS</b><span className="wl-search">Search</span><span className="wl-av" /></div>
                  <div className="wl-body">
                    <div className="wl-side">{['home', 'receipt', 'box', 'users', 'chart'].map((x, i) => <i key={x} className={i === 0 ? 'on' : ''}><Icon name={x} size={7} /></i>)}</div>
                    <div className="wl-main">
                      <div className="wl-kpis">
                        {KPIS.map(([l, v, d]) => <div key={l}><small>{l}</small><b>{v}</b><em>{d}</em></div>)}
                      </div>
                      <div className="wl-row">
                        <div className="wl-chart"><small>Sales, last 7 days</small>
                          <svg viewBox="0 0 100 40" preserveAspectRatio="none"><path className="a" d={`${CHART} L100 40 L0 40 Z`} /><path className="l" d={CHART} /></svg>
                        </div>
                        <div className="wl-list"><small>Recent bills</small>
                          {RECENT.map(([n, a2]) => <p key={n}><span>{n}</span><b>{a2}</b></p>)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="wl-base" />
              </div>
              <div className="wp">
                <div className="wp-screen">
                  <span className="wp-island" />
                  <small>Today's sales</small>
                  <b>Rs 412,600</b>
                  <em>+12% vs last week</em>
                  <div className="wp-acts"><i><Icon name="receipt" size={8} /></i><i><Icon name="box" size={8} /></i><i><Icon name="drawer" size={8} /></i></div>
                  <div className="wp-bars">{[40, 62, 48, 75, 58, 86, 100].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
                </div>
              </div>
            </div>
            <ul className="why-nodes">
              {data.nodes.map((x, i) => (
                <li key={x.title} className={`why-node w${i} ${lit === i ? 'lit' : ''}`} style={{ '--a': `${angle(i)}deg` }}>
                  <span className="why-ic"><Icon name={x.icon} size={20} /></span>
                  <b>{x.title}</b>
                  <small>{x.text}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
