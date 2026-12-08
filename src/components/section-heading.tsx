import { Reveal } from "@/components/reveal";

type SectionHeadingProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro?: string;
  className?: string;
};

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  accent,
  intro,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={["section-heading", className].filter(Boolean).join(" ")}>
      <div className="section-kicker">
        <span className="section-index">{index}</span>
        <span>{eyebrow}</span>
      </div>
      <div className="section-heading-grid">
        <h2 className="section-title" id={id}>
          {title} <em>{accent}</em>
        </h2>
        {intro ? <p className="section-intro">{intro}</p> : null}
      </div>
    </Reveal>
  );
}
