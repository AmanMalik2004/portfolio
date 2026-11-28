import { Fragment } from "react";

// Small pieces used all over the page.

/** Link whose label rolls up on hover. */
export function RollLink({ children, className = "", ...props }) {
  return (
    <a className={`roll ${className}`} {...props}>
      <span data-text={children}>{children}</span>
    </a>
  );
}

/** Splits a heading into words that rise into place when the parent gets `data-in`. */
export function Words({ text, delay = 0 }) {
  return (
    <span className="words">
      <span className="sr-only">{text}</span>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span style={{ "--d": `${delay + i * 55}ms` }}>{word}</span>
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

export function SectionHead({ n, title, aside }) {
  return (
    <div className="shead" data-reveal="words">
      <span className="shead-n mono">({n})</span>
      <h2>
        <Words text={title} />
      </h2>
      {aside && <span className="shead-aside mono">{aside}</span>}
    </div>
  );
}

/** A wobbly hand-drawn underline. */
export function Scribble({ className = "" }) {
  return (
    <svg className={`scribble ${className}`} viewBox="0 0 300 28" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="1" d="M4 17 C 38 9, 70 22, 112 15 S 190 5, 232 14 S 282 21, 296 8" />
    </svg>
  );
}

/** A hand-drawn arrow, pointing left by default. */
export function HandArrow({ className = "" }) {
  return (
    <svg className={`hand-arrow ${className}`} viewBox="0 0 90 60" aria-hidden="true">
      <path pathLength="1" d="M86 50 C 70 18, 42 8, 10 22" />
      <path pathLength="1" d="M22 10 L 9 22 L 25 30" />
    </svg>
  );
}
