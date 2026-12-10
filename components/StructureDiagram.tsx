"use client";

import { useState } from "react";
import { about } from "@/content/site";

// Firm structure (website plan §11). Solid lines: ownership. Dashed, numbered
// lines: services. No fund sizes, LP names or ownership percentages.

const C = {
  midnight: "#0b1a33",
  navy: "#13294b",
  royal: "#1f4e8c",
  steel: "#4a6fa5",
  slate: "#7d95b8",
  pale: "#c9d6e8",
  mist: "#eef2f8",
};

type BoxProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  fill?: string;
  stroke?: string;
  dashed?: boolean;
  text?: string;
};

function Box({ x, y, w, h, label, sub, fill = "#fff", stroke, dashed, text = C.navy }: BoxProps) {
  const cx = x + w / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={fill}
        stroke={stroke ?? "none"}
        strokeWidth={stroke ? 1 : 0}
        strokeDasharray={dashed ? "4 3" : undefined}
      />
      <text x={cx} y={sub ? y + h / 2 - 2 : y + h / 2 + 4.5} textAnchor="middle" fontSize="13" fontWeight="600" fill={text}>
        {label}
      </text>
      {sub && (
        <text x={cx} y={y + h / 2 + 12} textAnchor="middle" fontSize="8.5" letterSpacing="1" fill={text} opacity="0.8">
          {sub}
        </text>
      )}
    </g>
  );
}

/** Flow paths (dashed) and where each number badge sits. */
const flows: { n: number; d: string; badge: [number, number] }[] = [
  { n: 1, d: "M75 182 V296", badge: [75, 240] },
  { n: 2, d: "M235 182 V296", badge: [235, 240] },
  { n: 3, d: "M115 182 V266 H585 V296", badge: [400, 266] },
  { n: 4, d: "M297 158 H455 V97 H486", badge: [455, 128] },
  { n: 5, d: "M297 172 H486", badge: [395, 172] },
];

export function StructureDiagram() {
  const [active, setActive] = useState<number | null>(null);
  const activeFlow = about.structure.flows.find((f) => f.n === active);

  return (
    <figure className="space-y-4">
      <svg
        viewBox="0 0 800 345"
        role="img"
        aria-labelledby="structure-title"
        className="hidden w-full font-serif md:block"
      >
        <title id="structure-title">
          Blue Lake firm structure: BL Holdings owns Blue Lake Management, Blue Lake Advisory and Blue Lake Capital
          Partners. Limited partners commit capital to Capital Partners, which owns Funds 1, 2 and 3+.
        </title>
        <defs>
          {[C.steel, C.royal, C.navy].map((color) => (
            <marker
              key={color}
              id={`arrow-${color.slice(1)}`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 Z" fill={color} />
            </marker>
          ))}
        </defs>

        {/* Ownership (solid) */}
        <g stroke={C.navy} strokeWidth="1" fill="none">
          <path d="M405 44 V60 M140 75 V60 H600 V75 M365 60 V75" />
          <path d="M140 117 V136 M75 136 H235 M75 136 V150 M235 136 V150" />
          <path d="M600 117 V136 M525 136 H695 M525 136 V150 M610 136 V150 M695 136 V150" />
          <path d="M525 182 V296" />
          <path d="M690 44 V73" markerEnd={`url(#arrow-${C.navy.slice(1)})`} />
        </g>
        <text x="698" y="64" fontSize="9.5" fontStyle="italic" fill={C.steel}>
          Capital commitments
        </text>

        <Box x={330} y={10} w={150} h={34} label="BL Holdings" fill={C.midnight} text="#fff" />
        <Box x={620} y={10} w={140} h={34} label="Limited Partners" fill={C.slate} text="#fff" />
        <Box x={50} y={75} w={180} h={42} label="Blue Lake Management" sub="CONSULTING AND OPERATIONS" fill={C.navy} text="#fff" />
        <Box x={300} y={75} w={130} h={42} label="Blue Lake Advisory" sub="PLANNED · YEAR 3" stroke={C.steel} dashed />
        <Box x={490} y={75} w={220} h={42} label="Blue Lake Capital Partners" sub="FUND RAISING AND INVESTMENTS" fill={C.navy} text="#fff" />
        <Box x={12} y={150} w={126} h={32} label="Management Team" fill={C.mist} stroke={C.pale} />
        <Box x={172} y={150} w={126} h={32} label="Investment Team" fill={C.mist} stroke={C.pale} />
        <Box x={490} y={150} w={70} h={32} label="Fund 1" fill={C.pale} />
        <Box x={575} y={150} w={70} h={32} label="Fund 2" fill={C.pale} />
        <Box x={660} y={150} w={70} h={32} label="Fund 3+" fill={C.pale} />
        <Box x={12} y={298} w={286} h={34} label="Third-party clients" stroke={C.navy} />
        <Box x={470} y={298} w={150} h={34} label="Portfolio companies" stroke={C.navy} />

        {/* Services (dashed, numbered, interactive) */}
        {flows.map((f) => {
          const on = active === f.n;
          const color = on ? C.royal : C.steel;
          const meta = about.structure.flows.find((x) => x.n === f.n)!;
          return (
            <g
              key={f.n}
              role="button"
              tabIndex={0}
              aria-label={`${f.n}: ${meta.name}. ${meta.body}`}
              aria-pressed={on}
              className="cursor-pointer outline-none"
              onMouseEnter={() => setActive(f.n)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(f.n)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(f.n)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(f.n);
                }
              }}
            >
              {/* Wide invisible stroke makes the line easy to hover. */}
              <path d={f.d} stroke="transparent" strokeWidth="14" fill="none" />
              <path
                d={f.d}
                stroke={color}
                strokeWidth={on ? 2 : 1.25}
                strokeDasharray="5 4"
                fill="none"
                markerEnd={`url(#arrow-${color.slice(1)})`}
              />
              <circle cx={f.badge[0]} cy={f.badge[1]} r="9" fill={on ? C.royal : "#fff"} stroke={color} strokeWidth="1.25" />
              <text
                x={f.badge[0]}
                y={f.badge[1] + 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill={on ? "#fff" : C.steel}
              >
                {f.n}
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption aria-live="polite" className="hidden min-h-[3.25rem] border-l-2 border-steel pl-4 md:block">
        {activeFlow ? (
          <>
            <span className="font-semibold text-navy">
              {activeFlow.n} · {activeFlow.name}.
            </span>{" "}
            <span className="text-body">{activeFlow.body}</span>
          </>
        ) : (
          <span className="text-muted italic">Hover over or tap a numbered line to see the service it represents.</span>
        )}
      </figcaption>
    </figure>
  );
}
