import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";

type PageHeroProps = {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly coordinate?: string;
  readonly breadcrumbs?: readonly BreadcrumbItem[];
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  coordinate,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-carbon pb-10 pt-[calc(var(--header-height)+3rem)] text-paper md:pb-14 md:pt-[calc(var(--header-height)+4rem)]">
      <Image
        alt={imageAlt}
        className="object-cover object-center opacity-28"
        fill
        priority
        sizes="100vw"
        src={image}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-carbon via-carbon/92 to-carbon/42"
      />
      <div
        aria-hidden="true"
        className="blueprint-grid-dark absolute inset-0 opacity-50"
      />
      <Container className="relative">
        <Breadcrumbs items={breadcrumbs ?? [{ label: eyebrow }]} />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="section-label flex items-center gap-3 text-amber">
              <span aria-hidden="true" className="h-px w-9 bg-current" />
              {eyebrow}
            </p>
            <h1 className="display-heading mt-4 max-w-5xl text-[clamp(2.7rem,6.5vw,6.5rem)] leading-[0.92]">
              {title}
            </h1>
          </div>
          <div className="border-l-2 border-amber pl-5 lg:mb-1">
            <p className="max-w-xl text-pretty text-base leading-7 text-paper/76 md:text-lg md:leading-8">
              {description}
            </p>
            {coordinate ? (
              <p className="section-label mt-4 text-paper/55">{coordinate}</p>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
