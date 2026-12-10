import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  primary: "bg-navy text-white hover:bg-midnight",
  secondary: "border border-navy text-navy hover:bg-mist",
  // Primary button on Midnight/Navy backgrounds.
  inverse: "bg-white text-navy hover:bg-mist",
};

/** Square-cornered button link. Primary and inverse buttons end with "›". */
export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center px-5 py-2.5 text-base font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      {children}
      {variant !== "secondary" && <span aria-hidden="true">&nbsp;›</span>}
    </Link>
  );
}
