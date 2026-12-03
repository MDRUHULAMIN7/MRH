"use client";

import gsap from "gsap";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { heroSlides } from "@/data/hero-slides";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const SLIDE_DURATION = 6;

type HeroImageStyle = CSSProperties & {
  "--hero-position-mobile": string;
  "--hero-position-tablet": string;
  "--hero-position-desktop": string;
};

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function HighlightedHeadline({
  headline,
  highlight,
}: {
  readonly headline: string;
  readonly highlight: string;
}) {
  const highlightStart = headline.indexOf(highlight);
  if (highlightStart < 0) return headline;

  return (
    <>
      {headline.slice(0, highlightStart)}
      <span className="text-amber">{highlight}</span>
      {headline.slice(highlightStart + highlight.length)}
    </>
  );
}

export function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<Array<HTMLImageElement | null>>([]);
  const progressRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const canPlayRef = useRef(true);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    () => true,
  );
  const displayIndex = reducedMotion ? 0 : activeIndex;
  const activeSlide = heroSlides[displayIndex];

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let inView = true;
    let pageVisible = document.visibilityState === "visible";

    const syncPlayback = () => {
      canPlayRef.current = inView && pageVisible;
      if (canPlayRef.current) timelineRef.current?.resume();
      else timelineRef.current?.pause();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.08 },
    );
    const onVisibilityChange = () => {
      pageVisible = document.visibilityState === "visible";
      syncPlayback();
    };

    observer.observe(hero);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    const content = contentRef.current;
    const image = imageRefs.current[displayIndex];
    const progress = progressRef.current;
    if (!hero || !content || !image || !progress) return;

    const { gsap: motion } = getGsap();
    const context = motion.context(() => {
      const copyItems = content.querySelectorAll("[data-hero-copy]");

      if (reducedMotion) {
        motion.set(image, { scale: 1 });
        motion.set(copyItems, { autoAlpha: 1, y: 0 });
        motion.set(progress, { scaleX: 0 });
        return;
      }

      const timeline = motion.timeline({
        paused: true,
        onComplete: () => {
          setActiveIndex((current) => (current + 1) % heroSlides.length);
        },
      });

      timeline
        .fromTo(
          image,
          { scale: 1 },
          { scale: 1.04, duration: SLIDE_DURATION, ease: "none" },
          0,
        )
        .fromTo(
          progress,
          { scaleX: 0 },
          { scaleX: 1, duration: SLIDE_DURATION, ease: "none" },
          0,
        )
        .fromTo(
          copyItems,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.075,
            ease: "power2.out",
          },
          0.16,
        );

      timelineRef.current = timeline;
      if (canPlayRef.current) timeline.play();
    }, hero);

    return () => {
      timelineRef.current = null;
      context.revert();
    };
  }, [displayIndex, reducedMotion]);

  return (
    <section
      ref={heroRef}
      aria-label="Featured services"
      aria-live="off"
      aria-roledescription="automatic slideshow"
      className="home-hero-height noise-overlay relative isolate flex items-center overflow-hidden bg-brand-dark text-paper"
      data-active-slide={activeSlide.id}
      role="region"
    >
      <link
        as="image"
        href={heroSlides[0].image.mobile}
        media="(max-width: 767px)"
        rel="preload"
        type="image/avif"
      />
      <link
        as="image"
        href={heroSlides[0].image.desktop}
        media="(min-width: 768px)"
        rel="preload"
        type="image/avif"
      />

      <div aria-hidden="true" className="absolute inset-0">
        {heroSlides.map((slide, index) => {
          const isActive = index === displayIndex;
          const imageStyle: HeroImageStyle = {
            "--hero-position-mobile": slide.image.position.mobile,
            "--hero-position-tablet": slide.image.position.tablet,
            "--hero-position-desktop": slide.image.position.desktop,
          };

          return (
            <picture
              className={cn(
                "absolute inset-0 transition-opacity duration-[1200ms] ease-in-out",
                isActive ? "z-10 opacity-100" : "z-0 opacity-0",
              )}
              key={slide.id}
            >
              <source
                media="(max-width: 767px)"
                srcSet={slide.image.mobile}
                type="image/avif"
              />
              <img
                ref={(node) => {
                  imageRefs.current[index] = node;
                }}
                alt=""
                className="hero-slide-image size-full object-cover will-change-transform"
                data-hero-image={slide.id}
                decoding={index === 0 ? "sync" : "async"}
                fetchPriority={index === 0 ? "high" : "low"}
                height={1024}
                loading={index === 0 ? "eager" : "lazy"}
                src={slide.image.desktop}
                style={imageStyle}
                width={1536}
              />
            </picture>
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 bg-[linear-gradient(90deg,rgb(11_13_15/.94)_0%,rgb(11_13_15/.78)_38%,rgb(11_13_15/.34)_68%,rgb(11_13_15/.12)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 bg-[linear-gradient(0deg,rgb(11_13_15/.82)_0%,transparent_36%)]"
      />
      <div
        aria-hidden="true"
        className="hero-grid-dark absolute inset-0 z-20 opacity-35"
      />

      <div className="site-container relative z-30 flex h-full items-center pb-20 pt-28 md:pb-20 md:pt-32">
        <div ref={contentRef} className="max-w-[60rem]">
          <p
            className="label-mono mb-5 flex items-center gap-3 text-amber sm:mb-6"
            data-hero-copy
          >
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            {activeSlide.eyebrow}
          </p>
          <h1
            className="display-heading max-w-[22ch] whitespace-pre-line text-[clamp(1.8rem,7.6vw,2.5rem)] leading-[1.04] text-paper sm:max-w-[24ch] sm:text-[clamp(2rem,8.2vw,3.1rem)] md:text-[clamp(3rem,5.4vw,4.3rem)] md:leading-[1.02] lg:text-[clamp(3.3rem,4.5vw,4.65rem)]"
            data-hero-copy
          >
            <HighlightedHeadline
              headline={activeSlide.headline}
              highlight={activeSlide.highlight}
            />
          </h1>
          <p
            className="mt-5 max-w-2xl text-pretty text-sm leading-6 text-paper/82 sm:mt-6 sm:text-base sm:leading-7 md:mt-8 md:text-lg md:leading-8"
            data-hero-copy
          >
            {activeSlide.description}
          </p>
          <div
            className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:gap-3 md:mt-9"
            data-hero-copy
          >
            <Link
              className="group inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 border border-amber bg-amber px-4 py-2.5 text-sm font-bold text-carbon transition-colors hover:border-paper hover:bg-surface sm:min-h-12 sm:justify-start sm:px-5 sm:py-3"
              href={activeSlide.primaryCta.href}
            >
              {activeSlide.primaryCta.label}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <Link
              className="group inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 border border-paper/70 bg-brand-dark/18 px-4 py-2.5 text-sm font-bold text-paper backdrop-blur-[2px] transition-colors hover:border-amber hover:bg-amber hover:text-carbon sm:min-h-12 sm:justify-start sm:px-5 sm:py-3"
              href={activeSlide.secondaryCta.href}
            >
              {activeSlide.secondaryCta.label}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30">
        <div aria-hidden="true" className="h-px bg-surface/20">
          <div ref={progressRef} className="h-px origin-left bg-amber" />
        </div>
      </div>
    </section>
  );
}
