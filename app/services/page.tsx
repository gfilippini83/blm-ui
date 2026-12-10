import type { Metadata } from "next";
import Link from "next/link";
import { CardGrid } from "@/components/CardGrid";
import { content } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: "What Blue Lake Management does for its clients.",
};

export default function ServicesPage() {
  return (
    <div className="space-y-10 pt-10 lg:pt-16">
      <header className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Services</h1>
        <p className="max-w-2xl text-lg text-muted">{content.lede}</p>
      </header>
      <CardGrid items={content.services} />
      <p className="text-muted">
        Not sure what you need?{" "}
        <Link href="/contact/" className="text-accent hover:underline">
          Get in touch
        </Link>{" "}
        and we&apos;ll figure it out together.
      </p>
    </div>
  );
}
