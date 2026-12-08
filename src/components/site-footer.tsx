import { ArrowUp, ArrowUpRight } from "lucide-react";
import { AsteriskMark } from "@/components/brand-icons";
import { footer, nav, site } from "@/content/profile";
import { LocalTime } from "@/components/local-time";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-mark">
              <span className="brand-mark" aria-hidden="true">
                <AsteriskMark size={18} />
              </span>
              <span className="footer-name">Pedro Franco</span>
            </div>
            <p className="footer-note">{footer.note}</p>
          </div>

          <nav aria-label="Footer">
            <p className="footer-nav-label">Index</p>
            <div className="footer-links">
              {nav.map((item) => (
                <a className="footer-link" href={`#${item.id}`} key={item.id}>
                  <span>{item.index}</span>
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="footer-contact">
            <p className="footer-nav-label">Direct</p>
            <a className="footer-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a
              className="footer-link"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              className="footer-link"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
              <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} Pedro Franco</span>
          <span>
            {site.location.short} —{" "}
            <LocalTime timeZone={site.timeZone} label={site.location.city} />
          </span>
          <a href="#top">
            Back to top
            <ArrowUp
              size={11}
              strokeWidth={1.5}
              aria-hidden="true"
              style={{ display: "inline", marginLeft: "0.35rem" }}
            />
          </a>
        </div>

        <p className="footer-colophon">
          {footer.colophon} Last updated {site.lastUpdated}. No cookies, no
          analytics.
        </p>
      </div>
    </footer>
  );
}
