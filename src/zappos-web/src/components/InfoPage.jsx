import { useState } from 'react'
import Icon from './Icons.jsx'
import { Kicker, Squiggle, Barcode } from './Bits.jsx'
import Pricing from './Pricing.jsx'
import DownloadLink from './DownloadLink.jsx'
import TaxCalculator from './TaxCalculator.jsx'
import Compare from './Compare.jsx'
import PageFeatures from './PageFeatures.jsx'
import { GuideTop, GuideEnd, Sections } from './BuyGuide.jsx'
import CityPage from './CityPage.jsx'
import { Story, More } from './Explain.jsx'
import FeatureList from './FeatureList.jsx'
import DemoVideo from './DemoVideo.jsx'
import { FinalCta } from './Sections.jsx'
import CloudHelp from './CloudHelp.jsx'
import Godam from './Godam.jsx'
import { telHref } from '../lib/phone.js'
import { sizeLabel } from '../lib/release.js'

// One template for every inner page (/fbr-invoicing, /plans, /download …), drawn in ZAP's own look: the page's
// facts print on a receipt, problems are a plain list beside the answer, steps are paper tickets, needs are stickers, the FAQ is a
// WhatsApp chat and the page ends with the night section. All text comes from the `pages` content key; each block
// shows only when filled. Everything is plain HTML (no clicks needed), so search engines read every answer.

function PageHero({ page, links, tel, callLabel }) {
  const receipt = page.stats?.length > 0
  return (
    <section className="ip-hero">
      <div className={`container ${receipt ? 'ip-hero-grid' : 'ip-hero-solo'}`}>
        <div className="ip-hero-copy">
          <nav className="ip-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><Icon name="arrow" size={12} /><span>{page.menu}</span></nav>
          <Kicker icon={page.icon}>{page.kicker}</Kicker>
          <h1>{page.title} <span className="ip-hl">{page.titleHighlight}<Squiggle /></span></h1>
          <p className="ip-lead">{page.description}</p>
          <div className="ip-actions">
            <a href={links.demo} data-track="demo" className="btn btn-primary btn-lg cta-demo"><Icon name="whatsappLogo" size={22} fill /> Start your free trial</a>
            <a href={links.whatsapp} data-track="whatsapp" className="btn btn-outline btn-lg cta-ask"><Icon name="whatsapp" size={16} /> Ask on WhatsApp</a>
            {tel && <a href={tel} data-track="call" className="btn btn-outline btn-lg"><Icon name="phone" size={16} /> {callLabel}</a>}
          </div>
        </div>
        {receipt && (
          <div className="ip-receipt paper zz zz-top" aria-label={`${page.menu} at a glance`}>
            <div className="rp-head">
              <span className="rp-logo"><Icon name="zap" size={14} fill /></span>
              <b>ZAP POS</b>{' '}
              <small>{page.menu.toUpperCase()}</small>
            </div>
            <div className="r-rule" />
            <div className="ip-rlines">
              {page.stats.map((s) => <div key={s.label}><b>{s.value}</b>{' '}<span>{s.label}</span></div>)}
            </div>
            <div className="r-rule" />
            <div className="ip-rtotal"><span>TOTAL</span>{' '}<b>✓ ALL INCLUDED</b></div>
            <Barcode seed={page.slug} />
            <small className="ip-rthanks">*** zappos.pk ***</small>
          </div>
        )}
      </div>
    </section>
  )
}

function DownloadCard({ page, links, release }) {
  return (
    <section className="ip-block">
      <div className="container">
        <div className="ip-download">
          <span className="ip-dl-icon"><Icon name="windows" size={34} fill /></span>
          <div>
            <h2>{page.downloadTitle}</h2>
            <p>{page.downloadNote}{release ? ` · Version ${release.version} · ${sizeLabel(release.size)}` : ''}</p>
          </div>
          <DownloadLink href={links.windowsInstaller} className="btn btn-primary btn-lg"><Icon name="download" size={16} /> Download ZAP-POS-Setup.exe</DownloadLink>
        </div>
      </div>
    </section>
  )
}

// Article text, FAQ answers, feature cards and steps may hold links written as [words](/page); anything else stays plain text.
const withLinks = (text) => text.split(/(\[[^\]]+\]\(\/[a-z0-9-]+\))/).map((part, i) => {
  const m = part.match(/^\[([^\]]+)\]\((\/[a-z0-9-]+)\)$/)
  return m ? <a key={i} href={m[2]}>{m[1]}</a> : part
})

const dateLabel = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

const Head = ({ title, text }) => (
  <div className="ip-head">{title && <h2>{title}</h2>}{text && <p>{text}</p>}</div>
)

