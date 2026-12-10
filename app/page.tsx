import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Headline } from "@/components/Headline";
import { Landscape } from "@/components/Landscape";
import { RuleCard } from "@/components/RuleCard";
import { SectionLabel } from "@/components/SectionLabel";
import { StoryCard } from "@/components/StoryCard";
import { cta, home, stories } from "@/content/site";

export default function Home() {
  const featured = home.featuredStories
    .map((slug) => stories.projects.find((p) => p.slug === slug))
    .filter((p) => p !== undefined);

  return (
    <>
      {/* Hero: Midnight background, landscape silhouette, one headline, one button (guide §16). */}
      <section className="on-dark relative overflow-hidden bg-midnight">
        <Landscape />
        <Container className="relative pt-16 pb-40 sm:pt-20 sm:pb-48 lg:pt-28 lg:pb-56">
          <p className="label !text-pale">{home.label}</p>
          <div className="double-rule mt-5" aria-hidden="true" />
          <Headline
            value={home.headline}
            tone="dark"
            className="mt-6 max-w-3xl text-[2.75rem] leading-[1.05] font-medium text-white sm:text-[3.5rem]"
          />
          <p className="mt-5 max-w-[40rem] text-xl leading-snug text-pale">{home.summary}</p>
          <Button href={cta.href} variant="inverse" className="mt-8">
            {cta.label}
          </Button>
        </Container>
      </section>

      <Container className="space-y-16 py-16 lg:space-y-20 lg:py-20">
        <section aria-labelledby="engagement" className="space-y-6">
          <SectionLabel id="engagement">{home.engagementLabel}</SectionLabel>
          <div className="grid gap-4 sm:grid-cols-2">
            {home.engagementModels.map((m) => (
              <RuleCard key={m.title} title={m.title} href={m.href}>
                {m.body}
              </RuleCard>
            ))}
          </div>
        </section>

        <section aria-labelledby="stories" className="space-y-6">
          <SectionLabel id="stories">{home.storiesLabel}</SectionLabel>
          <div className="grid gap-4 sm:grid-cols-3">
            {featured.map((p) => (
              <StoryCard key={p.slug} project={p} />
            ))}
          </div>
        </section>

        <section aria-label="Blue Lake in figures" className="figures grid grid-cols-3 gap-4 border-t-2 border-navy pt-6">
          {home.stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl leading-none font-bold text-navy sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-[0.75rem] tracking-[0.18em] text-steel uppercase sm:text-[0.8rem]">{s.label}</p>
            </div>
          ))}
        </section>
      </Container>
    </>
  );
}
