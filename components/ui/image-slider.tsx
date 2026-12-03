"use client";

import Image from "next/image";
import { useState, type TouchEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function ImageSlider({ images, title, className = "", aspect = "default" }: { images: string[]; title: string; className?: string; aspect?: "default" | "blog" }) {
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  if (!images.length) return null;
  const move = (direction: number) => setIndex((current) => (current + direction + images.length) % images.length);
  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStart === null) return;
    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) > 45) move(distance > 0 ? -1 : 1);
    setTouchStart(null);
  };
  return <div className={`relative overflow-hidden bg-surface ${className}`} onTouchStart={(event) => setTouchStart(event.touches[0].clientX)} onTouchEnd={onTouchEnd}>
    <div className={`relative ${aspect === "blog" ? "aspect-[1200/630]" : "aspect-[16/10]"}`}>
      {images.map((src, imageIndex) => <Image key={`${src}-${imageIndex}`} alt={`${title} image ${imageIndex + 1}`} className={`object-contain transition-opacity duration-500 ${imageIndex === index ? "opacity-100" : "pointer-events-none opacity-0"}`} fill priority={imageIndex === 0} sizes="(max-width: 1024px) 100vw, 50vw" src={src} />)}
    </div>
    {images.length > 1 && <><button aria-label="Previous image" className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-brand-dark/75 text-paper" onClick={() => move(-1)} type="button"><ArrowLeft className="size-5"/></button><button aria-label="Next image" className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-brand-dark/75 text-paper" onClick={() => move(1)} type="button"><ArrowRight className="size-5"/></button><p className="absolute bottom-3 right-3 bg-brand-dark/75 px-3 py-1 text-sm text-paper" aria-live="polite">{index + 1} / {images.length}</p></>}
  </div>;
}
