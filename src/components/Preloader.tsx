"use client";

import { useRef } from "react";

import { invitation } from "@/config/invitation";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

const MIN_MS = 2200;

function preload(src: string) {
  return new Promise<void>((resolve) => {
    const img = new window.Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

/** Lightweight monogram preloader: drawn rings + letters while the portal artwork warms the cache. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const { couple, images } = invitation;

  useGSAP(
    () => {
      let cancelled = false;
      const split = SplitText.create(".pl-letter", { type: "chars" });
      const tl = gsap.timeline();
      tl.from(".pl-ring", { drawSVG: "0%", duration: 1.5, ease: "power2.inOut", stagger: 0.18 })
        .from(split.chars, { yPercent: 60, opacity: 0, duration: 0.85, ease: "power3.out", stagger: 0.11 }, 0.3)
        .from(".pl-tag", { opacity: 0, y: 6, duration: 0.7 }, 0.75)
        .from(".pl-bar", { scaleX: 0, duration: MIN_MS / 1000, ease: "power1.inOut", transformOrigin: "left" }, 0);

      const assets = Promise.all([images.portalDoor, images.portalFrame, images.portalGarden].map((i) => preload(i.src)));
      const fonts = document.fonts?.ready ?? Promise.resolve();
      const minimum = new Promise<void>((r) => window.setTimeout(r, MIN_MS));
      Promise.all([assets, fonts, minimum]).then(() => {
        if (cancelled) return;
        gsap.to(root.current, { opacity: 0, duration: 0.9, ease: "power2.inOut", onComplete: onDone });
      });
      return () => {
        cancelled = true;
        split.revert();
      };
    },
    { scope: root, dependencies: [] },
  );

  const [g, b] = [couple.groom.first[0], couple.bride.first[0]];

  return (
    <div ref={root} className="fixed inset-0 z-[90] grid place-items-center bg-ivory" role="status" aria-label="Loading invitation">
      <div className="flex flex-col items-center">
        <div className="relative grid h-44 w-44 place-items-center sm:h-52 sm:w-52">
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
            <circle className="pl-ring" cx="100" cy="100" r="94" stroke="#84601c" strokeWidth="1.6" />
            <circle className="pl-ring" cx="100" cy="100" r="86" stroke="#d4ac55" strokeWidth="0.9" />
          </svg>
          <div className="pl-letter flex items-baseline gap-1 font-script text-[2.9rem] leading-none text-burgundy sm:text-[3.5rem]">
            <span>{g}</span>
            <span className="text-2xl text-gold sm:text-3xl">&amp;</span>
            <span>{b}</span>
          </div>
        </div>
        <p className="pl-tag eyebrow mt-7">Bismillah</p>
        <div className="mt-5 h-px w-32 bg-gold/25">
          <div className="pl-bar h-full w-full bg-gold" />
        </div>
      </div>
    </div>
  );
}
