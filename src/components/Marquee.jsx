import { useEffect, useRef } from "react";

const ITEMS = [
  "LLM agents",
  "evals",
  "RAG",
  "multi-agent systems",
  "tool calling",
  "guardrails",
  "computer vision",
  "forecasting",
];

/** A tilted ticker that speeds up (and reverses) with your scroll. */
export default function Marquee() {
  const trackRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const track = trackRef.current;
    let x = 0;
    let lastY = window.scrollY;
    let velocity = 0;
    let direction = 1;
    let raf;

    const loop = () => {
      const y = window.scrollY;
      velocity += (y - lastY - velocity) * 0.12;
      lastY = y;
      if (Math.abs(velocity) > 0.5) direction = velocity > 0 ? 1 : -1;

      x -= (0.55 + Math.min(Math.abs(velocity) * 0.35, 14)) * direction;
      const half = track.scrollWidth / 2;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      track.style.transform = `translate3d(${x}px, 0, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const row = ITEMS.map((item, i) => (
    <span key={item} className={i % 2 ? "marquee-item serif" : "marquee-item"}>
      {item}
      <span className="marquee-star">✳</span>
    </span>
  ));

  return (
    <div className="marquee-clip" aria-hidden="true">
      <div className="marquee">
        <div className="marquee-track" ref={trackRef}>
          <div className="marquee-half">{row}</div>
          <div className="marquee-half">{row}</div>
        </div>
      </div>
    </div>
  );
}
