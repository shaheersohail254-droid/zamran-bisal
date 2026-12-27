import { Ornament } from "./icons";

interface Props {
  eyebrow: string;
  heading: string;
  dark?: boolean;
  className?: string;
}

export default function SectionHeading({ eyebrow, heading, dark = false, className = "" }: Props) {
  return (
    <header className={`text-center ${dark ? "on-dark" : ""} ${className}`}>
      <p data-reveal className="eyebrow">
        {eyebrow}
      </p>
      <h2 data-reveal className={`heading mt-3 ${dark ? "!text-cream" : ""}`}>
        {heading}
      </h2>
      <div data-reveal className="mt-4">
        <Ornament />
      </div>
    </header>
  );
}
