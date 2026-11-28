import { useEffect, useState } from "react";

const DURATION = 950;

/** First-visit intro: a counter runs to 100, then the panel wipes up. */
export default function Loader({ onDone }) {
  const [n, setN] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let raf;
    let t0;
    let timer;
    const tick = (t) => {
      t0 ??= t;
      const p = Math.min(1, (t - t0) / DURATION);
      // Uneven easing so it reads like something is actually loading.
      setN(Math.round(100 * (p < 0.6 ? p * 1.1 : 0.66 + (p - 0.6) * 0.85)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setLeaving(true);
        timer = setTimeout(onDone, 750);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [onDone]);

  return (
    <div className={`loader ${leaving ? "is-leaving" : ""}`} aria-hidden="true">
      <div className="loader-top mono">
        <span>Aman Malik</span>
      </div>
      <div className="loader-bottom">
        <span className="loader-count">{String(Math.min(n, 100)).padStart(3, "0")}</span>
        <span className="loader-hint hand">warming up the agents…</span>
      </div>
    </div>
  );
}
