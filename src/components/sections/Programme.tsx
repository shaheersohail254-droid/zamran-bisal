"use client";

import { useRef } from "react";

import { invitation } from "@/config/invitation";
import { gsap, useGSAP } from "@/lib/gsap";

import { ProgrammeIcon } from "../icons";
import SectionHeading from "../SectionHeading";

/** Vertical timeline: the gold progress line is scrubbed by scroll; medallions light up as it reaches them. */
export default function Programme() {
  const root = useRef<HTMLElement>(null);
  const { programme } = invitation;

  useGSAP(
    () => {
      gsap.fromTo(
        ".tl-progress",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".tl-list", start: "top 62%", end: "bottom 62%", scrub: 0.6 } },
      );
      gsap.utils.toArray<HTMLElement>(".tl-item").forEach((item) => {
        const medal = item.querySelector(".tl-medal");
        gsap.fromTo(
          item.querySelector(".tl-body"),
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 80%", once: true } },
        );
        gsap.to(medal, {
          scrollTrigger: { trigger: item, start: "top 62%", toggleClass: { targets: medal, className: "is-active" } },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="py-16 sm:py-24">
      <div className="wrap">
        <SectionHeading eyebrow={programme.eyebrow} heading={programme.heading} />

        <ol className="tl-list relative mx-auto mt-14 max-w-4xl">
          <div className="absolute bottom-0 left-7 top-0 w-[2px] -translate-x-1/2 bg-gold/30 md:left-1/2" aria-hidden>
            <div className="tl-progress h-full w-full origin-top bg-gradient-to-b from-gold-bright to-gold" />
          </div>

          {programme.items.map((item, i) => (
            <li key={item.title} className="tl-item relative pb-12 pl-[4.9rem] last:pb-0 md:grid md:grid-cols-2 md:gap-x-24 md:pl-0">
              <span
                className="tl-medal absolute left-7 top-0 z-10 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full border-2 border-gold bg-cream text-burgundy shadow-[0_8px_20px_-8px_rgba(60,30,20,0.5),0_0_0_5px_var(--color-ivory)] transition-[background-color,color,transform] duration-700 md:left-1/2 [&.is-active]:scale-105 [&.is-active]:bg-burgundy [&.is-active]:text-gold-bright"
              >
                <ProgrammeIcon name={item.icon} className="h-7 w-7" />
              </span>
              <div className={`tl-body ${i % 2 === 0 ? "md:col-start-1 md:text-right" : "md:col-start-2"}`}>
                <p className="eyebrow">{item.time}</p>
                <h3 className="mt-1 font-display text-[1.75rem] font-semibold leading-tight text-burgundy">{item.title}</h3>
                <p className="body-copy mt-2 !text-[1.1rem] !leading-snug">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
