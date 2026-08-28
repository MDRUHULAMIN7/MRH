"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const ArchitecturalScene = dynamic(() => import("./architectural-scene"), {
  ssr: false,
});

function getCapabilitySnapshot() {
  const desktop = window.matchMedia("(min-width: 900px)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  return desktop && !reduced && cores >= 4;
}

function subscribeToCapability(callback: () => void) {
  const desktop = window.matchMedia("(min-width: 900px)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  desktop.addEventListener("change", callback);
  reduced.addEventListener("change", callback);
  return () => {
    desktop.removeEventListener("change", callback);
    reduced.removeEventListener("change", callback);
  };
}

export function HeroVisual() {
  const rootRef = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(
    subscribeToCapability,
    getCapabilitySnapshot,
    () => false,
  );
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (!rootRef.current) return;
    const element = rootRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.05 },
    );
    const onVisibility = () =>
      setActive(document.visibilityState === "visible");
    observer.observe(element);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-80">
        <svg className="size-full" fill="none" viewBox="0 0 900 900">
          <path
            d="M60 790 355 215l160 575M355 215h330M505 307h180M220 790h525"
            stroke="#A7ADB4"
            strokeOpacity=".28"
          />
          <path
            d="M355 215v575M685 215v575M64 710h744"
            stroke="#E7A52B"
            strokeDasharray="4 12"
            strokeOpacity=".45"
          />
          <circle cx="355" cy="215" r="7" fill="#E7A52B" />
          <text
            fill="#A7ADB4"
            fontFamily="monospace"
            fontSize="12"
            letterSpacing="2"
            x="374"
            y="205"
          >
            STRUCTURE / 01
          </text>
          <text
            fill="#A7ADB4"
            fontFamily="monospace"
            fontSize="12"
            letterSpacing="2"
            x="82"
            y="695"
          >
            EL +00.000
          </text>
        </svg>
      </div>
      {enabled ? <ArchitecturalScene active={active} /> : null}
    </div>
  );
}
