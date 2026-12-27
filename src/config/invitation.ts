/**
 * Single source of truth for the invitation.
 * Swap copy, names, events, images, music, phone / WhatsApp links and feature flags here —
 * no component needs to be touched.
 */
import type { StaticImageData } from "next/image";

import floralsImg from "@/assets/images/hero-florals.webp";
import heroCoupleImg from "@/assets/images/hero-couple.webp";
import nightImg from "@/assets/images/night-sky.webp";
import paperImg from "@/assets/images/paper.webp";
import doorImg from "@/assets/images/portal-door.webp";
import frameImg from "@/assets/images/portal-frame.webp";
import gardenImg from "@/assets/images/portal-garden.webp";

export interface Person {
  first: string;
  full: string;
  /** Shown beneath the name, e.g. "Son of …" */
  parentage: string;
}

export interface Host {
  name: string;
  relation: string;
  /** International format, digits and leading "+" only */
  phone: string;
}

export interface EventInfo {
  id: string;
  title: string;
  /** Short tagline shown under the title */
  tagline: string;
  /** Local wall-clock start, with the venue's UTC offset */
  start: string;
  end: string;
  /** Optional refined note under the time range (e.g. arrival vs ceremony) */
  timeNote?: string;
  venueName: string;
  venueAddress: string;
  dressCode?: string;
  /** Optional minimal swatch chips, e.g. bride & groom attire colours */
  palette?: { label: string; color: string }[];
}

export interface ProgrammeItem {
  time: string;
  title: string;
  description: string;
  icon: "arrival" | "rings" | "dua" | "camera" | "dinner" | "farewell";
}

export interface InvitationConfig {
  features: {
    preloader: boolean;
    portal: boolean;
    audio: boolean;
    audioControl: boolean;
    petals: boolean;
    dust: boolean;
    smoothScroll: boolean;
    countdown: boolean;
    hadith: boolean;
    whatsappWishes: boolean;
  };
  meta: { title: string; description: string; siteName: string; url: string; ogImageAlt: string };
  couple: { groom: Person; bride: Person; monogram: string; hashtag: string };
  hero: {
    bismillah: string;
    hosts: string[];
    invitationPhrase: string;
    connector: string;
    dateLine?: string;
    scrollCue: string;
  };
  portal: { eyebrow: string; cta: string };
  ayah: { arabic: string; translation: string; reference: string; eyebrow: string };
  hadith: { eyebrow: string; arabic: string; translation: string; reference: string };
  events: { eyebrow: string; heading: string; items: EventInfo[] };
  programme: { eyebrow: string; heading: string; items: ProgrammeItem[] };
  countdown: { eyebrow: string; heading: string; target: string; labels: [string, string, string, string]; arrivedText: string };
  venue: {
    eyebrow: string;
    heading: string;
    /** Event used for the map + calendar actions */
    eventId: string;
    /** Direct Google Maps share URL (falls back to mapsQuery if omitted) */
    mapsUrl?: string;
    mapsQuery: string;
    mapsLabel: string;
    calendarLabel: string;
    calendarDetails: string;
    timeZone: string;
  };
  closing: {
    dua: { eyebrow: string; arabic: string; translation: string; reference: string };
    contact: { eyebrow: string; heading: string; body: string; hosts: Host[] };
    wishes: {
      eyebrow: string;
      heading: string;
      body: string;
      /** WhatsApp number that receives wishes / RSVPs (digits only, with country code) */
      whatsappNumber: string;
      namePlaceholder: string;
      messagePlaceholder: string;
      quickWishes: string[];
      rsvpOptions: { value: string; label: string }[];
      submitLabel: string;
    };
    footerNote: string;
  };
  images: {
    paper: StaticImageData;
    florals: StaticImageData;
    heroCouple?: StaticImageData;
    night: StaticImageData;
    portalDoor: StaticImageData;
    portalFrame: StaticImageData;
    portalGarden: StaticImageData;
  };
  audio: { src: string; volume: number; fadeSeconds: number; labelOn: string; labelOff: string };
}

