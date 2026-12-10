import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name}.`,
};

// The site is a static export with no backend, so contact is by email. Inbound
// mail is forwarded by ImprovMX; replies go out through SES (infrastructure/README.md).
export default function ContactPage() {
  return (
    <div className="space-y-8 pt-10 lg:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Contact</h1>
      <p className="max-w-2xl text-lg leading-relaxed text-muted">
        The best way to reach us is by email. We reply within one business day.
      </p>
      <a
        href={`mailto:${site.email}`}
        className="inline-block rounded-full bg-accent px-6 py-3 font-medium text-background transition-opacity hover:opacity-90"
      >
        {site.email}
      </a>
    </div>
  );
}
