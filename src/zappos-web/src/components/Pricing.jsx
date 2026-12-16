import { useEffect, useRef, useState } from 'react'
import Icon from './Icons.jsx'
import { Kicker, Barcode, Scribble, formatRs } from './Bits.jsx'

// Price helpers. `monthly` = price per month on the monthly plan; `annual` = yearly TOTAL.
// Yearly view shows only the per-month equivalent (annual / 12) + "billed yearly"; the yearly total is never shown (owner request).
// null → priceLabel (e.g. "Custom").
const perMonth = (p, annual) => (annual ? (p.annual == null ? null : Math.round(p.annual / 12)) : p.monthly)
const periodOf = (p) => `/${p.unit ? `${p.unit}/` : ''}month`
const priceText = (p, annual) => {
  const a = perMonth(p, annual)
  if (a == null) return p.priceLabel ?? 'On request'
  return `${formatRs(a)}${periodOf(p)}`
}
// Best yearly saving across plans that have both prices (yearly vs 12 × monthly).
const bestSaving = (plans) => Math.max(0, ...plans
  .filter((p) => p.monthly && p.annual)
  .map((p) => Math.round((1 - p.annual / (p.monthly * 12)) * 100)))

function ReceiptPlan({ p, annual, links, i }) {
  const amount = perMonth(p, annual)
  return (
    <div className={`rplan ${p.featured ? 'featured' : ''}`} style={{ '--d': `${i * 0.35}s` }}>
      <div className="rp-printer" aria-hidden="true"><span className="rp-brand">ZAP POS</span><span className="rp-led" /><span className="rp-slot" /></div>
      <div className="rp-feed">
      {p.featured && <span className="stamp">{p.tag}</span>}
      <div className="paper zz">
        <div className="rp-head">
          <span className="rp-logo"><Icon name="zap" size={14} fill /></span>
          <b>ZAP POS</b>
          <small>PLAN · {p.name.toUpperCase()}</small>
          {!p.featured && <small className="rp-tag">{p.tag}</small>}
        </div>
        <div className="r-rule" />
        <div className="rp-lines">
          {p.lines.map(([q, l]) => (
            <div className="rp-line" key={l}><span className="q">{q}</span><span className="l">{l}</span><span className="dots" /></div>
          ))}
        </div>
        <div className="r-rule" />
        <div className="rp-total">
          <span>TOTAL</span>
          <span className="amt">
            {amount == null ? <b>{p.priceLabel ?? 'On request'}</b> : <><b>{formatRs(amount)}</b><small>{periodOf(p)}</small>{annual && <small className="billed">billed yearly</small>}</>}
          </span>
        </div>
        <p className="rp-desc">{p.description}</p>
        <div className="scan"><Barcode seed={p.name} /><span className="laser" aria-hidden="true" /></div>
        <small className="rp-thanks">*** THANK YOU, COME AGAIN ***</small>
      </div>
      </div>
      <a href={links.demo} data-track="demo" data-plan={p.name} className={`btn ${p.featured ? 'btn-primary' : 'btn-outline'} btn-block rp-cta`}>{p.cta} <Icon name="arrow" size={15} /></a>
    </div>
  )
}

export default function Pricing({ data, links }) {
  const [annual, setAnnual] = useState(true) // yearly shown first (owner request, 25 Nov 2026)
  const [open, setOpen] = useState(false)
  // The receipts print out of their printers when the plans come into view: 'armed' hides the paper inside the printer
  // (only once JS runs, so the page without JS still shows the plans), 'print' feeds it out. Reduced motion: no print.
  const plansRef = useRef(null)
  const [print, setPrint] = useState('')
  useEffect(() => {
    const el = plansRef.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    if (el.getBoundingClientRect().top < innerHeight * 0.75) return undefined
    setPrint('armed')
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPrint('print'); io.disconnect() } }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const cell = (v) =>
    v === true ? <Icon name="check" size={16} className="yes" /> :
    v === false ? <Icon name="minus" size={16} className="no" /> : <span>{v}</span>

  return (
    <section id="pricing" className="section pricing-sec">
      <div className="container">
        <div className="pricing-head">
          <Kicker icon="tag">{data.kicker}</Kicker>
          <h2>{data.title} <span className="hl">{data.titleHighlight}</span></h2>
          <p>{data.description}</p>
          <div className="toggle-row">
            <div className="toggle" role="tablist">
              <button role="tab" aria-selected={!annual} className={!annual ? 'on' : ''} onClick={() => setAnnual(false)}>Monthly</button>
              <button role="tab" aria-selected={annual} className={annual ? 'on' : ''} onClick={() => setAnnual(true)}>Yearly</button>
            </div>
            {(data.saveLabel || bestSaving(data.plans) > 0) && <Scribble dir="left" className="toggle-note">{data.saveLabel ?? `save up to ${bestSaving(data.plans)}% yearly`}</Scribble>}
          </div>
        </div>

        <div className={`rplans ${print}`} ref={plansRef}>
          {data.plans.map((p, i) => <ReceiptPlan key={p.id} p={p} i={i} annual={annual} links={links} />)}
        </div>

        <div className={`compare-wrap ${open ? 'open' : ''}`}>
          <button className="compare-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
            <span><Icon name="layers" size={16} /> Compare every feature</span>
            <Icon name="chevD" size={18} className={open ? 'flip' : ''} />
          </button>
          {open && (
            <div className="compare" role="table">
              <div className="cmp-row cmp-headrow" role="row">
                <span role="columnheader" />
                {data.plans.map((p) => <span key={p.id} role="columnheader" className={`cmp-cell ${p.featured ? 'featured' : ''}`}>{p.name}</span>)}
              </div>
              <div className="cmp-group" role="row"><span role="cell">Price</span></div>
              {[false, true].map((yr) => (
                <div className={`cmp-row cmp-price ${annual === yr ? 'current' : ''}`} role="row" key={yr ? 'y' : 'm'}>
                  <span className="cmp-label" role="cell">{yr ? 'Yearly' : 'Monthly'}</span>
                  {data.plans.map((p) => (
                    <span key={p.id} role="cell" className={`cmp-cell ${p.featured ? 'featured' : ''}`} data-plan={p.name}><span>{priceText(p, yr)}</span></span>
                  ))}
                </div>
              ))}
              {data.compare.map((r, i) =>
                r.group ? (
                  <div className="cmp-group" role="row" key={i}><span role="cell">{r.group}</span></div>
                ) : (
                  <div className="cmp-row" role="row" key={i}>
                    <span className="cmp-label" role="cell">{r.label}</span>
                    {r.values.map((v, j) => (
                      <span key={j} role="cell" className={`cmp-cell ${data.plans[j].featured ? 'featured' : ''}`} data-plan={data.plans[j].name}>{cell(v)}</span>
                    ))}
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
