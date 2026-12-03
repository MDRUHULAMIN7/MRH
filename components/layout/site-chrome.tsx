"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { ContactLauncher } from "@/components/ui/contact-launcher";

const ROUTE_SCROLL_DURATION_MS = 850;
const MAX_ROUTE_SCROLL_START_PX = 640;

export function SiteChrome({ children }: { readonly children: ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");
  const previousPathRef = useRef<string | null>(pathname);
  const lastScrollYRef = useRef(0);
  const isPopStateRef = useRef(false);
  const [toast, setToast] = useState<{ message: string; tone: "success" | "error" } | null>(null);

  useEffect(() => {
    let active = true;
    const applyTheme = (theme: { darkStart: string; darkEnd: string; lightSurface: string }) => {
      const root = document.documentElement;
      root.style.setProperty("--mrh-dark-start", theme.darkStart);
      root.style.setProperty("--mrh-dark-end", theme.darkEnd);
      root.style.setProperty("--mrh-light-surface", theme.lightSurface);
    };
    const onThemeChange = (event: Event) => {
      const theme = (event as CustomEvent<{ darkStart: string; darkEnd: string; lightSurface: string }>).detail;
      if (theme) applyTheme(theme);
    };
    window.addEventListener("mrh-theme-change", onThemeChange);
    void fetch("/api/site/theme", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((theme) => { if (active && theme) applyTheme(theme); })
      .catch(() => {});
    return () => {
      active = false;
      window.removeEventListener("mrh-theme-change", onThemeChange);
    };
  }, [pathname]);

  useEffect(() => {
    const onToast = (event: Event) => {
      const detail = (event as CustomEvent<{ message: string; tone?: "success" | "error" }>).detail;
      setToast({ message: detail.message, tone: detail.tone ?? "success" });
      window.setTimeout(() => setToast(null), 4500);
    };
    window.addEventListener("mrh-toast", onToast);
    return () => window.removeEventListener("mrh-toast", onToast);
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      lastScrollYRef.current = window.scrollY;
    };
    const markPopState = () => {
      isPopStateRef.current = true;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("popstate", markPopState);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("popstate", markPopState);
    };
  }, []);

  useLayoutEffect(() => {
    const previousPath = previousPathRef.current;
    previousPathRef.current = pathname;

    if (
      !pathname ||
      isAdminRoute ||
      previousPath === pathname ||
      isPopStateRef.current ||
      window.location.hash
    ) {
      isPopStateRef.current = false;
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const prevScrollY = lastScrollYRef.current;
    lastScrollYRef.current = 0;

    if (reduceMotion || prevScrollY <= 24) {
      return;
    }

    const htmlElement = document.documentElement;
    const maxScroll = Math.max(
      0,
      htmlElement.scrollHeight - window.innerHeight,
    );
    const startY = Math.min(prevScrollY, maxScroll, MAX_ROUTE_SCROLL_START_PX);

    if (startY <= 16) {
      return;
    }

    const prevInlineScrollBehavior = htmlElement.style.scrollBehavior;
    htmlElement.style.scrollBehavior = "auto";
    htmlElement.scrollTop = startY;

    let frameId = 0;
    let startTime: number | null = null;
    let cancelled = false;

    const cleanup = () => {
      cancelled = true;
      if (frameId) cancelAnimationFrame(frameId);
      htmlElement.style.scrollBehavior = prevInlineScrollBehavior;
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("pointerdown", cancel);
    };

    const cancel = () => {
      cleanup();
    };

    window.addEventListener("wheel", cancel, { passive: true, once: true });
    window.addEventListener("touchstart", cancel, {
      passive: true,
      once: true,
    });
    window.addEventListener("pointerdown", cancel, {
      passive: true,
      once: true,
    });

    const step = (timestamp: number) => {
      if (cancelled) return;
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / ROUTE_SCROLL_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      htmlElement.scrollTop = startY * (1 - eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        cleanup();
      }
    };

    frameId = requestAnimationFrame(step);

    return cleanup;
  }, [pathname, isAdminRoute]);

  if (isAdminRoute) {
    return <main id="main-content">{children}</main>;
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
      <ContactLauncher />
      {toast ? <div className={`fixed right-5 top-5 z-[120] max-w-sm border px-5 py-4 text-sm font-semibold shadow-lg ${toast.tone === "error" ? "border-red-300 bg-red-50 text-red-800" : "border-amber-deep bg-surface text-carbon"}`} role="status" aria-live="polite">{toast.message}</div> : null}
    </>
  );
}
