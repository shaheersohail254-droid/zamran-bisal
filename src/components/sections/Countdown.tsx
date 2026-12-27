"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { invitation } from "@/config/invitation";
import { gsap, useGSAP } from "@/lib/gsap";

import SectionHeading from "../SectionHeading";

/* ───────── deterministic starfield (byte-identical on server + client) ───────── */
const STARS = Array.from({ length: 46 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    left: `${(r(1) * 100).toFixed(2)}%`,
    top: `${(r(2) * 100).toFixed(2)}%`,
    size: `${(1 + r(3) * 2).toFixed(2)}px`,
    duration: `${(3 + r(4) * 4).toFixed(2)}s`,
    delay: `${(r(5) * 5).toFixed(2)}s`,
  };
});

/* ───────── split-flap digit ───────── */
function Half({ ch, half }: { ch: string; half: "top" | "bottom" }) {
  return (
    <div className={`absolute inset-x-0 overflow-hidden ${half === "top" ? "top-0 h-1/2" : "bottom-0 h-1/2"}`}>
      <div className={`absolute inset-x-0 flex h-[200%] items-center justify-center ${half === "top" ? "top-0" : "bottom-0"}`}>{ch}</div>
    </div>
  );
}

function FlipDigit({ value, delay }: { value: number; delay: number }) {
  const [state, setState] = useState({ cur: value, old: value });
  if (state.cur !== value) setState({ cur: value, old: state.cur });

  const root = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useGSAP(
    () => {
      if (first.current) {
        first.current = false;
        return;
      }
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.set(".bot-old", { opacity: 1 });
      gsap.set(".flap-top", { rotateX: 0, opacity: 1 });
      gsap.set(".flap-bot", { rotateX: 90 });
      gsap
        .timeline({ delay: reduced ? 0 : delay })
        .to(".flap-top", { rotateX: -90, duration: 0.28, ease: "power1.in" })
        .to(".flap-bot", { rotateX: 0, duration: 0.34, ease: "back.out(1.6)" })
        .set(".bot-old", { opacity: 0 })
        .set(".flap-top", { opacity: 0 });
    },
    { scope: root, dependencies: [state.cur] },
  );

  const cur = String(state.cur);
  const old = String(state.old);
  const face = "absolute inset-0 [backface-visibility:hidden]";

  return (
    <div
      ref={root}
      className="relative h-[2.8rem] w-[1.72rem] rounded-t-[0.86rem] rounded-b-[0.3rem] bg-gradient-to-b from-[#1a2658] to-[#0e1740] font-display text-[1.8rem] font-bold leading-none text-gold-bright shadow-[0_0_0_1.5px_rgba(212,172,85,0.75),0_10px_24px_-8px_rgba(0,0,0,0.8)] sm:h-[5.4rem] sm:w-[3.6rem] sm:rounded-t-[1.8rem] sm:rounded-b-[0.5rem] sm:text-[3.7rem]"
      aria-hidden
    >
      <div className="absolute inset-0 overflow-hidden rounded-[inherit]" style={{ perspective: 420 }}>
        <Half ch={cur} half="top" />
        <Half ch={cur} half="bottom" />
        <div className="bot-old absolute inset-0 opacity-0">
          <Half ch={old} half="bottom" />
        </div>
        <div className="flap-top absolute inset-0 opacity-0 [clip-path:inset(0_0_50%_0)]" style={{ transformOrigin: "50% 50%" }}>
          <div className={`${face} bg-gradient-to-b from-[#1a2658] to-[#16204d]`}>
            <Half ch={old} half="top" />
          </div>
        </div>
        <div className="flap-bot absolute inset-0 [clip-path:inset(50%_0_0_0)]" style={{ transformOrigin: "50% 50%", transform: "rotateX(0deg)" }}>
          <div className={`${face} bg-gradient-to-b from-[#16204d] to-[#0e1740]`}>
            <Half ch={cur} half="bottom" />
          </div>
        </div>
      </div>
      <span className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-night/90" />
      <span className="pointer-events-none absolute -left-[3px] top-1/2 h-2 w-[3px] -translate-y-1/2 rounded-l bg-gold-bright/80" />
      <span className="pointer-events-none absolute -right-[3px] top-1/2 h-2 w-[3px] -translate-y-1/2 rounded-r bg-gold-bright/80" />
    </div>
  );
}

