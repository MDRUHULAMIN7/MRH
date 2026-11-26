"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import {
  Breadcrumbs,
  type BreadcrumbItem,
  type BreadcrumbSize,
} from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { getGsap } from "@/lib/gsap";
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
  const pathname = usePathname();
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap } = getGsap();
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      const copyItems = section.querySelectorAll("[data-page-hero-copy]");

      media.add("(prefers-reduced-motion: no-preference)", () => {
        if (imageRef.current) {
          gsap.fromTo(
            imageRef.current,
            { scale: 1.05 },
            {
              scale: 1,
              duration: 1.15,
              ease: "power2.out",
              clearProps: "transform",
            },
          );
        }

        gsap.fromTo(
          copyItems,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      });

      return () => media.revert();
    }, section);

    return () => context.revert();
  }, [pathname]);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative overflow-hidden bg-carbon text-paper",
        spacing === "roomy"
          ? "pb-14 pt-[calc(var(--header-height)+4rem)] md:pb-20 md:pt-[calc(var(--header-height)+5rem)]"
          : "pb-10 pt-[calc(var(--header-height)+3rem)] md:pb-14 md:pt-[calc(var(--header-height)+4rem)]",
      )}
    >
      <Image
        ref={imageRef}
        alt={imageAlt}
        className={cn(
          "object-cover object-center will-change-transform",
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
        <div data-page-hero-copy>
          <Breadcrumbs
            items={breadcrumbs ?? [{ label: eyebrow }]}
            size={breadcrumbSize}
          />
        </div>
        <div
          className={cn(
            "mt-8 gap-8",
            hasDetails && "grid lg:grid-cols-[1.15fr_0.85fr] lg:items-end",
          )}
        >
          <div>
            {showEyebrow ? (
              <p
                className="section-label flex items-center gap-3 text-amber"
                data-page-hero-copy
              >
                <span aria-hidden="true" className="h-px w-9 bg-current" />
                {eyebrow}
              </p>
            ) : null}
            <h1
              className={cn(
                "display-heading max-w-5xl leading-[1.02]",
                showEyebrow ? "mt-4" : "mt-5",
                titleSize === "compact"
                  ? "text-[clamp(2rem,3.4vw,3.1rem)]"
                  : "text-[clamp(2.15rem,4vw,3.6rem)]",
              )}
              data-page-hero-copy
            >
              {title}
            </h1>
          </div>
          {hasDetails ? (
            <div
              className="border-l-2 border-amber pl-5 lg:mb-1"
              data-page-hero-copy
            >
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
