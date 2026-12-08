"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, FolderOpen, Play, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GalleryItem } from "@/data/public-content";

const lightboxImageSizes = "(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 1024px";

function cloudinaryImageLoader({ src, width }: { src: string; width: number }) {
  return src.replace("/image/upload/", `/image/upload/f_auto,q_auto,w_${width}/`);
}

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
  folderCards = false,
}: {
  readonly items: readonly GalleryItem[];
  readonly folderCards?: boolean;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [readySrc, setReadySrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [imageRatios, setImageRatios] = useState<Record<string, number>>({});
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
  const isOpen = Boolean(active);
  const isLoading = active && readySrc !== active.src && failedSrc !== active.src;
  const imageRatio = active ? imageRatios[active.src] ?? 4 / 3 : 4 / 3;
  const adjacentPhotos = active?.type === "photo" && readySrc === active.src
    ? Array.from(new Set([
        activeSlides[(activeSlideIndex + 1) % activeSlides.length]?.src,
        activeSlides[(activeSlideIndex - 1 + activeSlides.length) % activeSlides.length]?.src,
      ])).filter((src): src is string => Boolean(src && src !== active.src))
    : [];

  const close = () => setActiveId(null);
  const move = useCallback(
    (direction: -1 | 1) => {
      if (activeSlides.length < 2) return;
      setActiveSlideIndex((index) => (index + direction + activeSlides.length) % activeSlides.length);
    },
    [activeSlides.length],
  );

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, move]);

  const open = (id: string, opener: HTMLElement) => {
    openerRef.current = opener;
    setReadySrc(null);
    setFailedSrc(null);
    setActiveSlideIndex(0);
    setActiveId(id);
  };

  return (
    <div>
      {visible.length > 0 ? (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <article
              key={item.id}
              className={folderCards
                ? "flex flex-col overflow-hidden rounded-2xl border border-carbon/10 bg-white shadow-xl shadow-brand-deep/15 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand-deep/25"
                : "overflow-hidden border border-carbon/14 bg-surface"}
            >
              <button
                aria-label={`Open ${item.title}`}
                className="group relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-brand-deep text-left"
                onClick={(event) => open(item.id, event.currentTarget)}
                type="button"
              >
                <Image
                  alt={item.alt}
                  className={folderCards
                    ? "object-cover transition-transform duration-500 group-hover:scale-105"
                    : "object-cover saturate-[.78] transition duration-500 group-hover:scale-105"}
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
                  {!folderCards && item.type === "video" ? (
                    <span className="bg-amber px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-carbon">
                      Video
                    </span>
                  ) : !folderCards && item.photoCount && item.photoCount > 1 ? (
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
                  {!folderCards && item.category ? (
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
                <div className={folderCards ? "mt-auto p-4" : "flex items-center justify-between gap-3 px-4 py-3"}>
                  <Link
                    className={folderCards
                      ? "group/link flex min-h-14 w-full items-center justify-between gap-4 rounded-xl border border-[#174579]/15 bg-[#f7f9fa] px-4 py-3 text-left font-heading text-base font-bold leading-snug text-[#174579] transition-[background-color,border-color] hover:border-[#174579]/50 hover:bg-[#eaf1f7]"
                      : "inline-flex min-h-10 items-center border border-carbon px-4 py-2 text-sm font-bold text-carbon transition-colors hover:border-amber-deep hover:bg-amber"}
                    href={`/gallery/${item.slug}`}
                  >
                    {folderCards ? (
                      <>
                        <span>{item.title}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-5 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        />
                      </>
                    ) : item.type === "video" ? (
                      "Watch Video"
                    ) : item.photoCount && item.photoCount > 1 ? (
                      `Open Folder (${item.photoCount})`
                    ) : (
                      "View Media"
                    )}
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
          <div className="flex w-full flex-col items-center justify-center gap-4">
            <div
              className="relative flex max-h-[78vh] items-center justify-center bg-brand-deep"
              data-media-loading={Boolean(isLoading)}
              style={{
                aspectRatio: active.type === "photo" ? imageRatio : 16 / 9,
                width: active.type === "photo"
                  ? `min(92vw, 80rem, ${78 * imageRatio}vh)`
                  : `min(92vw, 80rem, ${78 * 16 / 9}vh)`,
              }}
            >
              {active.type === "photo" ? (
                <Image
                  key={active.id}
                  alt={active.alt}
                  className="object-contain"
                  fill
                  fetchPriority="high"
                  loader={active.src.startsWith("https://res.cloudinary.com/") ? cloudinaryImageLoader : undefined}
                  loading="eager"
                  onError={() => setFailedSrc(active.src)}
                  onLoad={(event) => {
                    const { naturalWidth, naturalHeight } = event.currentTarget;
                    if (naturalWidth && naturalHeight) {
                      const ratio = naturalWidth / naturalHeight;
                      setImageRatios((ratios) => ratios[active.src] === ratio
                        ? ratios
                        : { ...ratios, [active.src]: ratio });
                    }
                    setReadySrc(active.src);
                  }}
                  sizes={lightboxImageSizes}
                  src={active.src}
                />
              ) : youtubeEmbed(active.src) ? (
                <iframe
                  key={active.id}
                  className="size-full"
                  src={youtubeEmbed(active.src)!}
                  title={active.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  onLoad={() => setReadySrc(active.src)}
                />
              ) : (
                <video
                  key={active.id}
                  className="max-h-full max-w-full"
                  controls
                  playsInline
                  poster={active.poster}
                  preload="auto"
                  onCanPlay={() => setReadySrc(active.src)}
                  onError={() => setFailedSrc(active.src)}
                  onWaiting={() => setReadySrc(null)}
                >
                  <source src={active.src} />
                </video>
              )}
              {adjacentPhotos.map((src) => (
                <Image
                  key={src}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none object-contain opacity-0"
                  fill
                  fetchPriority="low"
                  loader={src.startsWith("https://res.cloudinary.com/") ? cloudinaryImageLoader : undefined}
                  loading="eager"
                  onLoad={(event) => {
                    const { naturalWidth, naturalHeight } = event.currentTarget;
                    if (naturalWidth && naturalHeight) {
                      const ratio = naturalWidth / naturalHeight;
                      setImageRatios((ratios) => ratios[src] === ratio
                        ? ratios
                        : { ...ratios, [src]: ratio });
                    }
                  }}
                  sizes={lightboxImageSizes}
                  src={src}
                />
              ))}
              {isLoading || failedSrc === active.src ? (
                <div
                  aria-live="polite"
                  className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-brand-deep/45"
                  role="status"
                >
                  {failedSrc === active.src ? (
                    <span className="rounded-md bg-brand-dark/90 px-4 py-3 text-sm font-semibold">
                      This media could not be loaded.
                    </span>
                  ) : (
                    <span className="flex items-center gap-3 rounded-md bg-brand-dark/90 px-4 py-3 text-sm font-semibold">
                      <span aria-hidden="true" className="size-5 rounded-full border-2 border-white/30 border-t-amber motion-safe:animate-spin" />
                      Loading {active.type === "photo" ? "photo" : "video"}…
                    </span>
                  )}
                </div>
              ) : null}
              {activeSlides.length > 1 ? (
                <>
                  <button
                    aria-label="Previous media"
                    className="absolute left-2 top-1/2 z-20 grid size-14 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-brand-dark/90 text-paper shadow-lg transition-colors hover:border-amber hover:bg-amber hover:text-carbon sm:-left-16"
                    data-lightbox-control
                    onClick={() => move(-1)}
                    type="button"
                  >
                    <ChevronLeft aria-hidden="true" className="size-7" />
                  </button>
                  <button
                    aria-label="Next media"
                    className="absolute right-2 top-1/2 z-20 grid size-14 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-brand-dark/90 text-paper shadow-lg transition-colors hover:border-amber hover:bg-amber hover:text-carbon sm:-right-16"
                    data-lightbox-control
                    onClick={() => move(1)}
                    type="button"
                  >
                    <ChevronRight aria-hidden="true" className="size-7" />
                  </button>
                </>
              ) : null}
            </div>
            <div className="max-w-xl text-center">
              <p className="font-heading text-lg font-bold">{active.title}</p>
              <p className="mt-1 text-xs text-steel">
                {activeSlideIndex + 1} / {activeSlides.length}
                {active.isPresentationAsset ? " • Presentation imagery" : ""}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
