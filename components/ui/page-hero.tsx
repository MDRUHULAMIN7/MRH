import Image from "next/image";
import {
  Breadcrumbs,
  type BreadcrumbItem,
  type BreadcrumbSize,
} from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  readonly eyebrow: string;
  readonly title: string;
  readonly description?: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly coordinate?: string;
  readonly breadcrumbs?: readonly BreadcrumbItem[];
  readonly breadcrumbSize?: BreadcrumbSize;
  readonly showEyebrow?: boolean;
  readonly showDetails?: boolean;
  readonly titleSize?: "default" | "compact";
  readonly imageTreatment?: "default" | "light";
  readonly spacing?: "default" | "roomy";
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  coordinate,
  breadcrumbs,
  breadcrumbSize = "default",
  showEyebrow = true,
  showDetails = true,
  titleSize = "default",
  imageTreatment = "default",
  spacing = "default",
}: PageHeroProps) {
  const hasDetails = showDetails && Boolean(description || coordinate);

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-carbon text-paper",
        spacing === "roomy"
          ? "pb-14 pt-[calc(var(--header-height)+4rem)] md:pb-20 md:pt-[calc(var(--header-height)+5rem)]"
          : "pb-10 pt-[calc(var(--header-height)+3rem)] md:pb-14 md:pt-[calc(var(--header-height)+4rem)]",
      )}
    >
      <Image
        alt={imageAlt}
        className={cn(
          "object-cover object-center",
          imageTreatment === "light" ? "opacity-55" : "opacity-28",
        )}
        fill
        priority
        sizes="100vw"
        src={image}
      />
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 bg-linear-to-r",
          imageTreatment === "light"
            ? "from-carbon/80 via-carbon/64 to-carbon/22"
            : "from-carbon via-carbon/92 to-carbon/42",
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "blueprint-grid-dark absolute inset-0",
          imageTreatment === "light" ? "opacity-35" : "opacity-50",
        )}
      />
      <Container className="relative">
        <Breadcrumbs
          items={breadcrumbs ?? [{ label: eyebrow }]}
          size={breadcrumbSize}
        />
        <div
          className={cn(
            "mt-8 gap-8",
            hasDetails && "grid lg:grid-cols-[1.15fr_0.85fr] lg:items-end",
          )}
        >
          <div>
            {showEyebrow ? (
              <p className="section-label flex items-center gap-3 text-amber">
                <span aria-hidden="true" className="h-px w-9 bg-current" />
                {eyebrow}
              </p>
            ) : null}
            <h1
              className={cn(
                "display-heading max-w-5xl leading-[0.92]",
                showEyebrow ? "mt-4" : "mt-6",
                titleSize === "compact"
                  ? "text-[clamp(2.5rem,5vw,5.25rem)]"
                  : "text-[clamp(2.7rem,6.5vw,6.5rem)]",
              )}
            >
              {title}
            </h1>
          </div>
          {hasDetails ? (
            <div className="border-l-2 border-amber pl-5 lg:mb-1">
              {description ? (
                <p className="max-w-xl text-pretty text-base leading-7 text-paper/76 md:text-lg md:leading-8">
                  {description}
                </p>
              ) : null}
              {coordinate ? (
                <p className="section-label mt-4 text-paper/55">{coordinate}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
