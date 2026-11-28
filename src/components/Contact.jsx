import { useEffect, useRef, useState } from "react";
import { EMAIL, GITHUB, GMAIL_COMPOSE, LINKEDIN, MEDIUM, RESUME_URL } from "../data/links";
import { useKarachiTime } from "../hooks";
import { RollLink, Words } from "./bits";

const SOCIALS = [
  ["Gmail", GMAIL_COMPOSE],
  ["GitHub", GITHUB],
  ["LinkedIn", LINKEDIN],
  ["Medium", MEDIUM],
  ["Résumé", RESUME_URL],
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  const time = useKarachiTime();

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="contact-top mono">
          <span>(06) Contact</span>
          <span>It&rsquo;s {time} in Karachi</span>
        </div>

        <h2 className="contact-title" data-reveal="words">
          <Words text="Got an agent that" />
          <br />
          <Words text="won't behave?" delay={180} />
        </h2>

        <p className="contact-text">
          I&rsquo;m looking for AI/ML and software engineering roles. If you&rsquo;re hiring, building something with
          agents, or just want to argue about multi-agent systems, write to me.
        </p>

        <button type="button" className="email" onClick={copy}>
          <span className="email-addr">{EMAIL}</span>
          <span className="email-hint hand" aria-live="polite">
            {copied ? "copied, talk soon!" : "click to copy"}
          </span>
        </button>

        <ul className="socials">
          {SOCIALS.map(([label, href]) => (
            <li key={label}>
              <RollLink href={href} target="_blank" rel="noreferrer">
                {`${label} ↗`}
              </RollLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row mono">
        <span>© {new Date().getFullYear()} Aman Malik</span>
        <a href="#top">Back to top ↑</a>
      </div>
      <div className="footer-name" aria-hidden="true">
        Aman Malik
      </div>
    </footer>
  );
}
