import { experience } from "../data/experience";
import { SectionHead } from "./bits";

export default function Experience() {
  return (
    <section id="experience" className="section wrap">
      <SectionHead n="03" title="Where I've worked" aside="Karachi, Pakistan" />
      <ol className="jobs">
        {experience.map((job) => {
          const current = job.period.includes("Present");
          return (
            <li key={job.company} className="job" data-reveal>
              <div className="job-when mono">
                {job.period}
                {current && (
                  <span className="live">
                    <span className="dot" /> now
                  </span>
                )}
              </div>
              <div className="job-what">
                <h3>{job.company}</h3>
                <p className="serif">{job.role}</p>
              </div>
              <div className="job-detail">
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="job-stack mono">{job.stack.join("  /  ")}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
