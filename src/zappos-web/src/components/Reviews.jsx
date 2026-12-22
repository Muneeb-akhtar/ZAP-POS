import { useEffect, useRef, useState } from 'react'
import Icon from './Icons.jsx'
import { Stars } from './Bits.jsx'

// Reviews as clean, Google-style cards: initials with a small Google mark, name with a tick (all four are confirmed
// paying customers), the kind of shop (from their own words), stars, the review word for word, and a footer saying it is a Google review.
// Cards are spread over three columns (each next card into the shortest column) so long and short reviews pack
// without gaps; phones show one column. The score card counts the reviews by itself.
// Google's "G" mark: these reviews were posted on our Google Business Profile, so the cards say where they come from.
const GoogleG = ({ size = 16 }) => (
  <svg className="g-logo" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
)
const Verified = () => (
  <svg className="rv-tick" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3.1 1 3.1-2.6 1.9-1 3-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3-2.6-1.9 1-3.1-1-3.1 2.6-1.9 1-3 3.2.1z" /><path fill="#fff" d="M10.6 15.6l-3.2-3.2 1.4-1.4 1.8 1.8 4.6-4.6 1.4 1.4z" /></svg>
)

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

// Phones: the cards sit in one row you swipe through (CSS scroll-snap). Dots show which card is in view and jump to
// one; while the row is on screen it moves to the next card every SLIDE ms until the visitor touches it.
// Reduced motion: no auto-slide. Desktop: the dots are hidden and nothing moves.
const SLIDE = 4500

export default function Reviews({ section, reviews }) {
  const rowRef = useRef(null)
  const [at, setAt] = useState(0)
  const [auto, setAuto] = useState(true)
  const cards = () => [...(rowRef.current?.querySelectorAll('.rv-card') ?? [])]
  const go = (i) => {
    const row = rowRef.current, card = cards()[i]
    if (row && card) row.scrollTo({ left: card.offsetLeft - row.offsetLeft, behavior: 'smooth' })
  }
  const onScroll = () => {
    const row = rowRef.current
    if (!row) return
    const list = cards()
    let best = 0
    list.forEach((c, i) => { if (Math.abs(c.offsetLeft - row.offsetLeft - row.scrollLeft) < Math.abs(list[best].offsetLeft - row.offsetLeft - row.scrollLeft)) best = i })
    setAt(best)
  }
  useEffect(() => {
    const row = rowRef.current
    if (!row || !auto || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let seen = false
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting }, { threshold: 0.5 })
    io.observe(row)
    const t = setInterval(() => {
      if (!seen || row.scrollWidth <= row.clientWidth + 4) return // off screen, or desktop (nothing to slide)
      go((at + 1) % cards().length)
    }, SLIDE)
    return () => { clearInterval(t); io.disconnect() }
  }, [auto, at])
  if (!reviews?.length) return null
  return (
    <section id="reviews" className="section reviews-sec">
      <div className="container">
        <div className="reviews-head">
          <div>
            <span className="rv-badge"><GoogleG size={18} />{section.badge}<i aria-hidden="true">•</i><b>{section.rating} ★</b></span>
            <h2>{section.title} <span className="hl">{section.titleHighlight}</span></h2>
          </div>
          <div className="rv-score">
            <b>{section.rating}</b>
            <div>
              <Stars size={16} />
              {section.countLabel && <small><Verified />{section.countLabel.replace('{n}', reviews.length)}</small>}
            </div>
            {section.googleUrl && <a className="btn btn-outline btn-sm" href={section.googleUrl} target="_blank" rel="noopener noreferrer" data-track="reviews-google">{section.googleLabel} <Icon name="external" size={14} /></a>}
          </div>
        </div>

        <div className="rv-grid" ref={rowRef} onScroll={onScroll} onTouchStart={() => setAuto(false)} onPointerDown={() => setAuto(false)}>
          {columns(reviews).map((col, c) => (
            <div className="rv-col" key={c}>
              {col.map(({ r, i }) => (
                <figure className={`rv-card a${i % 6} ${(r.text?.length ?? 0) < 60 ? 'short' : ''}`} key={i}>
                  <figcaption>
                    <span className="rv-av">{initials(r.name)}<span className="rv-av-g"><GoogleG size={12} /></span></span>
                    <span className="rv-who"><b>{r.name} <Verified /></b>{r.tag && <small className="rv-tag">{r.tag}</small>}</span>
                  </figcaption>
                  <Stars size={16} />
                  <blockquote>“{r.text}”</blockquote>
                  <footer className="rv-foot"><span><GoogleG />{section.sourceLabel}</span><span className="rv-ok">{section.verifiedLabel}</span></footer>
                </figure>
              ))}
            </div>
          ))}
        </div>
        <div className="rv-dots" role="tablist" aria-label="Reviews">
          {reviews.map((r, i) => (
            <button key={i} type="button" role="tab" aria-selected={i === at} aria-label={r.name} className={i === at ? 'on' : ''} onClick={() => { setAuto(false); go(i) }} />
          ))}
        </div>
      </div>
    </section>
  )
}
