"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  /** max pointer tilt in degrees */
  intensity?: number;
  glare?: boolean;
}

/**
 * Spring-damped 3D card: it tips back as it scrolls into view (scroll depth) and
 * follows the pointer on hover-capable devices (perspective tilt + soft glare).
 */
export default function TiltCard({ children, className = "", intensity = 6, glare = true }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 60%"] });

  const spring = { stiffness: 120, damping: 18, mass: 0.5 };
  const depth = useSpring(useTransform(scrollYProgress, [0, 1], [16, 0]), spring);
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [intensity, -intensity]), spring);
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-intensity, intensity]), spring);
  const rotateX = useTransform([depth, tiltX], ([a, b]: number[]) => a + b);
  const lift = useSpring(useTransform(scrollYProgress, [0, 1], [40, 0]), spring);

  const gx = useTransform(mx, [-0.5, 0.5], [0, 100]);
  const gy = useTransform(my, [-0.5, 0.5], [0, 100]);
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgba(255,255,255,0.38), rgba(255,255,255,0) 60%)`;
  const glareOpacity = useSpring(0, spring);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
    glareOpacity.set(1);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
    glareOpacity.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY: tiltY, y: lift, transformStyle: "preserve-3d" }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] mix-blend-soft-light"
            style={{ background: glareBg, opacity: glareOpacity }}
          />
        )}
      </motion.div>
    </div>
  );
}
