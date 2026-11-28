import GlyphField from "./GlyphField";
import { HandArrow, Scribble } from "./bits";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <GlyphField />

      <div className="wrap hero-meta mono">
        <span>AI engineer &amp; researcher</span>
      </div>

      <div className="wrap hero-title-wrap">
        <h1 className="hero-title">
          <span className="line">
            <span>I build LLM agents,</span>
          </span>
          <span className="line">
            <span>then I test whether</span>
          </span>
          <span className="line">
            <span>
              they{" "}
              <em>
                actually
                <Scribble />
              </em>{" "}
              work.
            </span>
          </span>
        </h1>

        <a href="#research" className="hero-note hand">
          <HandArrow />
          spoiler: more agents
          <br />≠ more reliable
        </a>
      </div>

      <div className="wrap hero-foot">
        <p className="hero-intro">
          I&rsquo;m Aman, a CS undergrad at FAST-NUCES and a Data Science Intern at 10Pearls. I work on tool-calling
          agents, RAG and evaluation, and I publish what I find.
        </p>

        <div className="now">
          <p className="now-label mono">
            <span className="dot" /> Right now
          </p>
          <ul>
            <li>
              <span className="mono">Work</span> Forecasting weather &amp; air quality at 10Pearls
            </li>
            <li>
              <span className="mono">Research</span> Two preprints out on agent reliability
            </li>
            <li>
              <span className="mono">Looking</span> Open to AI/ML roles
            </li>
          </ul>
        </div>

        <a href="#work" className="scroll-cue mono" aria-label="Scroll to work">
          <span>Scroll</span>
          <i />
        </a>
      </div>
    </header>
  );
}
