"use client";

import { useEffect, useRef } from "react";

import { gsap, ScrollTrigger } from "@/lib/gsap";

/** Lenis inertial scrolling, driven by the GSAP ticker so ScrollTrigger stays in lock-step. */
export default function SmoothScroll({ enabled, locked }: { enabled: boolean; locked: boolean }) {
  const lenisRef = useRef<import("lenis").default | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    if (!enabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let teardown: (() => void) | undefined;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      if (document.documentElement.style.overflow === "hidden") lenis.stop();
      teardown = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    });
    return () => {
      cancelled = true;
      teardown?.();
    };
  }, [enabled]);

  useEffect(() => {
    const root = document.documentElement;
    if (locked) {
      root.style.overflow = "hidden";
      lenisRef.current?.stop();
    } else {
      root.style.overflow = "";
      lenisRef.current?.start();
      ScrollTrigger.refresh();
    }
    return () => {
      root.style.overflow = "";
    };
  }, [locked]);

  return null;
}
