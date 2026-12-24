import Icon from './Icons.jsx'
import { Squiggle } from './Bits.jsx'

// A long guide (`page.guide`), such as /best-pos-software-pakistan: title, quick answer, then `guide.sections`, each with its
// `kind`, `id`, `toc` (name in the contents) and `title`. On a wide screen the contents and a WhatsApp card stay beside the
// text. `page.sections` shows the same kinds of section on a page with its own hero, such as the tax calculator. On a phone each table row becomes a card, so nothing scrolls sideways.

const Mark = ({ v }) => (v ? <i className={`cx-mark ${v}`}><Icon name={v === 'yes' ? 'check' : 'close'} size={14} /></i> : null)
const isOurs = (name) => name === 'ZAP POS'
// our own name stands out in "Look at: ZAP POS, …"
const Look = ({ text }) => text.split(', ').map((n, i) => <span key={n}>{i > 0 && ', '}{isOurs(n) ? <b>{n}</b> : n}</span>)

const KINDS = {
  text: ({ s, withLinks }) => <div className="bg-text">{s.p.map((t) => <p key={t}>{withLinks(t)}</p>)}</div>,
  // the 13 systems: name, offline, tax, runs on, price
  systems: ({ s }) => (
    <>
      <table className="bg-table bg-sys">
        <thead><tr>{s.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {s.rows.map((r) => (
            <tr key={r.name} className={isOurs(r.name) ? 'ours' : ''}>
              <th scope="row">{r.name}{isOurs(r.name) && <small>Our product</small>}</th>
              <td data-l={s.head[1]}><span><Mark v={r.off.v} />{r.off.t}</span></td>
              <td data-l={s.head[2]}><span><Mark v={r.fbr.v} />{r.fbr.t}</span></td>
              <td data-l={s.head[3]}><span>{r.runs}</span></td>
              <td data-l={s.head[4]}><span className="bg-price"><b>{r.price}</b>{r.note && <small>{r.note}</small>}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="bg-note">{s.note}</p>
    </>
  ),
  // any other table: `head` and `rows` of plain words; a cell may start with "+" (tick) or "-" (cross).
  // Two columns, or `tight` (short figures), stay a table on phones; wider ones become cards.
  table: ({ s }) => (
    <>
      <table className={`bg-table ${s.head.length === 2 || s.tight ? 'bg-flat' : 'bg-any'}`}>
        <thead><tr>{s.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {s.rows.map(([name, ...cells]) => (
            <tr key={name} className={isOurs(name) ? 'ours' : ''}>
              <th scope="row">{name}{isOurs(name) && <small>Our product</small>}</th>
              {cells.map((c, i) => <td key={s.head[i + 1]} data-l={s.head[i + 1]}><span><Mark v={c[0] === '+' ? 'yes' : c[0] === '-' ? 'no' : ''} />{c.replace(/^[+-]/, '')}</span></td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {s.note && <p className="bg-note">{s.note}</p>}
    </>
  ),
  fits: ({ s }) => (
    <div className="bg-grid">
      {s.cards.map((c) => (
        <a key={c.slug} href={`/${c.slug}`} className="bg-card">
          <h3><span className="bg-ic"><Icon name={c.icon} size={19} /></span>{c.title}</h3>
          <p><small>{s.need}</small>{c.need}</p>
          <p><small>{s.look}</small><Look text={c.look} /></p>
        </a>
      ))}
    </div>
  ),
  brief: ({ s, withLinks }) => (
    <>
      <div className="bg-brief">
        {s.cards.map((c) => (
          <div key={c.name} className={`bg-card${isOurs(c.name) ? ' ours' : ''}`}>
            <h3>{c.name}</h3>
            <p>{c.text}</p>
            <p className="bg-src">{s.source}: {c.source}{c.slug && <a href={`/${c.slug}`}>{c.link}<Icon name="arrow" size={14} /></a>}</p>
          </div>
        ))}
      </div>
      <p className="bg-note bg-also">{withLinks(s.also)}</p>
    </>
  ),
  // cards with a heading and a few words; with a slug the card is a link
  cards: ({ s, withLinks }) => (
    <div className="bg-grid">
      {s.cards.map((c) => {
        const body = <><h3>{c.icon && <span className="bg-ic"><Icon name={c.icon} size={19} /></span>}{c.title}</h3><p>{c.slug ? c.text : withLinks(c.text)}</p></>
        return c.slug ? <a key={c.title} href={`/${c.slug}`} className="bg-card">{body}</a> : <div key={c.title} className="bg-card">{body}</div>
      })}
    </div>
  ),
  // who to call and where to find us: the number and the profiles come from `brand` and `links`, so they are never typed twice
  contact: ({ s, brand, links }) => (
    <div className="bg-contact">
      <a className="bg-card" href={`tel:${brand.phone.replace(/\s/g, '')}`} data-track="call"><span className="bg-ic"><Icon name="call" size={19} /></span><p><small>{s.phone}</small><b>{brand.phone}</b></p></a>
      <div className="bg-card"><span className="bg-ic"><Icon name="pin" size={19} /></span><p><small>{s.cityLabel}</small><b>{s.city}</b></p></div>
      {['linkedin', 'facebook'].filter((k) => links.social[k]).map((k) => (
        <a key={k} className="bg-card" href={links.social[k]} target="_blank" rel="noopener noreferrer"><span className="bg-ic"><Icon name={k} size={19} /></span><p><small>{s[k]}</small><b>{brand.name}</b></p></a>
      ))}
    </div>
  ),
  check: ({ s, withLinks }) => (
    <ol className="bg-check">
      {s.items.map(([t, text], i) => <li key={t}><b className="bg-num">{i + 1}</b><div><h3>{t}</h3><p>{withLinks(text)}</p></div></li>)}
    </ol>
  ),
  zap: ({ s }) => (
    <div className="bg-grid">
      {[['yes', s.yesTitle, s.yes], ['no', s.noTitle, s.no]].map(([v, t, list]) => (
        <div key={v} className={`bg-card bg-fit ${v}`}><h3>{t}</h3><ul>{list.map((x) => <li key={x}><Icon name={v === 'yes' ? 'check' : 'arrow'} size={17} />{x}</li>)}</ul></div>
      ))}
    </div>
  ),
}

export const Sections = ({ items, withLinks, brand, links }) => items.map((s) => {
  const Kind = KINDS[s.kind]
  return <section key={s.id} id={s.id}><h2>{s.title}</h2>{s.text && <p className="bg-intro">{withLinks(s.text)}</p>}<Kind s={s} withLinks={withLinks} brand={brand} links={links} /></section>
})

export function GuideTop({ page, plansToc, links, dateLabel, withLinks }) {
  const g = page.guide
  const toc = [...g.sections, ...(page.showPricing ? [{ id: 'pricing', toc: g.priceToc }] : plansToc ? [{ id: 'pricing', toc: plansToc }] : []), ...(page.faq?.length ? [g.faq] : [])]
  return (
    <div className="container bg">
      <div className="bg-main">
        <header className="bg-head">
          <nav className="ip-crumbs" aria-label="Breadcrumb"><a href="/">Home</a>{page.slug !== 'pos-guides' && <><Icon name="arrow" size={12} /><a href="/pos-guides">Guides</a></>}<Icon name="arrow" size={12} /><span>{page.menu}</span></nav>
          <h1>{page.title} <span className="ip-hl">{page.titleHighlight}<Squiggle /></span></h1>
          <p className="ip-lead">{page.description}</p>
          {g.read && <p className="bg-by"><span className="bg-logo"><Icon name="zap" size={13} fill /></span>{g.by}<span>Updated <time dateTime={page.updated ?? page.published}>{dateLabel(page.updated ?? page.published)}</time></span><span>{g.read}</span></p>}
        </header>

        {g.quick && <div className="bg-quick"><h2>{g.quickLabel}</h2><p>{g.quick}</p></div>}
        {g.honest && <p className="bg-honest">{g.honest}</p>}

        <Sections items={g.sections} withLinks={withLinks} />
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
  if (!page.faq?.length && !g.cities) return null
  return (
    <div className="container bg-end">
      {page.faq?.length > 0 && (
        <section id={g.faq.id}>
          <h2>{g.faq.title}</h2>
          <div className="bg-faq">{page.faq.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{withLinks(f.a)}</p></div>)}</div>
        </section>
      )}
      {g.cities && (
        <section>
          <h2>{g.cities.title}</h2>
          <div className="bg-cities">{g.cities.slugs.map((s) => pages.items.find((p) => p.slug === s)).filter(Boolean).map((p) => <a key={p.slug} href={`/${p.slug}`}>{p.menu}</a>)}</div>
        </section>
      )}
    </div>
  )
}
