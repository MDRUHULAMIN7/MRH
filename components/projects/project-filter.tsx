"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import type { ProjectShowcase, ProjectStatus } from "@/data/public-content";
import { cn } from "@/lib/utils";

const filters: readonly { label: string; value: "all" | ProjectStatus }[] = [
  { label: "All", value: "all" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Ongoing", value: "ongoing" },
  { label: "Completed", value: "completed" },
];

export function ProjectFilter({
  projects,
}: {
  readonly projects: readonly ProjectShowcase[];
}) {
  const [active, setActive] =
    useState<(typeof filters)[number]["value"]>("all");
  const visible =
    active === "all"
      ? projects
      : projects.filter((project) => project.status === active);
  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter projects by status"
      >
        {filters.map((filter) => (
          <button
            aria-pressed={active === filter.value}
            className={cn(
              "min-h-11 border px-4 text-sm font-bold transition-colors",
              active === filter.value
                ? "border-amber bg-amber text-carbon"
                : "border-white/22 text-paper hover:border-amber hover:text-amber",
            )}
            key={filter.value}
            onClick={() => setActive(filter.value)}
            type="button"
          >
            {filter.label}
          </button>
        ))}
      </div>
      {visible.length > 0 ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div
          aria-live="polite"
          className="mt-10 border border-white/14 bg-surface/5 p-8 text-paper"
        >
          <h2 className="font-heading text-2xl font-bold">
            No verified {active} projects are published yet.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-steel">
            Client-approved project titles, locations, status and photography
            are required before this category can be shown publicly.
          </p>
        </div>
      )}
    </div>
  );
}
