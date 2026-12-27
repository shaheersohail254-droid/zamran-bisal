import type { SVGProps } from "react";

import type { ProgrammeItem } from "@/config/invitation";

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const paths: Record<ProgrammeItem["icon"], React.ReactNode> = {
  arrival: (
    <>
      <path d="M7 28V13a9 9 0 0 1 18 0v15" />
      <path d="M12 28V15a4 4 0 0 1 8 0v13" />
      <path d="M4 28h24" />
    </>
  ),
  rings: (
    <>
      <circle cx="12" cy="19" r="7" />
      <circle cx="20" cy="19" r="7" />
      <path d="m16 4 3 3-3 4-3-4z" />
    </>
  ),
  dua: (
    <>
      <path d="M20.5 6.5a10 10 0 1 0 5 15 8 8 0 0 1-5-15z" />
      <path d="m24 6 .9 2.1L27 9l-2.1.9L24 12l-.9-2.1L21 9l2.1-.9z" />
    </>
  ),
  camera: (
    <>
      <path d="M4 11h5l2-3h10l2 3h5v15H4z" />
      <circle cx="16" cy="18" r="5" />
    </>
  ),
  dinner: (
    <>
      <circle cx="16" cy="17" r="8" />
      <circle cx="16" cy="17" r="4.5" />
      <path d="M3 5v8M6 5v8M3 9h3M4.5 13v14M29 5c-2.5 2-3 6-3 9h3v13" />
    </>
  ),
  farewell: (
    <>
      <path d="M16 27C8 21 4 17 4 12.5A6 6 0 0 1 16 10a6 6 0 0 1 12 2.5C28 17 24 21 16 27z" />
    </>
  ),
};

export function ProgrammeIcon({ name, ...props }: { name: ProgrammeItem["icon"] } & SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      {paths[name]}
    </svg>
  );
}

export function PinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M16 29s9-8.2 9-15a9 9 0 0 0-18 0c0 6.8 9 15 9 15z" />
      <circle cx="16" cy="14" r="3.4" />
    </svg>
  );
}

export function CalendarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="6" width="24" height="22" rx="3" />
      <path d="M4 13h24M10 3v6M22 3v6M16 18v6M13 21h6" />
    </svg>
  );
}

export function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M7 4h5l2 7-3 2a16 16 0 0 0 7 7l2-3 7 2v5a3 3 0 0 1-3 3A21 21 0 0 1 4 7a3 3 0 0 1 3-3z" />
    </svg>
  );
}

export function WhatsappIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M5 27l1.8-6A11.5 11.5 0 1 1 11 25.2z" />
      <path d="M12 11c0 5 4 9 9 9l1.5-2-3-1.5-1.2 1.2a6 6 0 0 1-3-3l1.2-1.2L16 11z" />
    </svg>
  );
}

/** Hairline ornament: gold rule with centred diamond */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 16" className={`mx-auto h-4 w-48 text-gold-bright ${className}`} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
      <path className="orn-line" d="M0 8h104M136 8h104" />
      <path className="orn-gem" d="M120 2l6 6-6 6-6-6z" fill="currentColor" />
    </svg>
  );
}
