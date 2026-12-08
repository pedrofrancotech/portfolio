import { ArrowUpRight } from "lucide-react";
import { contact, site } from "@/content/profile";
import { CopyEmail } from "@/components/copy-email";
import { LocalTime } from "@/components/local-time";
import { Reveal } from "@/components/reveal";

function ContactSeal() {
  return (
    <svg
      className="contact-seal"
      viewBox="0 0 140 140"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <path
          id="contact-seal-path"
          d="M 70,70 m -53,0 a 53,53 0 1,1 106,0 a 53,53 0 1,1 -106,0"
        />
      </defs>
      <circle
        cx="70"
        cy="70"
        r="66"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
      />
      <g className="seal-rotor">
        <text>
          <textPath href="#contact-seal-path" startOffset="0">
            OPEN TO REMOTE WORK ✳ LONDRINA, BR ✳
          </textPath>
        </text>
      </g>
      <text
        className="contact-seal-center"
        x="70"
        y="70"
        textAnchor="middle"
        dominantBaseline="central"
      >
        PF
      </text>
    </svg>
  );
}

export function Contact() {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    contact.emailSubject,
  )}`;
  const socialLinks = contact.links.filter((link) => link.label !== "Email");

  return (
    <section
      id="contact"
      className="section section--lime section--contact"
      aria-labelledby="contact-title"
    >
      <div className="shell">
        <div className="contact-kicker">
          <span className="contact-kicker-index">06</span>
          <span>{contact.eyebrow}</span>
        </div>

        <div className="contact-grid">
          <Reveal className="contact-copy">
            <h2 className="contact-title" id="contact-title">
              {contact.title} <br />
              <em>{contact.titleAccent}</em>
            </h2>
            <p className="contact-body">{contact.body}</p>

            <div className="contact-email-wrap">
              <span className="contact-email-label">Write to me</span>
              <a className="contact-email" href={mailto}>
                {site.email}
                <ArrowUpRight strokeWidth={1.25} aria-hidden="true" />
              </a>
              <div className="contact-actions">
                <CopyEmail email={site.email} />
                <a className="text-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                  <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="contact-aside" delay={100}>
            <div className="contact-seal-wrap">
              <ContactSeal />
            </div>

            <dl className="contact-facts">
              <div className="contact-fact">
                <dt>Availability</dt>
                <dd>{site.availability}</dd>
              </div>
              <div className="contact-fact">
                <dt>Based in</dt>
                <dd>
                  {site.location.city}, {site.location.country}
                </dd>
              </div>
              <div className="contact-fact">
                <dt>Local time</dt>
                <dd>
                  <LocalTime timeZone={site.timeZone} label={site.location.city} />
                </dd>
              </div>
              <div className="contact-fact">
                <dt>Focus</dt>
                <dd>AI evaluation · software</dd>
              </div>
            </dl>

            <div className="contact-social-list">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  className="contact-social-link"
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                  <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