export const invitation: InvitationConfig = {
  features: {
    preloader: true,
    portal: true,
    audio: true,
    audioControl: false, // Floating Nasheed pill hidden per request; audio still starts on door tap
    petals: true, // Falling deep-wine rose petals
    dust: true,
    smoothScroll: true,
    countdown: true,
    hadith: true,
    whatsappWishes: true,
  },

  meta: {
    title: "Bisal & Zamran · Barat Invitation",
    description:
      "Friday, 29 January 2027 · 7:00 PM | Bukhara Royale, Islamabad Expressway, Islamabad. Mrs. Sardar Mazaz Ashraf cordially requests your presence and prayers.",
    siteName: "Bisal & Zamran",
    url: "https://zamran-bisal.vercel.app",
    ogImageAlt: "Barat Invitation for Bisal with Zamran — Friday, 29 January 2027 at Bukhara Royale, Islamabad",
  },

  couple: {
    groom: {
      first: "Zamran",
      full: "Zamran Nazir Khan",
      parentage: "Son of Mrs. & Late Sardar Nazir Khan",
    },
    bride: {
      first: "Bisal",
      full: "Bisal Mazaz",
      parentage: "Daughter of Mrs. Sardar Mazaz Ashraf & the Late Sardar Mazaz Ashraf",
    },
    monogram: "Z&B",
    hashtag: "#ZamranWedsBisal",
  },

  hero: {
    bismillah: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    hosts: ["Mrs. Sardar Mazaz Ashraf"],
    invitationPhrase: "cordially requests the honour of your presence and prayers at the Barat of her daughter",
    connector: "with",
    scrollCue: "Scroll",
  },

  portal: { eyebrow: "The Barat of", cta: "Tap to open" },

  ayah: {
    eyebrow: "Surah Ar-Rum",
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    translation:
      "And among His signs is that He created for you mates from among yourselves, that you may find tranquillity in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.",
    reference: "Qur’an 30:21",
  },

  hadith: {
    eyebrow: "Prophetic Tradition",
    arabic: "لَمْ نَرَ لِلْمُتَحَابَّيْنِ مِثْلَ النِّكَاحِ",
    translation: "There is nothing like marriage for two who love one another.",
    reference: "Sunan Ibn Majah 1847 · Graded Hasan",
  },

  events: {
    eyebrow: "Join us",
    heading: "The Barat",
    items: [
      {
        id: "barat",
        title: "Barat Ceremony",
        tagline: "An evening of grace, gratitude & union",
        start: "2027-01-29T19:00:00+05:00",
        end: "2027-01-29T22:30:00+05:00",
        timeNote: "Barat arrival at 7:00 PM · Dinner at 8:45 PM · Rukhsati at 10:00 PM",
        venueName: "Bukhara Royale",
        venueAddress: "Main Islamabad Expressway, near Gulberg Greens, Islamabad",
      },
    ],
  },

  programme: {
    eyebrow: "The evening",
    heading: "Order of Events",
    items: [
      { time: "6:30 PM", title: "Arrival of Guests", description: "Family and loved ones gather in warm hospitality at Bukhara Royale.", icon: "arrival" },
      { time: "7:00 PM", title: "Barat Arrival", description: "Welcoming the groom and his family with grace, prayers, and warmth.", icon: "rings" },
      { time: "7:30 PM", title: "Dua & Blessings", description: "A heartfelt prayer for harmony, barakah, and lifelong companionship.", icon: "dua" },
      { time: "8:15 PM", title: "Family Portraits", description: "Quietly captured keepsakes with family and cherished elders.", icon: "camera" },
      { time: "8:45 PM", title: "Dinner", description: "An evening feast shared together in gratitude and joy.", icon: "dinner" },
      { time: "10:00 PM", title: "Rukhsati", description: "A tender farewell as the bride is sent forth with prayers and blessings.", icon: "farewell" },
    ],
  },

  countdown: {
    eyebrow: "Until the Barat",
    heading: "The Countdown",
    target: "2027-01-29T19:00:00+05:00",
    labels: ["Days", "Hours", "Minutes", "Seconds"],
    arrivedText: "Alhamdulillah — the evening is here.",
  },

  venue: {
    eyebrow: "Find us",
    heading: "Venue & Calendar",
    eventId: "barat",
    mapsUrl: "https://share.google/AQkMLIEt05ispFipY",
    mapsQuery: "Bukhara Royale, Islamabad Expressway, Islamabad",
    mapsLabel: "Open in Google Maps",
    calendarLabel: "Add to Calendar",
    calendarDetails: "Barat of Zamran Nazir Khan & Bisal Mazaz at Bukhara Royale, Islamabad Expressway, Islamabad. Barat arrival at 7:00 PM, dinner at 8:45 PM, rukhsati at 10:00 PM.",
    timeZone: "Asia/Karachi",
  },

  closing: {
    dua: {
      eyebrow: "Sunnah dua for the newlyweds",
      arabic: "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      translation: "May Allah bless you, shower His blessings upon you, and unite you both in goodness.",
      reference: "Sunan Abi Dawud 2130 · Tirmidhi 1091",
    },
    contact: {
      eyebrow: "Looking forward",
      heading: "With warmth & duas",
      body: "Your presence and prayers mean the world to our families. For directions or assistance on the evening, please reach out.",
      hosts: [
        // Replace placeholder number below with the real contact number
        { name: "Mrs. Sardar Mazaz Ashraf", relation: "Host · Bride’s Family", phone: "+923000000001" },
      ],
    },
    wishes: {
      eyebrow: "Wishes & prayers",
      heading: "Send Your Duas",
      body: "Share a heartfelt prayer for Zamran & Bisal — it opens straight in WhatsApp.",
      // Replace with the family WhatsApp number (country code + digits, no + or spaces)
      whatsappNumber: "923000000001",
      namePlaceholder: "Your name",
      messagePlaceholder: "Write a prayer or wish for Zamran & Bisal…",
      quickWishes: ["Barakallahu lakuma", "May Allah unite you in goodness", "Mabrook! Wishing you a lifetime of barakah"],
      rsvpOptions: [{ value: "Sending duas for Zamran & Bisal.", label: "Sending duas" }],
      submitLabel: "Send on WhatsApp",
    },
    footerNote: "Remember us in your prayers",
  },

  images: {
    paper: paperImg,
    florals: floralsImg,
    heroCouple: heroCoupleImg,
    night: nightImg,
    portalDoor: doorImg,
    portalFrame: frameImg,
    portalGarden: gardenImg,
  },

  // Replace public/audio/nasheed-ambient.mp3 with any preferred nasheed MP3 anytime
  audio: {
    src: "/audio/nasheed-ambient.mp3",
    volume: 0.45,
    fadeSeconds: 3,
    labelOn: "Nasheed",
    labelOff: "Muted",
  },
};

