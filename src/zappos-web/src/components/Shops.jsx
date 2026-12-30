import Icon from './Icons.jsx'
import { Kicker } from './Bits.jsx'
import FeatureCards from './FeatureCards.jsx'
import Godam from './Godam.jsx'

// The wide Warehouse / Godam card first (owner request, 30 Dec 2026: a visitor must see it early), then
// "Tell us what you sell": a grid of shop types, each a black card with a picture, the shop's name and one short line, opening that
// shop's own page, a "View all businesses" button to the Business page (/industries), then the feature cards
// (icon, name, one short line). Made for phones first (two columns); three columns on a laptop. All text comes from
// content.shops.
export default function Shops({ data, godam }) {
  return (
    <section id="shops" className="section shops">
      <div className="container">
        <Godam data={data.godam} labels={godam} />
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
                </span>
                <b>{it.label}</b>
                <small>{it.line}</small>
                <span className="sh-go"><Icon name="arrow" size={18} /></span>
              </a>
            </li>
          ))}
        </ul>
        {data.allLabel && (
          <div className="sh-all">
            <a className="btn btn-primary btn-lg" href={data.allHref} data-track="shop-types-all">{data.allLabel}<Icon name="arrow" size={18} /></a>
          </div>
        )}

        <FeatureCards title={data.featuresTitle} note={data.featuresNote} items={data.features} />
        {data.featuresAllLabel && (
          <div className="sh-all sh-feats-all">
            <a className="btn btn-primary btn-lg" href={data.featuresAllHref} data-track="features-all">{data.featuresAllLabel}<Icon name="arrow" size={18} /></a>
          </div>
        )}
      </div>
    </section>
  )
}
