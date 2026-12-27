"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

import { invitation } from "@/config/invitation";
import { gsap, useGSAP } from "@/lib/gsap";
import { leftHinge, leftLeafClip, rightHinge, rightLeafClip } from "@/lib/portal-geometry";

interface PortalProps {
  /** Becomes true once the preloader has finished */
  ready: boolean;
  /** Fired on the tap — the user gesture that unlocks audio */
  onOpen: () => void;
  /** Fired when the doors have swung wide and the invitation can begin to appear */
  onReveal: () => void;
  /** Fired when the portal is fully faded out */
  onDone: () => void;
}

/** Multi-plane 3D opening portal: garden → stone frame → two swinging door leaves, with pointer parallax. */
export default function Portal({ ready, onOpen, onReveal, onDone }: PortalProps) {
  const { images, portal, couple } = invitation;
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const leftLeaf = useRef<HTMLDivElement>(null);
  const rightLeaf = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const ui = useRef<HTMLDivElement>(null);
  const [opening, setOpening] = useState(false);

  // spring-damped pointer parallax — each plane moves by a different amount
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 70, damping: 16, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 70, damping: 16, mass: 0.6 });
  const rotateY = useTransform(sx, [-1, 1], [-5, 5]);
  const rotateX = useTransform(sy, [-1, 1], [4, -4]);
  const gardenX = useTransform(sx, [-1, 1], [18, -18]);
  const gardenY = useTransform(sy, [-1, 1], [12, -12]);
  const frameX = useTransform(sx, [-1, 1], [-4, 4]);

  useGSAP(
    () => {
      const items = ui.current?.children ?? [];
      if (!ready) {
        gsap.set(items, { opacity: 0 });
        return;
      }
      gsap.fromTo(items, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", stagger: 0.14, delay: 0.25 });
      gsap.fromTo(stage.current, { scale: 1.06 }, { scale: 1, duration: 2.4, ease: "power3.out" });
    },
    { scope: root, dependencies: [ready] },
  );

  const handleMove = (e: React.PointerEvent) => {
    if (opening) return;
    px.set((e.clientX / window.innerWidth - 0.5) * 2);
    py.set((e.clientY / window.innerHeight - 0.5) * 2);
  };

  const open = () => {
    if (opening) return;
    setOpening(true);
    px.set(0);
    py.set(0);
    onOpen();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stageW = stage.current?.offsetWidth ?? 400;
    const zoom = Math.max(2.4, (window.innerWidth * 1.1) / (stageW * 0.6));
    const k = reduced ? 0.4 : 1;

    const tl = gsap.timeline({ onComplete: onDone });
    tl.to(ui.current, { opacity: 0, y: 16, duration: 0.5 * k, ease: "power2.in" }, 0)
      .to(glow.current, { opacity: 1, scale: 1.5, duration: 2 * k, ease: "power2.out" }, 0.1)
      .to([leftLeaf.current, rightLeaf.current].map((l) => l?.querySelector("[data-shade]")), { opacity: 0.7, duration: 1.8 * k, ease: "power2.in" }, 0.3)
      .to(leftLeaf.current, { rotateY: 78, duration: 2.1 * k, ease: "power3.inOut" }, 0.3)
      .to(rightLeaf.current, { rotateY: -78, duration: 2.1 * k, ease: "power3.inOut" }, 0.3)
      .to(stage.current, { scale: zoom, duration: 2.9 * k, ease: "power2.in" }, 0.9 * k)
      .to(root.current, { opacity: 0, duration: 0.9 * k, ease: "power2.inOut" }, 2.75 * k)
      .call(onReveal, [], 3.15 * k);
  };

  return (
    <div
      ref={root}
      role="button"
      tabIndex={opening ? -1 : 0}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
      className={`fixed inset-0 z-[80] touch-none overflow-hidden bg-[#1e0b11] outline-none ${opening ? "pointer-events-none" : "cursor-pointer"}`}
      onPointerMove={handleMove}
      aria-label="Open invitation doors"
    >
      {/* blurred filler tinted gently wine so wide screens look cohesive */}
      <Image src={images.portalDoor} alt="" fill sizes="100vw" unoptimized className="scale-125 object-cover opacity-50 blur-2xl brightness-[0.42] saturate-75" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-[#2b0d16]/35" aria-hidden />

      <motion.div className="absolute inset-0" style={{ rotateX, rotateY, transformPerspective: 1600 }}>
        <div
          ref={stage}
          className="absolute top-0"
          style={{ left: "50%", height: "100dvh", width: "calc(100dvh * 9 / 16)", marginLeft: "calc(100dvh * -9 / 32)", perspective: 1200, maskImage: "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)", transformOrigin: "50% 52%", willChange: "transform" }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <motion.div className="absolute inset-0 scale-[1.08]" style={{ x: gardenX, y: gardenY }}>
              <Image src={images.portalGarden} alt="" fill sizes="(max-width: 768px) 100vw, 480px" unoptimized priority className="object-cover" />
            </motion.div>
          </div>
          <div
            ref={glow}
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen"
            style={{ background: "radial-gradient(ellipse 40% 34% at 50% 50%, rgba(255,232,170,0.85), rgba(255,214,130,0) 70%)" }}
          />
          <motion.div className="absolute inset-0" style={{ x: frameX }}>
            <Image src={images.portalFrame} alt="" fill sizes="(max-width: 768px) 100vw, 480px" unoptimized priority className="object-cover" />
          </motion.div>
          {[
            { ref: leftLeaf, clip: leftLeafClip, origin: `${leftHinge} 50%` },
            { ref: rightLeaf, clip: rightLeafClip, origin: `${rightHinge} 50%` },
          ].map((leaf, i) => (
            <div
              key={i}
              ref={leaf.ref}
              className="absolute inset-0"
              style={{ clipPath: leaf.clip, transformOrigin: leaf.origin, backfaceVisibility: "hidden", willChange: "transform" }}
            >
              <Image src={images.portalDoor} alt="" fill sizes="(max-width: 768px) 100vw, 480px" unoptimized priority className="object-cover" />
              <div data-shade className="absolute inset-0 bg-black opacity-0" />
            </div>
          ))}
        </div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-black/75 via-black/32 to-transparent" />

      {/* Subtle breathing golden seam glow inviting guests to touch/open the doors */}
      {!opening && (
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[22%] h-[62%] w-10 -translate-x-1/2 mix-blend-screen [animation:seam-glow_3s_ease-in-out_infinite]"
          style={{ background: "radial-gradient(ellipse 38% 50% at 50% 50%, rgba(255,222,150,0.5), rgba(255,222,150,0) 75%)" }}
        />
      )}

      <div ref={ui} className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-[max(2.6rem,env(safe-area-inset-bottom))] text-center">
        <p className="eyebrow !text-gold-bright">{portal.eyebrow}</p>
        <div className="mt-2 font-script text-[2.9rem] leading-[1.05] text-cream [text-shadow:0_2px_18px_rgba(0,0,0,0.65)] sm:text-6xl">
          {couple.groom.first} <span className="text-gold-bright">&amp;</span> {couple.bride.first}
        </div>
      </div>
    </div>
  );
}
