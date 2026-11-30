import { useId } from "react";

// One small drawing per project. Lines with `.draw` animate in when the card is shown.

const W = 320;
const H = 220;

function Loop() {
  const nodes = [
    ["plan", 160, 42, "middle", -12],
    ["execute", 228, 110, "start", 4],
    ["verify", 160, 178, "middle", 22],
    ["repair", 92, 110, "end", 4],
  ];
  return (
    <>
      <circle cx="160" cy="110" r="68" className="faint dashed" />
      <path className="hot draw thick" pathLength="1" d="M160 42 A68 68 0 1 1 92 110" />
      <path className="hot draw" pathLength="1" d="M86 98 L92 110 L102 100" />
      {nodes.map(([label, x, y, anchor, dy]) => (
        <g key={label}>
          <circle cx={x} cy={y} r="5" className="node" />
          <text x={x + (anchor === "start" ? 12 : anchor === "end" ? -12 : 0)} y={y + dy} textAnchor={anchor}>
            {label}
          </text>
        </g>
      ))}
      <text x="160" y="114" textAnchor="middle" className="faint-text">
        until verified
      </text>
    </>
  );
}

function Gate() {
  const dots = Array.from({ length: 18 }, (_, i) => [24 + ((i * 37) % 70), 40 + ((i * 53) % 140)]);
  return (
    <>
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.5" className="dot-fill" />
      ))}
      <rect x="132" y="56" width="10" height="108" className="node" />
      <line x1="118" y1="110" x2="132" y2="110" />
      <path className="hot draw thick" pathLength="1" d="M142 110 C 200 110, 210 46, 296 46" />
      <path className="draw" pathLength="1" d="M142 110 C 200 110, 220 112, 296 112" />
      <path className="draw faint" pathLength="1" d="M142 110 C 200 110, 210 176, 296 176" />
      <text x="296" y="36" textAnchor="end">
        cache
      </text>
      <text x="296" y="102" textAnchor="end">
        small model
      </text>
      <text x="296" y="166" textAnchor="end">
        large model
      </text>
    </>
  );
}

function Lens() {
  const clip = `lens${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const lines = [180, 150, 205, 120, 190, 160, 210, 140, 175];
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <circle cx="196" cy="104" r="46" />
        </clipPath>
      </defs>
      {lines.map((len, i) => (
        <rect key={i} x="40" y={36 + i * 17} width={len} height="5" className="dot-fill faint" />
      ))}
      <g clipPath={`url(#${clip})`}>
        {lines.map((len, i) =>
          i % 3 === 1 ? null : <rect key={i} x="40" y={36 + i * 17} width={len} height="5" className="hot-fill" />,
        )}
      </g>
      <circle cx="196" cy="104" r="46" className="draw thick" pathLength="1" />
      <line x1="229" y1="137" x2="270" y2="180" className="thick" />
      <text x="40" y="206">
        resume × job description
      </text>
    </>
  );
}

function Bridge() {
  const hangers = [];
  for (let x = 34; x <= 286; x += 14) {
    const t = (x - 20) / 280;
    hangers.push([x, 160 - 280 * t * (1 - t)]);
  }
  return (
    <>
      <path className="hot draw thick" pathLength="1" d="M20 160 Q160 20 300 160" />
      <line x1="10" y1="160" x2="310" y2="160" className="thick" />
      {hangers.map(([x, y]) => (
        <line key={x} x1={x} y1={y} x2={x} y2="160" className="faint" />
      ))}
      <text x="20" y="190">
        hello
      </text>
      <text x="110" y="190" textAnchor="middle">
        hola
      </text>
      <text x="200" y="190" textAnchor="middle">
        سلام
      </text>
      <text x="300" y="190" textAnchor="end">
        नमस्ते
      </text>
    </>
  );
}

