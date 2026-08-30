"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/container";
import type { ClientLogo } from "@/data/public-content";

export function ClientLogoSlider({
  logos,
}: {
  readonly logos: readonly ClientLogo[];
}) {
  const [paused, setPaused] = useState(false);
  if (logos.length === 0) return null;

  const staticLayout = logos.length < 4;
  const items = staticLayout ? logos : [...logos, ...logos];
  return (
    <section className="border-y border-carbon/14 bg-paper py-12 md:py-16">
      <Container>
        <div className="flex items-center justify-between gap-6">
          <div>
            <p className="section-label text-amber-deep">Client Brands</p>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-[-0.04em]">
              Organizations we are authorized to show.
            </h2>
          </div>
          {!staticLayout ? (
            <button
              aria-label={
                paused ? "Play client logo slider" : "Pause client logo slider"
              }
              aria-pressed={paused}
              className="grid size-11 shrink-0 place-items-center border border-carbon/20 hover:border-amber-deep hover:text-amber-deep"
              onClick={() => setPaused((value) => !value)}
              type="button"
            >
              {paused ? (
                <Play aria-hidden="true" className="size-5" />
              ) : (
                <Pause aria-hidden="true" className="size-5" />
              )}
            </button>
          ) : null}
        </div>
        <div
          className="client-logo-slider mt-8 overflow-hidden"
          data-paused={paused || staticLayout}
        >
          <ul
            className={
              staticLayout
                ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
                : "client-logo-track flex w-max"
            }
          >
            {items.map((logo, index) => {
              const duplicate = !staticLayout && index >= logos.length;
              return (
                <li
                  aria-hidden={duplicate || undefined}
                  className="grid h-24 w-56 shrink-0 place-items-center border border-carbon/12 bg-white px-7"
                  key={`${logo.id}-${index}`}
                >
                  <Image
                    alt={duplicate ? "" : logo.name}
                    className="max-h-12 w-auto object-contain"
                    height={64}
                    loading="lazy"
                    src={logo.src}
                    width={180}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
