import { site } from "@/content/site";
import { Container } from "./Container";

/** "Blue Lake" left; contact links right, in Muted on Navy (guide §14). */
export function SiteFooter() {
  const links = [
    { label: "Email", href: `mailto:${site.email}` },
    ...(site.linkedin ? [{ label: "LinkedIn", href: site.linkedin }] : []),
  ];
  return (
    <footer className="on-dark border-t border-white/10 bg-navy pb-20 lg:pb-0">
      <Container className="flex flex-col gap-3 py-6 text-base text-pale/80 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {site.name} · © {new Date().getFullYear()}
        </p>
        <ul className="flex flex-wrap gap-x-2">
          {links.map((link, i) => (
            <li key={link.label}>
              {i > 0 && <span aria-hidden="true">· </span>}
              <a href={link.href} className="hover:text-white">
                {link.label === "Email" ? site.email : link.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
