import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionLabel } from "@/components/SectionLabel";
import { stories } from "@/content/site";

export const metadata: Metadata = {
  title: "Client stories",
  description: stories.summary,
};

export default function ClientStoriesPage() {
  return (
    <>
      <PageHeader label="Client stories" headline={stories.headline} summary={stories.summary} />
      <Container className="space-y-14 py-14 lg:space-y-16 lg:py-16">
        {stories.categories.map((category) => {
          const projects = stories.projects.filter((p) => p.category === category.slug);
          return (
            <section key={category.slug} id={category.slug} aria-labelledby={`${category.slug}-label`} className="space-y-5">
              <SectionLabel id={`${category.slug}-label`}>{category.name}</SectionLabel>
              <div className="grid gap-4 md:grid-cols-2">
                {projects.map((p) => (
                  <article key={p.slug} id={p.slug} className="border-t-2 border-navy bg-mist px-5 pt-4 pb-5">
                    <h3 className="text-2xl leading-[1.15] font-semibold text-navy">{p.title}</h3>
                    {p.clientApproved && (
                      <p className="mt-1 text-[0.8rem] tracking-[0.15em] text-steel uppercase">{p.client}</p>
                    )}
                    {p.story ? (
                      <dl className="mt-4 space-y-3 text-body">
                        <div>
                          <dt className="label">Challenge</dt>
                          <dd className="mt-1">{p.story.challenge}</dd>
                        </div>
                        <div>
                          <dt className="label">Work done</dt>
                          <dd className="mt-1">{p.story.work}</dd>
                        </div>
                        <div>
                          <dt className="label">Result</dt>
                          <dd className="mt-1">{p.story.result}</dd>
                        </div>
                        {p.story.quote && (
                          <blockquote className="border-l-2 border-steel pl-4 text-navy italic">{p.story.quote}</blockquote>
                        )}
                      </dl>
                    ) : (
                      <p className="mt-3 text-base text-muted italic">{stories.pendingNote}</p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </Container>
    </>
  );
}
