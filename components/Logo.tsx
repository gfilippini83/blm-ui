import { site } from "@/content/site";

/**
 * STAND-IN for the supplied logo files (SPEC §3, §7). The guide says to use the
 * supplied files only: replace LogoMark with them (public/brand/) before launch.
 * Layered landscape: sky, sun, two mountain ranges, trees, lake with ripples.
 */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <rect width="48" height="48" fill="#eef2f8" />
      <circle cx="35" cy="12" r="4.5" fill="#c9d6e8" />
      <path d="M0 30 L11 17 L18 24 L27 12 L38 25 L48 18 V34 H0 Z" fill="#7d95b8" />
      <path d="M0 33 L9 26 L17 31 L28 22 L39 30 L48 26 V35 H0 Z" fill="#4a6fa5" />
      <rect y="33" width="48" height="15" fill="#13294b" />
      <path d="M4 34 l3-9 3 9 Z M8 34 l2.5-7 2.5 7 Z M1 34 l2-6 2 6 Z" fill="#0b1a33" />
      <path d="M12 39 H36 M16 42.5 H32 M20 46 H28" stroke="#c9d6e8" strokeWidth="1" />
    </svg>
  );
}

/** Wordmark: EB Garamond SemiBold. `descriptor` adds the short rule and line (min 120px wide). */
export function Logo({
  tone = "dark",
  descriptor = false,
  className = "",
}: {
  tone?: "dark" | "light";
  descriptor?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className={descriptor ? "h-12 w-12" : "h-9 w-9"} />
      <span className="flex flex-col">
        <span
          className={`text-[1.6rem] font-semibold leading-none tracking-[0.01em] ${tone === "light" ? "text-white" : "text-midnight"}`}
        >
          {site.name}
        </span>
        {descriptor && (
          <>
            <span className="mt-1.5 h-px w-6 bg-steel" />
            <span className="mt-1.5 text-[0.65rem] tracking-[0.22em] text-steel uppercase">{site.descriptor}</span>
          </>
        )}
      </span>
    </span>
  );
}
