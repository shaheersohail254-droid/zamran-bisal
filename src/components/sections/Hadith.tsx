import { invitation } from "@/config/invitation";

import { Ornament } from "../icons";

/** Quiet, minimal prophetic tradition section with generous breathing room. */
export default function Hadith() {
  const { hadith } = invitation;

  return (
    <section className="relative py-16 sm:py-24">
      <div className="wrap">
        <div className="relative mx-auto max-w-[40rem] border-y border-gold/35 px-4 py-12 text-center sm:px-10 sm:py-16">
          <p data-reveal className="eyebrow">
            {hadith.eyebrow}
          </p>
          <p data-reveal className="arabic mt-6 text-[2rem] leading-[1.95] text-burgundy sm:text-[2.7rem]" lang="ar">
            {hadith.arabic}
          </p>
          <div data-reveal className="mt-5">
            <Ornament />
          </div>
          <p data-reveal className="italic-copy mx-auto mt-6 max-w-lg text-[1.35rem] leading-[1.55] sm:text-[1.6rem]">
            “{hadith.translation}”
          </p>
          <p data-reveal className="eyebrow mt-5 !text-[0.7rem] !tracking-[0.26em] !text-burgundy">
            {hadith.reference}
          </p>
        </div>
      </div>
    </section>
  );
}
