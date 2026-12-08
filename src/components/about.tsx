import { about, site } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeading
          id="about-title"
          index="02"
          eyebrow={about.eyebrow}
          title={about.title}
          accent={about.titleAccent}
        />

        <div className="about-grid">
          <Reveal className="about-copy">
            <p className="about-lead">{about.lead}</p>

            <div className="about-summary">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <figure className="about-quote">
              <blockquote>{about.quote}</blockquote>
              <figcaption>{about.quoteCaption}</figcaption>
            </figure>
          </Reveal>

          <Reveal delay={120}>
            <aside className="fact-card" aria-label="Profile at a glance">
              <div className="fact-card-head">
                <span>Field notes / PF–26</span>
                <span>Londrina, BR</span>
              </div>

              <div className="fact-card-body">
                <p className="fact-coords">
                  {site.location.coordinates}
                  <br />
                  UTC−3 / remote-ready
                </p>

                <dl className="fact-list">
                  {about.facts.map((fact) => (
                    <div className="fact-row" key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="fact-card-foot">
                <div className="barcode" aria-hidden="true" />
                <span>PF / portfolio 2026</span>
              </div>
            </aside>
          </Reveal>
        </div>

        <div className="principles">
          {about.principles.map((principle, index) => (
            <Reveal
              key={principle.index}
              className="principle"
              delay={index * 70}
            >
              <span className="principle-index">{principle.index}</span>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
