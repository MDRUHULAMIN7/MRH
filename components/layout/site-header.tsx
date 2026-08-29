"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";
import { getGsap } from "@/lib/gsap";

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const onHomeHero = pathname === "/" && !scrolled && !menuOpen;

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen || !panelRef.current) return;

    const panel = panelRef.current;
    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = Array.from(
      panel.querySelectorAll<HTMLElement>(focusableSelector),
    );
    focusables[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    const { gsap } = getGsap();
    const context = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (!reduced) {
        gsap.fromTo(
          "[data-menu-item]",
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.36,
            ease: "power2.out",
            stagger: 0.055,
          },
        );
      }
    }, panel);

    return () => {
      context.revert();
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      menuButton?.focus();
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,padding,backdrop-filter] duration-300",
        onHomeHero
          ? "border-transparent bg-transparent py-3 text-paper"
          : "border-white/10 bg-carbon/90 py-0 text-paper shadow-[0_10px_35px_rgb(0_0_0/.18)]",
        !menuOpen && !onHomeHero && "backdrop-blur-xl",
      )}
    >
      <div className="site-container flex h-(--header-height) items-center justify-between gap-5">
        <Link
          aria-label={`${siteConfig.name} home`}
          className="group flex min-w-0 items-center gap-3"
          href="/"
          onClick={() => setMenuOpen(false)}
        >
          <span className="grid size-10 shrink-0 place-items-center border border-amber bg-amber font-heading text-sm font-extrabold text-carbon transition-colors group-hover:bg-paper">
            {siteConfig.shortName}
          </span>
          <span className="truncate font-heading text-sm font-bold tracking-[-0.02em] sm:text-base">
            {siteConfig.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-4 py-3 text-sm font-semibold text-paper/72 transition-colors hover:text-paper",
                  active && "text-paper",
                )}
                href={item.href}
                key={item.href}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-4 bottom-1 h-0.5 origin-left bg-amber transition-transform",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            );
          })}
          <Link
            className="ml-4 inline-flex min-h-11 items-center border border-amber bg-amber px-5 text-sm font-extrabold text-carbon transition-colors hover:border-paper hover:bg-paper"
            href="/contact"
          >
            Request a Quotation
          </Link>
        </nav>

        <button
          ref={menuButtonRef}
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="group grid size-12 cursor-pointer place-items-center border border-white/20 text-paper transition-colors hover:border-amber hover:text-amber lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span aria-hidden="true" className="relative size-6">
            <Menu
              className={cn(
                "absolute inset-0 size-6 transition-[opacity,transform] duration-300 ease-out",
                menuOpen
                  ? "rotate-90 scale-50 opacity-0"
                  : "rotate-0 scale-100 opacity-100",
              )}
            />
            <X
              className={cn(
                "absolute inset-0 size-6 transition-[opacity,transform] duration-300 ease-out",
                menuOpen
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-90 scale-50 opacity-0",
              )}
            />
          </span>
        </button>
      </div>

      <div
        ref={panelRef}
        aria-hidden={!menuOpen}
        aria-modal={menuOpen ? "true" : undefined}
        className="mobile-navigation-panel fixed left-0 top-(--header-height) z-40 h-[calc(100dvh-var(--header-height))] w-screen overflow-y-auto bg-carbon px-(--page-gutter) pb-10 pt-4 text-paper lg:hidden"
        data-open={menuOpen}
        id="mobile-navigation"
        inert={!menuOpen}
        role="dialog"
      >
        <div
          aria-hidden="true"
          className="blueprint-grid-dark absolute inset-0"
        />
        <nav
          aria-label="Mobile navigation"
          className="relative flex min-h-full flex-col"
        >
          {siteConfig.navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                aria-current={active ? "page" : undefined}
                className="group flex items-center justify-between border-t border-white/12 py-5 font-heading text-[clamp(2rem,10vw,4.5rem)] font-bold leading-none tracking-tighter"
                data-menu-item
                href={item.href}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                <span className={cn(active ? "text-amber" : "text-paper")}>
                  {item.label}
                </span>
                <span className="label-mono text-steel group-hover:text-amber">
                  0{siteConfig.navigation.indexOf(item) + 1}
                </span>
              </Link>
            );
          })}
          <div className="mt-auto border-t border-white/12 pt-7" data-menu-item>
            <Link
              className="flex min-h-14 items-center justify-center bg-amber px-6 font-bold text-carbon"
              href="/contact"
              onClick={() => setMenuOpen(false)}
            >
              Request a Quotation
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-steel">
              {siteConfig.summary}
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
