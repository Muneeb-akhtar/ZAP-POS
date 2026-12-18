import Icon from './Icons.jsx'
import { Kicker } from './Bits.jsx'

// "One app, four jobs": a centred heading, then four cards (counter, shelf, team, owner). Each card has an icon,
// a short tag, a title and a few ticked points. Four across on a laptop, two on a tablet, one on a phone.
// All text comes from content.jobs.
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
          {data.cards.map((card) => (
            <li key={card.title} className="job glow">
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
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
