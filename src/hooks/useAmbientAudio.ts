"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { invitation } from "@/config/invitation";
import { gsap } from "@/lib/gsap";

/** Background music with fade in/out. `start` must be called from a user gesture (the portal tap). */
export function useAmbientAudio() {
  const { src, volume, fadeSeconds } = invitation.audio;
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const fadeTo = useCallback(
    (el: HTMLAudioElement, to: number, seconds: number, onComplete?: () => void) => {
      gsap.killTweensOf(el);
      gsap.to(el, { volume: to, duration: seconds, ease: "sine.inOut", onComplete });
    },
    [],
  );

  const start = useCallback(() => {
    if (!invitation.features.audio) return;
    const el = audio.current ?? new Audio(src);
    audio.current = el;
    el.loop = true;
    el.volume = 0;
    el.play()
      .then(() => {
        setPlaying(true);
        fadeTo(el, volume, fadeSeconds);
      })
      .catch(() => setPlaying(false));
  }, [fadeSeconds, fadeTo, src, volume]);

  const toggle = useCallback(() => {
    const el = audio.current;
    if (!el) return start();
    if (playing) {
      setPlaying(false);
      fadeTo(el, 0, 0.6, () => el.pause());
    } else {
      el.play().then(() => {
        setPlaying(true);
        fadeTo(el, volume, 1.2);
      });
    }
  }, [fadeTo, playing, start, volume]);

  // silence when the tab is hidden, resume on return
  useEffect(() => {
    const onVisibility = () => {
      const el = audio.current;
      if (!el || !playing) return;
      if (document.hidden) el.pause();
      else el.play().catch(() => undefined);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [playing]);

  useEffect(
    () => () => {
      const el = audio.current;
      if (el) {
        gsap.killTweensOf(el);
        el.pause();
      }
    },
    [],
  );

  return { playing, start, toggle };
}
