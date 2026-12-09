# Pedro Franco — Portfolio

An editorial single-page portfolio for **Pedro Franco**, a software engineer and AI evaluator based in Londrina, Brazil. Built with the Next.js App Router, TypeScript, Tailwind CSS 4, and a hand-written design system.

The site is intentionally small in surface area and deep in detail: a working evaluation rubric in the hero, a typed content layer, real interaction, and no invented credentials.

![Portfolio preview](public/projects/folio-2026.webp)

## Design direction

The identity is an **evaluation desk**: part field notebook, part editorial spread, part quality-control form. It borrows the language of annotation, rubrics, and specimen labels instead of the usual agency portfolio glare.

- **Palette** — warm paper `#f1ede3`, ink `#15160f`, signal lime `#d8f24f`, clay `#d95b2b` (with a darker `#b04318` for small text).
- **Type** — Archivo for structural sans text, Instrument Serif for display italics, IBM Plex Mono for labels and metadata.
- **Layout** — a numbered, hairline-ruled grid; asymmetric project spreads; a dark experience chapter; a full lime contact page.
- **Interaction** — a usable LLM rubric, scroll reveals, active-section navigation, a rotating seal, local time, copy-email feedback, and an accessible mobile menu.
- **Restraint** — no glassmorphism, no purple gradients, no fake dashboards, no invented testimonials.

The hero rubric is explicitly labelled as an illustrative demo. It is a real, keyboard-operable exercise in judging model output — not a fake model call and not a screenshot.

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js `16.5.1` (App Router) | Static rendering, metadata routes, image optimization, and a clean Vercel deployment path. |
| UI runtime | React `19.3.1` | Current React with the App Router; client components only where interaction requires them. |
| Language | TypeScript `5.9.3` | Strict types, no `any` in app code, a typed single source of content. |
| Styling | Tailwind CSS `4.3.5` + custom CSS | Tailwind provides the preflight/reset and theme tokens; the editorial system is hand-written CSS for precise typographic control. |
| Icons | Lucide React `1.89.0` | Consistent interface icons. GitHub and LinkedIn marks are small inline SVGs because the current Lucide package no longer ships brand icons. |
| Fonts | `next/font/google` | Self-hosted at build time, no runtime font requests, `display: swap`. |

Deliberately **not** used:

- **Motion / GSAP** — the required motion is small and state-driven. CSS transitions plus a single `IntersectionObserver` keep the JavaScript payload and complexity down.
- **shadcn/ui** — a single marketing page with a custom visual language does not benefit from a component library and its extra surface area.

## Getting started

Requirements: **Node.js 20.9+** and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment

One variable is used, at build time:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

It feeds canonical URLs, Open Graph metadata, JSON-LD, `robots.txt`, and the sitemap. If it is omitted, the site falls back to `https://pedrofranco.dev`. Do not include a trailing slash.

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create an optimized production build. |
| `npm run start` | Serve the production build locally. |
| `npm run lint` | Run ESLint with the Next.js core-web-vitals and TypeScript rules. |
| `npm run typecheck` | Run `tsc --noEmit` with the strict project config. |

## Project structure

