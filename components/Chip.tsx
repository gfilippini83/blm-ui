import Link from "next/link";

/** Sector / capability tag. 1px Pale Blue border, square corners. */
export function Chip({ children, href }: { children: string; href?: string }) {
  const cls = "inline-block border border-pale px-3 py-1 text-base text-body";
  return href ? (
    <Link href={href} className={`${cls} transition-colors hover:border-steel hover:text-royal`}>
      {children} <span aria-hidden="true" className="text-steel">›</span>
    </Link>
  ) : (
    <span className={cls}>{children}</span>
  );
}
