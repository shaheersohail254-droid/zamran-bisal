"use client";

import { useEffect, useRef, useState } from "react";

import { invitation } from "@/config/invitation";
import { gsap, useGSAP } from "@/lib/gsap";

import { Ornament } from "../icons";

/** Framed calligraphy: an arched double frame that draws itself on scroll, then the verse + translation. */
export default function Ayah() {
  const root = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const { ayah } = invitation;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { inlineSize: w, blockSize: h } = entry.borderBoxSize[0];
      setSize((s) => (Math.abs(s.w - w) < 1 && Math.abs(s.h - h) < 1 ? s : { w, h }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const arch = (inset: number) => {
    const r = (size.w - inset * 2) / 2;
    return `M${inset} ${size.h - inset}V${inset + r}A${r} ${r} 0 0 1 ${size.w - inset} ${inset + r}V${size.h - inset}Z`;
  };

  useGSAP(
    () => {
      if (!size.w) return;
      if (played.current) {
        gsap.set(".frame-path", { drawSVG: "100%" });
        return;
      }
      gsap.fromTo(
        ".frame-path",
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          duration: 2.6,
          ease: "power2.inOut",
          stagger: 0.3,
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true, onEnter: () => (played.current = true) },
        },
      );
    },
    { scope: root, dependencies: [size.w, size.h] },
  );

  return (
    <section ref={root} className="relative py-14 sm:py-24">
      <div className="wrap">
        <div ref={box} className="relative mx-auto max-w-[42rem] px-7 pb-14 pt-24 text-center sm:px-14 sm:pt-32">
          {size.w > 0 && (
            <svg className="absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden>
              <path className="frame-path" d={arch(1)} stroke="#84601c" strokeWidth="1.6" />
              <path className="frame-path" d={arch(7)} stroke="#d4ac55" strokeWidth="1" />
            </svg>
          )}

          <p data-reveal className="eyebrow">
            {ayah.eyebrow}
          </p>
          <p data-reveal className="arabic mt-5 text-[1.85rem] sm:text-[2.35rem]" lang="ar">
            {ayah.arabic}
          </p>
          <div data-reveal className="mt-4">
            <Ornament />
          </div>
          <p data-reveal className="italic-copy mt-6 text-[1.3rem] leading-[1.55] sm:text-[1.5rem]">
            “{ayah.translation}”
          </p>
          <p data-reveal className="eyebrow mt-6 !text-burgundy">
            {ayah.reference}
          </p>
        </div>
      </div>
    </section>
  );
}
