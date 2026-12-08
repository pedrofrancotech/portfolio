import { ArrowUpRight } from "lucide-react";
import { education, site } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Education() {
  const detailsLink = `mailto:${site.email}?subject=${encodeURIComponent(
    "Education details request",
  )}`;

  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="shell">
        <SectionHeading
          id="education-title"
          index="05"
          eyebrow={education.eyebrow}
          title={education.title}
          accent={education.titleAccent}
          intro={education.intro}
        />

        <div className="education-grid">
          {education.entries.map((entry, index) => (
            <Reveal
              key={entry.label}
              className="education-item"
              delay={index * 70}
            >
              <p className="education-label">{entry.label}</p>
              <h3 className="education-title">{entry.title}</h3>
              <p className="education-meta">{entry.meta}</p>
              <p className="education-body">{entry.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="education-foot" delay={120}>
          <p>
            Certifications are shared on request. Only verified credentials go on
            this page.
          </p>
          <a className="text-link" href={detailsLink}>
            Ask for the details
            <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </Reveal>

        {education.certifications.length > 0 ? (
          <div className="certifications">
            <p className="education-label">Certifications</p>
            <ul>
              {education.certifications.map((certification) => (
                <li key={certification.name}>
                  {certification.href ? (
                    <a
                      className="text-link"
                      href={certification.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {certification.name}
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <span>{certification.name}</span>
                  )}
                  <small>
                    {certification.issuer} · {certification.year}
                  </small>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
