export const site = {
  name: "OBlossom",
  fullName: "OBlossom Studio",
  tagline: "Independent Digital Studio",
  slogan: "From Ideas to Digital Products.",
  heroSub: "We design and build digital experiences, AI-powered applications and software solutions.",
  email: "hello@oblossom.xyz",
  github: "https://github.com/oblossom",
  githubLabel: "@oblossom",
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/#services" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerNote: "Independent digital studio crafting AI applications, web products and automation tooling.",
};

export type Service = {
  id: string;
  num: string;
  title: string;
  desc: string;
  tags: string[];
  note: string;
  price: string;
  duration: string;
};

export const services: Service[] = [
  {
    id: "web",
    num: "01",
    title: "Web Development",
    desc: "Marketing sites, portals and web applications built with modern frameworks — fast, accessible, and fully yours to own.",
    tags: ["Next.js", "React", "Tailwind"],
    note: "For teams that need a polished, maintainable web presence",
    price: "from $1,200",
    duration: "2 – 4 weeks",
  },
  {
    id: "ai",
    num: "02",
    title: "AI Application Development",
    desc: "LLM-powered products: chat assistants, image & video generation pipelines, RAG search and agentic workflows.",
    tags: ["LLM APIs", "RAG", "Agents"],
    note: "For products where AI is the core feature",
    price: "from $2,500",
    duration: "2 – 6 weeks",
  },
  {
    id: "saas",
    num: "03",
    title: "SaaS & MVP Development",
    desc: "From validated idea to shippable product in sprints — auth, billing and a subscription-ready architecture included.",
    tags: ["Stripe", "Auth", "Multi-tenant"],
    note: "For founders racing to a first paying user",
    price: "from $3,500",
    duration: "3 – 8 weeks",
  },
  {
    id: "automation",
    num: "04",
    title: "Workflow Automation",
    desc: "Glue your tools together: data crawlers, schedulers, webhooks, CI/CD and reporting pipelines that run without babysitting.",
    tags: ["Scheduling", "Webhooks", "CI/CD"],
    note: "For teams drowning in repetitive manual steps",
    price: "from $800",
    duration: "1 – 2 weeks",
  },
  {
    id: "api",
    num: "05",
    title: "API Integration",
    desc: "REST, GraphQL and WebSocket integrations — OAuth flows and third-party platforms wired cleanly into your product.",
    tags: ["REST", "GraphQL", "OAuth 2.0"],
    note: "For products that must talk to other services",
    price: "from $600",
    duration: "1 – 3 weeks",
  },
];

export type PricingTier = {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  tagline: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const pricing: PricingTier[] = [
  {
    id: "mvp",
    name: "MVP Sprint",
    price: "from $1,500",
    priceNote: "1 – 3 weeks",
    tagline: "Validate an idea fast. A focused build that gets a real product in front of real users.",
    features: [
      "One core flow, end to end",
      "Auth + payments where required",
      "Deployed to production",
      "Handover docs & source code",
    ],
    cta: "Start a project",
  },
  {
    id: "product",
    name: "Product Build",
    price: "$4,000 – $12,000",
    priceNote: "4 – 10 weeks",
    tagline: "A complete, production-grade product: architecture, integrations, dashboards and iteration cycles.",
    features: [
      "Custom feature scope per sprint",
      "AI features: models, RAG, agents",
      "Admin panel & analytics",
      "Staging + production environments",
      "30-day post-launch bug fix",
    ],
    cta: "Scope your build",
    featured: true,
  },
  {
    id: "partner",
    name: "Studio Partner",
    price: "from $1,500",
    priceNote: "per month",
    tagline: "An ongoing engineering partner for teams that keep shipping: monthly roadmap, priority support.",
    features: [
      "Reserved capacity, monthly roadmap",
      "AI tooling & automation upgrades",
      "Performance & security reviews",
      "Direct line, no account managers",
    ],
    cta: "Become a partner",
  },
];

export const faqs = [
  {
    q: "How fast can we ship?",
    a: "MVPs typically reach production in 1–3 weeks; full products in 4–10 weeks. After a free scoping conversation you get a fixed schedule with milestone dates, and progress is visible at every step.",
  },
  {
    q: "What do I actually get at handover?",
    a: "The complete source code, setup and deployment documentation, and API notes. The project is structured so you (or any developer) can pick it up and extend it — no lock-in, no obfuscation.",
  },
  {
    q: "How do we start?",
    a: "Send the inquiry form or an email describing the idea. You hear back within 48 hours with a technical direction and a transparent estimate — free, and no commitment to proceed.",
  },
  {
    q: "What about AI model costs?",
    a: "AI-powered projects keep model usage on your own API accounts, so cost scales with what you use. I design for efficiency: caching, prompt discipline and model routing that keep per-request spend low.",
  },
  {
    q: "What if requirements change mid-project?",
    a: "Small adjustments inside the agreed scope are absorbed at no extra cost. Changes that shift scope or architecture are discussed up front, with an agreed impact on schedule and price before work continues.",
  },
];