```text
.
├── public/
│   ├── og.png                      # 1200×630 social share card
│   └── projects/
│       ├── emporium-movelaria-2026.webp  # 1600×1000 project preview
│       └── folio-2026.webp               # 1600×1000 self-project preview
├── src/
│   ├── app/
│   │   ├── globals.css             # Tokens, layout, components, motion, print
│   │   ├── icon.svg                # Favicon
│   │   ├── layout.tsx              # Fonts, metadata, JSON-LD, header, progress bar
│   │   ├── page.tsx                # Section composition
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── about.tsx
│   │   ├── brand-icons.tsx
│   │   ├── capabilities.tsx
│   │   ├── contact.tsx
│   │   ├── copy-email.tsx          # Client: clipboard + status feedback
│   │   ├── education.tsx
│   │   ├── eval-desk.tsx           # Client: accessible rubric exercise
│   │   ├── experience.tsx
│   │   ├── hero.tsx
│   │   ├── local-time.tsx          # Client: Londrina clock, 30s refresh
│   │   ├── marquee.tsx
│   │   ├── reveal.tsx              # Client: IntersectionObserver reveal
│   │   ├── scroll-progress.tsx     # Client: requestAnimationFrame progress bar
│   │   ├── section-heading.tsx
│   │   ├── site-footer.tsx
│   │   ├── site-header.tsx         # Client: scrollspy + accessible mobile menu
│   │   └── work.tsx
│   └── content/
│       └── profile.ts              # The single source of truth for all copy
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Editing content

Almost every word on the page lives in [`src/content/profile.ts`](src/content/profile.ts). Edit that file rather than the components.

The content was assembled from Pedro's résumé and public GitHub profile in **December 2026**. Where the source material did not contain a fact, the page says so instead of filling the gap.

### Before launch — content TODOs

- [ ] **Employer names, dates, and references** for the support role. The experience section currently says they are available on request.
- [ ] **Education institution and graduation year.** The degree is listed as Software Engineering; the formal details are intentionally unstated.
- [ ] **Certifications.** None are displayed because none were verified. Add real entries to `education.certifications` if available.
- [ ] **Emporium Movelaria domain.** The project links to the working Vercel deployment (`emporium-movelaria.vercel.app`); update the link when the custom domain is live.
- [ ] **Public repository for this portfolio.** The self-project card links to Pedro's GitHub profile rather than implying a repository that does not exist.
- [ ] **Final domain.** Set `NEXT_PUBLIC_SITE_URL` in `.env.local` and in the Vercel project settings.
- [ ] **Regenerate the OG image** if the positioning or palette changes materially (`public/og.png`, 1200×630).
- [ ] **Replace the project previews** with fresh 1600×1000 captures if the projects change.

Search the content file for `TODO` to find the remaining notes.

## Accessibility

- Semantic landmarks, one `h1`, ordered section headings, and a skip link.
- Visible `:focus-visible` states throughout.
- The mobile menu is a labelled modal dialog: focus is moved on open, trapped while open, `Escape` closes it, background scrolling is locked, and focus returns to the trigger. It uses `inert` when closed.
- Rubric checks are native buttons with `aria-pressed`; the live score and verdict are announced through a polite status region.
- Copy-email reports success or failure inline and via a status message.
- `prefers-reduced-motion` disables transitions, reveals, the marquee, and the seal rotation.
- JavaScript-disabled visitors still see all content: reveal styles only apply after the inline `.js` class is added.
- Contrast was checked with axe-core at desktop width (WCAG 2.1 A/AA + best practices): **0 violations**. The small clay labels use a darker text shade (`--clay-ink`) to stay above 4.5:1 on paper and lime.

## Performance notes

- The page is statically prerendered; there are no API routes, databases, or runtime data fetches.
- Only the components that need state or browser APIs are client components. The seven page sections render on the server.
- Project images use `next/image` with intrinsic dimensions, responsive `sizes`, and modern formats.
- Scroll reveals are a single observer per element and disconnect after becoming visible. Scroll progress is throttled with `requestAnimationFrame`.
- Fonts are self-hosted by `next/font`; the page avoids third-party scripts, analytics, cookies, and external embeds.
- No animation library ships to the client.

## Deploying to Vercel

1. Push the project to a Git repository.
2. Import it in Vercel. The default Next.js build settings work as-is.
3. Add `NEXT_PUBLIC_SITE_URL` under **Project → Settings → Environment Variables** for Production (and Preview, if desired).
4. Deploy.

Or from the CLI:

```bash
npm i -g vercel
vercel
vercel --prod
```

After the first deploy, update `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy so metadata, JSON-LD, the sitemap, and the canonical URL all point to the right place.

## Verification

```bash
npm run lint
npm run typecheck
npm run build
```

The included `og.png` references `pedrofranco.dev`; update it if the domain changes.

---

Designed and built as a self-initiated portfolio. The content is personal and is not licensed for reuse.
