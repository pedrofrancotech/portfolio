"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { AsteriskMark } from "@/components/brand-icons";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/profile";
import { LocalTime } from "@/components/local-time";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < window.innerHeight * 0.35) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const current = visible[0];
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-32% 0px -56% 0px", threshold: [0, 0.25, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => {
      menuCloseRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = Array.from(
        menuPanelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ) ?? [],
      ).filter((element) => element.offsetParent !== null);

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1120) setMenuOpen(false);
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="shell header-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <AsteriskMark size={18} />
            </span>
            <span className="brand-copy">
              <span className="brand-name">{site.name}</span>
              <span className="brand-role">Software & AI</span>
            </span>
            <span className="sr-only">— back to top</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="nav-link"
                data-active={active === item.id}
                aria-current={active === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <span className="header-status">
              <span className="status-dot" aria-hidden="true" />
              {site.availability}
            </span>
            <a className="header-cta" href={`mailto:${site.email}`}>
              Let&apos;s talk
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <button
              ref={menuTriggerRef}
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuPanelRef}
        id="mobile-menu"
        className="mobile-menu"
        data-open={menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="shell mobile-menu-top">
          <a href="#top" className="brand" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              <AsteriskMark size={18} />
            </span>
            <span className="brand-copy">
              <span className="brand-name">{site.name}</span>
              <span className="brand-role">Software & AI</span>
            </span>
          </a>
          <button
            ref={menuCloseRef}
            type="button"
            className="mobile-menu-close"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="shell mobile-menu-body">
          <nav className="mobile-nav" aria-label="Mobile">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMenu}
                data-active={active === item.id}
                aria-current={active === item.id ? "location" : undefined}
              >
                <span className="mobile-nav-index">{item.index}</span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mobile-menu-foot">
            <a href={`mailto:${site.email}`} onClick={closeMenu}>
              {site.email}
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              LinkedIn
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              GitHub
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <div className="mobile-menu-meta">
              <span>{site.location.short}</span>
              <span>
                <LocalTime timeZone={site.timeZone} label={site.location.city} />
              </span>
              <span>{site.availability}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
