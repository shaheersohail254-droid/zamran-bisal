"use client";

import { AnimatePresence, motion } from "motion/react";

import { invitation } from "@/config/invitation";

/** Floating mute / play pill. */
export default function AudioPill({ visible, playing, onToggle }: { visible: boolean; playing: boolean; onToggle: () => void }) {
  const { labelOn, labelOff } = invitation.audio;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={onToggle}
          aria-pressed={playing}
          aria-label={playing ? "Mute nasheed" : "Play nasheed"}
          initial={{ opacity: 0, y: -16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ type: "spring", stiffness: 180, damping: 18, delay: 0.4 }}
          whileTap={{ scale: 0.94 }}
          whileHover={{ y: -2 }}
          className="fixed right-3 top-3 z-50 flex items-center gap-2.5 rounded-full border border-gold/45 bg-cream/92 py-2 pl-3.5 pr-4 text-burgundy shadow-[0_8px_24px_-10px_rgba(55,18,28,0.45)] backdrop-blur-md sm:right-7 sm:top-6 sm:gap-3 sm:py-2.5 sm:pl-4 sm:pr-5"
        >
          <span className="flex h-3.5 items-end gap-[2.5px] sm:h-4 sm:gap-[3px]" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="eq-bar block w-[2.5px] origin-bottom rounded-full bg-burgundy sm:w-[3px]"
                style={{
                  height: "100%",
                  transform: playing ? undefined : "scaleY(0.3)",
                  animation: playing ? `eq ${0.9 + i * 0.17}s ease-in-out ${i * 0.11}s infinite` : "none",
                }}
              />
            ))}
          </span>
          <span className="text-[0.64rem] font-bold uppercase tracking-[0.2em] sm:text-[0.7rem] sm:tracking-[0.22em]">
            {playing ? labelOn : labelOff}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
