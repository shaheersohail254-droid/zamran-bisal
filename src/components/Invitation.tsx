"use client";

import { useCallback, useRef, useState } from "react";
import { MotionConfig } from "motion/react";

import { invitation } from "@/config/invitation";
import { useAmbientAudio } from "@/hooks/useAmbientAudio";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

import Atmosphere from "./Atmosphere";
import AudioPill from "./AudioPill";
import Portal from "./Portal";
import Preloader from "./Preloader";
import SmoothScroll from "./SmoothScroll";
import Ayah from "./sections/Ayah";
import Closing from "./sections/Closing";
import Countdown from "./sections/Countdown";
import Events from "./sections/Events";
import Footer from "./sections/Footer";
import Hadith from "./sections/Hadith";
import Hero from "./sections/Hero";
import Programme from "./sections/Programme";
import Venue from "./sections/Venue";

type Phase = "loading" | "portal" | "opening" | "entered";

export default function Invitation() {
  const { features, images } = invitation;
  const initial: Phase = features.preloader ? "loading" : features.portal ? "portal" : "entered";
  const [phase, setPhase] = useState<Phase>(initial);
  const [portalMounted, setPortalMounted] = useState(features.portal);
  const main = useRef<HTMLElement>(null);
  const audio = useAmbientAudio();

  const entered = phase === "entered";

  const handlePreloaded = useCallback(() => setPhase((p) => (p === "loading" ? (features.portal ? "portal" : "entered") : p)), [features.portal]);
  const handleOpen = useCallback(() => {
    setPhase("opening");
    audio.start();
  }, [audio]);
  const handleReveal = useCallback(() => setPhase("entered"), []);
  const handlePortalDone = useCallback(() => setPortalMounted(false), []);

  useGSAP(
    () => {
      if (!entered) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      gsap.set(items, { opacity: 0, y: 34 });
      const reveal = (batch: Element[]) => {
        const passed = batch.filter((el) => el.getBoundingClientRect().bottom < 0);
        const visible = batch.filter((el) => el.getBoundingClientRect().bottom >= 0);
        if (passed.length) gsap.set(passed, { opacity: 1, y: 0, overwrite: true });
        if (visible.length) {
          gsap.to(visible, {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: "power3.out",
            stagger: { amount: Math.min(visible.length * 0.07, 0.32) },
            overwrite: true,
          });
        }
      };
      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: reveal,
        onEnterBack: reveal,
        onLeave: reveal,
      });
      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      window.addEventListener("load", refresh);
      return () => window.removeEventListener("load", refresh);
    },
    { scope: main, dependencies: [entered] },
  );

  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden className="fixed inset-0 -z-10 bg-ivory" />
      <div
        aria-hidden
        className="fixed inset-0 -z-10 bg-cover bg-center opacity-45"
        style={{ backgroundImage: `url(${images.paper.src})` }}
      />
      <SmoothScroll enabled={features.smoothScroll} locked={!entered} />

      <main ref={main} className="relative">
        <Hero entered={entered} />
        <Ayah />
        <Events />
        {features.hadith && <Hadith />}
        <Programme />
        {features.countdown && <Countdown />}
        <Venue />
        <Closing />
        <Footer />
      </main>

      <Atmosphere active={entered} petals={features.petals} dust={features.dust} />
      {features.audio && features.audioControl && <AudioPill visible={entered} playing={audio.playing} onToggle={audio.toggle} />}

      {features.portal && portalMounted && <Portal ready={phase !== "loading"} onOpen={handleOpen} onReveal={handleReveal} onDone={handlePortalDone} />}
      {features.preloader && phase === "loading" && <Preloader onDone={handlePreloaded} />}
    </MotionConfig>
  );
}
