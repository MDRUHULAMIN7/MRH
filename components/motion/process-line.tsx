"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";

const stages = [
  {
    title: "Review the Requirement",
    text: "We confirm the scope, specifications, quantities, location, and expected timeline.",
  },
  {
    title: "Prepare the Quotation",
    text: "We assess the resources and logistics required, then submit a quotation based on the agreed requirements.",
  },
  {
    title: "Mobilize Resources",
    text: "We arrange the team, suppliers, equipment, and transport needed to begin.",
  },
  {
    title: "Carry Out the Work",
    text: "We manage the work, delivery, or removal and keep the client informed of progress.",
  },
  {
    title: "Complete the Handover",
    text: "We verify completion against the agreed requirements and submit the relevant records.",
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
        className="absolute inset-x-0 top-4 hidden h-px bg-carbon/15 md:block"
      />
      <div
        ref={lineRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-4 hidden h-px origin-left bg-amber md:block"
      />
      <ol className="grid gap-4 md:grid-cols-5 md:pt-16">
        {stages.map((stage, index) => (
          <li
            className="group relative min-h-44 border border-carbon/14 bg-white p-5 text-carbon transition-[background-color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-amber/55 hover:bg-surface"
            data-process-stage
            key={stage.title}
          >
            <span className="grid size-9 place-items-center border border-amber bg-surface text-xs font-bold text-amber-deep md:absolute md:-top-16 md:left-1/2 md:-translate-x-1/2">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="section-label mt-6 text-amber md:mt-0">
              Step / {String(index + 1).padStart(2, "0")}
            </p>
              <h3 className="mt-3 font-heading text-lg font-bold leading-tight text-carbon">
              {stage.title}
            </h3>
            <p className="mt-4 text-sm leading-6 text-graphite/75">{stage.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
