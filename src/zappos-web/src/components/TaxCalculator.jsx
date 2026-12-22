import { useState } from 'react'
import Icon from './Icons.jsx'

// The calculator on /sales-tax-calculator. All words and rates come from the page's `calculator` content key.
// It runs only in the browser and stores nothing: the numbers a visitor types never leave the page.

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100
const money = (n) => n.toLocaleString('en-PK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export default function TaxCalculator({ data }) {
  const [amount, setAmount] = useState('1000')
  const [mode, setMode] = useState(data.modes[0].id)
  const [rate, setRate] = useState(String(data.rates[0].value))
  const [custom, setCustom] = useState('')
  const [extra, setExtra] = useState(false)

  const value = Number(String(amount).replace(/,/g, ''))
  const amountOk = Number.isFinite(value) && value >= 0
  const pct = rate === 'custom' ? Number(custom) : Number(rate)
  const rateOk = Number.isFinite(pct) && pct >= 0 && pct <= 100

  let out = null
  if (amountOk && rateOk) {
    const net = mode === 'included' ? value / (1 + pct / 100) : value
    const tax = mode === 'included' ? value - net : (net * pct) / 100
    const extraTax = extra ? (net * data.extraRate) / 100 : 0
    out = { net: round2(net), tax: round2(tax), extraTax: round2(extraTax), total: round2(net + tax + extraTax) }
  }

  const reset = () => { setAmount('1000'); setMode(data.modes[0].id); setRate(String(data.rates[0].value)); setCustom(''); setExtra(false) }

  return (
    <section className="ip-block">
      <div className="container">
        <div className="calc">
          <form className="calc-form" onSubmit={(e) => e.preventDefault()}>
            <h2>{data.title}</h2>
            <label className="calc-field">
              <span>{data.amountLabel}</span>
              <input type="text" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} aria-invalid={!amountOk} />
            </label>
            <fieldset className="calc-field">
              <legend>{data.modeLabel}</legend>
              <div className="calc-choices">
                {data.modes.map((m) => (
                  <label key={m.id} className={mode === m.id ? 'on' : ''}>
                    <input type="radio" name="calc-mode" checked={mode === m.id} onChange={() => setMode(m.id)} />{m.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className="calc-field">
              <legend>{data.rateLabel}</legend>
              <div className="calc-choices">
                {data.rates.map((r) => (
                  <label key={r.value} className={rate === String(r.value) ? 'on' : ''}>
                    <input type="radio" name="calc-rate" checked={rate === String(r.value)} onChange={() => setRate(String(r.value))} />{r.label}
                  </label>
                ))}
                <label className={rate === 'custom' ? 'on' : ''}>
                  <input type="radio" name="calc-rate" checked={rate === 'custom'} onChange={() => setRate('custom')} />{data.customLabel}
                </label>
              </div>
              {rate === 'custom' && (
                <input className="calc-custom" type="text" inputMode="decimal" placeholder="%" aria-label={data.customLabel} value={custom} onChange={(e) => setCustom(e.target.value)} aria-invalid={!rateOk} />
              )}
            </fieldset>
            <label className="calc-extra">
              <input type="checkbox" checked={extra} onChange={(e) => setExtra(e.target.checked)} />
              <span>{data.extraLabel}</span>
            </label>
            <button type="button" className="btn btn-outline" onClick={reset}>{data.resetLabel}</button>
          </form>

          <div className="calc-result paper zz zz-top" aria-live="polite">
            <div className="rp-head"><b>{data.resultTitle}</b><small>PKR</small></div>
            <div className="r-rule" />
            {out ? (
              <>
                <div className="calc-line"><span>{data.netLabel}</span><b>{money(out.net)}</b></div>
                <div className="calc-line"><span>{data.taxLabel} ({pct}%)</span><b>{money(out.tax)}</b></div>
                {extra && <div className="calc-line"><span>{data.extraResultLabel}</span><b>{money(out.extraTax)}</b></div>}
                <div className="r-rule" />
                <div className="calc-total"><span>{data.totalLabel}</span><b>{money(out.total)}</b></div>
              </>
            ) : (
              <p className="calc-error">{data.errorText}</p>
            )}
            <small className="calc-note">{data.note}</small>
          </div>
          {data.pos && (
            <div className="calc-pos">
              <p><b>{data.pos.title}</b> {data.pos.text}</p>
              <div className="calc-pos-links">{data.pos.links.map((l) => <a key={l.href} href={l.href} className="ip-rel">{l.label}<Icon name="arrow" size={14} /></a>)}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
