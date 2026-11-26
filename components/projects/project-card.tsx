"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { PointerEvent } from "react";
import type { ProjectShowcase } from "@/data/public-content";

export function ProjectCard({
  project,
}: {
  readonly project: ProjectShowcase;
}) {
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--pointer-x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--pointer-y",
      `${event.clientY - rect.top}px`,
    );
  };

  return (
    <article
      className="project-card-glow group relative h-full overflow-hidden border border-white/14 bg-carbon text-paper shadow-[0_20px_60px_rgb(11_13_15/.16)]"
      onPointerMove={onPointerMove}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          alt={project.imageAlt}
          className="object-cover saturate-[.78] transition duration-700 group-hover:scale-[1.045]"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          src={project.image}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-carbon via-carbon/10 to-transparent"
        />
        <span className="section-label absolute left-4 top-4 z-10 border border-amber/55 bg-carbon/86 px-3 py-2 text-amber backdrop-blur-md">
          {project.statusLabel}
        </span>
      </div>
      <div className="relative z-10 p-6">
        <p className="section-label text-amber">{project.category}</p>
        <h3 className="mt-3 font-heading text-2xl font-bold leading-tight tracking-[-0.045em]">
          {project.title}
        </h3>
        {project.location ? (
          <p className="mt-3 flex items-center gap-2 text-sm text-steel">
            <MapPin aria-hidden="true" className="size-4 text-amber" />
            {project.location}
          </p>
        ) : null}
        <p className="mt-4 text-sm leading-6 text-steel">{project.summary}</p>
        <Link
          className="mt-6 inline-flex items-center gap-2 font-bold text-paper transition-colors hover:text-amber"
          href={`/projects/${project.slug}`}
        >
          View Project Details{" "}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </article>
  );
}