function Grid() {
  const cols = 10;
  const rows = 6;
  const size = 24;
  const ox = 40;
  const oy = 34;
  const goal = [9, 1];
  const cells = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const d = Math.abs(goal[0] - i) + Math.abs(goal[1] - j);
      cells.push([i, j, Math.max(0.04, 0.55 - d * 0.045)]);
    }
  }
  const path = [
    [0, 5],
    [1, 5],
    [2, 5],
    [2, 4],
    [3, 4],
    [4, 4],
    [5, 4],
    [5, 3],
    [6, 3],
    [7, 3],
    [7, 2],
    [8, 2],
    [8, 1],
    [9, 1],
  ]
    .map(([i, j]) => `${ox + i * size + size / 2},${oy + j * size + size / 2}`)
    .join(" ");
  return (
    <>
      {cells.map(([i, j, a]) => (
        <rect
          key={`${i}-${j}`}
          x={ox + i * size}
          y={oy + j * size}
          width={size - 2}
          height={size - 2}
          className="hot-fill"
          style={{ opacity: a }}
        />
      ))}
      <polyline className="draw thick" pathLength="1" points={path} />
      <circle cx={ox + size / 2} cy={oy + 5 * size + size / 2} r="5" className="node" />
      <text x={ox + 9 * size + size / 2} y={oy + size + size / 2 + 4} textAnchor="middle" className="bold-text">
        G
      </text>
      <text x={ox} y="206">
        start → goal, learned
      </text>
    </>
  );
}

function Fan() {
  const targets = [34, 72, 110, 148, 186];
  const weights = [1, 2.5, 4, 1.5, 2];
  return (
    <>
      {targets.map((y, i) => (
        <path
          key={y}
          className={i === 2 ? "hot draw" : "draw"}
          pathLength="1"
          style={{ strokeWidth: weights[i] }}
          d={`M70 110 C 160 110, 170 ${y}, 250 ${y}`}
        />
      ))}
      <circle cx="60" cy="110" r="12" className="node thick" />
      {targets.map((y) => (
        <rect key={y} x="252" y={y - 8} width="34" height="16" className="node" />
      ))}
      <text x="60" y="146" textAnchor="middle">
        traffic
      </text>
    </>
  );
}

function Tiles() {
  // a sheet of satellite tiles, one picked out and labelled
  const cols = 8;
  const rows = 5;
  const size = 22;
  const ox = 36;
  const oy = 28;
  const shade = [
    [0.5, 0.55, 0.2, 0.15, 0.6, 0.65, 0.25, 0.1],
    [0.45, 0.2, 0.15, 0.1, 0.55, 0.3, 0.2, 0.15],
    [0.1, 0.15, 0.6, 0.55, 0.1, 0.15, 0.5, 0.45],
    [0.2, 0.1, 0.55, 0.65, 0.2, 0.1, 0.4, 0.5],
    [0.6, 0.5, 0.15, 0.1, 0.45, 0.55, 0.15, 0.2],
  ];
  const [pi, pj] = [5, 1];
  const px = ox + pi * size;
  const py = oy + pj * size;
  return (
    <>
      {shade.flatMap((row, j) =>
        row.map((a, i) => (
          <rect key={`${i}-${j}`} x={ox + i * size} y={oy + j * size} width={size - 2} height={size - 2}
            className="hot-fill" style={{ opacity: a }} />
        )),
      )}
      <path className="faint draw" pathLength="1"
        d={`M${ox} ${oy + 3.4 * size} C ${ox + 2 * size} ${oy + 2.6 * size}, ${ox + 4 * size} ${oy + 4.4 * size}, ${ox + cols * size} ${oy + 3.2 * size}`} />
      <rect x={px - 3} y={py - 3} width={size + 4} height={size + 4} className="node thick" />
      <path className="hot draw thick" pathLength="1" d={`M${px + size + 2} ${py + size / 2} L 262 ${py + size / 2} L 262 ${oy - 6}`} />
      <text x="268" y={oy - 2}>forest</text>
      <text x="268" y={oy + 14} className="faint-text">96% sure</text>
      <text x={ox} y={oy + rows * size + 26}>
        64 × 64 px tiles, 10 m / pixel
      </text>
    </>
  );
}

const ART = { loop: Loop, gate: Gate, lens: Lens, bridge: Bridge, grid: Grid, fan: Fan, tiles: Tiles };

export default function ProjectArt({ kind }) {
  const Art = ART[kind] ?? Loop;
  return (
    <svg className="art" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <Art />
    </svg>
  );
}
