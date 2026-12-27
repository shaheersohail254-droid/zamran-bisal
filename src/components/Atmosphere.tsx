"use client";

import { useEffect, useRef } from "react";

interface Props {
  active: boolean;
  petals: boolean;
  dust: boolean;
}

interface Petal {
  x: number; y: number; s: number; vy: number; vx: number; rot: number; vr: number; sway: number; swaySpeed: number; flip: number; flipSpeed: number; color: string;
}
interface Mote {
  x: number; y: number; r: number; vy: number; vx: number; phase: number; speed: number;
}

const PETAL_COLORS = ["#6b1228", "#821833", "#520d1f", "#9b2340", "#76152f", "#b03250"];

/** Whisper-light falling deep-wine petals + drifting gold dust motes on a single, pause-on-hidden canvas. */
export default function Atmosphere({ active, petals, dust }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!active || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      el.width = w * dpr;
      el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const small = w < 640;
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const makePetal = (fresh: boolean): Petal => ({
      x: rand(0, w), y: fresh ? rand(-h, h) : rand(-60, -20), s: rand(8, 15), vy: rand(20, 38), vx: rand(-8, 10), rot: rand(0, 6.28), vr: rand(-0.9, 0.9),
      sway: rand(0, 6.28), swaySpeed: rand(0.55, 1.3), flip: rand(0, 6.28), flipSpeed: rand(0.9, 2.2), color: PETAL_COLORS[Math.floor(rand(0, PETAL_COLORS.length))],
    });
    const makeMote = (): Mote => ({ x: rand(0, w), y: rand(0, h), r: rand(1, 2.4), vy: rand(-8, -3), vx: rand(-3, 3), phase: rand(0, 6.28), speed: rand(0.4, 1.1) });

    const petalList = petals ? Array.from({ length: small ? 10 : 18 }, () => makePetal(true)) : [];
    const moteList = dust ? Array.from({ length: small ? 14 : 24 }, makeMote) : [];

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;

    const drawPetal = (p: Petal, fade: number) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, 0.3 + Math.abs(Math.cos(p.flip)) * 0.7);
      ctx.globalAlpha = 0.62 * fade;
      // Rich velvet wine rose petal gradient (lighter curled edge, deeper base)
      const g = ctx.createLinearGradient(0, -p.s, 0, p.s);
      g.addColorStop(0, p.color);
      g.addColorStop(0.7, "#4d0d1d");
      g.addColorStop(1, "#2c0610");
      ctx.fillStyle = g;
      // Organic slightly notched curved rose petal silhouette
      ctx.beginPath();
      ctx.moveTo(0, p.s * 0.95);
      ctx.bezierCurveTo(-p.s * 0.72, p.s * 0.55, -p.s * 0.92, -p.s * 0.35, -p.s * 0.32, -p.s * 0.88);
      ctx.quadraticCurveTo(-p.s * 0.08, -p.s * 0.68, 0.02 * p.s, -p.s * 0.62);
      ctx.quadraticCurveTo(p.s * 0.14, -p.s * 0.72, p.s * 0.38, -p.s * 0.86);
      ctx.bezierCurveTo(p.s * 0.98, -p.s * 0.32, p.s * 0.68, p.s * 0.58, 0, p.s * 0.95);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;
      const fade = Math.min(elapsed / 3, 1);
      ctx.clearRect(0, 0, w, h);

      for (const m of moteList) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.phase += m.speed * dt;
        if (m.y < -10) { m.y = h + 10; m.x = rand(0, w); }
        const a = (0.14 + 0.34 * (0.5 + 0.5 * Math.sin(m.phase * 2))) * fade;
        const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.6);
        g.addColorStop(0, `rgba(214,178,96,${a})`);
        g.addColorStop(1, "rgba(214,178,96,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 4, 0, 6.283);
        ctx.fill();
      }
      for (let i = 0; i < petalList.length; i++) {
        const p = petalList[i];
        p.sway += p.swaySpeed * dt;
        p.x += (p.vx + Math.sin(p.sway) * 14) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.flip += p.flipSpeed * dt;
        if (p.y > h + 30 || p.x < -40 || p.x > w + 40) petalList[i] = makePetal(false);
        drawPetal(p, fade);
      }
    };
    raf = requestAnimationFrame(frame);

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [active, petals, dust]);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-30 h-full w-full transition-opacity duration-[2500ms] ${active ? "opacity-100" : "opacity-0"}`}
    />
  );
}
