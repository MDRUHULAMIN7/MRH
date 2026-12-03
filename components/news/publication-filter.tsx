"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { ContentEmptyState } from "@/components/ui/content-empty-state";
import type { Publication } from "@/data/public-content";
import { cn } from "@/lib/utils";

type Filter = "all" | "news" | "event";

export function PublicationFilter({
  items,
}: {
  readonly items: readonly Publication[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible =
    filter === "all" ? items : items.filter((item) => item.type === filter);
  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter news and events"
      >
        {(["all", "news", "event"] as const).map((value) => (
          <button
            aria-pressed={filter === value}
            className={cn(
              "min-h-11 border px-5 text-sm font-bold capitalize transition-colors",
              filter === value
                ? "border-amber bg-amber text-carbon"
                : "border-carbon/24 hover:border-amber-deep hover:text-amber-deep",
            )}
            key={value}
            onClick={() => setFilter(value)}
            type="button"
          >
            {value === "event" ? "Events" : value === "news" ? "News" : "All"}
          </button>
        ))}
      </div>
      {visible.length > 0 ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <article
              className="group overflow-hidden border border-carbon/14 bg-surface/70 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-amber-deep/45 hover:shadow-hard"
              key={item.id}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  alt={item.imageAlt}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  src={item.image}
                />
              </div>
              <div className="p-6">
                <p className="section-label text-amber-deep">
                  {item.type} / {item.date}
                </p>
                <h2 className="mt-3 font-heading text-2xl font-bold tracking-[-0.04em]">
                  <Link href={`/news-events/${item.slug}`}>{item.title}</Link>
                </h2>
                <p className="mt-3 text-sm leading-6 text-graphite/68">
                  {item.summary}
                </p>
                <Link
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-deep"
                  href={`/news-events/${item.slug}`}
                >
                  Read update
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-10">
          <ContentEmptyState
            description="No client-approved news or event entries have been supplied. The listing and detail routes are ready for verified titles, dates, images and full content."
            title={`No ${filter === "all" ? "news or events" : filter} published yet.`}
          />
        </div>
      )}
    </div>
  );
}
