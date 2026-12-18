import Icon from './Icons.jsx'
import { Kicker } from './Bits.jsx'

// "Tell us what you sell": a grid of shop types, each a picture, the shop's name and one short line, opening that
// shop's own page, a "View all businesses" button to the Business page (/industries), then six small feature cards
// (icon, name, one short line). Made for phones first (two columns); three columns on a laptop. All text comes from
// content.shops.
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
        {data.allLabel && (
          <div className="sh-all">
            <a className="btn btn-outline btn-lg" href={data.allHref} data-track="shop-types-all">{data.allLabel}<Icon name="arrow" size={18} /></a>
          </div>
        )}

        <h3 className="sh-feats-title">{data.featuresTitle}</h3>
        <ul className="sh-feats">
          {data.features.map((f, i) => (
            <li key={f.title} className={`sh-feat f${i}`}>
              <span className="sh-feat-ic"><Icon name={f.icon} size={20} /></span>
              <b>{f.title}</b>
              <small>{f.text}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
