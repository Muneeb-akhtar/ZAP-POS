import Icon from './Icons.jsx'
import { Squiggle } from './Bits.jsx'
import Pricing from './Pricing.jsx'
import { FinalCta } from './Sections.jsx'

// A city page (`page.city`), such as /pos-software-lahore: a shop photo with an example bill from that city, the facts,
// the city's own markets as photo cards, which tax office you answer to, prices, setup and questions.
// Words shared by every city are in `pages.city`; "{city}" in them becomes the city's name.

export default function CityPage({ page, pages, pricing, finalCta, brand, links, tel, callLabel, related, withLinks }) {
  const c = page.city
  const t = pages.city
  const say = (s) => s.replaceAll('{city}', c.name).replaceAll('{office}', c.office)
  const type = (slug) => t.types[slug]
  // other pages arrive with only their slug, menu name and icon (scripts/prerender.mjs), so a city is known by its menu name
  const isCity = (p) => p.menu.startsWith('POS in ')
  const cities = pages.items.filter((p) => isCity(p) && p.slug !== page.slug)
  const Wa = ({ children, demo }) => <a href={demo ? links.demo : links.whatsapp} data-track={demo ? 'demo' : 'whatsapp'} className="btn btn-primary btn-lg cta-demo"><Icon name="whatsappLogo" size={22} fill /> {children}</a>
  return (
    <div className="ct">
      <section className="container ct-hero">
        <div>
          <nav className="ip-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><Icon name="arrow" size={12} /><span>{page.menu}</span></nav>
          <h1>{page.title} <span className="ip-hl">{page.titleHighlight}<Squiggle /></span></h1>
          <p className="ip-lead">{page.description}</p>
          <div className="ip-actions">
            <Wa demo>{t.demo}</Wa>
            {tel && <a href={tel} data-track="call" className="btn btn-outline btn-lg"><Icon name="phone" size={16} /> {callLabel}</a>}
          </div>
        </div>
        <div className="ct-stage">
          <img src={`/media/shops/${type(c.places[0].type).img}.webp`} alt={say(t.heroAlt)} width="960" height="600" fetchpriority="high" />
          <div className="ct-bill paper zz zz-top" aria-label={t.billLabel}>
            <b>{t.billShop}</b>
            <small>{c.places[0].place ? `${c.places[0].place}, ` : ''}{c.name}</small>
            <div className="r-rule" />
            {c.bill.map(([n, a]) => <p key={n}><span>{n}</span><span>{a}</span></p>)}
            <div className="r-rule" />
            <p className="ct-total"><span>TOTAL</span><span>{c.total}</span></p>
            <p className="ct-off"><Icon name="wifiOff" size={14} />{t.billOffline}</p>
          </div>
        </div>
      </section>

      <section className="container ct-facts">
        {t.facts.map((f) => <div key={f.title}><Icon name={f.icon} size={22} /><p><b>{say(f.title)}</b>{say(f.text)}</p></div>)}
      </section>

      <section className="container ct-sec">
        <h2>{say(t.placesTitle)}</h2>
        <p className="ct-sub">{t.placesText}</p>
        <div className="ct-places">
          {c.places.map((p) => (
            <a key={p.type} href={`/${p.type}`}>
              <img src={`/media/shops/${type(p.type).img}.webp`} alt="" width="960" height="600" loading="lazy" decoding="async" />
              <div>
                <span className="ct-pin"><Icon name="pin" size={14} />{p.place ?? c.name}</span>
                <h3>{p.name ?? type(p.type).name}</h3>
                <p>{p.text ?? type(p.type).text}</p>
              </div>
            </a>
          ))}
        </div>
        <a href="/industries" className="ct-more">{t.placesMore}<Icon name="arrow" size={15} /></a>
      </section>

      <section className="container ct-sec">
        <h2>{say(t.taxTitle)}</h2>
        <div className="ct-tax">
          {[[t.goods, 'FBR', t.goodsText], [t.services, c.office, c.officeText]].map(([who, office, text]) => (
            <div key={who}>
              <p className="ct-who">{who}</p>
              <p className="ct-office"><Icon name="arrow" size={22} />{office}</p>
              <p>{withLinks(text)}</p>
            </div>
          ))}
        </div>
        <p className="ct-note">{t.taxNote}</p>
      </section>

      <section className="container ct-sec ct-local">
        <div>
          <h2>{say(t.workTitle)}</h2>
          <p>{withLinks(c.work)}</p>
          {page.urdu && <p lang="ur" dir="rtl" className="ip-urdu-ur">{page.urdu.ur}</p>}
        </div>
        <div>
          <h2>{t.testTitle}</h2>
          <ol>{c.tests.map((x, i) => <li key={x}><b className="bg-num">{i + 1}</b><span>{withLinks(x)}</span></li>)}</ol>
        </div>
      </section>

      <Pricing data={{ ...pricing, title: t.plansTitle, titleHighlight: say(t.plansHighlight) }} links={links} />

      <section className="container ct-sec">
        <h2>{say(t.setupTitle)}</h2>
        <p className="ct-sub">{c.local ? t.setupLocal : say(t.setupRemote)}</p>
        <ol className="ct-steps">{t.steps.map((s, i) => <li key={s.title}><b className="bg-num">{i + 1}</b><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}</ol>
        <div className="ip-actions"><Wa>{t.ask}</Wa></div>
      </section>

      <section className="container ct-sec">
        <h2>{say(t.faqTitle)}</h2>
        <div className="bg-faq ct-faq">{page.faq.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{withLinks(f.a)}</p></div>)}</div>
      </section>

      <section className="container ct-sec">
        <h2>{t.citiesTitle}</h2>
        <div className="bg-cities">{cities.map((p) => <a key={p.slug} href={`/${p.slug}`}>{p.menu.replace('POS in ', '')}</a>)}</div>
      </section>

      <div className="container ip-related">
        <h3>{pages.relatedTitle}</h3>
        <div>{related.filter((p) => !isCity(p)).map((p) => <a key={p.slug} href={`/${p.slug}`} className="ip-rel"><Icon name={p.icon} size={16} />{p.menu}<Icon name="arrow" size={14} /></a>)}</div>
      </div>

      <FinalCta data={{ ...finalCta, title: page.ctaTitle, titleHighlight: '', description: page.ctaText }} links={links} brand={brand} />
    </div>
  )
}
