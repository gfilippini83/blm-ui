import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Headline } from "@/components/Headline";
import { PageHeader } from "@/components/PageHeader";
import { RuleCard } from "@/components/RuleCard";
import { SectionLabel } from "@/components/SectionLabel";
import { home, services } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: services.summary,
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader label="Services" headline={services.headline} summary={services.summary} />
      <Container className="space-y-16 py-14 lg:space-y-20 lg:py-16">
        <section aria-labelledby="areas" className="space-y-6">
          <SectionLabel id="areas">{services.label}</SectionLabel>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.areas.map((a) => (
              <RuleCard key={a.title} title={a.title} href="/client-stories/" linkLabel="Client stories">
                {a.body}
              </RuleCard>
            ))}
          </div>
        </section>

        <section aria-labelledby="models" className="space-y-6">
          <SectionLabel id="models">{services.modelsLabel}</SectionLabel>
          <dl className="divide-y divide-pale border-t-2 border-navy border-b border-b-pale">
            {home.engagementModels.map((m) => (
              <div key={m.title} className="grid gap-1 py-4 sm:grid-cols-[18rem_1fr] sm:gap-8">
                <dt className="font-semibold text-navy">{m.title}</dt>
                <dd className="text-body">{m.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="advisory" className="grid gap-6 border-t border-pale pt-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="label">{services.advisory.label}</p>
            <Headline
              as="h2"
              value={services.advisory.headline}
              className="mt-3 text-3xl leading-[1.15] font-semibold text-navy"
            />
            <p className="mt-3 max-w-[42rem] text-body">{services.advisory.body}</p>
          </div>
          <Button href={services.advisory.link.href} variant="secondary">
            {services.advisory.link.label}
          </Button>
        </section>
      </Container>
    </>
  );
}
