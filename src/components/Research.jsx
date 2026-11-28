import { articles, publications, researchFocus } from "../data/research";
import { MEDIUM } from "../data/links";
import { useCountUp, useInView } from "../hooks";
import { HandArrow, SectionHead } from "./bits";

function Stat({ value, label }) {
  const [ref, inView] = useInView(0.5);
  const n = useCountUp(value, inView);
  return (
    <div className="stat" ref={ref}>
      <span className="stat-n">{Math.round(n)}</span>
      <span className="stat-label mono">{label}</span>
    </div>
  );
}

function Bar({ label, value, highlight, run, note }) {
  const pct = parseFloat(value);
  const decimals = value.includes(".") ? 2 : 0;
  const n = useCountUp(pct, run, 1800);
  return (
    <div className={`bar ${highlight ? "is-hot" : ""}`}>
      <span className="bar-label">{label}</span>
      <span className="bar-value mono">{n.toFixed(decimals)}%</span>
      <span className="bar-track">
        <span className="bar-fill" style={{ width: run ? `${pct}%` : 0 }} />
      </span>
      {note && (
        <span className="bar-note hand">
          <HandArrow />
          {note}
        </span>
      )}
    </div>
  );
}

function Paper({ paper }) {
  const [ref, inView] = useInView(0.35);
  return (
    <article className={`paper ${paper.featured ? "is-featured" : ""}`} ref={ref} data-reveal>
      <div className="paper-meta mono">
        {paper.featured && <span className="tag">Featured</span>}
        <span>{paper.year}</span>
        <span>{paper.type}</span>
        <span className="paper-authors">{paper.authors}</span>
        <a href={`https://doi.org/${paper.doi}`} target="_blank" rel="noreferrer" className="paper-doi">
          doi:{paper.doi} ↗
        </a>
      </div>
      <div className="paper-main">
        <h3>{paper.title}</h3>
        <p className="paper-summary">{paper.summary}</p>
        <div className="bars">
          {paper.results.map((r) => (
            <Bar
              key={r.label}
              {...r}
              run={inView}
              highlight={r.label === paper.highlight}
              note={r.label === paper.highlight ? paper.handNote : null}
            />
          ))}
        </div>
        {paper.note && <p className="paper-note mono">{paper.note}</p>}
      </div>
    </article>
  );
}

export default function Research() {
  return (
    <section id="research" className="research">
      <div className="wrap">
        <SectionHead n="02" title="What I'm finding out" aside="Preprints on Zenodo · write-ups on Medium" />

        <p className="research-lede" data-reveal>
          Controlled evaluations of when LLM agents can be trusted, and what actually makes them more reliable.
        </p>
        <p className="research-focus mono" data-reveal>
          {researchFocus.join("  /  ")}
        </p>

        <div className="stats">
          <Stat value={270} label="measured runs in the multi-agent study" />
          <Stat value={30} label="benchmark tasks × 3 architectures" />
          <Stat value={2} label="preprints, both open access" />
        </div>

        <div className="papers">
          {publications.map((p) => (
            <Paper key={p.doi} paper={p} />
          ))}
        </div>

        <div className="articles" data-reveal>
          <div className="articles-head">
            <h3 className="mono">Write-ups</h3>
            <a href={MEDIUM} target="_blank" rel="noreferrer" className="mono">
              All on Medium ↗
            </a>
          </div>
          <ul>
            {articles.map((a) => (
              <li key={a.title}>
                <a href={a.url} target="_blank" rel="noreferrer" className="article">
                  <span className="article-title">{a.title}</span>
                  <span className="article-sub">{a.subtitle}</span>
                  <span className="article-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
