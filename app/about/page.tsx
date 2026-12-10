import type { Metadata } from "next";
import { content, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}.`,
};

export default function AboutPage() {
  return (
    <div className="space-y-8 pt-10 lg:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">About {site.name}</h1>
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
        {content.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
