"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";

const stages = [
  {
    title: "Requirement Discussion",
    text: "Confirm the scope, location, timing and expected outcome.",
  },
  {
    title: "Site Review & Planning",
    text: "Review resources, materials, site needs and delivery risks.",
  },
  {
    title: "Quotation & Approval",
    text: "Align the commercial scope, delivery basis and approvals.",
  },
  {
    title: "Mobilization & Execution",
    text: "Coordinate suppliers, teams and field activity clearly.",
  },
  {
    title: "Inspection & Handover",
    text: "Review completed work and support responsible handover.",
  },
] as const;

export function ProcessLine() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current || !lineRef.current) return;
    const { gsap } = getGsap();
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            lineRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.3,
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: rootRef.current,
                start: "top 75%",
                once: true,
              },
            },
          );
          gsap.fromTo(
            "[data-process-stage]",
            { autoAlpha: 0, y: 14 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.11,
              scrollTrigger: {
                trigger: rootRef.current,
                start: "top 72%",
                once: true,
              },
            },
          );
        },
      );
      return () => media.revert();
    }, rootRef);
    return () => context.revert();
  }, []);

  return (
    <div className="relative" ref={rootRef}>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-4 hidden h-px bg-white/15 md:block"
      />
      <div
        ref={lineRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-4 hidden h-px origin-left bg-amber md:block"
      />
      <ol className="grid gap-4 md:grid-cols-5 md:pt-16">
        {stages.map((stage, index) => (
          <li
            className="group relative min-h-44 border border-white/14 bg-carbon/88 p-5 transition-[background-color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-amber/55 hover:bg-graphite"
            data-process-stage
            key={stage.title}
          >
            <span className="grid size-9 place-items-center border border-amber bg-carbon text-xs font-bold text-amber md:absolute md:-top-16 md:left-1/2 md:-translate-x-1/2">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="section-label mt-6 text-amber md:mt-0">
              Step / {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 font-heading text-lg font-bold leading-tight text-paper">
              {stage.title}
            </h3>
            <p className="mt-4 text-sm leading-6 text-steel">{stage.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
