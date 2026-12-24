import Reveal from "./Reveal";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
};

/**
 * Editorial section header: index number, uppercase eyebrow, serif display title,
 * optional lead paragraph.
 */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "dark",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <Reveal
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <p
        className={`eyebrow flex items-center gap-3 ${align === "center" ? "justify-center" : ""} ${
          dark ? "text-walnut" : "text-sand"
        }`}
      >
        <span aria-hidden="true" className={`font-serif-display text-base not-italic ${dark ? "text-terracotta" : "text-sand"}`}>
          {index}
        </span>
        <span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-walnut/40" : "bg-sand/40"}`} />
        {eyebrow}
      </p>
      <h2
        className={`font-serif-display mt-5 text-balance font-medium leading-[1.08] text-4xl sm:text-5xl lg:text-[3.4rem] ${
          dark ? "text-charcoal" : "text-ivory"
        }`}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={`mt-5 max-w-2xl text-[15px] leading-relaxed sm:text-base ${
            align === "center" ? "mx-auto" : ""
          } ${dark ? "text-charcoal-mist" : "text-ivory/80"}`}
        >
          {lead}
        </p>
      ) : null}
    </Reveal>
  );
}
