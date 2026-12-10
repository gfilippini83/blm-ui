import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { contact, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: contact.summary,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader label="Contact" headline={contact.headline} summary={contact.summary} />
      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_18rem] lg:py-16">
        <ContactForm />
        <aside className="space-y-6 border-t-2 border-navy pt-5 lg:self-start">
          <div>
            <p className="label">Email</p>
            <a href={`mailto:${site.email}`} className="mt-1 block text-royal hover:underline">
              {site.email}
            </a>
          </div>
          {site.linkedin && (
            <div>
              <p className="label">LinkedIn</p>
              <a href={site.linkedin} className="mt-1 block text-royal hover:underline">
                Blue Lake on LinkedIn
              </a>
            </div>
          )}
        </aside>
      </Container>
    </>
  );
}
