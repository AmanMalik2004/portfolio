import { useEffect, useRef, useState } from "react";
import { PALETTES, applyPalette, currentPalette } from "../palettes";

/** A single dot in the corner that opens into the palette swatches. */
export default function Palette() {
  const [active, setActive] = useState(currentPalette);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = PALETTES.find((p) => p.id === active) ?? PALETTES[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`palette ${open ? "is-open" : ""}`} ref={ref}>
      <button
        type="button"
        className="palette-toggle"
        aria-expanded={open}
        aria-controls="palette-list"
        aria-label={`Colour palette: ${current.label}. Change`}
        title="Change colours"
        style={{ "--a": current.bg, "--b": current.accent }}
        onClick={() => setOpen((o) => !o)}
      />
      <div className="palette-panel" id="palette-list" role="group" aria-label="Colour palettes" inert={!open}>
        <span className="palette-label mono" aria-live="polite">
          {current.label}
        </span>
        <ul>
          {PALETTES.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                className="swatch"
                aria-label={`${p.label} palette`}
                aria-pressed={active === p.id}
                title={p.label}
                style={{ "--a": p.bg, "--b": p.accent }}
                onClick={() => {
                  applyPalette(p.id);
                  setActive(p.id);
                }}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
