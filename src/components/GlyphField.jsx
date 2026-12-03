import { useEffect, useRef } from "react";
import { isScrolling } from "../hooks";

// A drifting field of monospace characters behind the hero. Density comes from a few
// overlapping sine waves; the cursor heats up the glyphs around it.
const RAMP = " .,:;-=+*#%";

// Colours come from the active palette's CSS variables.
function readColours() {
  const css = getComputedStyle(document.documentElement);
  const ink = css.getPropertyValue("--ink-rgb").trim() || "20 20 19";
  const hot = css.getPropertyValue("--hot-rgb").trim() || "255 91 31";
  return { ink: `rgb(${ink} / 0.30)`, hot: `rgb(${hot})` };
}

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export default function GlyphField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let cell = 16;
    let cols = 0;
    let rows = 0;
    let raf = 0;
    let last = 0;
    let visible = true;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0, seen: false };
    const hot = [];
    let colours = readColours();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = w < 700 ? 13 : 16;
      cols = Math.ceil(w / cell);
      rows = Math.ceil(h / cell);
      ctx.font = `500 ${Math.round(cell * 0.8)}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
    };

    const draw = (time) => {
      const t = time * 0.00032;
      mouse.x += (mouse.tx - mouse.x) * 0.14;
      mouse.y += (mouse.ty - mouse.y) * 0.14;
      mouse.s += (mouse.ts - mouse.s) * 0.06;

      const narrow = w < 700;
      const radius2 = (narrow ? 80 : 140) ** 2;
      hot.length = 0;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = colours.ink;

      for (let j = 0; j < rows; j++) {
        const ny = j / rows;
        const y = j * cell + cell / 2;
        // Keep the bottom of the hero (intro text) clear.
        const vFade = narrow ? 0.55 * (1 - smooth(0.4, 0.6, ny)) : 1 - 0.94 * smooth(0.6, 0.84, ny);
        if (vFade < 0.02) continue;

        for (let i = 0; i < cols; i++) {
          const x = i * cell + cell / 2;
          const fade = vFade * (narrow ? 1 : smooth(0.05, 0.8, i / cols));

          let v =
            Math.sin(i * 0.085 + t * 2.6) +
            Math.sin(j * 0.12 - t * 1.9) +
            Math.sin((i - j) * 0.06 + t * 1.2) +
            Math.sin(Math.hypot(i - cols * 0.74, j - rows * 0.38) * 0.22 - t * 3.4);
          v = (v + 4) / 8;
          v = v * v * v * 1.7;

          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const m = Math.exp(-(dx * dx + dy * dy) / radius2) * mouse.s;
          const d = v * fade + m * 0.9 * vFade;
          const k = Math.min(RAMP.length - 1, (d * RAMP.length) | 0);
          if (k <= 0) continue;

          if (m > 0.32) hot.push(k, x, y);
          else ctx.fillText(RAMP[k], x, y);
        }
      }

      ctx.fillStyle = colours.hot;
      for (let n = 0; n < hot.length; n += 3) ctx.fillText(RAMP[hot[n]], hot[n + 1], hot[n + 2]);
    };

    const loop = (time) => {
      raf = requestAnimationFrame(loop);
      if (time - last < 32) return; // ~30fps is plenty for this
      if (isScrolling()) return; // let the scroll have the frame; the drift resumes once it settles
      last = time;
      draw(time);
    };
    const start = () => {
      if (!raf && !reduced && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - r.left;
      mouse.ty = e.clientY - r.top;
      mouse.ts = 1;
      if (!mouse.seen) {
        mouse.seen = true;
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
      }
    };
    const onLeave = () => (mouse.ts = 0);
    const onVisibility = () => (document.hidden ? stop() : start());
    const onPalette = () => {
      colours = readColours();
      draw(performance.now());
    };

    resize();
    draw(0);
    document.fonts?.ready.then(() => {
      resize();
      draw(performance.now());
    });

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("palettechange", onPalette);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("palettechange", onPalette);
    };
  }, []);

  return <canvas ref={canvasRef} className="glyphs" aria-hidden="true" />;
}
