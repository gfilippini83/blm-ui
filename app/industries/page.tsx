import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionLabel } from "@/components/SectionLabel";
import { industries, stories } from "@/content/site";

export const metadata: Metadata = {
  title: "Industries",
  description: industries.summary,
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader label="Industries" headline={industries.headline} summary={industries.summary} />
      <Container className="space-y-6 py-14 lg:py-16">
        <SectionLabel id="sectors">{industries.label}</SectionLabel>
        <ul className="grid border-t-2 border-navy sm:grid-cols-2 lg:grid-cols-3">
          {industries.sectors.map((s) => {
            const category = stories.categories.find((c) => c.slug === s.story);
            return (
              <li key={s.name} className="flex flex-col gap-1 border-b border-pale py-5 sm:pr-8">
                <span className="text-xl font-semibold text-navy">{s.name}</span>
                {category && (
                  <Link href={`/client-stories/#${category.slug}`} className="text-base text-royal hover:underline">
                    {category.name} stories <span aria-hidden="true">›</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </>
  );
}
