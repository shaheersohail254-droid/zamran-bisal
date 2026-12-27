import Image from "next/image";

import { describeEvent, getEvent, googleCalendarUrl, googleMapsUrl, invitation } from "@/config/invitation";

import { CalendarIcon, PinIcon } from "../icons";
import SectionHeading from "../SectionHeading";
import TiltCard from "../TiltCard";

export default function Venue() {
  const { venue, images } = invitation;
  const event = getEvent(venue.eventId);
  const d = describeEvent(event.start);

  return (
    <section className="py-16 sm:py-24">
      <div className="wrap">
        <SectionHeading eyebrow={venue.eyebrow} heading={venue.heading} />
        <div data-reveal className="mt-12">
          <TiltCard className="stationery overflow-hidden" intensity={3}>
            <div className="grid lg:grid-cols-[1fr_1.05fr]">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]">
                <Image
                  src={images.portalGarden}
                  alt="Sunlit garden courtyard with a fountain and roses"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  placeholder="blur"
                  unoptimized
                  className="object-cover [mask-image:linear-gradient(to_bottom,#000_62%,transparent)] lg:[mask-image:linear-gradient(to_right,#000_62%,transparent)]"
                />
                <span className="absolute bottom-0 left-1/2 z-10 grid h-16 w-16 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full border-2 border-gold bg-burgundy text-gold-bright shadow-lg lg:bottom-auto lg:left-auto lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-1/2">
                  <PinIcon className="h-8 w-8" />
                </span>
              </div>

              <div className="px-7 pb-10 pt-12 text-center lg:flex lg:flex-col lg:justify-center lg:px-12 lg:py-14 lg:text-left">
                <p className="eyebrow">{event.title}</p>
                <h3 className="mt-2 font-display text-[2.2rem] font-semibold leading-tight text-burgundy">{event.venueName}</h3>
                <p className="body-copy mt-2">{event.venueAddress}</p>
                <p className="italic-copy mt-4 text-[1.2rem]">
                  {d.weekday}, {d.day} {d.month} {d.year} · {d.time}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                  <a className="btn btn-solid !px-5 !text-[0.74rem]" href={venue.mapsUrl ?? googleMapsUrl(venue.mapsQuery)} target="_blank" rel="noopener noreferrer">
                    <PinIcon className="h-4 w-4 shrink-0" />
                    {venue.mapsLabel}
                  </a>
                  <a className="btn btn-line !px-5 !text-[0.74rem]" href={googleCalendarUrl(event, venue.calendarDetails, venue.timeZone)} target="_blank" rel="noopener noreferrer">
                    <CalendarIcon className="h-4 w-4 shrink-0" />
                    {venue.calendarLabel}
                  </a>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
