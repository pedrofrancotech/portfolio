import {
  ArrowDown,
  ArrowDownRight,
  Mail,
} from "lucide-react";
import { GitHubMark, LinkedInMark } from "@/components/brand-icons";
import { hero, site } from "@/content/profile";
import { EvalDesk } from "@/components/eval-desk";
import { Marquee } from "@/components/marquee";

const EMPHASIS = "actually useful";

function Lede() {
  const index = hero.intro.indexOf(EMPHASIS);

  if (index < 0) return <>{hero.intro}</>;

  return (
    <>
      {hero.intro.slice(0, index)}
      <em>{EMPHASIS}</em>
      {hero.intro.slice(index + EMPHASIS.length)}
    </>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-gridlines" aria-hidden="true" />

      <div className="shell">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="hero-topline">
              <p className="eyebrow">{hero.eyebrow}</p>
              <p className="hero-availability">
                <span className="hero-location-mark" aria-hidden="true">+</span>
                {site.location.short} · UTC−3
              </p>
            </div>

            <h1 className="hero-name" id="hero-title" aria-label={site.name}>
              <span className="hero-name-first" aria-hidden="true">
                {site.firstName}
              </span>
              <span className="hero-name-last" aria-hidden="true">
                {site.lastName}
                <span className="hero-name-mark">✳</span>
              </span>
            </h1>

            <div className="hero-role-row" role="group" aria-label="Role and focus">
              <span>Software engineer</span>
              <span className="hero-role-sep" aria-hidden="true">
                ✳
              </span>
              <span>AI evaluation</span>
              <span className="hero-role-sep" aria-hidden="true">
                ✳
              </span>
              <span>Python &amp; APIs</span>
              <span className="hero-role-sep" aria-hidden="true">
                ✳
              </span>
              <span>4 years in support</span>
            </div>

            <p className="hero-lede">
              <Lede />
            </p>
            <p className="hero-support">{hero.supporting}</p>

            <div className="hero-actions">
              <a className="btn btn--primary" href={hero.primaryCta.href}>
                {hero.primaryCta.label}
                <span className="btn-icon">
                  <ArrowDownRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </span>
              </a>
              <a className="btn btn--ghost" href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
                <span className="btn-icon">
                  <ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
                </span>
              </a>

              <div className="hero-socials">
                <span className="hero-socials-label">Elsewhere</span>
                <a
                  className="social-icon"
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pedro Franco on GitHub"
                >
                  <GitHubMark size={15} />
                </a>
                <a
                  className="social-icon"
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pedro Franco on LinkedIn"
                >
                  <LinkedInMark size={14} />
                </a>
                <a
                  className="social-icon"
                  href={`mailto:${site.email}`}
                  aria-label={`Email ${site.name}`}
                >
                  <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <p className="hero-visual-caption">
              A working rubric — try the checks <span aria-hidden="true">↘</span>
            </p>
            <div className="hero-sun" aria-hidden="true" />
            <EvalDesk />
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}
