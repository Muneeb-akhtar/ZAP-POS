import { useEffect, useRef, useState } from 'react'
import Icon from './Icons.jsx'
import { Kicker } from './Bits.jsx'

// "Tell us what you sell": one card per kind of shop. Each card shows a small ZAP POS counter window with a sample
// bill that has the thing that kind of shop needs (expiry check, size picker, kitchen ticket...), and three points
// that are the same features as on that shop's own page. Nothing plays by itself. All text comes from content.shops;
// the figures in the sample bill are for illustration.
// Phone (the main way people see this): the cards sit in a row you swipe (scroll-snap) and the chips above follow the
// swipe; tapping a chip slides to its card. Laptop: the chips are tabs and only the chosen card shows.
export default function Shops({ data }) {
  const [i, setI] = useState(0)
  const track = useRef(null)
  const tabs = useRef(null)
  const moving = useRef(0) // a tap on a chip is sliding the cards: ignore the scroll events until it stops
  const swipeable = () => !!track.current && getComputedStyle(track.current).overflowX === 'auto'

  const pick = (n) => {
    setI(n)
    const t = track.current
    if (swipeable() && t) {
      moving.current = Date.now() + 600
      t.scrollTo({ left: t.children[n].offsetLeft - t.children[0].offsetLeft, behavior: 'smooth' })
    }
  }

  const onScroll = () => {
    const t = track.current
    if (!t || !swipeable() || Date.now() < moving.current) return
    const x = t.scrollLeft + t.clientWidth / 2
    let best = 0
    ;[...t.children].forEach((c, n) => { if (Math.abs(c.offsetLeft + c.offsetWidth / 2 - x) < Math.abs(t.children[best].offsetLeft + t.children[best].offsetWidth / 2 - x)) best = n })
    setI(best)
  }

  // keep the chosen chip in view inside its own strip (never moves the page)
  useEffect(() => {
    const s = tabs.current, b = s?.children[i]
    if (s && b && s.scrollWidth > s.clientWidth) s.scrollTo({ left: b.offsetLeft - (s.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' })
  }, [i])

  return (
    <section id="shops" className="section shops">
      <div className="container">
        <div className="shops-head">
          <div>
            <Kicker icon="tag">{data.kicker}</Kicker>
            <h2>{data.title} <span className="hl">{data.titleHighlight}</span></h2>
          </div>
          <p>{data.description}</p>
        </div>

        <div className="sh-tabs" role="tablist" ref={tabs}>
          {data.items.map((x, n) => (
            <button key={x.id} role="tab" aria-selected={n === i} className={n === i ? 'on' : ''} onClick={() => pick(n)}>{x.label}</button>
          ))}
        </div>

        <div className="sh-track" ref={track} onScroll={onScroll}>
          {data.items.map((it, n) => (
            <article className={`sh-card ${n === i ? 'on' : ''}`} key={it.id} aria-label={it.label}>
              <div className="sh-stage">
                <div className="sh-win" aria-hidden="true">
                  <div className="sh-title">
                    <span className="sh-logo"><Icon name="zap" size={11} fill /></span>
                    <b>ZAP POS</b><em>{it.crumb}</em>
                  </div>
                  <div className="sh-screen">
                    <div className="sh-pick">
                      <small>{it.picker.label}</small>
                      {it.picker.options.map((o) => <span key={o.text} className={`sh-opt ${o.state || ''}`}>{o.text}</span>)}
                    </div>
                    <ul className="sh-lines">
                      {it.lines.map((l, k) => (
                        <li key={l.name} style={{ '--i': k }}><span><b>{l.name}</b><small>{l.detail}</small></span><i>{l.amount}</i></li>
                      ))}
                    </ul>
                    {it.rows.map(([k, v], r) => <p className={`sh-row ${r === 0 ? 'tot' : ''}`} key={k}><span>{k}</span><i>Rs {v}</i></p>)}
                    <p className={`sh-note ${it.note.tone}`}><span />{it.note.text}</p>
                  </div>
                </div>
                <p className="sh-sample">{data.sample}</p>
              </div>

              <div className="sh-side">
                <ul className="sh-points">
                  {it.points.map((p) => <li key={p.title}><Icon name="check" size={15} /><span><b>{p.title}</b><em>{p.text}</em></span></li>)}
                </ul>
                <a className="sh-more" href={it.href}>{data.moreLabel} <Icon name="arrow" size={15} /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
