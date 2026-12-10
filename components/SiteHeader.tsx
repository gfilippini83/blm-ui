import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "./Logo";

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 lg:px-10 py-8">
      <Link href="/" className="flex items-center gap-3 font-semibold tracking-tight hover:text-accent">
        <Logo />
        <span>{site.name}</span>
      </Link>
      <nav aria-label="Primary">
        <ul className="flex gap-6 text-sm text-muted">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="transition-colors hover:text-accent">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
