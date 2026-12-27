import { describeEvent, invitation } from "@/config/invitation";

import SectionHeading from "../SectionHeading";
import TiltCard from "../TiltCard";

export default function Events() {
  const { events } = invitation;

  return (
    <section className="py-16 sm:py-24">
      <div className="wrap">
        <SectionHeading eyebrow={events.eyebrow} heading={events.heading} />
        <div className={`mt-12 grid gap-8 ${events.items.length === 1 ? "mx-auto max-w-xl" : "md:grid-cols-2 md:gap-10"}`}>
          {events.items.map((event) => {
            const d = describeEvent(event.start);
            return (
              <div key={event.id} data-reveal>
                <TiltCard className="stationery px-7 pb-10 pt-12 text-center sm:px-10 sm:pb-12 sm:pt-14">
                  <p className="eyebrow">{event.title}</p>
                  <p className="italic-copy mt-1 text-[1.15rem]">{event.tagline}</p>

                  <div className="my-7 flex flex-col items-center">
                    <p className="eyebrow !text-burgundy">{d.weekday}</p>
                    <p className="font-display text-[7.2rem] font-semibold leading-[0.95] text-burgundy">{d.day}</p>
                    <p className="font-display text-[1.7rem] font-semibold uppercase tracking-[0.3em] text-ink">
                      {d.month}
                      <span className="ml-3 tracking-[0.2em] text-gold">{d.year}</span>
                    </p>
                  </div>

                  <div className="mx-auto h-px w-20 bg-gold/60" />
                  <p className="body-copy mt-6 !text-[1.4rem] !text-burgundy">{event.venueName}</p>
                  <p className="mx-auto mt-1.5 max-w-[20rem] font-sans text-[0.94rem] font-semibold leading-snug text-ink/85">{event.venueAddress}</p>
                  {event.palette && event.palette.length > 0 && (
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                      {event.palette.map((item) => (
                        <span
                          key={item.label}
                          className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-cream/90 px-3.5 py-1.5 font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em] text-ink"
                        >
                          <span
                            aria-hidden
                            className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/15"
                            style={{ backgroundColor: item.color }}
                          />
                          {item.label}
                        </span>
                      ))}
                    </div>
                  )}
                  {event.dressCode && (
                    <p className="mx-auto mt-4 inline-block rounded-full border border-burgundy/25 bg-burgundy/[0.05] px-4 py-1.5 font-sans text-[0.7rem] font-bold uppercase tracking-[0.2em] text-burgundy">
                      {event.dressCode}
                    </p>
                  )}
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
