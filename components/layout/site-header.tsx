"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

const focusableSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const prominent = pathname === "/" && !scrolled && !menuOpen;
  const headerNavigation = siteConfig.navigation.filter(
    (item) => item.href !== "/blog" && item.href !== "/about",
  );
  const contactNavigationItem = headerNavigation.find(
    (item) => item.href === "/contact",
  );
  const aboutNavigationItem = siteConfig.navigation.find(
    (item) => item.href === "/about",
  );
  const primaryNavigation = headerNavigation.filter(
    (item) => item.href !== "/contact",
  );
  const leftNavigation = headerNavigation.filter(
    (item) => item.href !== "/contact",
  );
  const rightNavigation = [aboutNavigationItem, contactNavigationItem].filter(
    (item) => item !== undefined,
  );
  const mobileNavigation = [
    ...primaryNavigation,
    ...siteConfig.footerNavigation.filter(
      (item) => item.href !== "/quotation",
    ),
    ...(aboutNavigationItem ? [aboutNavigationItem] : []),
    ...(contactNavigationItem ? [contactNavigationItem] : []),
  ];

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const close = (event: MediaQueryListEvent) =>
      event.matches && setMenuOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  useEffect(() => {
    if (!menuOpen || !panelRef.current) return;
    const panel = panelRef.current;
    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    const focusables = Array.from(
      panel.querySelectorAll<HTMLElement>(focusableSelector),
    );
    document.body.style.overflow = "hidden";
    focusables[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      menuButton?.focus();
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-[#174579]/12 bg-white text-[#174579] transition-[background-color,border-color,box-shadow] duration-300",
        !prominent && "shadow-[0_10px_35px_rgb(23_69_121/.1)]",
      )}
      data-scrolled={!prominent}
    >
      <div
        className={cn(
          "site-container flex items-center justify-between gap-4 transition-[height] duration-300 xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
          prominent ? "h-20 md:h-24" : "h-20",
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="hidden items-center justify-start xl:flex"
        >
          {leftNavigation.map((item) => (
            <Link
              aria-current={isActive(item.href) ? "page" : undefined}
              className="group relative px-2.5 py-3 font-sans text-[0.9375rem] font-normal text-carbon transition-colors hover:text-[#174579] 2xl:text-base"
              href={item.href}
              key={item.href}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-2.5 bottom-1 h-0.5 origin-left bg-[#174579] transition-transform duration-200 group-hover:scale-x-100",
                  isActive(item.href) ? "scale-x-100" : "scale-x-0",
                )}
              />
            </Link>
          ))}
        </nav>
        <BrandLogo
          className="min-w-0 flex-1 xl:flex-none xl:justify-self-center"
          onClick={() => setMenuOpen(false)}
          prominent={prominent}
          tone="light"
        />

        <nav
          aria-label="More navigation"
          className="hidden items-center justify-end xl:flex"
        >
          {rightNavigation.map((item) => (
            <Link
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "group relative px-2.5 py-3 font-sans text-[0.9375rem] font-normal text-carbon transition-colors hover:text-[#174579] 2xl:text-base",
                isActive(item.href) && "font-medium",
              )}
              href={item.href}
              key={item.href}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-2.5 bottom-1 h-0.5 origin-left bg-[#174579] transition-transform duration-200 group-hover:scale-x-100",
                  isActive(item.href) ? "scale-x-100" : "scale-x-0",
                )}
              />
            </Link>
          ))}
          <Link
            className="ml-3 inline-flex min-h-11 items-center whitespace-nowrap rounded-md border-2 border-[#174579] bg-transparent px-3 text-sm font-extrabold text-[#174579] transition-colors hover:bg-[#174579] hover:text-white 2xl:text-base"
            href="/quotation"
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
          className="grid size-12 shrink-0 cursor-pointer place-items-center border border-[#174579]/25 text-[#174579] transition-colors hover:border-[#15803d] hover:text-[#15803d] xl:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? (
            <X aria-hidden="true" className="size-6" />
          ) : (
            <Menu aria-hidden="true" className="size-6" />
          )}
        </button>
      </div>

      <div
        ref={panelRef}
        aria-hidden={!menuOpen}
        aria-modal={menuOpen ? "true" : undefined}
        className="mobile-navigation-panel fixed left-0 top-20 z-40 h-[calc(100dvh-5rem)] w-screen overflow-y-auto bg-brand-dark px-[calc(var(--page-gutter)+0.35rem)] pb-10 pt-4 text-paper xl:hidden"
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
          {mobileNavigation.map((item, index) => (
            <Link
              aria-current={isActive(item.href) ? "page" : undefined}
              className="group flex items-center justify-between gap-5 border-t border-white/12 py-4 font-heading text-[clamp(1.125rem,4.8vw,1.75rem)] font-medium leading-[1.18] tracking-[-0.035em]"
              href={item.href}
              key={item.href}
              onClick={() => setMenuOpen(false)}
            >
              <span
                className={isActive(item.href) ? "text-amber" : "text-paper"}
              >
                {item.label}
              </span>
              <span className="section-label text-steel">
                {String(index + 1).padStart(2, "0")}
              </span>
            </Link>
          ))}
          <Link
            className="group mt-5 inline-flex min-h-14 items-center justify-between gap-4 bg-amber px-5 font-heading text-base font-extrabold text-carbon transition-colors hover:bg-surface"
            href="/quotation"
            onClick={() => setMenuOpen(false)}
          >
            <span>Request a Quotation</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
          <p className="mt-auto border-t border-white/12 pt-6 text-sm leading-6 text-steel">
            {siteConfig.summary}
          </p>
        </nav>
      </div>
    </header>
  );
}
