import { skillGroups } from "../data/skills";
import { SectionHead } from "./bits";

export default function Toolkit() {
  return (
    <section id="toolkit" className="section wrap">
      <SectionHead n="04" title="What I reach for" />
      <dl className="kit">
        {skillGroups.map((group) => (
          <div key={group.title} className="kit-row" data-reveal>
            <dt className="mono">
              {group.title}
              <sup>{group.items.length}</sup>
            </dt>
            <dd>
              {group.items.map((item) => (
                <span key={item} className="kit-item">
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
