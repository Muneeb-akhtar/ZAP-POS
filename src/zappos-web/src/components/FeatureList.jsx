import { useEffect, useRef } from 'react'
import Icon from './Icons.jsx'

const idOf = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Every feature on one page (/pos-features), in groups that open and close. All text is in the built page, so search
// engines read the whole list. Laptops show every group open; phones start with only the first one open.
export default function FeatureList({ data, brandLabel }) {
  const box = useRef(null)
  useEffect(() => {
    if (!matchMedia('(max-width: 720px)').matches) return
    box.current.querySelectorAll('details').forEach((d, i) => { d.open = i === 0 })
  }, [])
  const open = (e, id) => {
    const d = document.getElementById(id)
    if (!d) return
    e.preventDefault()
    d.open = true
    d.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  return (
    <section className="ip-block">
      <div className="container fl" ref={box}>
        <nav className="fl-jump" aria-label="Feature groups">
          {data.groups.map((g) => <a key={g.h} href={`#${idOf(g.h)}`} onClick={(e) => open(e, idOf(g.h))}>{g.h}</a>)}
        </nav>
        {data.note && <p className="fl-note">{data.note}</p>}
        {data.groups.map((g) => (
          <details key={g.h} id={idOf(g.h)} className="fl-group" open>
            <summary>
              <span className="fl-ic"><Icon name={g.icon} size={20} /></span>
              <h2>{g.h}</h2>
              <small>{g.items.length}</small>
              <Icon name="chevD" size={18} />
            </summary>
            <ul>
              {g.items.map((f) => (
                <li key={f.t}>
                  <Icon name="check" size={15} />
                  <div>
                    <b>{f.link ? <a href={f.link}>{f.t}</a> : f.t}</b>
                    {f.plan && <em>{brandLabel}</em>}
                    <p>{f.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  )
}
