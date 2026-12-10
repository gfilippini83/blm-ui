import Link from "next/link";
import { CardGrid } from "@/components/CardGrid";
import { Section } from "@/components/Section";
import { content, site } from "@/content/site";

export default function Home() {
  return (
    <div className="space-y-20 lg:space-y-28">
      <section className="space-y-6 pt-10 lg:pt-20">
        <p className="text-sm font-medium tracking-wide text-accent uppercase">{site.name}</p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{content.tagline}</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted">{content.lede}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/contact/"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Get in touch
          </Link>
          <Link
            href="/services/"
            className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            Our services →
          </Link>
        </div>
      </section>

      <Section id="services" title="What we do">
        <CardGrid items={content.services} />
      </Section>

      <Section id="principles" title="How we work">
        <CardGrid items={content.principles} />
      </Section>

      <section className="rounded-2xl border border-line bg-accent-soft p-8 sm:p-10">
        <h2 className="text-2xl font-semibold tracking-tight">Let&apos;s talk</h2>
        <p className="mt-3 max-w-xl text-muted">
          Tell us a little about what you need and we&apos;ll get back to you within one business day.
        </p>
        <a href={`mailto:${site.email}`} className="mt-5 inline-block font-medium text-accent hover:underline">
          {site.email}
        </a>
      </section>
    </div>
  );
}
