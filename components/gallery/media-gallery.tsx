"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GalleryItem } from "@/data/public-content";
import { cn } from "@/lib/utils";

type Filter = "all" | "photo" | "video";

function youtubeEmbed(url: string) {
  try {
    const parsed = new URL(url);
    const id = parsed.hostname.includes("youtu.be")
      ? parsed.pathname.slice(1)
      : parsed.searchParams.get("v") || parsed.pathname.split("/").filter(Boolean).at(-1);
    return id && /^[\w-]+$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  } catch {
    return null;
  }
}

export function MediaGallery({
  items,
}: {
  readonly items: readonly GalleryItem[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [category, setCategory] = useState("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const categories = useMemo(
    () => [...new Set(items.map((item) => item.category))],
    [items],
  );
  const visible = useMemo(
    () =>
      items.filter(
        (item) =>
          (filter === "all" || item.type === filter) &&
          (category === "all" || item.category === category),
      ),
    [category, filter, items],
  );
  const activeIndex = visible.findIndex((item) => item.id === activeId);
  const active = activeIndex >= 0 ? visible[activeIndex] : null;

  const close = () => setActiveId(null);
  const move = useCallback(
    (direction: -1 | 1) => {
      if (visible.length < 2 || activeIndex < 0) return;
      setActiveId(
        visible[(activeIndex + direction + visible.length) % visible.length].id,
      );
    },
    [activeIndex, visible],
  );

  useEffect(() => {
    if (!active) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "Tab") {
        const controls = Array.from(
          document.querySelectorAll<HTMLElement>("[data-lightbox-control]"),
        );
        const first = controls[0];
        const last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus();
    };
  }, [active, move]);

  const open = (id: string, opener: HTMLElement) => {
    openerRef.current = opener;
    setActiveId(id);
  };

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter gallery media"
      >
        {(["all", "photo", "video"] as const).map((value) => (
          <button
            aria-pressed={filter === value}
            className={cn(
              "min-h-11 border px-5 text-sm font-bold capitalize transition-colors",
              filter === value
                ? "border-amber bg-amber text-carbon"
                : "border-carbon/24 hover:border-amber-deep hover:text-amber-deep",
            )}
            key={value}
            onClick={() => {
              setFilter(value);
              setActiveId(null);
            }}
            type="button"
          >
            {value === "photo"
              ? "Photos"
              : value === "video"
                ? "Videos"
                : "All"}
          </button>
        ))}
      </div>
      {categories.length > 1 ? (
        <div
          className="mt-4 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter gallery by category"
        >
          <span className="section-label mr-2 text-graphite/60">
            Categories
          </span>
          {["all", ...categories].map((value) => (
            <button
              aria-pressed={category === value}
              className={cn(
                "min-h-10 border px-4 text-xs font-bold transition-colors",
                category === value
                  ? "border-carbon bg-carbon text-paper"
                  : "border-carbon/18 hover:border-amber-deep hover:text-amber-deep",
              )}
              key={value}
              onClick={() => {
                setCategory(value);
                setActiveId(null);
              }}
              type="button"
            >
              {value === "all" ? "All categories" : value}
            </button>
          ))}
        </div>
      ) : null}
      {visible.length > 0 ? (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <button
              aria-label={`Open ${item.title}`}
              className="group relative aspect-[4/3] cursor-zoom-in overflow-hidden bg-graphite text-left"
              key={item.id}
              onClick={(event) => open(item.id, event.currentTarget)}
              type="button"
            >
              <Image
                alt={item.alt}
                className="object-cover saturate-[.78] transition duration-500 group-hover:scale-105"
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                src={item.poster ?? (item.type === "video" ? "/media/construction-demo.avif" : item.src)}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-carbon/85 via-transparent to-transparent"
              />
              <span className="absolute right-4 top-4 grid size-10 place-items-center bg-paper text-carbon">
                {item.type === "video" ? (
                  <Play aria-hidden="true" className="size-5" />
                ) : (
                  <Expand aria-hidden="true" className="size-5" />
                )}
              </span>
              <span className="absolute inset-x-5 bottom-5 text-paper">
                <span className="section-label text-amber">
                  {item.category}
                </span>
                <span className="mt-2 block font-heading text-xl font-bold">
                  {item.title}
                </span>
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div
          aria-live="polite"
          className="mt-10 border border-carbon/16 bg-white/50 p-8"
        >
          <h2 className="font-heading text-2xl font-bold">
            No matching media is available yet.
          </h2>
          <p className="mt-3 text-sm leading-6 text-graphite/70">
            Try another filter. Client-approved video files or additional
            gallery items can be added through the centralized gallery data.
          </p>
        </div>
      )}

      {active ? (
        <div
          aria-label={`${active.title} media viewer`}
          aria-modal="true"
          className="fixed inset-0 z-[100] grid place-items-center bg-carbon/96 p-4 text-paper"
          onMouseDown={(event) =>
            event.currentTarget === event.target && close()
          }
          role="dialog"
        >
          <button
            ref={closeRef}
            aria-label="Close media viewer"
            className="absolute right-4 top-4 z-10 grid size-12 place-items-center border border-white/25 bg-carbon text-paper hover:border-amber hover:text-amber"
            data-lightbox-control
            onClick={close}
            type="button"
          >
            <X aria-hidden="true" className="size-6" />
          </button>
          <div className="relative flex h-[min(78vh,52rem)] w-[min(92vw,80rem)] items-center justify-center">
            {active.type === "photo" ? (
              <Image
                alt={active.alt}
                className="object-contain"
                fill
                priority
                sizes="92vw"
                src={active.src}
              />
            ) : youtubeEmbed(active.src) ? (
              <iframe className="aspect-video h-auto max-h-full w-full max-w-full" src={youtubeEmbed(active.src)!} title={active.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            ) : (
              <video
                className="max-h-full max-w-full"
                controls
                poster={active.poster}
              >
                <source src={active.src} />
              </video>
            )}
          </div>
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
            <button
              aria-label="Previous media"
              className="grid size-12 place-items-center border border-white/25 bg-carbon hover:border-amber hover:text-amber disabled:opacity-40"
              data-lightbox-control
              disabled={visible.length < 2}
              onClick={() => move(-1)}
              type="button"
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <div className="max-w-xl text-center">
              <p className="font-heading text-lg font-bold">{active.title}</p>
              <p className="mt-1 text-xs text-steel">
                {activeIndex + 1} / {visible.length}
                {active.isPresentationAsset ? " • Presentation imagery" : ""}
              </p>
            </div>
            <button
              aria-label="Next media"
              className="grid size-12 place-items-center border border-white/25 bg-carbon hover:border-amber hover:text-amber disabled:opacity-40"
              data-lightbox-control
              disabled={visible.length < 2}
              onClick={() => move(1)}
              type="button"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
