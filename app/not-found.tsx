import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[70vh] place-items-center overflow-hidden bg-brand-dark pb-16 pt-[calc(var(--header-height)+4rem)] text-paper">
      <div
        aria-hidden="true"
        className="blueprint-grid-dark absolute inset-0"
      />
      <Container className="relative text-center">
        <p className="section-label text-amber">404 / Not Found</p>
        <h1 className="display-heading mx-auto mt-5 max-w-4xl !text-[clamp(1.9rem,4vw,3.6rem)] leading-[1.05]">
          This page is not available.
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-base leading-7 text-steel">
          The address may be incorrect, or the requested content has not been
          approved for publication.
        </p>
        <Link
          className="mt-8 inline-flex min-h-12 items-center justify-center border border-amber bg-amber px-6 font-bold text-carbon hover:bg-surface"
          href="/"
        >
          Return Home
        </Link>
      </Container>
    </section>
  );
}
