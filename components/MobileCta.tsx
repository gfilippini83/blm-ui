"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cta } from "@/content/site";

/** Consultation button fixed to the bottom on mobile (plan §03). Hidden on the contact page itself. */
export function MobileCta() {
  const pathname = usePathname();
  if (pathname?.startsWith(cta.href.replace(/\/$/, ""))) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-pale bg-white/95 p-3 backdrop-blur lg:hidden">
      <Link href={cta.href} className="block bg-navy py-3 text-center text-base font-semibold text-white">
        {cta.label} <span aria-hidden="true">›</span>
      </Link>
    </div>
  );
}
