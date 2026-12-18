export type Project = {
  slug: string;
  title: string;
  category: "Web" | "AI" | "Automation" | "Open Source";
  kind: "Personal Project" | "Experimental" | "Open Source";
  subtitle: string;
  description: string;
  duration: string;
  stackCount: number;
  highlightCount: number;
  tech: string[];
  mockup: "gallery" | "terminal" | "repo" | "shop";
  overview: { label: string; value: string }[];
  highlights: { title: string; desc: string }[];
  approach: string;
  note: string;
};

export const projects: Project[] = [
  {
    slug: "ai-media-studio",
    title: "AI Media Studio",
    category: "AI",
    kind: "Personal Project",
    subtitle: "AI image & video generation platform",
    description:
      "A unified workbench for image and video generation across multiple model providers. One interface, one history, and a gallery that treats every generation as a first-class artifact.",
    duration: "ongoing",
    stackCount: 6,
    highlightCount: 4,
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "LLM APIs", "PostgreSQL"],
    mockup: "gallery",
    overview: [
      { label: "Status", value: "Active" },
      { label: "Category", value: "AI Platform" },
      { label: "Stack", value: "6 items" },
      { label: "Highlights", value: "4" },
    ],
    highlights: [
      {
        title: "Multi-provider generation",
        desc: "Switch image and video models behind a single interface; generations are tracked with full prompt and parameter history.",
      },
      {
        title: "Artifact-first gallery",
        desc: "Every output is stored, tagged and browsable — a personal asset library instead of scattered downloads.",
      },
      {
        title: "Prompt workspace",
        desc: "Structured prompt building with style presets and parameter controls, built for iteration rather than one-shot generation.",
      },
      {
        title: "Lightweight deployment",
        desc: "Static-first architecture with a small API surface, deployable on free tiers with no paid database.",
      },
    ],
    approach:
      "Provider APIs are normalized behind one generation contract, so new models are a config change, not a rebuild. The UI is dark-themed and media-dense, optimized for review and iteration speed.",
    note: "This is a personal project I am actively developing — not a delivered client case.",
  },
  {
    slug: "ai-dev-tools",
    title: "AI Dev Tools & Automation",
    category: "Automation",
    kind: "Experimental",
    subtitle: "AI-assisted development & workflow tooling",
    description:
      "A suite of small, sharp tools: AI-assisted code review, workflow automations and data pipelines that compress hours of repetitive engineering into minutes.",
    duration: "ongoing",
    stackCount: 5,
    highlightCount: 4,
    tech: ["TypeScript", "Node.js", "CLI", "LLM APIs", "GitHub Actions"],
    mockup: "terminal",
    overview: [
      { label: "Status", value: "Experimental" },
      { label: "Category", value: "Tooling" },
      { label: "Stack", value: "5 items" },
      { label: "Highlights", value: "4" },
    ],
    highlights: [
      {
        title: "AI code review",
        desc: "Structured review passes that flag risk, style and security issues before they land — with a rationale for every finding.",
      },
      {
        title: "Workflow automations",
        desc: "Chains of tasks — sync, transform, notify — defined as data, scheduled and observed from a single dashboard.",
      },
      {
        title: "Data pipelines",
        desc: "Fetch, clean and aggregate job runners designed to be boring: idempotent, logged, retry-safe.",
      },
      {
        title: "CLI-first ergonomics",
        desc: "Every tool ships as a tiny CLI that scripts well, so the same capability works in terminals and CI alike.",
      },
    ],
    approach:
      "Each tool is intentionally small and composable. LLM calls are wrapped in strict prompts and output validation so automation stays predictable, and everything runs on free or self-hosted infrastructure.",
    note: "Experimental tooling — capabilities are evolving and results vary by workload. Not a client delivery.",
  },
  {
    slug: "open-source",
    title: "Open-Source Contributions & Tools",
    category: "Open Source",
    kind: "Open Source",
    subtitle: "Community work and self-built utilities",
    description:
      "An ongoing contribution track: fixes and features in upstream projects, plus small open tools released so other teams can pick them up and build on top.",
    duration: "ongoing",
    stackCount: 5,
    highlightCount: 4,
    tech: ["TypeScript", "Python", "Shell", "CI/CD", "Docs"],
    mockup: "repo",
    overview: [
      { label: "Status", value: "Ongoing" },
      { label: "Category", value: "Open Source" },
      { label: "Stack", value: "5 items" },
      { label: "Highlights", value: "4" },
    ],
    highlights: [
      {
        title: "Upstream contributions",
        desc: "Bug fixes and feature work merged into maintained projects, with test coverage and review discipline.",
      },
      {
        title: "Self-built utilities",
        desc: "Small, focused tools for common pain points: parsing, generation, migration — each usable out of the box.",
      },
      {
        title: "Documentation & repros",
        desc: "Every contribution ships with a minimal reproducible example and docs, so the fix survives beyond the issue thread.",
      },
      {
        title: "Licensing that helps",
        desc: "Permissive licenses and clean history, so companies and hobbyists alike can integrate without legal friction.",
      },
    ],
    approach:
      "Open source is both practice and product: contributions keep my fundamentals sharp, and released tools are real interfaces to client work — proof of how a project ships, documented.",
    note: "Ongoing community and personal work. No individual contribution is claimed as a commercial delivery.",
  },
  {
    slug: "cross-border-commerce",
    title: "Cross-Border Commerce Site",
    category: "Web",
    kind: "Personal Project",
    subtitle: "Multi-marketplace storefront",
    description:
      "A cross-border e-commerce storefront built to sell across markets: localized product pages, multi-currency pricing and an order flow that survives real checkout edges.",
    duration: "6 weeks",
    stackCount: 5,
    highlightCount: 4,
    tech: ["Next.js", "TypeScript", "Stripe", "i18n", "Cloudflare Pages"],
    mockup: "shop",
    overview: [
      { label: "Duration", value: "6 weeks" },
      { label: "Category", value: "E-commerce" },
      { label: "Stack", value: "5 items" },
      { label: "Highlights", value: "4" },
    ],
    highlights: [
      {
        title: "Localized catalog",
        desc: "Product content per market with shared data, so a campaign update lands everywhere in one edit.",
      },
      {
        title: "Multi-currency checkout",
        desc: "Regional pricing with a single payment rail, reducing abandonment for international buyers.",
      },
      {
        title: "Edge performance",
        desc: "Static-first rendering at the edge: fast first paint in any region, no paid backend required.",
      },
      {
        title: "Order observability",
        desc: "A compact admin view of orders, refunds and fulfillment state — enough to run a store, small enough to maintain.",
      },
    ],
    approach:
      "The storefront is built as a static-first product with a thin API layer, so it ships on free hosting tiers. Commerce logic stays boring and testable; everything exotic is isolated behind the checkout.",
    note: "Personal project used for commerce experiments — not a case delivered for an external client.",
  },
];

export const projectCategories = ["All", "Web", "AI", "Automation", "Open Source"] as const;

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
