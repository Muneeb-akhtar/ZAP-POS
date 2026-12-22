import Icon from './Icons.jsx'
import { Kicker } from './Bits.jsx'

// "One app, four jobs": a centred heading, then four black cards (counter, shelf, team, owner). Each card has a coloured icon,
// a short tag, a title and a few ticked points. Four across on a laptop, two on a tablet, one on a phone.
// All text comes from content.jobs.
// A small sample piece of the product along the bottom of each card, picked by the card's icon (laptops only).
const STOCK = [['Size M', 18, 90], ['Size L', 11, 55], ['Size XL', 2, 10]]
const PIECES = {
  receipt: (
    <div className="jp-bill">
      <p><span>Denim Jacket</span><b>3,450</b></p>
      <p><span>Cotton Shirt ×2</span><b>2,980</b></p>
      <strong>Pay Rs 6,430</strong>
    </div>
  ),
  box: (
    <div className="fp-bars">
      {STOCK.map(([n, q, w]) => <p key={n} className={q < 5 ? 'low' : ''}><span>{n}</span><b>{q < 5 ? `${q} left` : q}</b><i><u style={{ width: `${w}%` }} /></i></p>)}
    </div>
  ),
  users: (
    <div className="jp-team">
      {[['Ali', 'Cashier'], ['Sana', 'Cashier'], ['Bilal', 'Manager']].map(([n, r]) => <p key={n}><b>{n}</b><span>{r}</span><em>••••</em></p>)}
    </div>
  ),
  chart: (
    <div className="jp-chart">
      <p><span>This week</span><b>Rs 412,600</b></p>
      <svg viewBox="0 0 200 60" preserveAspectRatio="none"><path className="a" d="M0 46 33 38 66 42 100 26 133 31 166 14 200 8V60H0Z" /><path className="l" d="M0 46 33 38 66 42 100 26 133 31 166 14 200 8" /></svg>
    </div>
  ),
}

export default function Jobs({ data }) {
  if (!data?.cards?.length) return null
  return (
    <section id="jobs" className="section jobs">
      <div className="container">
        <div className="jobs-head">
          <Kicker icon="layers">{data.kicker}</Kicker>
          <h2>{data.title} <span className="hl">{data.titleHighlight}</span></h2>
          <p>{data.description}</p>
        </div>

        <ul className="jobs-grid">
          {data.cards.map((card, i) => (
            <li key={card.title} className={`job j${i % 4}`}>
              <div className="job-top">
                <span className="job-ic"><Icon name={card.icon} size={22} /></span>
                <span className="job-tag">{card.tag}</span>
              </div>
              <h3>{card.title}</h3>
              <ul className="job-list">
                {card.points.map((p) => (
                  <li key={p}><span className="job-tick"><Icon name="check" size={12} /></span>{p}</li>
                ))}
              </ul>
              {PIECES[card.icon] && <div className="fp jp" aria-hidden="true">{PIECES[card.icon]}</div>}
            </li>
          ))}
        </ul>
        {data.note && <p className="jobs-note">{data.note}</p>}
      </div>
    </section>
  )
}
