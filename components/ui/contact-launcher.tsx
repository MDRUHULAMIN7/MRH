"use client";

import { Headset, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site-config";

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

  return (
    <div
      ref={rootRef}
      className="fixed bottom-4 right-4 z-[45] flex flex-col-reverse items-end gap-3 sm:bottom-6 sm:right-6"
    >
      <button
        aria-controls="quick-contact-options"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={
          open ? "Close quick contact options" : "Open quick contact options"
        }
        className="group relative grid size-16 place-items-center rounded-full border-2 border-paper bg-amber text-carbon shadow-[0_12px_35px_rgb(0_0_0/.3)] transition-transform hover:-translate-y-1 focus-visible:-translate-y-1"
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        {open ? (
          <X aria-hidden="true" className="size-6" />
        ) : (
          <Headset aria-hidden="true" className="size-7 stroke-[1.8]" />
        )}
        {!open ? (
          <span
            aria-hidden="true"
            className="absolute right-0.5 top-0.5 size-3 rounded-full border-2 border-paper bg-[#27a765]"
          />
        ) : null}
      </button>

      {open ? (
        <div
          aria-label="Quick contact options"
          className="contact-launcher-panel w-[min(18rem,calc(100vw-2rem))] border border-white/15 bg-carbon/96 p-3 text-paper shadow-[0_18px_50px_rgb(0_0_0/.34)] backdrop-blur-xl"
          id="quick-contact-options"
          role="dialog"
        >
          <div className="border-b border-white/12 px-2 pb-3 pt-1">
            <p className="label-mono text-amber">Live Support</p>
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
  );
}
