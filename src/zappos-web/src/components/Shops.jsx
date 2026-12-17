import Icon from './Icons.jsx'
import { Kicker } from './Bits.jsx'

// "Tell us what you sell": a grid of shop types, each a picture, the shop's name and one short line, opening that
// shop's own page. Made for phones first (two columns); three columns on a laptop. All text comes from content.shops.
export default function Shops({ data }) {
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

        <ul className="sh-grid">
          {data.items.map((it) => (
            <li key={it.id}>
              <a className="sh-tile" href={it.href}>
                <span className="sh-pic">
                  <img src={it.image} alt="" width="960" height="600" loading="lazy" decoding="async" />
                  <span className="sh-go"><Icon name="arrow" size={14} /></span>
                </span>
                <b>{it.label}</b>
                <small>{it.line}</small>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
