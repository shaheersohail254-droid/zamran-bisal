"use client";

import { useState } from "react";
import Image from "next/image";

import { invitation, telUrl, whatsappUrl } from "@/config/invitation";

import { Ornament, PhoneIcon, WhatsappIcon } from "../icons";
import SectionHeading from "../SectionHeading";
import TiltCard from "../TiltCard";

export default function Closing() {
  const { closing, couple, features, images } = invitation;
  const { dua, contact, wishes } = closing;

  const [name, setName] = useState("");
  const [message, setMessage] = useState(wishes.quickWishes[0] ?? "");
  const [rsvp, setRsvp] = useState(wishes.rsvpOptions[0]?.value ?? "");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [rsvp, message.trim(), name.trim() && `— ${name.trim()}`].filter(Boolean).join("\n\n");
    window.open(whatsappUrl(wishes.whatsappNumber, `${couple.hashtag}\n\n${text}`), "_blank", "noopener,noreferrer");
  };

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

      {/* Looking forward / hosts */}
      <section className="py-12 sm:py-16">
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

      {/* WhatsApp wishes / RSVP */}
      {features.whatsappWishes && (
        <section className="py-16 sm:py-24">
          <div className="wrap">
            <SectionHeading eyebrow={wishes.eyebrow} heading={wishes.heading} />
            <p data-reveal className="body-copy mx-auto mt-6 max-w-xl text-center">
              {wishes.body}
            </p>
            <div data-reveal className="mx-auto mt-10 max-w-2xl">
              <form onSubmit={send} className="stationery space-y-6 px-6 pb-9 pt-11 sm:px-10">
                {wishes.rsvpOptions.length > 1 && (
                  <fieldset>
                    <legend className="eyebrow mb-3 !text-burgundy">Will you join us?</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {wishes.rsvpOptions.map((o) => (
                        <label
                          key={o.value}
                          className={`flex cursor-pointer items-center justify-center rounded-full border-[1.5px] px-4 py-3 text-center font-sans text-[0.78rem] font-bold uppercase tracking-[0.14em] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-bright ${
                            rsvp === o.value ? "border-burgundy bg-burgundy text-cream" : "border-burgundy/60 bg-cream/80 text-burgundy hover:bg-burgundy/10"
                          }`}
                        >
                          <input type="radio" name="rsvp" value={o.value} checked={rsvp === o.value} onChange={() => setRsvp(o.value)} className="sr-only" />
                          {o.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                <div>
                  <label htmlFor="guest-name" className="eyebrow mb-2 block !text-burgundy">
                    Your name
                  </label>
                  <input id="guest-name" className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder={wishes.namePlaceholder} autoComplete="name" />
                </div>

                <div>
                  <label htmlFor="guest-message" className="eyebrow mb-2 block !text-burgundy">
                    Your wishes
                  </label>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {wishes.quickWishes.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setMessage(q)}
                        className="rounded-full border border-gold bg-cream/90 px-3.5 py-1.5 font-display text-[1.02rem] font-semibold italic text-burgundy transition-colors hover:bg-gold-bright/30"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                  <textarea id="guest-message" className="field min-h-32 resize-y" value={message} onChange={(e) => setMessage(e.target.value)} placeholder={wishes.messagePlaceholder} />
                </div>

                <button type="submit" className="btn btn-solid w-full">
                  <WhatsappIcon className="h-5 w-5" />
                  {wishes.submitLabel}
                </button>
              </form>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