export default function InfoPage({ page, pages, pricing, video, finalCta, brand, links, release }) {
  // Shop-type cards after the first `shopsShown` stay in the page (so the links are there for search engines) but are
  // hidden until the visitor presses "View more".
  const [moreShops, setMoreShops] = useState(false)
  const shopsShown = page.shopsShown ?? page.shops?.length ?? 0
  // Up to 6 other pages, starting after this one, so links are spread across the whole site.
  const at = pages.items.findIndex((p) => p.slug === page.slug)
  const pick = page.related?.map((slug) => pages.items.find((p) => p.slug === slug)).filter(Boolean)
  const related = pick?.length ? pick : [...pages.items.slice(at + 1), ...pages.items.slice(0, at)].slice(0, 6)
  const tel = telHref(brand.phone)
  const callLabel = `${pages.callLabel} ${brand.phone}`
  if (page.city) return <CityPage {...{ page, pages, pricing, finalCta, brand, links, tel, callLabel, related, withLinks }} />
  const urdu = page.urdu && (
    <section className="ip-block ip-urdu-wrap">
      <div className="container">
        <div className="ip-urdu">
          <span className="ip-urdu-label">{page.urdu.title}</span>
          {page.urdu.roman && <p lang="ur-Latn">{page.urdu.roman}</p>}
          <p lang="ur" dir="rtl" className="ip-urdu-ur">{page.urdu.ur}</p>
        </div>
      </div>
    </section>
  )
  // the same one-minute demo as the home page: the real app running, downloaded only when played
  const demo = page.showVideo && video && <DemoVideo data={page.video ? { ...video, ...page.video } : video} links={links} />
  // The plans, on every page that explains or sells something and has no prices of its own
  const plans = !page.showPricing && !pages.noPlans.includes(page.slug)
  return (
    <>
      {page.guide ? <GuideTop page={page} plansToc={plans && pages.planNotes.toc} links={links} dateLabel={dateLabel} withLinks={withLinks} /> : <PageHero page={page} links={links} tel={tel} callLabel={callLabel} />}
      {page.shortAnswer && (
        <section className="ip-block ip-short-wrap">
          <div className="container">
            <div className="bg-quick">
              <h2>{page.shortLabel ?? pages.shortLabel}</h2>
              <p>{page.shortAnswer}</p>
            </div>
          </div>
        </section>
      )}
      {page.topics?.map((g) => (
        <section key={g.title} className="ip-block">
          <div className="container">
            <div className="ip-head"><h2>{g.title} <span className="hl">{g.highlight}</span></h2></div>
            <div className="ip-topics">
              {g.items.map((it) => (
                <div key={it.title} className="ip-topic">
                  <h3>{it.title}</h3>
                  <p>{it.lead}</p>
                  {it.points && <ul>{it.points.map((pt) => <li key={pt}><Icon name="check" size={16} />{pt}</li>)}</ul>}
                </div>
              ))}
            </div>
            {g.note && <p className="ip-topics-note">{g.note}</p>}
          </div>
        </section>
      ))}
      {page.godam && <section className="ip-block"><div className="container"><Godam data={page.godam} labels={pages.godam} /></div></section>}
      {page.featureGroups && <FeatureList data={page.featureGroups} brandLabel={pages.brandPlanLabel} />}
      {page.shops?.length > 0 && (
        <section className="ip-block">
          <div className="container">
            <Head title={page.shopsTitle} />
            <div className={`ip-shops${moreShops ? ' is-open' : ''}`}>
              {page.shops.map((sh, i) => (
                <a key={sh.slug} href={`/${sh.slug}`} className={`ip-shop${i >= shopsShown ? ' ip-shop-more' : ''}`}>
                  <img src={sh.img} alt={sh.alt} width="640" height="400" loading="lazy" decoding="async" />
                  <div className="ip-shop-body">
                    <h3>{sh.title}</h3>
                    <p>{sh.text}</p>
                    <ul>{sh.points.map((pt) => <li key={pt}><Icon name="check" size={14} />{pt}</li>)}</ul>
                    <span className="ip-shop-go">See {sh.title.toLowerCase()} <Icon name="arrow" size={14} /></span>
                  </div>
                </a>
              ))}
            </div>
            {page.shops.length > shopsShown && !moreShops && (
              <div className="ip-shops-more">
                <button type="button" className="btn btn-outline" onClick={() => setMoreShops(true)} data-track="shop-types-more">{page.shopsMore}<Icon name="arrow" size={16} /></button>
              </div>
            )}
          </div>
        </section>
      )}
      {page.calculator && <TaxCalculator data={page.calculator} />}
      {page.image && (
        <section className="ip-block ip-shot-wrap">
          <div className="container">
            <img className="ip-shot" src={page.image.src} alt={page.image.alt} width={page.image.width} height={page.image.height} loading="lazy" decoding="async" />
          </div>
        </section>
      )}
      {page.compare && (
        <section className="ip-block">
          <div className="container">
            <Head title={page.compare.title} />
            <Compare data={page.compare} labels={pages.compareLabels} whatsapp={links.whatsapp} />
          </div>
        </section>
      )}
      {page.cloudHelp && <CloudHelp data={page.cloudHelp} pricing={pricing} links={links} />}
      {page.showDownload && <DownloadCard page={page} links={links} release={release} />}
      {page.showPricing && <Pricing data={pricing} links={links} />}
      {page.guide && demo}
      {page.guide && urdu}
      {page.guide && plans && <Pricing data={pricing} links={links} />}
      {page.guide && <GuideEnd page={page} pages={pages} withLinks={withLinks} />}

      {page.sections && <div className="ip-block"><div className="container bg-solo"><Sections items={page.sections} withLinks={withLinks} brand={brand} links={links} /></div></div>}

      {page.article?.length > 0 && !page.features?.length && !page.sections && !page.compare && (
        <section className="ip-block">
          <article className="container ip-article">
            {page.published && <p className="ip-byline">By {pages.author?.name ? `${pages.author.name}, ${pages.author.role}` : 'the ZAP POS team'} · Published <time dateTime={page.published}>{dateLabel(page.published)}</time>{page.updated && <> · Updated <time dateTime={page.updated}>{dateLabel(page.updated)}</time></>}</p>}
            {page.article.map((sec) => (
              <div key={sec.h}>
                <h2>{sec.h}</h2>
                {sec.p.map((t) => <p key={t}>{withLinks(t)}</p>)}
              </div>
            ))}
          </article>
        </section>
      )}

      {page.problems?.length > 0 && (
        <section className="ip-block">
          <div className="container pb">
            <div>
              <h2>{page.problemsTitle}</h2>
              {page.solvedLine && <p className="pb-fix"><Icon name="check" size={20} />{page.solvedLine}</p>}
            </div>
            <ul>{page.problems.map((t) => <li key={t}><i className="cx-mark no"><Icon name="close" size={14} /></i>{t}</li>)}</ul>
          </div>
        </section>
      )}

      {page.features?.length > 0 && (
        <section className="ip-block">
          <div className="container">
            <Head title={page.featuresTitle} text={page.featuresText} />
            <PageFeatures page={page} pages={pages} withLinks={withLinks} />
          </div>
        </section>
      )}

      {page.story && <Story story={page.story} label={pages.storyLabel} />}

      {!page.guide && demo}

      {page.steps?.length > 0 && (
        <section className="ip-block">
          <div className="container">
            <Head title={page.stepsTitle} />
            <ol className="ip-tickets">
              {page.steps.map((st, i) => (
                <li key={st.title} className={`paper zz zz-top t${i % 4}`}>
                  <span className="ip-tnum">STEP #{String(i + 1).padStart(2, '0')}</span>
                  <div className="r-rule" />
                  <h3>{st.title}</h3>
                  <p>{withLinks(st.text)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {page.specs?.length > 0 && (
        <section className="ip-block">
          <div className="container">
            <Head title={page.specsTitle} />
            <div className="stickers ip-stickers">
              {page.specs.map((s, i) => (
                <span key={s.label} className={`sticker s${i % 6}`}><Icon name={s.icon} size={18} /><span><small>{s.label}</small>{s.value}</span></span>
              ))}
            </div>
          </div>
        </section>
      )}

      {(page.features?.length > 0 || page.compare) && page.article?.length > 0 && <More title={pages.moreTitle} article={page.article} withLinks={withLinks} />}
      {!page.guide && urdu}
      {plans && !page.guide && <Pricing data={pricing} links={links} note={pages.planNotes[page.inPlan]} />}

      {page.faq?.length > 0 && !page.guide && (
        <section className="ip-block">
          <div className="container">
            <Head title={page.faqTitle} />
            <div className="chat ip-chat">
              <div className="chat-top">
                <span className="chat-avatar"><Icon name="zap" size={18} fill /><i className="chat-presence" /></span>
                <div className="chat-who"><b>ZAP POS Support</b><small><i className="dot" /> {tel ? <a href={tel} data-track="call">{brand.phone}</a> : brand.phone}</small></div>
                <a href={links.whatsapp} data-track="whatsapp" className="ip-chat-wa" aria-label="Message us on WhatsApp"><Icon name="whatsapp" size={19} /></a>
              </div>
              <div className="chat-body">
                {page.faq.map((f) => (
                  <div key={f.q} className="exchange">
                    <h3 className="bubble out">{f.q}</h3>
                    <p className="bubble in">{withLinks(f.a)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <div className="container ip-related">
          <h3>{pages.relatedTitle}</h3>
          <div>{related.map((p) => <a key={p.slug} href={`/${p.slug}`} className="ip-rel"><Icon name={p.icon} size={16} />{p.menu}<Icon name="arrow" size={14} /></a>)}</div>
        </div>
      )}

      <FinalCta data={{ ...finalCta, title: page.ctaTitle, titleHighlight: '', description: page.ctaText }} links={links} brand={brand} />
    </>
  )
}
