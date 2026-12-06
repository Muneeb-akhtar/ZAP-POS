import Icon, { Logo } from './Icons.jsx'
import { Kicker } from './Bits.jsx'

// "Every branch, in your pocket": the owner app (zappos.pk/account) drawn as its real Home screen on a phone.
// It is a picture, not the live app: every figure comes from `data.phone` in landing-content.json and is example data.
// The look copies account/PhoneConsole.jsx (Home tab); styles are the "Owner app on a phone" block of styles.css.
export default function OwnerApp({ data, links }) {
  if (!data?.title) return null
  const p = data.phone
  const max = Math.max(1, ...p.week.map((d) => d.v))

  return (
    <section id="owner-app" className="section oa-sec">
      <div className="container oa-grid">
        <div className="oa-copy">
          <Kicker icon="phone">{data.kicker}</Kicker>
          <h2>{data.title} <span className="hl">{data.titleHighlight}</span></h2>
          <p className="oa-lead">{data.description}</p>
          <ul className="oa-points">
            {data.points.map((x) => (
              <li key={x.title}>
                <span className="oa-pi"><Icon name={x.icon} size={20} /></span>
                <span><b>{x.title}</b><span className="oa-pt">{x.text}</span></span>
              </li>
            ))}
          </ul>
          <div className="oa-cta">
            <a href={links.portal} data-track="owner-app" className="btn btn-primary btn-lg">{data.cta} <Icon name="arrow" size={16} /></a>
            <small>{data.ctaNote}</small>
          </div>
        </div>

        <div className="oa-stage">
          <div className="oa-phone" role="img" aria-label={data.phoneLabel}>
            <div className="oa-screen" aria-hidden="true">
              <header className="oa-head">
                <div>
                  <h3>{p.title}</h3>
                  <span className="oa-picker"><i className="oa-live" />{p.branchLabel}<Icon name="chevD" size={13} /></span>
                </div>
                <span className="oa-logo"><Logo size={24} /></span>
              </header>

              <div className="oa-body">
                <p className="oa-hello">{p.greeting}<span>{p.name}</span></p>
                <div className="oa-actions">
                  <span className="oa-act green"><Icon name="drawer" size={15} /> {p.cashDrawers}</span>
                  <span className="oa-act blue"><Icon name="plus" size={15} /> {p.openShift}</span>
                </div>
                <div className="oa-tiles">
                  {p.tiles.map((t) => (
                    <div className="oa-tile" key={t.label}>
                      <span className="oa-tile-top"><i className={`oa-ico ${t.tone}`}><Icon name={t.icon} size={14} /></i><small>{t.label}</small></span>
                      <b>{t.value}</b>
                      <small>{t.sub}</small>
                    </div>
                  ))}
                </div>
                <section className="oa-card">
                  <h4>{p.weekTitle}</h4>
                  <div className="oa-week">
                    {p.week.map((d, i) => (
                      <span key={i} className={i === p.week.length - 1 ? 'today' : ''} style={{ '--h': `${Math.max(6, (d.v / max) * 100)}%`, '--i': i }}>
                        <i /><small>{i === p.week.length - 1 ? p.today : d.d}</small>
                      </span>
                    ))}
                  </div>
                </section>
                <div className="oa-row-h"><h4>{p.recentTitle}</h4><span>{p.seeAll}</span></div>
                <div className="oa-card oa-list">
                  {p.bills.map((b) => (
                    <div className="oa-bill" key={b.no}>
                      <span><b>{b.no}</b><small>{b.meta}</small></span>
                      <span className="oa-amt"><em>{b.amount}</em><small>{b.pay}</small></span>
                    </div>
                  ))}
                </div>
              </div>

              <nav className="oa-tabs">
                <span className="oa-pill" />
                {p.tabs.map((t, i) => (
                  <span key={t.label} className={i === 0 ? 'on' : ''}><Icon name={t.icon} size={17} />{t.label}</span>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
