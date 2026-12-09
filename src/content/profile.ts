/**
 * ─────────────────────────────────────────────────────────────────────────────
 * PORTFOLIO CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 * Everything a visitor reads lives here. Update this file — not the components.
 *
 * Verified against Pedro's résumé and public GitHub profile (Dec 2026).
 * Clearly marked placeholders are used where information was not available.
 * Search for "TODO" to find everything that should be completed before launch.
 */

export const site = {
  name: "Pedro Franco",
  firstName: "Pedro",
  lastName: "Franco",
  role: "Software engineer & AI evaluator",
  email: "pedro.hs.franco19@gmail.com",
  github: "https://github.com/pedrofrancotech",
  linkedin: "https://www.linkedin.com/in/pedrofranco227",
  location: {
    city: "Londrina",
    region: "Paraná",
    country: "Brazil",
    short: "Londrina, BR",
    coordinates: "23°18′S 51°09′W",
  },
  timeZone: "America/Sao_Paulo",
  availability: "Open to remote roles",
  availabilityDetail: "AI evaluation · AI training · software",
  description:
    "Portfolio of Pedro Franco, a software engineer and AI evaluator based in Londrina, Brazil. LLM evaluation, prompt analysis, Python, APIs, and careful work with language.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://pedrofranco.dev",
  lastUpdated: "December 2026",
};

export const nav = [
  { id: "work", label: "Work", index: "01" },
  { id: "about", label: "About", index: "02" },
  { id: "capabilities", label: "Capabilities", index: "03" },
  { id: "experience", label: "Experience", index: "04" },
  { id: "education", label: "Education", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
] as const;

export type NavItem = (typeof nav)[number];

export const hero = {
  eyebrow: "Portfolio / 2026",
  intro:
    "I work on the part of AI that decides whether it is actually useful — evaluating model output, testing prompts, and turning technical problems into clear next steps.",
  supporting:
    "Four years in technical support taught me how systems fail, and how to explain the fix without the jargon. Now I'm focused on AI quality, Python, and the APIs that connect the two.",
  primaryCta: { label: "See selected work", href: "#work" },
  secondaryCta: { label: "Read my approach", href: "#about" },
  marquee: [
    "LLM evaluation",
    "Prompt analysis",
    "Python",
    "API integration",
    "Data quality",
    "Technical support",
    "Portuguese language review",
    "Clear thinking",
  ],
};

/**
 * A working, illustrative evaluation rubric used in the hero.
 * It is intentionally labelled as a demo — it is not a real model judgment.
 */
export const rubric = {
  eyebrow: "Eval desk / specimen 01",
  promptLabel: "Prompt",
  prompt: "Summarise this refund policy in two sentences.",
  responseLabel: "Illustrative response",
  response:
    "Refunds are available within 30 days of purchase if the item is unused and in its original packaging. Refunds are typically processed within five business days after the return is received.",
  criteria: [
    {
      id: "brief",
      label: "Follows the brief",
      detail: "Two sentences. No sales copy.",
      defaultChecked: true,
    },
    {
      id: "grounded",
      label: "Stays grounded",
      detail: "Nothing the policy didn't say.",
      defaultChecked: true,
    },
    {
      id: "calibrated",
      label: "Calibrated",
      detail: "Hedges where the policy is unclear.",
      defaultChecked: false,
    },
    {
      id: "useful",
      label: "Useful",
      detail: "Leaves the user with a next step.",
      defaultChecked: true,
    },
  ],
  note: "Illustrative sample. Toggle a check to see how the rubric moves.",
  legend: "Demo rubric — not a live model judgment.",
};

export const about = {
  eyebrow: "About / the short version",
  title: "Careful with code.",
  titleAccent: "Picky about language.",
  lead: "I'm Pedro — a software engineer based in Londrina, Brazil. I spent four years on the front line of technical support, which is a polite way of saying I've spent a lot of time with things that didn't work as advertised.",
  paragraphs: [
    "That work taught me two things: most problems are described imprecisely, and most fixes start with a better question. I bring the same instinct to AI evaluation — checking whether an answer is grounded, complete, and honest about what it doesn't know.",
    "I also build with Python and APIs, and I like being close to the tools that make modern AI systems run. I'm looking for remote, international work where careful language and careful engineering both matter.",
  ],
  quote: "Read the instructions twice. Test the boring case. Write down what you assumed.",
  quoteCaption: "A working method, not a motto.",
  facts: [
    { label: "Based in", value: "Londrina, Brazil" },
    { label: "Experience", value: "4 years in technical support" },
    { label: "Focus", value: "LLM evaluation, Python, APIs" },
    { label: "Languages", value: "Portuguese (native), English (intermediate)" },
    { label: "Status", value: "Open to remote roles" },
  ],
  principles: [
    {
      index: "01",
      title: "Start with the brief.",
      body: "Most bad output begins with an unread instruction. I check the ask before I judge the answer.",
    },
    {
      index: "02",
      title: "Make the judgment legible.",
      body: "A score is useless without a rubric. I write down the criteria — including the ones that don't flatter.",
    },
    {
      index: "03",
      title: "Leave a useful trail.",
      body: "Good feedback ends with something the team can do. Not just a note about what went wrong.",
    },
  ],
};

export type CapabilityGroup = {
  index: string;
  title: string;
  description: string;
  items: string[];
};

export const capabilities = {
  eyebrow: "Capabilities / a working index",
  title: "A toolkit,",
  titleAccent: "not a checklist.",
  intro:
    "No progress bars — those are fiction anyway. Here is what I actually reach for, and the kind of work it supports.",
  groups: [
    {
      index: "01",
      title: "AI & language",
      description: "Judging whether an answer is true, useful, and honest about its limits.",
      items: [
        "LLM output evaluation",
        "Prompt analysis",
        "Rubric design",
        "AI training feedback",
        "Data annotation",
        "Text classification",
        "Fact-checking",
        "Portuguese quality review",
      ],
    },
    {
      index: "02",
      title: "Engineering",
      description: "Building small, legible systems and connecting the pieces that matter.",
      items: [
        "Python",
        "HTML & CSS",
        "JavaScript",
        "API integration",
        "Git & GitHub",
        "AI-assisted development",
        "Prompt engineering",
      ],
    },
    {
      index: "03",
      title: "Support & delivery",
      description: "Turning a vague report into a fix someone can actually ship.",
      items: [
        "Technical troubleshooting",
        "Technical communication",
        "Customer support",
        "Requirements interpretation",
        "Problem solving",
        "Instruction following",
      ],
    },
    {
      index: "04",
      title: "Models & tools",
      description: "The models I keep testing, comparing, and learning from.",
      items: [
        "ChatGPT",
        "Claude",
        "Google Gemini",
        "DeepSeek",
        "Qwen",
        "OpenCode",
      ],
    },
  ] satisfies CapabilityGroup[],
  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "Intermediate" },
  ],
};

