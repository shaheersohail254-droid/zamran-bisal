"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

import { invitation } from "@/config/invitation";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

import { Ornament } from "../icons";

export default function Hero({ entered }: { entered: boolean }) {
  const root = useRef<HTMLElement>(null);
  const { hero, couple, images } = invitation;
  const hasPortrait = Boolean(images.heroCouple);

  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] });
  const spring = { stiffness: 80, damping: 20, mass: 0.6 };
  const portraitY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -70]), spring);
  const portraitScale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 1.05]), spring);

  useGSAP(
    () => {
      if (!entered) {
        gsap.set(".hi", { opacity: 0 });
        if (hasPortrait) gsap.set(".hero-portrait", { opacity: 0 });
        return;
      }
      const names = SplitText.create(".hero-name", { type: "chars" });
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (hasPortrait) {
        tl.fromTo(".hero-portrait", { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 2.2, ease: "power2.out" }, 0);
      }
      tl.fromTo(".hi-bism", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1.2 }, 0.15)
        .fromTo(".hi-host", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, 0.5)
        .fromTo(names.chars, { opacity: 0, yPercent: 60, rotateX: -50, filter: "blur(8px)" }, { opacity: 1, yPercent: 0, rotateX: 0, filter: "blur(0px)", duration: 1.3, stagger: 0.06 }, 0.9)
        .fromTo(".hi-amp", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 1.1, ease: "back.out(2)" }, 1.4)
        .fromTo(".hero-orn .orn-line", { drawSVG: "50% 50%" }, { drawSVG: "0% 100%", duration: 1.2, ease: "power2.inOut" }, 1.9);
      if (hero.dateLine) {
        tl.fromTo(".hi-date", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1 }, 2.1);
      }
      tl.fromTo(".hi-cue", { opacity: 0 }, { opacity: 1, duration: 1.2 }, 2.4)
        .set(".hi", { clearProps: "transform,filter" }, ">");
      return () => names.revert();
    },
    { scope: root, dependencies: [entered, hasPortrait, hero.dateLine] },
  );

  return (
    <section ref={root} className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-14 lg:pb-24 lg:pt-10">
      <div className={`wrap grid items-center gap-6 ${hasPortrait ? "lg:grid-cols-[1.05fr_0.95fr] lg:gap-8" : "max-w-2xl"}`}>
        <div className="relative z-10 text-center">
          <p className="hi hi-bism arabic text-[2rem] leading-[1.9] !text-gold sm:text-4xl" lang="ar">
            {hero.bismillah}
          </p>

          <div className="mt-4 space-y-0.5">
            {hero.hosts.map((host, i) => (
              <p key={host} className="hi hi-host italic-copy text-[1.32rem] leading-snug sm:text-[1.52rem]">
                {host}
                {i < hero.hosts.length - 1 && <span className="mx-2 not-italic text-gold">&amp;</span>}
              </p>
            ))}
          </div>
          <p className="hi hi-host body-copy mx-auto mt-3 max-w-md !text-[1.08rem] sm:!text-[1.18rem]">{hero.invitationPhrase}</p>

          <h1 className="mt-5 [perspective:800px]" aria-label={`${couple.bride.full} with ${couple.groom.full}`}>
            <span className="hero-name block font-script text-[5rem] leading-[0.88] text-burgundy sm:text-[6.5rem]">{couple.bride.first}</span>
            <span className="hi hi-amp my-2.5 block font-script text-[2.8rem] leading-none text-gold sm:text-[3.3rem]">{hero.connector}</span>
            <span className="hero-name block font-script text-[5rem] leading-[0.88] text-burgundy sm:text-[6.5rem]">{couple.groom.first}</span>
            <span className="hi hi-host mt-1.5 block text-balance italic-copy text-[1.04rem] leading-snug text-ink/85 sm:text-[1.12rem]">
              {couple.groom.parentage}
            </span>
          </h1>

          <div className="hi hero-orn mt-6">
            <Ornament className="!text-gold" />
          </div>
          {hero.dateLine && <p className="hi hi-date eyebrow mt-4 !text-[0.85rem] !text-burgundy">{hero.dateLine}</p>}
        </div>

        {images.heroCouple && (
          <motion.div
            className="relative mx-auto -mt-2 aspect-[3/4] w-[min(96vw,27rem)] mix-blend-multiply lg:mt-0 lg:w-full lg:max-w-[33rem]"
            style={{ y: portraitY, scale: portraitScale }}
          >
            <div className="hero-portrait absolute inset-0">
              <Image
                src={images.heroCouple}
                alt={`${couple.bride.first} in deep wine and ${couple.groom.first} in black under a red-rose Barat arch`}
                fill
                sizes="(max-width: 1024px) 96vw, 528px"
                placeholder="blur"
                priority
                unoptimized
                className="object-contain [mask-image:radial-gradient(ellipse_96%_98%_at_50%_50%,#000_80%,transparent_100%)]"
              />
            </div>
          </motion.div>
        )}
      </div>

      <div className="hi hi-cue absolute inset-x-0 bottom-7 flex flex-col items-center" aria-hidden>
        <span className="block h-11 w-px bg-burgundy/80 [animation:cue_2.2s_var(--ease-luxe)_infinite]" />
      </div>
    </section>
  );
}
