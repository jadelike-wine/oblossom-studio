export type Project = {
  slug: string;
  title: string;
  category: "Web" | "AI" | "Automation" | "Open Source";
  kind: "Personal Project" | "Experimental" | "Open Source" | "Client Project";
  subtitle: string;
  description: string;
  duration: string;
  stackCount: number;
  highlightCount: number;
  tech: string[];
  cover: string;
  coverAlt: string;
  coverKind: "screenshot" | "concept";
  liveUrl?: string;
  overview: { label: string; value: string }[];
  highlights: { title: string; desc: string }[];
  approach: string;
  note: string;
};

export const projects: Project[] = [
  {
    slug: "alloomi",
    title: "Alloomi",
    category: "AI",
    kind: "Client Project",
    subtitle: "AI digital employee for professional work",
    description:
      "An AI digital employee for professional work — currently focused on legal practice: contract review and redlining inside Word, grounded research memos, drafting from team templates and continuous matter follow-up — plus a daily-work layer for meetings, handoffs and progress reporting. Web app plus desktop builds for macOS, Windows and Linux.",
    duration: "ongoing",
    stackCount: 5,
    highlightCount: 4,
    tech: ["RAG / retrieval", "Word document tooling", "Web + desktop apps", "Self-learning Skills", "Security & privacy controls"],
    cover: "/screenshots/alloomi.png",
    coverAlt: "Alloomi homepage with its blue-to-peach gradient and AI digital employee hero",
    coverKind: "screenshot",
    liveUrl: "https://alloomi.ai",
    overview: [
      { label: "Status", value: "Live" },
      { label: "Category", value: "AI / Legal Tech" },
      { label: "Stack", value: "5 items" },
      { label: "Highlights", value: "4" },
    ],
    highlights: [
      {
        title: "Contract review & redlining",
        desc: "Suggested edits are checked against client instructions and negotiation history, with the rationale for each — then accepted or revised inside the original Word file.",
      },
      {
        title: "Grounded legal research",
        desc: "Research memos connect every finding to a statute or case and flag facts still to establish; local research sources can be plugged in.",
      },
      {
        title: "Reusable 'Skills'",
        desc: "Team preferences and working patterns are captured as reusable skills that refine themselves as the team keeps working.",
      },
      {
        title: "Matter follow-up loop",
        desc: "New drafts, deadlines and client changes are converted into concrete next steps, with key actions always approved by a human.",
      },
    ],
    approach:
      "The product is framed as an employee, not a chatbot: it keeps context across projects and documents, proactively moves work forward, and routes every consequential action through human approval.",
    note: "Client project, live at alloomi.ai.",
  },
  {
    slug: "news-hacker",
    title: "News Hacker",
    category: "Web",
    kind: "Client Project",
    subtitle: "Tech news aggregation platform",
    description:
      "An always-current tech news platform that collects, deduplicates and curates stories across AI, security, products and engineering — with category feeds, trending rankings, search and an RSS endpoint.",
    duration: "ongoing",
    stackCount: 5,
    highlightCount: 4,
    tech: ["Next.js", "Node.js", "Scheduled pipelines", "RSS API", "TypeScript"],
    cover: "/screenshots/newshacker.png",
    coverAlt: "News Hacker homepage showing a feed of aggregated tech stories with category filters",
    coverKind: "screenshot",
    liveUrl: "https://newshacker.me",
    overview: [
      { label: "Status", value: "Live" },
      { label: "Category", value: "Web Platform" },
      { label: "Stack", value: "5 items" },
      { label: "Highlights", value: "4" },
    ],
    highlights: [
      {
        title: "Multi-source aggregation",
        desc: "Scheduled collectors pull from many sources, then dedupe and rank so the front page stays signal-rich without manual curation.",
      },
      {
        title: "Category & trending system",
        desc: "Feeds by topic — AI, crypto, security, programming, product and more — plus a hot list that surfaces the day's momentum.",
      },
      {
        title: "Search & archive",
        desc: "Full-text search with date-range filtering over the story archive, so old stories stay reachable.",
      },
      {
        title: "RSS distribution",
        desc: "A public RSS endpoint keeps subscribers in sync and makes the platform easy to integrate anywhere.",
      },
    ],
    approach:
      "The pipelines run on a schedule, so the site refreshes itself; the interface stays lightweight and mobile-first for reading on the move.",
    note: "Client project, live at newshacker.me.",
  },
  {
    slug: "superpower-health",
    title: "Superpower",
    category: "Web",
    kind: "Client Project",
    subtitle: "Health membership & biomarker testing",
    description:
      "Marketing and commerce experience for a US health membership: a 100+ biomarker blood test, personalized protocols and AI-assisted health Q&A — with checkout, bundles, gifting and employer plans.",
    duration: "ongoing",
    stackCount: 5,
    highlightCount: 4,
    tech: ["Headless commerce", "CMS content engine", "Membership app funnel", "SEO & comparison pages", "Analytics & A/B testing"],
    cover: "/screenshots/superpower.png",
    coverAlt: "Superpower website hero showing blood test tubes in snow beside a holiday membership offer",
    coverKind: "screenshot",
    liveUrl: "https://superpower.com",
    overview: [
      { label: "Status", value: "Live" },
      { label: "Category", value: "Health / SaaS" },
      { label: "Stack", value: "5 items" },
      { label: "Highlights", value: "4" },
    ],
    highlights: [
      {
        title: "Conversion-first architecture",
        desc: "One primary action everywhere: clear pricing cards, proof elements and objection-handling FAQs all route visitors toward starting a membership.",
      },
      {
        title: "Bundles, gifting & employer plans",
        desc: "Multiple purchase paths — membership only, blood + genome bundles, gifting and B2B employer plans — each with its own checkout flow.",
      },
      {
        title: "SEO-driven comparison content",
        desc: "Structured 'vs' pages against competing services capture research-stage traffic and feed it into the funnel.",
      },
      {
        title: "Web-to-app funnel",
        desc: "The marketing site hands off cleanly to the member app, where results, protocols and clinician support live.",
      },
    ],
    approach:
      "The site is engineered as a funnel: pricing, proof and FAQs are tuned per experiment, and content pages are built for both people and search engines.",
    note: "Client project, live at superpower.com.",
  },
  {
    slug: "kailash-energy",
    title: "Kailash Energy",
    category: "Web",
    kind: "Client Project",
    subtitle: "Cross-border DTC e-commerce",
    description:
      "A Shopify storefront for Himalayan and Tibetan spiritual goods — jewelry, ritual objects and offerings — built around narrative merchandising, campaign pages and a rewards program.",
    duration: "ongoing",
    stackCount: 5,
    highlightCount: 4,
    tech: ["Shopify theme dev", "Story-driven collections", "Quiz & campaign funnels", "Rewards / membership", "Multi-currency checkout"],
    cover: "/screenshots/kailash.png",
    coverAlt: "Kailash Energy storefront hero showing a Himalayan weaver at a loom",
    coverKind: "screenshot",
    liveUrl: "https://kailashenergy.com",
    overview: [
      { label: "Status", value: "Live" },
      { label: "Category", value: "E-commerce" },
      { label: "Stack", value: "5 items" },
      { label: "Highlights", value: "4" },
    ],
    highlights: [
      {
        title: "Narrative merchandising",
        desc: "Products are organized not just by category but by material story and intention — 'Material Poetry', 'Calling' — which guides discovery and lifts basket size.",
      },
      {
        title: "Interactive quiz funnel",
        desc: "A 'what is your mantra' quiz personalizes the shop and converts first-time visitors into collections shoppers.",
      },
      {
        title: "Campaign & add-on offers",
        desc: "Seasonal offers and ritual add-ons (butter lamps, prayer flags) ride on top of any purchase, structured for repeat engagement.",
      },
      {
        title: "Rewards & content layer",
        desc: "A membership rewards program plus story and soundscape content keeps the brand alive between purchases.",
      },
    ],
    approach:
      "Merchandising leads with story, not category trees: material, intention and ritual context shape the browsing path end to end.",
    note: "Client project, live at kailashenergy.com.",
  },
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
    cover: "/covers/ai-media-studio.jpg",
    coverAlt: "Concept artwork — frosted glass panels in copper, rose and sage light on an ivory plinth",
    coverKind: "concept",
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
    cover: "/covers/ai-dev-tools.jpg",
    coverAlt: "Concept artwork — an ivory kinetic sculpture linked by copper rods and a sage wire loop",
    coverKind: "concept",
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
    cover: "/covers/open-source.jpg",
    coverAlt: "Concept artwork — a mobile of thin copper rings and sage glass beads in balanced orbit",
    coverKind: "concept",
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
    cover: "/covers/cross-border-commerce.jpg",
    coverAlt: "Concept artwork — an ivory globe, wrapped parcels and a copper ribbon",
    coverKind: "concept",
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
