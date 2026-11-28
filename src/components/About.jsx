import { SectionHead } from "./bits";

const FACTS = [
  ["Based in", "Karachi, Pakistan"],
  ["Studying", "BS Computer Science, FAST-NUCES"],
  ["Working", "Data Science Intern, 10Pearls"],
  ["Writing", "Research on Zenodo, notes on Medium"],
];

export default function About() {
  return (
    <section id="about" className="section wrap">
      <SectionHead n="05" title="The longer version" />
      <div className="about">
        <div className="about-side" data-reveal>
          <p className="about-big serif">
            Working demos <br />
            over notebooks.
          </p>
          <dl className="facts">
            {FACTS.map(([k, v]) => (
              <div key={k}>
                <dt className="mono">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="about-text" data-reveal>
          <p>
            Hello! I&rsquo;m a Computer Science undergraduate at FAST-NUCES Karachi and a Data Science Intern at 10Pearls,
            where I&rsquo;m building AgentWeather: a weather and air-quality forecasting system with a multi-agent layer
            for alerts and drift monitoring.
          </p>
          <p>
            Before that I was an Agentic AI Engineer at BizBuddy, building production LLM agents for restaurant
            ordering. That meant tool calling, workflow logic, and all the unglamorous safeguards that keep an agent
            working when real customers are typing at it.
          </p>
          <p>
            My research asks the question that kind of work raises every day:{" "}
            <em>when can you actually trust an agent?</em> I&rsquo;ve published two controlled evaluations on it, one on
            deterministic guardrails in a transactional agent and one on whether multi-agent architectures really help,
            and I write up the results on Medium.
          </p>
          <p>
            Outside of that I build RAG apps, NLP and computer vision models, and tools like ResumeLens, and I try to
            ship them as things people can use rather than notebooks.
          </p>
        </div>
      </div>
    </section>
  );
}