function Unit({ value, label, digits, order }: { value: number; label: string; digits: number; order: number }) {
  const text = String(value).padStart(digits, "0");
  return (
    <div className="flex flex-col items-center" role="timer" aria-label={`${value} ${label}`}>
      <div className="flex gap-[0.2rem] sm:gap-[0.4rem]">
        {text.split("").map((ch, i) => (
          <FlipDigit key={`${digits}-${i}`} value={Number(ch)} delay={order * 0.12 + i * 0.05} />
        ))}
      </div>
      <p className="eyebrow eyebrow-light mt-3 !text-[0.56rem] !tracking-[0.16em] sm:!text-[0.72rem] sm:!tracking-[0.32em]">{label}</p>
    </div>
  );
}

function useCountdown(target: string, armed: boolean) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!armed) return;
    const end = new Date(target).getTime();
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    const first = window.setTimeout(tick, 150);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [target, armed]);
  return left;
}

export default function Countdown() {
  const { countdown, images } = invitation;
  const root = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArmed(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const left = useCountdown(countdown.target, armed);
  const total = left ?? 0;
  const days = Math.floor(total / 86400000);
  const parts = [days, Math.floor(total / 3600000) % 24, Math.floor(total / 60000) % 60, Math.floor(total / 1000) % 60];
  const dayDigits = Math.max(2, String(days).length);
  const arrived = left === 0;

  return (
    <section ref={root} className="py-16 sm:py-24">
      <div className="wrap">
        <div className="on-dark relative isolate overflow-hidden rounded-[2rem] bg-night px-4 pb-12 pt-[9.5rem] text-center shadow-[0_36px_80px_-28px_rgba(11,17,44,0.82)] sm:px-10 sm:pb-16 sm:pt-[11.5rem]">
          {/* Anchor crescent moon (~50% x, ~35% y of night-sky.webp) cleanly above heading at every viewport */}
          <div
            className="pointer-events-none absolute left-1/2 top-[4.6rem] -z-20 aspect-[3/4] w-[min(100%,30rem)] -translate-x-1/2 -translate-y-[35%] sm:top-[5.6rem] sm:w-[34rem]"
            aria-hidden
          >
            <Image
              src={images.night}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              placeholder="blur"
              unoptimized
              className="object-cover [mask-image:radial-gradient(closest-side,#000_54%,transparent_100%)]"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-night/10 via-night/20 to-night/80" aria-hidden />
          <div className="stars -z-10" aria-hidden>
            {STARS.map((s, i) => (
              <span
                key={i}
                className="star"
                style={{
                  left: s.left,
                  top: s.top,
                  width: s.size,
                  height: s.size,
                  ["--d" as string]: s.duration,
                  ["--delay" as string]: s.delay,
                }}
              />
            ))}
          </div>
          <div className="pointer-events-none absolute inset-[0.7rem] rounded-[1.5rem] border border-gold-bright/60" aria-hidden />
          <div className="pointer-events-none absolute inset-[1.05rem] rounded-[1.25rem] border border-gold-bright/25" aria-hidden />

          <SectionHeading eyebrow={countdown.eyebrow} heading={countdown.heading} dark />

          <div className="mx-auto mt-10 sm:mt-12">
            {arrived ? (
              <p className="font-script text-4xl text-gold-bright sm:text-5xl">{countdown.arrivedText}</p>
            ) : (
              <div className="flex items-start justify-center gap-[0.6rem] sm:gap-6">
                {parts.map((value, i) => (
                  <div key={countdown.labels[i]} className="flex items-start gap-[0.6rem] sm:gap-6">
                    <Unit value={value} label={countdown.labels[i]} digits={i === 0 ? dayDigits : 2} order={i} />
                    {i < 3 && <span className="mt-[1.4rem] hidden font-display text-3xl text-gold-bright/70 sm:block">:</span>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
