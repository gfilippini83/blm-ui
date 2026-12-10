import { cta } from "@/content/site";
import { Button } from "./Button";
import { Container } from "./Container";

/** Navy strip above the footer on every page, with one button (plan §03). */
export function ConsultationBand() {
  return (
    <section aria-label="Schedule a consultation" className="on-dark bg-navy">
      <Container className="flex flex-col items-start gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-2xl text-white lg:text-[1.75rem]">{cta.band}</p>
        <Button href={cta.href} variant="inverse">
          {cta.bandButton}
        </Button>
      </Container>
    </section>
  );
}
