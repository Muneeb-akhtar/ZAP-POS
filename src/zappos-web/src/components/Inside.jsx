import Icon from './Icons.jsx'

// "See it working": eight things people search for, each with a small sample screen that opens its page.
// The screens are drawings made from the text in the content file, so no pictures to keep up to date.
// A cell starting with "!" prints red and "+" prints green.

const Cell = ({ v }) => (v[0] === '!' || v[0] === '+')
  ? <span className={v[0] === '!' ? 'in-red' : 'in-green'}>{v.slice(1)}</span>
  : <span>{v}</span>

const Row = ({ row, className = '' }) => {
  const cells = row.split('|')
  return <div className={`in-row n${cells.length} ${className}`}>{cells.map((v, i) => <Cell key={i} v={v} />)}</div>
}

// A QR-looking drawing for the sample receipt. It is not a real code and does not scan.
const QR = (() => {
  let d = ''
  let seed = 7
  const finder = (x, y) => x % 14 < 7 && y % 14 < 7 && (x % 14 === 0 || x % 14 === 6 || y % 14 === 0 || y % 14 === 6 || (x % 14 > 1 && x % 14 < 5 && y % 14 > 1 && y % 14 < 5))
  for (let x = 0; x < 21; x++) {
    for (let y = 0; y < 21; y++) {
      const corner = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)
      if (!corner) seed = (seed * 75 + 74) % 65537
      if (corner ? finder(x, y) && !(x > 12 && y > 12) : seed % 100 < 48) d += `M${x} ${y}h1v1h-1z`
    }
  }
  return d
})()

function Screen({ s, kind }) {
  return (
    <div className={`in-screen in-${kind}`} aria-hidden="true">
      <div className="in-bar"><b>{s.bar}</b><em>{s.tag}</em></div>
      {s.search && <div className="in-search">{s.search}</div>}
      {s.stats && (
        <div className="in-stats">
          {s.stats.map((st) => { const [label, v] = st.split('|'); return <div key={label}><small>{label}</small><Cell v={v} /></div> })}
        </div>
      )}
      {s.tables && (
        <div className="in-map">
          {s.tables.map((t) => { const [name, state, look = ''] = t.split('|'); return <div key={name} className={`in-table ${look}`}><b>{name}</b><small>{state}</small></div> })}
        </div>
      )}
      {s.ticket && (
        <div className="in-ticket"><b>{s.ticketTitle}</b>{s.ticket.map((t) => <span key={t}>{t}</span>)}<u>{s.ticketNote}</u></div>
      )}
      {s.head && <Row row={s.head} className="head" />}
      {s.rows && s.rows.map((r) => <Row key={r} row={r} />)}
      {s.total && <Row row={s.total} className="total" />}
      {s.progressLabel && (
        <div className="in-progress">
          <b>{s.progressLabel}</b>
          <span>{Array.from({ length: s.progressAll }, (_, i) => <i key={i} className={i < s.progressDone ? 'done' : ''} />)}</span>
        </div>
      )}
      {s.receipt && (
        <div className="in-receipt">
          <b>{s.receiptTitle}</b>
          {s.receipt.map((r) => <Row key={r} row={r} />)}
          <Row row={s.receiptTotal} className="total" />
          <svg viewBox="0 0 21 21"><path d={QR} fill="currentColor" /></svg>
          <small>{s.receiptNote}</small>
        </div>
      )}
      {s.buttons && <div className="in-buttons">{s.buttons.map((b, i) => <i key={b} className={i + 1 === Number(s.active) ? 'on' : ''}>{b}</i>)}</div>}
      {s.done && <div className="in-done">{s.done}</div>}
    </div>
  )
}

export default function Inside({ data }) {
  if (!data?.cards?.length) return null
  return (
    <section id="inside" className="section inside">
      <div className="container">
        <div className="in-head">
          <small>{data.kicker}</small>
          <h2>{data.title} <span className="hl">{data.titleHighlight}</span></h2>
        </div>
        <ul className="in-grid">
          {data.cards.map((c) => (
            <li key={c.id}>
              <a className="in-card" href={c.href} data-track="inside-card">
                <Screen s={c.screen} kind={c.id} />
                <h3>{c.title}</h3>
                <p>{c.line}</p>
                <span className="in-more">{data.moreLabel}<Icon name="arrow" size={16} /></span>
              </a>
            </li>
          ))}
        </ul>
        <p className="in-note">{data.note}</p>
      </div>
    </section>
  )
}
