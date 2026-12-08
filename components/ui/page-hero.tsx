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
  readonly image?: string;
  readonly video?: string;
  readonly imageAlt?: string;
  readonly coordinate?: string;
  readonly breadcrumbs?: readonly BreadcrumbItem[];
  readonly breadcrumbSize?: BreadcrumbSize;
  readonly showEyebrow?: boolean;
  readonly showDetails?: boolean;
  readonly titleSize?: "default" | "compact";
  readonly imageTreatment?: "default" | "light";
  readonly spacing?: "default" | "roomy";
};

function youtubeEmbedUrl(value: string) {
  try {
    const url = new URL(value);
    const id = /(^|\.)youtu\.be$/i.test(url.hostname)
      ? url.pathname.slice(1)
      : /(^|\.)youtube\.com$/i.test(url.hostname)
        ? url.searchParams.get("v") || url.pathname.split("/").filter(Boolean).at(-1)
        : null;
    return id && /^[\w-]+$/.test(id)
      ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&playsinline=1`
      : null;
  } catch { return null; }
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  video,
  imageAlt,
  coordinate,
  breadcrumbs,
  breadcrumbSize = "default",
  showEyebrow = true,
  showDetails = true,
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
        "relative overflow-hidden bg-brand-dark text-paper",
        spacing === "roomy"
          ? "pb-14 pt-[calc(var(--header-height)+4rem)] md:pb-20 md:pt-[calc(var(--header-height)+5rem)]"
          : "pb-10 pt-[calc(var(--header-height)+3rem)] md:pb-14 md:pt-[calc(var(--header-height)+4rem)]",
      )}
    >
      {video && youtubeEmbedUrl(video) ? <iframe
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 opacity-55"
        src={youtubeEmbedUrl(video) ?? undefined}
        title="Gallery video banner"
        allow="autoplay; encrypted-media; picture-in-picture"
        tabIndex={-1}
      /> : video ? <video
        aria-hidden="true"
        autoPlay
        className="absolute inset-0 size-full object-cover opacity-55"
        loop
        muted
        playsInline
        src={video}
      /> : image ? <Image
        ref={imageRef}
        alt={imageAlt ?? ""}
        className={cn(
          "object-cover object-center will-change-transform",
          imageTreatment === "light" ? "opacity-55" : "opacity-28",
        )}
        fill
        priority
        sizes="100vw"
        src={image}
      /> : null}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 bg-linear-to-r",
          imageTreatment === "light"
            ? "from-brand-deep/80 via-brand-deep/64 to-brand-deep/22"
            : "from-brand-deep via-brand-deep/92 to-brand-deep/42",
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
                "display-heading max-w-5xl",
                showEyebrow ? "mt-4" : "mt-5",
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
