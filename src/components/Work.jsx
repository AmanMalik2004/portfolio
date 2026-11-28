import { useRef, useState } from "react";
import { projects } from "../data/projects";
import ProjectArt from "./ProjectArt";
import { SectionHead } from "./bits";

export default function Work() {
  const [open, setOpen] = useState(0);
  const [hover, setHover] = useState(null);
  const previewRef = useRef(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0, placed: false });

  // The floating preview trails the cursor and leans into the direction it's moving.
  function step() {
    const p = pos.current;
    const el = previewRef.current;
    const dx = p.tx - p.x;
    const dy = p.ty - p.y;
    p.x += dx * 0.16;
    p.y += dy * 0.16;
    const tilt = Math.max(-9, Math.min(9, dx * 0.05));
    if (el) el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(28px, -50%) rotate(${tilt}deg)`;
    p.raf = Math.abs(dx) + Math.abs(dy) > 0.4 ? requestAnimationFrame(step) : 0;
  }

  function onPointerMove(e) {
    if (e.pointerType !== "mouse") return;
    const p = pos.current;
    p.tx = e.clientX;
    p.ty = e.clientY;
    if (!p.placed) {
      p.placed = true;
      p.x = p.tx;
      p.y = p.ty;
    }
    if (!p.raf) p.raf = requestAnimationFrame(step);
  }

  function onPointerLeave() {
    setHover(null);
    pos.current.placed = false;
  }

  const showPreview = hover !== null && hover !== open;

  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHead n="01" title="Things I've built" aside={`${projects.length} projects · tap one to open`} />

        <ul className="work-list" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
          {projects.map((p, i) => {
            const isOpen = open === i;
            return (
              <li
                key={p.name}
                className={`work-row ${isOpen ? "is-open" : ""}`}
                data-reveal
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
              >
                <button
                  type="button"
                  className="work-head"
                  aria-expanded={isOpen}
                  aria-controls={`work-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="work-idx mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="work-name">{p.name}</span>
                  <span className="work-kind serif">{p.kind}</span>
                  <span className="work-metric mono">{p.metric}</span>
                  <span className="work-plus" aria-hidden="true" />
                </button>

                <div className="work-body" id={`work-${i}`} inert={!isOpen}>
                  <div className="work-body-inner">
                    <div className="work-detail">
                      <div className="work-art">
                        <ProjectArt kind={p.art} />
                      </div>
                      <div className="work-text">
                        <p>{p.summary}</p>
                        <p className="work-stack mono">{p.stack.join("  /  ")}</p>
                        <div className="work-links">
                          <a href={p.github} target="_blank" rel="noreferrer" className="pill">
                            Source on GitHub ↗
                          </a>
                          {p.demo && (
                            <a href={p.demo} target="_blank" rel="noreferrer" className="pill pill-hot">
                              Try it live ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={`work-preview ${showPreview ? "is-on" : ""}`} ref={previewRef} aria-hidden="true">
        {projects.map((p, i) => (
          <div key={p.name} className={`work-preview-card ${hover === i ? "is-active" : ""}`}>
            <ProjectArt kind={p.art} />
            <span className="mono">{p.metric}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
