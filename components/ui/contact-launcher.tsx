"use client";

import { ArrowUp, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

function WhatsAppIcon({ className }: { readonly className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M20.1 11.7a8.1 8.1 0 0 1-12 7.1L4 20l1.2-4a8.1 8.1 0 1 1 14.9-4.3Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path
        d="M8.8 8.1c.2-.4.4-.4.7-.4h.3c.2 0 .3.1.4.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c-.2.2-.1.4 0 .6.6 1.1 1.4 1.9 2.5 2.5.2.1.4.2.6 0l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .3-.2 1.3-.9 1.8-.6.5-1.4.6-1.8.5-.5-.1-2.8-1-4.7-2.7-1.5-1.4-2.6-3.1-2.8-4.2-.2-.8.1-1.3.3-1.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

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
      className="fixed bottom-4 right-4 z-[45] flex flex-col items-center gap-2.5 sm:bottom-6 sm:right-6"
    >
      <div className="relative">
        <div
          aria-hidden={!open}
          className="quick-contact-options absolute bottom-[calc(100%+0.625rem)] left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5"
          data-open={open}
          id="quick-contact-options"
        >
          <a
            aria-label={`Call ${siteConfig.contact.phone.display}`}
            className="quick-contact-action group relative grid size-12 place-items-center rounded-full border-2 border-paper bg-brand-dark text-paper shadow-[0_10px_28px_rgb(0_0_0/.28)] hover:border-amber hover:bg-amber hover:text-carbon"
            href={siteConfig.contact.phone.href}
            tabIndex={open ? 0 : -1}
            title="Call MRH"
          >
            <Phone aria-hidden="true" className="size-5" />
          </a>
          <a
            aria-label="Chat with MRH on WhatsApp"
            className="quick-contact-action group relative grid size-12 place-items-center rounded-full border-2 border-paper bg-[#1fa855] text-white shadow-[0_10px_28px_rgb(0_0_0/.28)]"
            href={siteConfig.contact.whatsapp.href}
            rel="noreferrer"
            tabIndex={open ? 0 : -1}
            target="_blank"
            title="WhatsApp"
          >
            <WhatsAppIcon className="size-6" />
          </a>
        </div>

        <button
          aria-controls="quick-contact-options"
          aria-expanded={open}
          aria-label={open ? "Close contact options" : "Open contact options"}
          className="group grid size-14 cursor-pointer place-items-center rounded-full border-2 border-paper bg-amber text-carbon shadow-[0_12px_32px_rgb(0_0_0/.3)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 focus-visible:-translate-y-0.5"
          onClick={() => setOpen((current) => !current)}
          type="button"
        >
          <span aria-hidden="true" className="relative size-6">
            <MessageCircle
              className={cn(
                "absolute inset-0 size-6 transition-[opacity,transform] duration-300 ease-out",
                open
                  ? "rotate-45 scale-50 opacity-0"
                  : "rotate-0 scale-100 opacity-100",
              )}
            />
            <X
              className={cn(
                "absolute inset-0 size-6 transition-[opacity,transform] duration-300 ease-out",
                open
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-45 scale-50 opacity-0",
              )}
            />
          </span>
        </button>
      </div>

      <button
        aria-label="Back to top"
        className="group grid size-11 cursor-pointer place-items-center border border-carbon/25 bg-surface text-carbon shadow-[0_8px_24px_rgb(0_0_0/.2)] transition-[background-color,border-color,color,transform] hover:-translate-y-0.5 hover:border-amber hover:bg-amber focus-visible:-translate-y-0.5 focus-visible:border-amber focus-visible:bg-amber"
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
