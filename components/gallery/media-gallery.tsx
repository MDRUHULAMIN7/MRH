"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Expand, FolderOpen, Play, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GalleryItem } from "@/data/public-content";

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
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const visible = items;
  const activeItem = visible.find((item) => item.id === activeId) ?? null;
  const activeSlides = useMemo(
    () => activeItem?.type === "photo" && activeItem.images?.length
      ? activeItem.images.map((src, index) => ({
          ...activeItem,
          id: `${activeItem.id}::photo-${index}`,
          src,
          alt: `${activeItem.alt} ${index + 1}`,
        }))
      : activeItem ? [activeItem] : [],
    [activeItem],
  );
  const active = activeSlides[activeSlideIndex] ?? null;

  const close = () => setActiveId(null);
  const move = useCallback(
    (direction: -1 | 1) => {
      if (activeSlides.length < 2) return;
      setActiveSlideIndex((index) => (index + direction + activeSlides.length) % activeSlides.length);
    },
    [activeSlides.length],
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
    setActiveSlideIndex(0);
    setActiveId(id);
  };

  return (
    <div>
      {visible.length > 0 ? (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <article key={item.id} className="overflow-hidden border border-carbon/14 bg-surface">
              <button
                aria-label={`Open ${item.title}`}
                className="group relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-brand-deep text-left"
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
                  className="absolute inset-0 bg-linear-to-t from-brand-deep/85 via-transparent to-transparent"
                />
                <span className="absolute right-4 top-4 flex items-center gap-2">
                  {item.type === "video" ? (
                    <span className="bg-amber px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-carbon">
                      Video
                    </span>
                  ) : item.photoCount && item.photoCount > 1 ? (
                    <span className="inline-flex items-center gap-1.5 bg-surface/95 px-2.5 py-1 text-[11px] font-bold text-carbon">
                      <FolderOpen aria-hidden="true" className="size-3.5 text-amber-deep" />
                      {item.photoCount} Photos
                    </span>
                  ) : null}
                  <span className="grid size-10 place-items-center bg-surface text-carbon">
                    {item.type === "video" ? (
                      <Play aria-hidden="true" className="size-5" />
                    ) : (
                      <Expand aria-hidden="true" className="size-5" />
                    )}
                  </span>
                </span>
                <span className="absolute inset-x-5 bottom-5 text-paper">
                  {item.category ? (
                    <span className="section-label block text-amber">
                      {item.category}
                    </span>
                  ) : null}
                  <span className="mt-1.5 block font-heading text-xl font-bold">
                    {item.title}
                  </span>
                </span>
              </button>
              {item.slug ? (
                <div className="flex items-center justify-between gap-3 px-4 py-3">
                  <Link
                    className="inline-flex min-h-10 items-center border border-carbon px-4 py-2 text-sm font-bold text-carbon transition-colors hover:border-amber-deep hover:bg-amber"
                    href={`/gallery/${item.slug}`}
                  >
                    {item.type === "video"
                      ? "Watch Video"
                      : item.photoCount && item.photoCount > 1
                        ? `Open Folder (${item.photoCount})`
                        : "View Media"}
                  </Link>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      ) : (
        <div
          aria-live="polite"
          className="mt-10 border border-carbon/16 bg-surface/50 p-8"
        >
          <h2 className="font-heading text-2xl font-bold">
            No matching media is available yet.
          </h2>
          <p className="mt-3 text-sm leading-6 text-graphite/70">
            Choose another media type or project folder above, or check back after
            more gallery items are published.
          </p>
        </div>
      )}

      {active ? (
        <div
          aria-label={`${active.title} media viewer`}
          aria-modal="true"
          className="fixed inset-0 z-[100] grid place-items-center bg-brand-dark/96 p-4 text-paper"
          onMouseDown={(event) =>
            event.currentTarget === event.target && close()
          }
          role="dialog"
        >
          <button
            ref={closeRef}
            aria-label="Close media viewer"
            className="absolute right-4 top-4 z-10 grid size-12 place-items-center border border-white/25 bg-brand-dark text-paper hover:border-amber hover:text-amber"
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
              className="grid size-12 place-items-center border border-white/25 bg-brand-dark hover:border-amber hover:text-amber disabled:opacity-40"
              data-lightbox-control
              disabled={activeSlides.length < 2}
              onClick={() => move(-1)}
              type="button"
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <div className="max-w-xl text-center">
              <p className="font-heading text-lg font-bold">{active.title}</p>
              <p className="mt-1 text-xs text-steel">
                {activeSlideIndex + 1} / {activeSlides.length}
                {active.isPresentationAsset ? " • Presentation imagery" : ""}
              </p>
            </div>
            <button
              aria-label="Next media"
              className="grid size-12 place-items-center border border-white/25 bg-brand-dark hover:border-amber hover:text-amber disabled:opacity-40"
              data-lightbox-control
              disabled={activeSlides.length < 2}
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
