import { useEffect, useState } from "react";
import { RollLink } from "./bits";
import { EMAIL, GITHUB, LINKEDIN, RESUME_URL } from "../data/links";

const LINKS = [
  ["Work", "#work"],
  ["Research", "#research"],
  ["Experience", "#experience"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [onHot, setOnHot] = useState(false);

  // The nav inverts its colour over paper and ink, but over the orange contact block that turns it cyan,
  // so switch to plain ink while the contact section sits under it.
  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;
    const io = new IntersectionObserver(([entry]) => setOnHot(entry.isIntersecting), {
      rootMargin: "0px 0px -94% 0px",
    });
    io.observe(contact);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <nav className={`nav ${onHot ? "on-hot" : ""}`} aria-label="Main">
        <div className="nav-inner wrap">
          <a href="#top" className="nav-logo">
            Aman Malik
          </a>
          <ul className="nav-links">
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <RollLink href={href}>{label}</RollLink>
              </li>
            ))}
          </ul>
          <div className="nav-right">
            <RollLink href={RESUME_URL} target="_blank" rel="noreferrer">
              Résumé ↗
            </RollLink>
            <button
              type="button"
              className="nav-burger"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="menu"
            >
              Menu
            </button>
          </div>
        </div>
      </nav>

      <div id="menu" className={`menu ${open ? "is-open" : ""}`} inert={!open} role="dialog" aria-label="Menu">
        <div className="menu-top wrap">
          <span className="mono">Menu</span>
          <button type="button" className="mono" onClick={close}>
            Close ✕
          </button>
        </div>
        <ul className="menu-links wrap">
          {LINKS.map(([label, href], i) => (
            <li key={href} style={{ "--i": i }}>
              <a href={href} onClick={close}>
                <span className="mono">0{i + 1}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="menu-foot wrap mono">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <div>
            <a href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={RESUME_URL} target="_blank" rel="noreferrer">
              Résumé
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
