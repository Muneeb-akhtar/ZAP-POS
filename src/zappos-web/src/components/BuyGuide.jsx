import Icon from './Icons.jsx'
import { Squiggle } from './Bits.jsx'

// A long buying guide (`page.guide`), such as /best-pos-software-pakistan: title, quick answer, comparison table, the best choice
// for each business, each system in brief, checks and an honest "where we fit". On a wide screen the contents and a WhatsApp card
// stay beside the text. On a phone each table row becomes a card, so nothing scrolls sideways.

const Mark = ({ v }) => (v ? <i className={`cx-mark ${v}`}><Icon name={v === 'yes' ? 'check' : 'close'} size={14} /></i> : null)
const isOurs = (name) => name === 'ZAP POS'
// our own name stands out in "Look at: ZAP POS, …"
const Look = ({ text }) => text.split(', ').map((n, i) => <span key={n}>{i > 0 && ', '}{isOurs(n) ? <b>{n}</b> : n}</span>)

export function GuideTop({ page, links, dateLabel, withLinks }) {
  const g = page.guide
  const toc = [g.table, g.fits, g.brief, g.check, g.zap, g.price, g.faq]
  return (
    <div className="container bg">
      <div className="bg-main">
        <header className="bg-head">
          <nav className="ip-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><Icon name="arrow" size={12} /><a href="/pos-guides">Guides</a><Icon name="arrow" size={12} /><span>{page.menu}</span></nav>
          <h1>{page.title} <span className="ip-hl">{page.titleHighlight}<Squiggle /></span></h1>
          <p className="ip-lead">{page.description}</p>
          <p className="bg-by"><span className="bg-logo"><Icon name="zap" size={13} fill /></span>{g.by}<span>Updated <time dateTime={page.updated}>{dateLabel(page.updated)}</time></span><span>{g.read}</span></p>
        </header>

        <div className="bg-quick"><h2>{g.quickLabel}</h2><p>{g.quick}</p></div>
        <p className="bg-honest">{g.honest}</p>

        <section id={g.table.id}>
          <h2>{g.table.title}</h2>
          <table className="bg-table">
            <thead><tr>{g.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {g.table.rows.map((r) => (
                <tr key={r.name} className={isOurs(r.name) ? 'ours' : ''}>
                  <th scope="row">{r.name}{isOurs(r.name) && <small>Our product</small>}</th>
                  <td data-l={g.table.head[1]}><span><Mark v={r.off.v} />{r.off.t}</span></td>
                  <td data-l={g.table.head[2]}><span><Mark v={r.fbr.v} />{r.fbr.t}</span></td>
                  <td data-l={g.table.head[3]}><span>{r.runs}</span></td>
                  <td data-l={g.table.head[4]}><span className="bg-price"><b>{r.price}</b>{r.note && <small>{r.note}</small>}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="bg-note">{g.table.note}</p>
        </section>

        <section id={g.fits.id}>
          <h2>{g.fits.title}</h2>
          <div className="bg-grid">
            {g.fits.cards.map((c) => (
              <a key={c.slug} href={`/${c.slug}`} className="bg-card">
                <h3><span className="bg-ic"><Icon name={c.icon} size={19} /></span>{c.title}</h3>
                <p><small>{g.fits.need}</small>{c.need}</p>
                <p><small>{g.fits.look}</small><Look text={c.look} /></p>
              </a>
            ))}
          </div>
        </section>

        <section id={g.brief.id}>
          <h2>{g.brief.title}</h2>
          <div className="bg-brief">
            {g.brief.cards.map((c) => (
              <div key={c.name} className={`bg-card${isOurs(c.name) ? ' ours' : ''}`}>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <p className="bg-src">{g.brief.source}: {c.source}{c.slug && <a href={`/${c.slug}`}>{c.link}<Icon name="arrow" size={14} /></a>}</p>
              </div>
            ))}
          </div>
          <p className="bg-note bg-also">{withLinks(g.brief.also)}</p>
        </section>

        <section id={g.check.id}>
          <h2>{g.check.title}</h2>
          <ol className="bg-check">
            {g.check.items.map(([t, text], i) => <li key={t}><b className="bg-num">{i + 1}</b><div><h3>{t}</h3><p>{withLinks(text)}</p></div></li>)}
          </ol>
        </section>

        <section id={g.zap.id}>
          <h2>{g.zap.title}</h2>
          <div className="bg-grid">
            {[['yes', g.zap.yesTitle, g.zap.yes], ['no', g.zap.noTitle, g.zap.no]].map(([v, t, list]) => (
              <div key={v} className={`bg-card bg-fit ${v}`}><h3>{t}</h3><ul>{list.map((s) => <li key={s}><Icon name={v === 'yes' ? 'check' : 'arrow'} size={17} />{s}</li>)}</ul></div>
            ))}
          </div>
        </section>
      </div>

      <aside className="bg-side">
        <div>
          <nav aria-label={g.tocTitle}>
            <h2>{g.tocTitle}</h2>
            <ol>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.toc}</a></li>)}</ol>
          </nav>
          <div className="bg-ask">
            <h2>{g.side.title}</h2>
            <p>{g.side.text}</p>
            <a href={links.whatsapp} data-track="whatsapp" className="btn btn-primary cta-demo"><Icon name="whatsappLogo" size={20} fill /> {g.side.button}</a>
          </div>
        </div>
      </aside>
    </div>
  )
}

export function GuideEnd({ page, pages, withLinks }) {
  const g = page.guide
  return (
    <div className="container bg-end">
      <section id={g.faq.id}>
        <h2>{g.faq.title}</h2>
        <div className="bg-faq">{page.faq.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{withLinks(f.a)}</p></div>)}</div>
      </section>
      <section>
        <h2>{g.cities.title}</h2>
        <div className="bg-cities">{g.cities.slugs.map((s) => pages.items.find((p) => p.slug === s)).filter(Boolean).map((p) => <a key={p.slug} href={`/${p.slug}`}>{p.menu}</a>)}</div>
      </section>
    </div>
  )
}
