import { useState } from 'react'
import Icon from './Icons.jsx'

// "ZAP POS vs X", read in seconds: price cards, then one short answer per feature, then who should pick which.
//   compare.prices  two cards: { price, unit, note, points[], more }, ZAP POS first
//   compare.rows    { f, a, b, as, bs, av, bv }: a/b the full sentences (behind "Show the details"), as/bs the short
//                   answers, av/bv 'yes' (tick), 'no' (cross) or empty (a plain fact, no mark)
//   compare.pick    two lists: who each one suits
// A rival gets a cross when its pages say no, or "No, not listed" when we looked and found nothing; look before writing one.
const Mark = ({ v }) => (v ? <i className={`cx-mark ${v}`}><Icon name={v === 'yes' ? 'check' : 'close'} size={14} /></i> : null)

export default function Compare({ data, labels }) {
  const [open, setOpen] = useState(false)
  const names = data.columns
  // The two pages that are not "ZAP POS vs one company" (a list of systems, questions to ask): the same table with their own full text.
  if (!data.prices) {
    return (
      <>
        <div className={`cx cx-text${names[0] === 'ZAP POS' ? '' : ' cx-list'}`}>
          <div className="cx-head" aria-hidden="true"><span /><b>{names[0]}</b><b>{names[1]}</b></div>
          {data.rows.map((r) => <div key={r.f} className="cx-row"><h3>{r.f}</h3>{['a', 'b'].map((k, i) => <div key={k} className={`cx-cell ${k}`}><small>{names[i]}</small><p>{r[k]}</p></div>)}</div>)}
        </div>
        <p className="cx-note">{data.note}</p>
      </>
    )
  }
  const cell = (r, k) => (
    <div className={`cx-cell ${k}`}>
      <small>{names[k === 'a' ? 0 : 1]}</small>
      <p><Mark v={r[`${k}v`]} /><b>{r[`${k}s`]}</b></p>
      <span className="cx-more">{r[k]}</span>
    </div>
  )
  return (
    <>
      <div className={`cx-prices${open ? ' is-open' : ''}`}>
        {data.prices.map((p, i) => (
          <div key={names[i]} className={`cx-price ${i ? 'b' : 'a'}`}>
            <h3>{names[i]}</h3>
            <p className="cx-big"><b>{p.price}</b> {p.unit}</p>
            <p>{p.note}</p>
            <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className="cx-more">{p.more}</p>
          </div>
        ))}
      </div>
      <div className={`cx${open ? ' is-open' : ''}`}>
        <div className="cx-head" aria-hidden="true"><span>{labels.feature}</span><b>{names[0]}</b><b>{names[1]}</b></div>
        {data.rows.map((r) => <div key={r.f} className="cx-row"><h3>{r.f}</h3>{cell(r, 'a')}{cell(r, 'b')}</div>)}
      </div>
      <div className="cx-foot">
        <p className="cx-key">{['yes', 'no'].map((v) => <span key={v}><Mark v={v} />{labels[v]}</span>)}</p>
        <button type="button" className="btn btn-outline" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? labels.less : labels.more}<Icon name="chevD" size={16} /></button>
      </div>
      <div className="cx-pick">
        {data.pick.map((p, i) => (
          <div key={names[i]} className={i ? 'b' : 'a'}>
            <h3>{labels.pick.replace('{name}', names[i])}</h3>
            <ul>{p.map((t) => <li key={t}><Icon name="check" size={16} />{t}</li>)}</ul>
          </div>
        ))}
      </div>
      <p className="cx-note">{data.note}</p>
    </>
  )
}
