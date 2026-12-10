import type { ReactNode } from "react";

/** 1200px max width with 96px side margins on desktop (plan §03). */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-6 sm:px-10 lg:px-24 ${className}`}>{children}</div>;
}
