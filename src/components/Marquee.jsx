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
    let raf = 0;
    // Measured once (and on resize), not every frame: reading scrollWidth forces layout.
    let half = track.scrollWidth / 2;

    const loop = () => {
      const y = window.scrollY;
      velocity += (y - lastY - velocity) * 0.12;
      lastY = y;
      if (Math.abs(velocity) > 0.5) direction = velocity > 0 ? 1 : -1;

      x -= (0.55 + Math.min(Math.abs(velocity) * 0.35, 14)) * direction;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      track.style.transform = `translate3d(${x}px, 0, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (raf) return;
      lastY = window.scrollY;
      velocity = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    // Only run while the ticker is on screen.
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(track);
    const ro = new ResizeObserver(() => (half = track.scrollWidth / 2));
    ro.observe(track);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
    };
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