/* ───────────── helpers derived from config ───────────── */

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Reads wall-clock parts straight from the ISO string so the venue's date shows regardless of the viewer's timezone. */
export function describeEvent(iso: string) {
  const [datePart, timePart] = iso.split("T");
  const [y, m, d] = datePart.split("-").map(Number);
  const [hh, mm] = timePart.split(":").map(Number);
  const weekday = DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  const hour12 = hh % 12 === 0 ? 12 : hh % 12;
  return {
    weekday,
    weekdayShort: weekday.slice(0, 3),
    day: String(d).padStart(2, "0"),
    month: MONTHS[m - 1],
    monthShort: MONTHS[m - 1].slice(0, 3),
    year: String(y),
    time: `${hour12}:${String(mm).padStart(2, "0")} ${hh >= 12 ? "PM" : "AM"}`,
  };
}

export const getEvent = (id: string) => invitation.events.items.find((e) => e.id === id) ?? invitation.events.items[0];

const wallClock = (iso: string) => iso.slice(0, 19).replace(/[-:]/g, "");

export function googleCalendarUrl(event: EventInfo, details: string, timeZone: string) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.title} · ${invitation.meta.siteName}`,
    dates: `${wallClock(event.start)}/${wallClock(event.end)}`,
    ctz: timeZone,
    details,
    location: `${event.venueName}, ${event.venueAddress}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export const googleMapsUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
export const telUrl = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const whatsappUrl = (number: string, text: string) => `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
