/** Two ripples on a lake: the brand mark, drawn in the current text colour. */
export function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="14" className="fill-accent" />
      <path d="M12 30c5-4 9-4 14 0s9 4 14 0 9-4 14 0" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M12 42c5-4 9-4 14 0s9 4 14 0 9-4 14 0"
        fill="none"
        stroke="white"
        strokeOpacity="0.6"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
