import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-auto flex w-full max-w-5xl flex-col gap-4 border-t border-line px-6 lg:px-10 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <a href={`mailto:${site.email}`} className="transition-colors hover:text-accent">
        {site.email}
      </a>
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
