import type { Metadata } from "next";
import Image from "next/image";
import { Chip } from "@/components/Chip";
import { Container } from "@/components/Container";
import { Headline } from "@/components/Headline";
import { PageHeader } from "@/components/PageHeader";
import { SectionLabel } from "@/components/SectionLabel";
import { StructureDiagram } from "@/components/StructureDiagram";
import { about, values } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: about.summary,
};

export default function AboutPage() {
  const { founder, structure } = about;
  return (
    <>
      <PageHeader label="About" headline={about.headline} summary={about.summary} />
      <Container className="space-y-16 py-14 lg:space-y-20 lg:py-16">
        <section aria-label="Positioning and mission" className="grid gap-10 lg:grid-cols-2">
          <p className="text-2xl leading-snug text-navy">{about.positioning}</p>
          <div className="border-l-2 border-steel pl-6">
            <p className="label">Mission</p>
            <p className="mt-2 text-2xl leading-snug text-navy italic">{about.mission}</p>
          </div>
        </section>

        {founder && (
          <section aria-labelledby="founder" className="space-y-6">
            <SectionLabel id="founder">Founder</SectionLabel>
            <div className="grid gap-8 md:grid-cols-[16rem_1fr]">
              {founder.photo && (
                <Image
                  src={founder.photo.src}
                  alt={founder.photo.alt}
                  width={founder.photo.width}
                  height={founder.photo.height}
                  className="w-full"
                />
              )}
              <div className="max-w-[42rem] space-y-4">
                <h3 className="text-3xl font-semibold text-navy">{founder.name}</h3>
                <p className="text-muted italic">{founder.role}</p>
                {founder.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </section>
        )}

        <section aria-labelledby="values" className="space-y-6">
          <SectionLabel id="values">Core values</SectionLabel>
          <div className="grid border-t-2 border-navy md:grid-cols-3 md:divide-x md:divide-pale">
            {values.map((v) => (
              <div key={v.name} className="border-b border-pale py-5 md:px-6 md:first:pl-0">
                <h3 className="text-2xl font-semibold text-navy">{v.name}</h3>
                <p className="mt-1 text-[0.8rem] tracking-[0.2em] text-steel uppercase">{v.tag}</p>
                <p className="mt-2">{v.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="approach" className="space-y-6">
          <SectionLabel id="approach">How we work</SectionLabel>
          <ul className="grid gap-x-12 gap-y-3 md:grid-cols-2">
            {about.approach.map((a) => (
              <li key={a.title} className="flex gap-3">
                <span className="mt-[0.55em] h-2 w-2 shrink-0 bg-steel" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-navy">{a.title}</strong> {a.body}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="lines" className="space-y-6">
          <SectionLabel id="lines">Business lines</SectionLabel>
          <div className="grid border-t-2 border-navy md:grid-cols-3 md:divide-x md:divide-pale">
            {about.businessLines.map((b) => (
              <div key={b.name} className="border-b border-pale py-5 md:px-6 md:first:pl-0">
                <h3 className="text-2xl leading-[1.15] font-semibold text-navy">{b.name}</h3>
                <p className="mt-1 text-[0.8rem] tracking-[0.2em] text-steel uppercase">{b.tag}</p>
                <p className="mt-2">{b.body}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="sr-only">Capabilities:</span>
            {about.capabilities.map((c) => (
              <Chip key={c}>{c}</Chip>
            ))}
          </div>
        </section>

        <section aria-labelledby="structure" className="space-y-6">
          <SectionLabel id="structure">Firm structure</SectionLabel>
          <div className="border-b-2 border-navy pb-4">
            <Headline as="h3" value={structure.headline} className="text-3xl leading-[1.15] font-semibold text-navy" />
            <p className="mt-2 text-muted">{structure.summary}</p>
          </div>
          <StructureDiagram />
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h4 className="label">Entities</h4>
              <dl className="mt-3 divide-y divide-pale border-b border-pale">
                {structure.entities.map((e) => (
                  <div key={e.name} className="grid grid-cols-[10rem_1fr] gap-4 py-2.5 text-base">
                    <dt className="font-semibold text-navy">{e.name}</dt>
                    <dd className="text-muted">{e.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h4 className="label">Service flows</h4>
              <dl className="mt-3 divide-y divide-pale border-b border-pale">
                {structure.flows.map((f) => (
                  <div key={f.n} className="grid grid-cols-[10rem_1fr] gap-4 py-2.5 text-base">
                    <dt className="font-semibold text-navy">
                      {f.n} · {f.name}
                    </dt>
                    <dd className="text-muted">{f.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </Container>
    </>
  );
}
