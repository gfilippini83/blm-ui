import type { Headline as HeadlineContent } from "@/content/site";
import { Container } from "./Container";
import { Headline } from "./Headline";

/** Inner-page header: label, headline (40–48px), one-line summary (plan §03 order). */
export function PageHeader({ label, headline, summary }: { label: string; headline: HeadlineContent; summary: string }) {
  return (
    <header className="border-b border-pale">
      <Container className="pt-12 pb-10 lg:pt-16 lg:pb-12">
        <p className="label">{label}</p>
        <div className="double-rule mt-4" aria-hidden="true" />
        <Headline
          value={headline}
          className="mt-5 max-w-4xl text-[2.5rem] leading-[1.05] font-medium text-navy text-balance lg:text-5xl"
        />
        <p className="mt-4 max-w-[46rem] text-xl text-muted italic">{summary}</p>
      </Container>
    </header>
  );
}
