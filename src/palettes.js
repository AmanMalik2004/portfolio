// Each palette: id, label, and two swatch colours (background, accent) for the picker dot.
// The actual colours live in index.css under [data-theme="..."].
export const PALETTES = [
  { id: "night", label: "Night", bg: "#101012", accent: "#ffb224", meta: "#101012" },
  { id: "signal", label: "Signal", bg: "#efebe2", accent: "#ff5b1f", meta: "#efebe2" },
  { id: "cobalt", label: "Cobalt", bg: "#eeeff2", accent: "#2d5bff", meta: "#eeeff2" },
  { id: "riso", label: "Riso", bg: "#f5eee6", accent: "#ff48a0", meta: "#f5eee6" },
  { id: "oxblood", label: "Oxblood", bg: "#f3ece4", accent: "#aa162c", meta: "#f3ece4" },
];

const STORAGE_KEY = "am:palette";

export function currentPalette() {
  return document.documentElement.dataset.theme || "signal";
}

export function applyPalette(id) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  if (id === "signal") delete root.dataset.theme;
  else root.dataset.theme = id;
  const meta = document.querySelector('meta[name="theme-color"]');
  const palette = PALETTES.find((p) => p.id === id);
  if (meta && palette) meta.setAttribute("content", palette.meta);
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // storage blocked; the choice just won't be remembered
  }
  window.dispatchEvent(new Event("palettechange"));
  setTimeout(() => root.classList.remove("theme-switching"), 500);
}
