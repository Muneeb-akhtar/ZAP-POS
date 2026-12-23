import { Fragment, useState } from 'react'
import Icon from './Icons.jsx'

// "ZAP POS vs X", read in seconds: price cards, then the features where ZAP POS stands out, then why ZAP POS and a WhatsApp button.
//   compare.prices  two cards: { price, unit, note, points[] }, ZAP POS first
//   compare.rows    { f, d, as, bs, bv }: feature, one line that explains it, our short answer (always a yes), theirs, and
//                   bv 'yes' (tick) or 'no' (cross)
//   compare.extra   same shape: what ZAP POS has and this company does not list (rows = the core features, same order everywhere)
//   compare.facts   { f, a, b }: both sides in full sentences, behind "Show the details"
//   compare.why     our strongest points against this company
// The extra rows are chosen for each company, but a cross must be true: their pages say no, or we looked and it is "Not listed".
const Mark = ({ v }) => (v ? <i className={`cx-mark ${v}`}><Icon name={v === 'yes' ? 'check' : 'close'} size={14} /></i> : null)

// A table in full sentences.
const Text = ({ names, rows, className = '' }) => (
  <div className={`cx cx-text ${className}`}>
    <div className="cx-head" aria-hidden="true"><span /><b>{names[0]}</b><b>{names[1]}</b></div>
    {rows.map((r) => <div key={r.f} className="cx-row"><h3>{r.f}</h3>{['a', 'b'].map((k, i) => <div key={k} className={`cx-cell ${k}`}><small>{names[i]}</small><p>{r[k]}</p></div>)}</div>)}
  </div>
)

export default function Compare({ data, labels, whatsapp }) {
  const [open, setOpen] = useState(false)
  const names = data.columns
  // The two pages that are not "ZAP POS vs one company" (a list of systems, questions to ask): the same table with their own full text.
  if (!data.prices) {
    return (
      <>
        <Text names={names} rows={data.rows} className={names[0] === 'ZAP POS' ? '' : 'cx-list'} />
        <p className="cx-note">{data.note}</p>
      </>
    )
  }
  const cell = (k, v, text) => (
    <div className={`cx-cell ${k}`}>
      <small>{names[k === 'a' ? 0 : 1]}</small>
      <p><Mark v={v} /><b>{text}</b></p>
    </div>
  )
  return (
    <>
      <div className="cx-prices">
        {data.prices.map((p, i) => (
          <div key={names[i]} className={`cx-price ${i ? 'b' : 'a'}`}>
            <h3>{names[i]}</h3>
            <p className="cx-big"><b>{p.price}</b> {p.unit}</p>
            <p>{p.note}</p>
            <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="cx">
        <div className="cx-head" aria-hidden="true"><span>{labels.feature}</span><b>{names[0]}</b><b>{names[1]}</b></div>
        {[[labels.core, data.rows], [labels.extra, data.extra]].map(([title, rows]) => (
          <Fragment key={title}>
            <p className="cx-group">{title}</p>
            {rows.map((r) => <div key={r.f} className="cx-row"><div className="cx-feat"><h3>{r.f}</h3><p>{r.d}</p></div>{cell('a', 'yes', r.as)}{cell('b', r.bv, r.bs)}</div>)}
          </Fragment>
        ))}
      </div>
      <div className="cx-foot">
        <p className="cx-key">{['yes', 'no'].map((v) => <span key={v}><Mark v={v} />{labels[v]}</span>)}</p>
        <button type="button" className="btn btn-outline" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? labels.less : labels.more}<Icon name="chevD" size={16} /></button>
      </div>
      <div className={`cx-facts${open ? ' is-open' : ''}`}><Text names={names} rows={data.facts} /></div>
      <div className="cx-why">
        <div>
          <h3>{labels.why.replace('{name}', names[1])}</h3>
          <ul>{data.why.map((t) => <li key={t}><Icon name="check" size={18} />{t}</li>)}</ul>
        </div>
        <div className="cx-why-act">
          <a href={whatsapp} data-track="whatsapp" className="btn btn-primary btn-lg cta-demo"><Icon name="whatsappLogo" size={22} fill /> {labels.whatsapp}</a>
          <p>{labels.whatsappNote}</p>
        </div>
      </div>
      <p className="cx-note">{data.note}</p>
    </>
  )
}
