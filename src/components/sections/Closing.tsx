import Image from "next/image";

import { invitation, telUrl } from "@/config/invitation";

import { Ornament, PhoneIcon } from "../icons";
import SectionHeading from "../SectionHeading";
import TiltCard from "../TiltCard";

export default function Closing() {
  const { closing, images } = invitation;
  const { dua, contact } = closing;

  return (
    <>
      {/* Bouquet heirloom accent + Sunnah dua */}
      <section className="py-16 sm:py-24">
        <div className="wrap max-w-3xl text-center">
          <div data-reveal className="relative mx-auto mb-10 aspect-square w-[min(70vw,20rem)] mix-blend-multiply sm:mb-12 sm:w-[22rem]">
            <Image
              src={images.florals}
              alt="Ivory garden roses, jasmine and a brass Moroccan lantern"
              fill
              sizes="(max-width: 640px) 70vw, 352px"
              placeholder="blur"
              unoptimized
              className="object-contain [mask-image:radial-gradient(closest-side,#000_56%,transparent_100%)]"
            />
          </div>
          <p data-reveal className="eyebrow">
            {dua.eyebrow}
          </p>
          <p data-reveal className="arabic mt-5 text-[2.1rem] sm:text-5xl" lang="ar">
            {dua.arabic}
          </p>
          <div data-reveal className="mt-3">
            <Ornament />
          </div>
          <p data-reveal className="italic-copy mx-auto mt-6 max-w-xl text-[1.35rem] sm:text-[1.6rem]">
            “{dua.translation}”
          </p>
          <p data-reveal className="eyebrow mt-5 !text-burgundy">
            {dua.reference}
          </p>
        </div>
      </section>

      {/* Looking forward / RSVP */}
      <section className="pb-16 pt-12 sm:pb-24 sm:pt-16">
        <div className="wrap">
          <SectionHeading eyebrow={contact.eyebrow} heading={contact.heading} />
          <p data-reveal className="body-copy mx-auto mt-6 max-w-xl text-center">
            {contact.body}
          </p>
          <div className={`mx-auto mt-10 grid gap-6 ${contact.hosts.length === 1 ? "max-w-md" : "max-w-3xl sm:grid-cols-2"}`}>
            {contact.hosts.map((host) => (
              <div key={host.name} data-reveal>
                <TiltCard className={`stationery flex flex-col items-center px-6 text-center ${host.phone ? "justify-between pb-8 pt-9" : "justify-center py-9"}`} intensity={5}>
                  <div>
                    <p className="eyebrow">{host.relation}</p>
                    <p className={`mx-auto mt-2 text-balance font-display text-[1.55rem] font-semibold leading-snug text-burgundy sm:text-[1.68rem] ${contact.hosts.length === 1 ? "" : "max-w-[16rem]"}`}>
                      {host.name}
                    </p>
                  </div>
                  {host.phone && (
                    <a className="btn btn-line mt-5 !tracking-[0.1em]" href={telUrl(host.phone)}>
                      <PhoneIcon className="h-5 w-5" />
                      {host.phone}
                    </a>
                  )}
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
