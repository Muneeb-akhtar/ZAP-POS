import { useState } from 'react'
import Icon from './Icons.jsx'
import { QR } from './FeatureCards.jsx'

// The "what it does" part of an inner page (pages.items[].features), in one of four looks (featuresLook):
//   map    how the parts of a shop connect, joined by a line (/how-it-works; the four parts by their icon)
//   cards  black cards, each with a small piece of the software; rows always fill the width (the default);
//          a phone stacks them and shows the first CARD_ROWS and a "Show all" button
//   path   steps down a line, words on one side and the piece of software on the other
//   photo  a real shop photo (featuresPhoto) beside a ruled list; a phone shows the first PHOTO_ROWS and a "Show all" button
//
// Each feature's small picture is written as text in `pic`, so the admin can change it: a letter, a colon, then parts split by |
//   R rows    "Cash=Rs 2,000|Udhaar=Rs 500!"   end a value with + green, ! amber, − red; a part starting with • is a heading
//   S slip    "*CREDIT NOTE|For bill #1036"    lines on white paper, * makes one bold
//   Q slip with a QR code: small line|number|total          L price label: name|price
//   T tiles   "Counter 1=12=in stock|…"                      B bars: "Gulberg|486,900|100;DHA|340,500|70" (last = width %)
//   C columns "4,7,6|label"                                  F phone: small line|amount
//   P chips   "S|*M|L||R:Navy=4 left+"         * is the chosen one; after || comes one row
// The figures are samples; pages.sampleNote says so under the cards.
const PHOTO_ROWS = 6
const CARD_ROWS = 4
const TONE = { '+': 'ok', '!': 'warn', '−': 'bad' }
const tone = (v) => (TONE[v.at(-1)] ? [v.slice(0, -1), TONE[v.at(-1)]] : [v, ''])

