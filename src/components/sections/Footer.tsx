import { invitation } from "@/config/invitation";

import { Ornament } from "../icons";

export default function Footer() {
  const { couple, closing } = invitation;
  const [g, b] = [couple.groom.first[0], couple.bride.first[0]];

  return (
    <footer className="px-6 pb-14 pt-20 text-center">
      <div className="mx-auto grid h-28 w-28 place-items-center rounded-full border-[1.5px] border-gold">
        <div className="grid h-[5.6rem] w-[5.6rem] place-items-center rounded-full border border-gold-bright/80 font-script text-[2.25rem] leading-none text-burgundy">
          <span>
            {g}
            <span className="mx-0.5 text-[1.55rem] text-gold">&amp;</span>
            {b}
          </span>
        </div>
      </div>
      <p className="mt-6 font-display text-[1.7rem] font-semibold tracking-wide text-burgundy">{couple.hashtag}</p>
      <Ornament className="mt-4" />
      <p className="eyebrow mt-5 !text-ink/80">{closing.footerNote}</p>
    </footer>
  );
}
