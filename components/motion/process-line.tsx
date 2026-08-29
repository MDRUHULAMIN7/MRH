"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";

const stages = [
  "Requirement Discussion",
  "Site Review & Planning",
  "Quotation & Approval",
  "Mobilization & Execution",
  "Inspection & Handover",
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
        className="absolute left-4 top-0 h-full w-px bg-white/15 md:left-0 md:top-4 md:h-px md:w-full"
      />
      <div
        ref={lineRef}
        aria-hidden="true"
        className="absolute left-4 top-0 hidden h-px w-full origin-left bg-amber md:block"
      />
      <ol className="grid gap-7 md:grid-cols-5 md:gap-4">
        {stages.map((stage, index) => (
          <li
            className="relative pl-12 md:pl-0 md:pt-10"
            data-process-stage
            key={stage}
          >
            <span className="absolute left-[0.55rem] top-0 grid size-6 place-items-center border border-amber bg-carbon text-[0.55rem] font-bold text-amber md:left-0 md:-top-3">
              {index + 1}
            </span>
            <p className="font-heading text-lg font-bold text-paper">{stage}</p>
            <p className="label-mono mt-2 text-steel">Step / 0{index + 1}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
