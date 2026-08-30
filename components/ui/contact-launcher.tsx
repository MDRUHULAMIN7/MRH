"use client";

import { ArrowUp, Headset, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

export function ContactLauncher() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    setOpen(false);
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div
      ref={rootRef}
      className="fixed bottom-4 right-4 z-[45] flex flex-col items-center gap-3 sm:bottom-6 sm:right-6"
    >
      <div className="relative">
        <button
          aria-controls="quick-contact-options"
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-label={
            open ? "Close quick contact options" : "Open quick contact options"
          }
          className="group relative grid size-16 cursor-pointer place-items-center rounded-full border-2 border-paper bg-amber text-carbon shadow-[0_12px_35px_rgb(0_0_0/.3)] transition-transform hover:-translate-y-1 focus-visible:-translate-y-1"
          onClick={() => setOpen((current) => !current)}
          type="button"
        >
          <span aria-hidden="true" className="relative size-7">
            <Headset
              className={cn(
                "absolute inset-0 size-7 stroke-[1.8] transition-[opacity,transform] duration-300 ease-out",
                open
                  ? "rotate-90 scale-50 opacity-0"
                  : "rotate-0 scale-100 opacity-100",
              )}
            />
            <X
              className={cn(
                "absolute inset-0 size-7 transition-[opacity,transform] duration-300 ease-out",
                open
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-90 scale-50 opacity-0",
              )}
            />
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "absolute right-0.5 top-0.5 size-3 rounded-full border-2 border-paper bg-[#27a765] transition-[opacity,transform] duration-200",
              open ? "scale-0 opacity-0" : "scale-100 opacity-100",
            )}
          />
        </button>

        {open ? (
          <div
            aria-label="Quick contact options"
            className="contact-launcher-panel absolute bottom-[calc(100%+0.75rem)] right-0 w-[min(18rem,calc(100vw-2rem))] border border-white/15 bg-carbon/96 p-3 text-paper shadow-[0_18px_50px_rgb(0_0_0/.34)] backdrop-blur-xl"
            id="quick-contact-options"
            role="dialog"
          >
            <div className="border-b border-white/12 px-2 pb-3 pt-1">
              <p className="section-label text-amber">Quick Contact</p>
              <p className="mt-1 text-sm text-steel">
                How would you like to connect?
              </p>
            </div>
            <div className="mt-2 grid gap-2">
              <a
                className="group flex min-h-16 items-center gap-4 border border-white/12 px-4 py-3 transition-colors hover:border-amber hover:bg-amber hover:text-carbon"
                href={siteConfig.contact.phone.href}
              >
                <Phone aria-hidden="true" className="size-5 shrink-0" />
                <span>
                  <span className="block text-sm font-bold">Phone Call</span>
                  <span className="mt-0.5 block text-xs text-steel group-hover:text-carbon/70">
                    {siteConfig.contact.phone.display}
                  </span>
                </span>
              </a>
              <a
                className="group flex min-h-16 items-center gap-4 border border-white/12 px-4 py-3 transition-colors hover:border-[#25d366] hover:bg-[#25d366] hover:text-carbon"
                href={siteConfig.contact.whatsapp.href}
                rel="noreferrer"
                target="_blank"
              >
                <MessageCircle aria-hidden="true" className="size-5 shrink-0" />
                <span>
                  <span className="block text-sm font-bold">WhatsApp Call</span>
                  <span className="mt-0.5 block text-xs text-steel group-hover:text-carbon/70">
                    Open WhatsApp
                  </span>
                </span>
              </a>
            </div>
          </div>
        ) : null}
      </div>

      <button
        aria-label="Back to top"
        className="group grid size-11 cursor-pointer place-items-center border border-carbon/25 bg-paper text-carbon shadow-[0_8px_24px_rgb(0_0_0/.2)] transition-[background-color,border-color,color,transform] hover:-translate-y-0.5 hover:border-amber hover:bg-amber focus-visible:-translate-y-0.5 focus-visible:border-amber focus-visible:bg-amber"
        onClick={scrollToTop}
        title="Back to top"
        type="button"
      >
        <ArrowUp
          aria-hidden="true"
          className="size-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5"
        />
      </button>
    </div>
  );
}
