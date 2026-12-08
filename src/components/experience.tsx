import { ArrowUpRight } from "lucide-react";
import { experience, site } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Experience() {
  const cvLink = `mailto:${site.email}?subject=${encodeURIComponent(
    "CV request — Pedro Franco",
  )}`;

  return (
    <section
      id="experience"
      className="section section--dark"
      aria-labelledby="experience-title"
    >
      <div className="shell">
        <SectionHeading
          id="experience-title"
          index="04"
          eyebrow={experience.eyebrow}
          title={experience.title}
          accent={experience.titleAccent}
          intro={experience.intro}
        />

        <div className="experience-grid">
          <Reveal className="experience-aside">
            <p className="experience-intro">
              The through-line: read closely, ask better questions, leave the
              next person with something useful.
            </p>
            <p className="experience-aside-note">
              <span>{experience.note}</span>
              <a className="experience-request" href={cvLink}>
                Request the full CV
                <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </p>
          </Reveal>

          <ol className="experience-timeline">
            {experience.items.map((item, index) => (
              <li className="experience-item" key={item.role}>
                <Reveal delay={index * 100}>
                  <div className="experience-meta">
                    <span className="experience-kind">{item.kind}</span>
                    <span>{item.period}</span>
                  </div>
                  <h3 className="experience-role">{item.role}</h3>
                  <p className="experience-context">{item.context}</p>
                  <p className="experience-summary">{item.summary}</p>

                  <ul className="experience-bullets">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="experience-stack" role="group" aria-label="Areas">
                    {item.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
