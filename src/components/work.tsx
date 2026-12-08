import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GitHubMark } from "@/components/brand-icons";
import { projects } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Work() {
  return (
    <section id="work" className="section section--work" aria-labelledby="work-title">
      <div className="shell">
        <SectionHeading
          id="work-title"
          index="01"
          eyebrow={projects.eyebrow}
          title={projects.title}
          accent={projects.titleAccent}
          intro={projects.intro}
        />

        <div className="projects">
          {projects.items.map((project, index) => {
            const primaryLink = project.links[0];
            const external = primaryLink?.external;

            return (
              <article
                key={project.id}
                className={"project" + (index % 2 === 1 ? " project--reverse" : "")}
              >
                <Reveal className="project-copy">
                  <div className="project-meta">
                    <span className="project-number">{project.index}</span>
                    <span>{project.kicker}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  <ul className="project-features" aria-label="Selected features">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <div className="project-stack" role="group" aria-label="Technologies">
                    {project.stack.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.links.map((link) => (
                      <a
                        key={link.href + link.label}
                        className="text-link"
                        href={link.href}
                        {...(link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label.includes("GitHub") ? (
                          <GitHubMark size={13} />
                        ) : null}
                        {link.label}
                        <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </Reveal>

                <Reveal className="project-visual" delay={100}>
                  <a
                    className="project-link"
                    href={primaryLink?.href ?? "#contact"}
                    aria-label={
                      primaryLink
                        ? `${primaryLink.label} — ${project.title}`
                        : `Contact Pedro about ${project.title}`
                    }
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <div className="browser-shell">
                      <div className="browser-bar" aria-hidden="true">
                        <span className="browser-dots">
                          <span />
                          <span />
                          <span />
                        </span>
                        <span className="browser-project-label">{project.kicker}</span>
                        <ArrowUpRight size={11} strokeWidth={1.5} />
                      </div>
                      <div className="project-image">
                        <Image
                          src={project.image.src}
                          alt={project.image.alt}
                          width={project.image.width}
                          height={project.image.height}
                          sizes="(min-width: 1000px) 58vw, (min-width: 700px) 90vw, 100vw"
                        />
                      </div>
                    </div>
                    <span className="project-stamp" aria-hidden="true">
                      {project.index}
                    </span>
                  </a>
                </Reveal>
              </article>
            );
          })}
        </div>

        <Reveal delay={80}>
          <aside className="next-slot" aria-label="Work availability">
            <div className="next-slot-copy">
              <span className="next-slot-label">{projects.cta.label}</span>
              <h3 className="next-slot-title">
                {projects.cta.title} <em>{projects.cta.titleAccent}</em>
              </h3>
              <p className="next-slot-body">{projects.cta.body}</p>
            </div>
            <a className="btn btn--light next-slot-cta" href={projects.cta.link.href}>
              {projects.cta.link.label}
              <span className="btn-icon">
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </a>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
