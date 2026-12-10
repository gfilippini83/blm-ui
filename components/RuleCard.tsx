import Link from "next/link";
import type { ReactNode } from "react";

/** Mist panel opened by a 2px Navy rule. Square corners, no shadow (guide §14). */
export function RuleCard({
  title,
  children,
  href,
  linkLabel = "Read more",
  className = "",
}: {
  title: ReactNode;
  children?: ReactNode;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col border-t-2 border-navy bg-mist px-5 pt-4 pb-5 ${className}`}>
      <h3 className="text-xl leading-[1.15] font-semibold text-navy">{title}</h3>
      {children && <div className="mt-1.5 text-base leading-snug text-body">{children}</div>}
      {href && (
        <Link href={href} className="mt-auto pt-3 text-[0.8rem] tracking-[0.15em] text-steel uppercase hover:text-royal">
          {linkLabel} <span aria-hidden="true">›</span>
        </Link>
      )}
    </div>
  );
}
