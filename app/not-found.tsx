import { Button } from "@/components/Button";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="py-20 lg:py-28">
      <p className="label">404</p>
      <div className="double-rule mt-4" aria-hidden="true" />
      <h1 className="mt-5 text-[2.5rem] leading-[1.05] font-medium text-navy">
        Page <em className="text-royal italic">not found.</em>
      </h1>
      <p className="mt-4 text-xl text-muted italic">That page doesn&apos;t exist, or it moved.</p>
      <Button href="/" variant="secondary" className="mt-8">
        Back to home
      </Button>
    </Container>
  );
}
