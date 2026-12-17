import { useState } from 'react'
import Icon from './Icons.jsx'
import { Kicker } from './Bits.jsx'

// "Tell us what you sell": one tab per kind of shop. Each tab shows a small ZAP POS counter window with a sample
// bill that has the thing that kind of shop needs (expiry check, size picker, kitchen ticket...), and three points
// that are the same features as on that shop's own page. Nothing plays by itself. All text comes from content.shops;
// the figures in the sample bill are for illustration.
export default function Shops({ data }) {
  const [i, setI] = useState(0)
  const it = data.items[i]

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

        <div className="sh-tabs" role="tablist">
          {data.items.map((x, n) => (
            <button key={x.id} role="tab" id={`sh-tab-${x.id}`} aria-selected={n === i} aria-controls="sh-panel" className={n === i ? 'on' : ''} onClick={() => setI(n)}>{x.label}</button>
          ))}
        </div>

        <div className="sh-body" id="sh-panel" role="tabpanel" aria-labelledby={`sh-tab-${it.id}`} key={it.id}>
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
                  {it.lines.map((l, n) => (
                    <li key={l.name} style={{ '--i': n }}><span><b>{l.name}</b><small>{l.detail}</small></span><i>{l.amount}</i></li>
                  ))}
                </ul>
                {it.rows.map(([k, v], n) => <p className={`sh-row ${n === 0 ? 'tot' : ''}`} key={k}><span>{k}</span><i>Rs {v}</i></p>)}
                <p className={`sh-note ${it.note.tone}`}><span />{it.note.text}</p>
              </div>
            </div>
            <p className="sh-sample">{data.sample}</p>
          </div>

          <div className="sh-side">
            <ul className="sh-points">
              {it.points.map((p) => <li key={p.title}><Icon name="check" size={15} /><span><b>{p.title}</b>{p.text}</span></li>)}
            </ul>
            <a className="sh-more" href={it.href}>{data.moreLabel} <Icon name="arrow" size={15} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
