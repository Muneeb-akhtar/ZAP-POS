import Icon from './Icons.jsx'

// Parts that explain a feature page: Story (one worked example, `page.story`) and More (the longer text, closed until pressed,
// still in the page for search engines).

export function Story({ story, label }) {
  return (
    <section className="ip-block">
      <div className="container">
        <div className="ex">
          <div className="ex-say">
            <span className="ex-label">{label}</span>
            <h2>{story.title}</h2>
            <p>{story.lead}</p>
          </div>
          <ol>{story.steps.map((s, i) => <li key={s.t}><b className="bg-num">{i + 1}</b><div><h3>{s.t}</h3><p>{s.x}</p></div></li>)}</ol>
          <p className="ex-end"><Icon name="check" size={20} />{story.end}</p>
        </div>
      </div>
    </section>
  )
}

export function More({ title, article, withLinks }) {
  return (
    <section className="ip-block">
      <div className="container ex-more">
        <h2>{title}</h2>
        {article.map((sec) => (
          <details key={sec.h}>
            <summary><h3>{sec.h}</h3><Icon name="chevD" size={20} /></summary>
            {sec.p.map((t) => <p key={t}>{withLinks(t)}</p>)}
          </details>
        ))}
      </div>
    </section>
  )
}