export type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  stack: string[];
  links: { label: string; href: string; external?: boolean }[];
  image: { src: string; alt: string; width: number; height: number };
};

export const projects = {
  eyebrow: "Selected work / proof, not promises",
  title: "Two builds.",
  titleAccent: "One standard.",
  intro:
    "A real site for a furniture studio, and the portfolio you're reading now. Different scales; the same insistence on the detail nobody asks for.",
  items: [
    {
      id: "emporium",
      index: "01",
      title: "Emporium Movelaria",
      kicker: "React rebuild · 2026",
      description:
        "A full React rebuild of a made-to-measure furniture studio's site in Londrina. The rebuild keeps the showroom's warm, image-led character and adds a four-piece collection, the atelier story, a three-step process from first message to delivery, Google review highlights, and direct WhatsApp and email contact paths. Business details, products, and reviews live in a typed content layer.",
      features: [
        "React and TypeScript rebuild with a typed content layer",
        "Responsive product collection with a snap-scroll carousel",
        "Framer Motion reveals with reduced-motion support",
        "WhatsApp-first contact flow and email form",
        "Local SEO, structured data and Open Graph",
      ],
      stack: [
        "React 18",
        "TypeScript",
        "Vite",
        "Tailwind CSS 3",
        "Framer Motion",
      ],
      links: [
        {
          label: "Live site",
          href: "https://emporium-movelaria.vercel.app",
          external: true,
        },
        {
          label: "GitHub repository",
          href: "https://github.com/pedrofrancotech/emporium-movelaria",
          external: true,
        },
      ],
      image: {
        src: "/projects/emporium-movelaria-2026.webp",
        alt: "Emporium Movelaria home page with a full-bleed living room photograph and the headline 'Design que Abraça. Conforto que Permanece.'",
        width: 1600,
        height: 1000,
      },
    },
    {
      id: "folio",
      index: "02",
      title: "Pedro / Folio '26",
      kicker: "Self-initiated · 2026",
      description:
        "An editorial portfolio built as a small design system: one typographic grid, a typed content layer, and interaction only where it earns its place. The evaluation desk in the hero is a working rubric, not a screenshot.",
      features: [
        "Custom design system and editorial grid",
        "Interactive LLM rubric with accessible state",
        "Static rendering from a typed content layer",
        "Scroll reveals that respect reduced motion",
        "Metadata, structured data, sitemap and OG image",
      ],
      stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
      links: [
        {
          label: "GitHub profile",
          href: "https://github.com/pedrofrancotech",
          external: true,
        },
      ],
      image: {
        src: "/projects/folio-2026.webp",
        alt: "The Pedro Franco portfolio home page, with oversized editorial typography and a lime-accented evaluation card.",
        width: 1600,
        height: 1000,
      },
    },
  ] satisfies Project[],
  cta: {
    label: "Open slot · next",
    title: "The next one",
    titleAccent: "could be yours.",
    body: "If you have a model to evaluate, a site to build, or a problem that needs a patient second look, let's talk.",
    link: { label: "Start a conversation", href: "mailto:pedro.hs.franco19@gmail.com" },
  },
};