function Row({ text }) {
  if (text[0] === '•') { const [t, c] = tone(text.slice(1)); return <p className="fp-top"><i className={`fp-dot ${c}`} />{t}</p> }
  const [a, b = ''] = text.split('=')
  const [v, c] = tone(b)
  return <p><span>{a}</span>{c ? <em className={c}>{v}</em> : <b>{v}</b>}</p>
}
const Paper = ({ lines, children }) => (
  <div className="fp-slip fx-paper">{children}<p>{lines.map((l, i) => (l[0] === '*' ? <b key={i}>{l.slice(1)}</b> : <span key={i}>{l}</span>))}</p></div>
)
const DRAW = {
  R: (t) => <div className="fp-rows fx-two">{t.split('|').map((r) => <Row key={r} text={r} />)}</div>,
  S: (t) => <Paper lines={t.split('|')} />,
  Q: (t) => {
    const [a, b, c] = t.split('|')
    return <div className="fp-slip"><svg viewBox="0 0 21 21" shapeRendering="crispEdges"><path d={QR} fill="currentColor" /></svg><p><small>{a}</small><b>{b}</b><span>{c}</span></p></div>
  },
  L: (t) => {
    const [a, b] = t.split('|')
    return <div className="fx-label"><span>{a}</span><b>{b}</b><i /><small>8961006000124</small></div>
  },
  T: (t) => <div className="fp-tills fx-tiles">{t.split('|').map((x) => { const [a, b, c] = x.split('='); return <p key={x}><small>{a}</small><b>{b}</b><span>{c}</span></p> })}</div>,
  B: (t) => <div className="fp-bars">{t.split(';').map((x) => { const [a, b, w] = x.split('|'); return <p key={a}><span>{a}</span><b>{b}</b><i><u style={{ width: `${w}%` }} /></i></p> })}</div>,
  C: (t) => {
    const [n, label] = t.split('|'); const v = n.split(',').map(Number); const max = Math.max(...v)
    return <div className="fx-cols"><div>{v.map((x, i) => <i key={i} className={x === max ? 'top' : ''} style={{ height: `${(x / max) * 100}%` }} />)}</div><small>{label}</small></div>
  },
  F: (t) => {
    const [a, b] = t.split('|')
    return <div className="fp-phone"><small>{a}</small><b>{b}</b><div>{[46, 62, 50, 74, 60, 84, 100].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div></div>
  },
  P: (t) => {
    const [chips, row] = t.split('||')
    return <div className="fp-rows fx-two fx-chips"><div>{chips.split('|').map((c) => <span key={c} className={c[0] === '*' ? 'on' : ''}>{c.replace('*', '')}</span>)}</div>{row && <Row text={row.slice(2)} />}</div>
  },
}
export const Pic = ({ code }) => (code && DRAW[code[0]] ? <div className="fp" aria-hidden="true">{DRAW[code[0]](code.slice(2))}</div> : null)

const MAP = {
  cloud: (
    <div className="fx-phone"><small>All branches, today</small><b>Rs 1,240,000</b>
      {[['Gulberg', '486,900'], ['Main Branch', '412,600'], ['DHA', '340,500']].map(([n, a]) => <p key={n}><span>{n}</span><em>{a}</em></p>)}</div>
  ),
  server: (
    <div className="fx-pc"><p className="t"><Icon name="server" size={15} />Main PC</p>
      {[['Database', 'Running'], ['Next bill', '#1044'], ['Backup', '3:30 AM']].map(([n, a]) => <p key={n}><span>{n}</span><em>{a}</em></p>)}</div>
  ),
  monitor: (
    <div className="fx-mons">{[1, 2, 3].map((n) => <span key={n}><img src="/media/zap-pos-billing-screen.jpg" alt="" width="840" height="442" loading="lazy" decoding="async" /><i /><small>Counter {n}</small></span>)}</div>
  ),
  printer: (
    <div className="fx-print"><span className="slot" /><div className="roll">
      <b>YOUR SHOP</b><p><span>Milk 1 L × 2</span><span>580</span></p><p><span>Sugar 1 kg</span><span>150</span></p><p className="tot"><span>TOTAL</span><span>730</span></p>
      <svg viewBox="0 0 21 21" shapeRendering="crispEdges"><path d={QR} fill="currentColor" /></svg></div></div>
  ),
}
const ORDER = ['cloud', 'server', 'monitor', 'printer']
const LINKS = ['Internet, when it is there', 'Shop network', 'USB or network']

function MapLook({ items, withLinks }) {
  const list = ORDER.map((k) => items.find((f) => f.icon === k)).filter(Boolean)
  return (
    <div className="fx-map">
      {list.map((f, i) => (
        <div key={f.title} className={`fx-node m-${f.icon}`}>
          <div className="fx-dev" aria-hidden="true">{MAP[f.icon]}</div>
          <span className="fx-pin"><Icon name={f.icon} size={18} /></span>
          {i < list.length - 1 && <span className="fx-wire" aria-hidden="true"><i />{LINKS[i]}</span>}
          <div className="fx-say"><h3>{f.title}</h3><p>{withLinks(f.text)}</p></div>
        </div>
      ))}
    </div>
  )
}

// The rest of a long list on a phone: everything flows straight down, never sideways (owner rule, 23 Dec 2026)
const ShowAll = ({ label, count, onClick }) => (
  <button type="button" className="btn btn-outline fx-all" onClick={onClick}>{label.replace('{n}', count)}<Icon name="chevD" size={16} /></button>
)

function CardLook({ items, withLinks, moreLabel }) {
  const [open, setOpen] = useState(false)
  const long = items.length > CARD_ROWS + 1
  return (
    <>
      <ul className={`fx-cards r${items.length % 3}${long && !open ? ' is-short' : ''}`}>
        {items.map((f, i) => (
          <li key={f.title} className={`sh-feat f${i % 6}`}>
            <span className="sh-feat-ic"><Icon name={f.icon} size={20} /></span>
            <h3 className="sh-feat-t">{f.title}</h3>
            <p className="sh-feat-x">{withLinks(f.text)}</p>
            <Pic code={f.pic} />
          </li>
        ))}
      </ul>
      {long && !open && <ShowAll label={moreLabel} count={items.length} onClick={() => setOpen(true)} />}
    </>
  )
}

function PathLook({ items, withLinks }) {
  return (
    <ol className="fx-path">
      {items.map((f, i) => (
        <li key={f.title} className={`f${i % 6}`}>
          <div className="fx-words"><h3>{f.title}</h3><p>{withLinks(f.text)}</p></div>
          <span className="fx-ic"><Icon name={f.icon} size={20} /></span>
          <Pic code={f.pic} />
        </li>
      ))}
    </ol>
  )
}

function List({ items, from = 0, className = '', withLinks }) {
  return (
    <ul className={`fx-list ${className}`}>
      {items.map((f, i) => (
        <li key={f.title} className={`f${(from + i) % 6}`}>
          <span className="fx-ic"><Icon name={f.icon} size={19} /></span>
          <div><h3>{f.title}</h3><p>{withLinks(f.text)}</p></div>
        </li>
      ))}
    </ul>
  )
}

// The first PHOTO_ROWS sit beside the photo, the rest in columns under it (a phone hides them behind the button)
function PhotoLook({ items, photo, withLinks, moreLabel }) {
  const [open, setOpen] = useState(false)
  const rest = items.slice(PHOTO_ROWS)
  return (
    <>
      <div className="fx-photo">
        <div className="fx-shot"><img src={photo} alt="" width="960" height="600" loading="lazy" decoding="async" /></div>
        <List items={items.slice(0, PHOTO_ROWS)} withLinks={withLinks} />
      </div>
      {rest.length > 0 && <List items={rest} from={PHOTO_ROWS} withLinks={withLinks} className={`fx-rest${rest.length % 3 ? '' : ' by3'}${open ? ' is-open' : ''}`} />}
      {rest.length > 0 && !open && <ShowAll label={moreLabel} count={items.length} onClick={() => setOpen(true)} />}
    </>
  )
}

const LOOKS = { map: MapLook, cards: CardLook, path: PathLook, photo: PhotoLook }

export default function PageFeatures({ page, pages, withLinks }) {
  const Look = LOOKS[page.featuresLook] ?? CardLook
  return (
    <>
      <Look items={page.features} photo={page.featuresPhoto} withLinks={withLinks} moreLabel={pages.moreLabel} />
      {page.featuresLook !== 'photo' && page.featuresNote !== false && <p className="fx-note">{pages.sampleNote}</p>}
    </>
  )
}
