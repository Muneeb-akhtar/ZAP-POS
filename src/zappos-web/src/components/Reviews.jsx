import Icon from './Icons.jsx'
import { Kicker, Stars } from './Bits.jsx'

// Reviews as clean, Google-style cards: initials, name, where the review is from, stars and the words, word for word.
// Cards are spread over three columns (each next card into the shortest column) so long and short reviews pack
// without gaps; phones show one column. The score card counts the reviews by itself.
const initials = (n) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
const columns = (reviews) => {
  const cols = [[], [], []], len = [0, 0, 0]
  reviews.forEach((r, i) => {
    const c = len.indexOf(Math.min(...len))
    cols[c].push({ r, i })
    len[c] += 140 + (r.text?.length ?? 0)
  })
  return cols.filter((c) => c.length)
}

export default function Reviews({ section, reviews }) {
  if (!reviews?.length) return null
  return (
    <section id="reviews" className="section reviews-sec">
      <div className="container">
        <div className="reviews-head">
          <div>
            <Kicker icon="star">{section.kicker}</Kicker>
            <h2>{section.title} <span className="hl">{section.titleHighlight}</span></h2>
          </div>
          <div className="rv-score">
            <b>{section.rating}</b>
            <div>
              <Stars size={16} />
              {section.countLabel && <small>{section.countLabel.replace('{n}', reviews.length)}</small>}
            </div>
            {section.googleUrl && <a className="btn btn-outline btn-sm" href={section.googleUrl} target="_blank" rel="noopener noreferrer" data-track="reviews-google">{section.googleLabel} <Icon name="external" size={14} /></a>}
          </div>
        </div>

        <div className="rv-grid">
          {columns(reviews).map((col, c) => (
            <div className="rv-col" key={c}>
              {col.map(({ r, i }) => (
                <figure className={`rv-card a${i % 6}`} key={i}>
                  <figcaption>
                    <span className="rv-av">{initials(r.name)}</span>
                    <span><b>{r.name}</b><small>{r.business}</small></span>
                  </figcaption>
                  <Stars size={14} />
                  <blockquote>{r.text}</blockquote>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