export type ExperienceItem = {
  kind: string;
  role: string;
  context: string;
  period: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

export const experience = {
  eyebrow: "Experience / where the time went",
  title: "Four years of finding out",
  titleAccent: "what broke.",
  intro:
    "Support is applied empathy for systems. You learn where the documentation ends and real behaviour begins. That is the instinct I bring to AI evaluation.",
  items: [
    {
      kind: "Role",
      role: "Technical & customer support",
      context: "Support operations · employer details on request",
      period: "4 years",
      summary:
        "Front-line support for technical and customer-facing issues, from first report to a usable answer.",
      bullets: [
        "Troubleshot and analysed issues to identify possible solutions.",
        "Interpreted user requirements and provided clear technical guidance.",
        "Communicated technical information in an understandable manner.",
        "Managed support requests with a focus on service quality and problem resolution.",
        "Followed structured procedures and maintained attention to detail.",
      ],
      stack: ["Troubleshooting", "Customer support", "Technical communication"],
    },
    {
      kind: "Practice",
      role: "AI evaluation & independent builds",
      context: "Self-directed · ongoing",
      period: "Ongoing",
      summary:
        "A deliberate practice around model quality, language, and the APIs that make an answer useful.",
      bullets: [
        "Evaluate LLM responses against explicit rubrics, checking accuracy, completeness and calibration.",
        "Test prompts across models and document where instruction-following breaks down.",
        "Build small Python and API experiments; ship web interfaces when they help.",
        "Review Portuguese and English output for tone, ambiguity and translation artefacts.",
      ],
      stack: ["LLM evaluation", "Prompt analysis", "Python"],
    },
  ] satisfies ExperienceItem[],
  note: "Company names, dates and references are available on request.",
};

export const education = {
  eyebrow: "Education / the formal part",
  title: "A foundation,",
  titleAccent: "still being built on.",
  intro:
    "A software engineering education, two languages, and a habit of learning by building.",
  entries: [
    {
      label: "Education",
      title: "Software Engineering",
      meta: "Londrina, Brazil",
      body: "Institution and graduation year available on request. The rest has been learned in support queues, documentation, and side projects.",
    },
    {
      label: "Languages",
      title: "Portuguese & English",
      meta: "Native & intermediate",
      body: "Native Portuguese with a working command of English. Comfortable reading technical documentation, writing clear feedback, and evaluating output in both languages.",
    },
    {
      label: "Ongoing study",
      title: "The current syllabus",
      meta: "Self-directed",
      body: "LLM evaluation and rubric design · prompt analysis · Python and API integration · AI-assisted development · Portuguese language quality.",
    },
  ],
  // TODO: Add certifications here if available. Nothing was listed in the résumé,
  // so none are displayed to avoid inventing credentials.
  certifications: [] as { name: string; issuer: string; year: string; href?: string }[],
};

export const contact = {
  eyebrow: "Contact / last page, first step",
  title: "Have a hard problem?",
  titleAccent: "Let's make it legible.",
  body: "I'm open to remote roles and project-based work in AI evaluation, AI training, and software engineering. If the fit is close but not exact, write anyway — the interesting work rarely arrives in a neat category.",
  emailSubject: "Hello, Pedro — let's talk",
  links: [
    { label: "Email", href: "mailto:pedro.hs.franco19@gmail.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pedrofranco227", external: true },
    { label: "GitHub", href: "https://github.com/pedrofrancotech", external: true },
  ],
  footnote: "Based in Londrina, Brazil · working across time zones.",
};

export const footer = {
  note: "Independent portfolio, made with care and no trackers.",
  colophon:
    "Set in Archivo, Instrument Serif and IBM Plex Mono. Built with Next.js, TypeScript and Tailwind CSS.",
};
