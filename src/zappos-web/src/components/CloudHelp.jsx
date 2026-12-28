import { useState } from 'react'
import Icon from './Icons.jsx'
import { Kicker } from './Bits.jsx'
import { ReceiptPlan } from './Pricing.jsx'

// "How the cloud helps your business": tap-to-open cards, then the two plans that include the cloud dashboard
// (Brand and Enterprise) drawn as the real plan receipts. The answers are in the page HTML even when closed,
// so search engines read all of them. Text comes from the page's `cloudHelp` content; plan lines come from `pricing`.
export default function CloudHelp({ data, pricing, links }) {
  const [open, setOpen] = useState(null)
  const plans = pricing.plans.filter((p) => data.planIds.includes(p.id))
  return (
    <section className="ip-block ch-wrap">
      <div className="container">
        <div className="ip-head">
          <Kicker icon="cloud">{data.kicker}</Kicker>
          <h2>{data.title} <span className="hl">{data.titleHighlight}</span></h2>
          <p>{data.lead}</p>
        </div>
        <div className="ch-cards">
          {data.cards.map((c, i) => (
            <div key={c.title} className={`ch-card ${open === i ? 'open' : ''}`}>
              <button type="button" aria-expanded={open === i} aria-controls={`ch-a-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                <span className="ch-n">{i + 1}</span>
                <b>{c.title}</b>
                <i className="ch-plus" aria-hidden="true"><Icon name="plus" size={18} /></i>
              </button>
              <p id={`ch-a-${i}`}>{c.text}</p>
            </div>
          ))}
        </div>
        <div className="ip-head ch-plans-head">
          <h3>{data.plansTitle}</h3>
          <p>{data.plansText}</p>
        </div>
        <div className="rplans ch-plans">
          {plans.map((p) => <ReceiptPlan key={p.id} p={p} annual links={links} labels={pricing} />)}
        </div>
        {data.note && <p className="ch-note">{data.note}</p>}
      </div>
    </section>
  )
}
