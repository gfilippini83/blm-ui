/**
 * Multitone landscape silhouette for Midnight backgrounds (guide §13): layered
 * mountains in navy tones, a tree line and lake. Solid shapes only.
 * Stretches to the bottom of its positioned parent.
 */
export function Landscape({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 260"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-[55%] w-full ${className}`}
    >
      <path
        d="M0 150 L120 95 L230 140 L360 70 L480 130 L610 60 L760 135 L900 80 L1030 120 L1180 55 L1320 110 L1440 85 V260 H0 Z"
        fill="#13294b"
        opacity="0.55"
      />
      <path
        d="M0 190 L150 140 L280 175 L420 120 L560 170 L700 130 L860 180 L1000 140 L1150 175 L1300 130 L1440 165 V260 H0 Z"
        fill="#1f3a66"
        opacity="0.7"
      />
      <path d="M0 225 L260 200 L520 220 L820 195 L1120 215 L1440 198 V260 H0 Z" fill="#13294b" />
      <g fill="#0b1a33">
        <path d="M1110 232 l14-58 14 58 Z M1132 232 l12-46 12 46 Z M1154 232 l16-68 16 68 Z" />
        <path d="M1262 230 l13-52 13 52 Z M1284 230 l15-62 15 62 Z M1306 230 l12-44 12 44 Z M1326 230 l16-70 16 70 Z M1350 230 l12-48 12 48 Z" />
        <path d="M890 236 l10-36 10 36 Z M906 236 l12-46 12 46 Z M924 236 l9-32 9 32 Z" />
      </g>
      <rect y="236" width="1440" height="24" fill="#0b1a33" />
    </svg>
  );
}
