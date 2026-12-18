"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { services as servicesEn, pricing as pricingEn, faqs as faqsEn, type Service, type PricingTier } from "@/lib/site";
import { projects as projectsEn, type Project } from "@/lib/projects";

export type Lang = "en" | "zh";

export type DisplayProject = {
  slug: string;
  title: string;
  category: string;
  kind: string;
  subtitle: string;
  description: string;
  duration: string;
  stackCount: number;
  highlightCount: number;
  tech: string[];
  cover: Project["cover"];
  coverAlt: Project["coverAlt"];
  coverKind: Project["coverKind"];
  liveUrl?: string;
  overview: { label: string; value: string }[];
  highlights: { title: string; desc: string }[];
  approach: string;
  note: string;
};

const toDisplay = (p: Project): DisplayProject => ({ ...p });

type WhyItem = { title: string; desc: string };
type JourneyItem = { num: string; title: string; desc: string };
type Step = { num: string; title: string; desc: string };
type Promise = { title: string; desc: string };

export type UI = {
  nav: string[];
  navCta: string;
  studio: string;
  footerNote: string;
  remote: string;
  navigate: string;
  contactHead: string;
  inquiryForm: string;
  rights: string;
  footerTag: string;
  hero: {
    tagline: string;
    slogan: string;
    sub: string;
    explore: string;
    start: string;
    stats: { v: string; l: string }[];
    liveName: string;
    liveLabel: string;
  };
  services: { eyebrow: string; title: string; sub: string; moreTitle: string; moreDesc: string; moreCta: string };
  projects: { eyebrow: string; title: string; sub: string; viewAll: string };
  why: { eyebrow: string; title: string; sub: string; items: WhyItem[] };
  pricing: { eyebrow: string; title: string; sub: string; note: string; mostCommon: string };
  faq: { eyebrow: string; title: string; sub: string };
  contact: {
    eyebrow: string;
    title: string;
    sub: string;
    emailLabel: string;
    responseLabel: string;
    responseValue: string;
    inquiryTitle: string;
    inquiryNote: string;
  };
  about: {
    eyebrow: string;
    h1: string;
    sub: string;
    p1: string;
    p2: string;
    stats: { v: string; l: string }[];
    skillsEyebrow: string;
    skillsTitle: string;
    skillsSub: string;
    skillGroups: string[];
    journeyEyebrow: string;
    journeyTitle: string;
    journey: JourneyItem[];
    ctaTitle: string;
    ctaDesc: string;
    seeWork: string;
    start: string;
  };
  contactPage: {
    eyebrow: string;
    h1: string;
    intro: string;
    processEyebrow: string;
    processTitle: string;
    processSub: string;
    steps: Step[];
    commitEyebrow: string;
    commitTitle: string;
    promises: Promise[];
    emailLabel: string;
    formTitle: string;
    formNote: string;
  };
  projectsPage: {
    eyebrow: string;
    title: string;
    sub: string;
    empty: string;
    bottomNote: string;
    conceptCover: string;
    all: string;
    categories: Record<string, string>;
  };
  detail: {
    allProjects: string;
    timeline: string;
    stack: string;
    highlights: string;
    overview: string;
    honest: string;
    approach: string;
    likeTitle: string;
    likeDesc: string;
    startCta: string;
    visit: string;
    conceptCoverNote: string;
    kinds: Record<string, string>;
  };
  notFound: { label: string; title: string; desc: string; back: string };
  form: {
    name: string;
    email: string;
    type: string;
    types: string[];
    budget: string;
    budgets: string[];
    message: string;
    messagePh: string;
    send: string;
    note: string;
    sentTitle: string;
    sentDesc: string;
  };
};

const uiEn: UI = {
  nav: ["Home", "Services", "Projects", "About", "Contact"],
  navCta: "Start a Project",
  studio: "Studio",
  footerNote: "Independent digital studio crafting AI applications, web products and automation tooling.",
  remote: "Remote · Worldwide",
  navigate: "Navigate",
  contactHead: "Contact",
  inquiryForm: "Project inquiry form →",
  rights: "All rights reserved.",
  footerTag: "Independent Digital Studio · AI · Web · Automation",
  hero: {
    tagline: "Independent Digital Studio",
    slogan: "From Ideas to Digital Products.",
    sub: "We design and build digital experiences, AI-powered applications and software solutions.",
    explore: "Explore Our Work",
    start: "Start a Project",
    stats: [
      { v: "5", l: "service lines" },
      { v: "100%", l: "source code delivered" },
      { v: "48h", l: "response time" },
    ],
    liveName: "AI MEDIA STUDIO",
    liveLabel: "Active project",
  },
  services: {
    eyebrow: "What I do",
    title: "Services",
    sub: "Every engagement is scoped for you — these are the five tracks I ship most, each adjustable to your exact requirements.",
    moreTitle: "Something more specific?",
    moreDesc: "If your project is a mix of these, tell me — the right track is usually one that doesn't exist yet.",
    moreCta: "Describe it",
  },
  projects: {
    eyebrow: "Selected work",
    title: "Projects",
    sub: "Client work, personal builds and open experiments — each case is labeled honestly with its real status.",
    viewAll: "View all cases",
  },
  why: {
    eyebrow: "Why OBlossom",
    title: "Why work with this studio",
    sub: "Smaller than an agency, sharper than a template. Four principles shape every project.",
    items: [
      {
        title: "Lean & Efficient",
        desc: "A studio of one, directly accountable. No account managers, no hand-offs — the person who designs your architecture is the person who writes the code.",
      },
      {
        title: "AI-Native Development",
        desc: "AI tooling is built into every sprint: faster generation, automated reviews, and products where models are a first-class feature, not a demo.",
      },
      {
        title: "Fast Delivery",
        desc: "MVPs in days-to-weeks. Fixed milestones, visible progress at each step, and production deployments on free-tier infrastructure where possible.",
      },
      {
        title: "Open Source Mindset",
        desc: "Complete source code, honest docs, permissive patterns. You can extend, audit and self-host everything — the work stays useful after handover.",
      },
    ],
  },
  pricing: {
    eyebrow: "Transparent ranges",
    title: "Pricing",
    sub: "Clear ranges, no hidden fees. The final quote is fixed after a free scoping conversation — you always know the price before work starts.",
    note: "Ranges are indicative and configurable per scope. No testimonials, no pressure — the quote you get is the quote you pay.",
    mostCommon: "Most Common",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions, answered plainly",
    sub: "The things people ask before starting. If yours isn't here, ask directly — it takes a day.",
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Tell me about your project",
    sub: "A few lines are enough to start: what you're building, who it's for, and roughly when you want it live.",
    emailLabel: "Email",
    responseLabel: "Response",
    responseValue: "Within 48 hours, with direction and estimate",
    inquiryTitle: "Project inquiry",
    inquiryNote: "Opens a pre-filled email — nothing is stored on this site.",
  },
  about: {
    eyebrow: "03 — About",
    h1: "One studio. One standard.",
    sub: "Independent Digital Studio · OBlossom",
    p1: "OBlossom is an independent digital studio focused on a deliberately narrow range of work: AI applications, web products, SaaS MVPs and automation tooling. Small scope means the engineering is never diluted — every line of code on every project gets the same attention.",
    p2: "The studio is deliberately lean. No account managers, no sales layer, no hand-offs between teams: the person who scopes your project is the person who builds it. For founders and small teams that means faster answers, cheaper delivery and a product they actually own — complete source code, no lock-in.",
    stats: [
      { v: "AI-first", l: "product focus" },
      { v: "100%", l: "source code delivered" },
      { v: "Remote", l: "worldwide · " },
    ],
    skillsEyebrow: "Capabilities",
    skillsTitle: "Core skills",
    skillsSub: "Deep where it matters, broad enough to ship complete products.",
    skillGroups: ["Frontend", "Backend & APIs", "AI Engineering", "Data & Automation", "Infrastructure"],
    journeyEyebrow: "Journey",
    journeyTitle: "How the studio got here",
    journey: [
      {
        num: "2021",
        title: "First open-source track",
        desc: "Started shipping: contributions upstream and small public tools that others build on. The habit of documenting everything in public became the studio's default.",
      },
      {
        num: "2023",
        title: "AI turns the dial",
        desc: "Went all-in on LLM applications when they stopped being a demo and became a product surface — generation pipelines, assistants, agentic workflows.",
      },
      {
        num: "Today",
        title: "OBlossom as studio",
        desc: "One accountable engineer, a small set of focused tracks, and an open-stance on code: every handover includes the complete source.",
      },
    ],
    ctaTitle: "Ready to build something?",
    ctaDesc: "A free scoping conversation is the fastest way to see if we fit.",
    seeWork: "See the work",
    start: "Start a project",
  },
  contactPage: {
    eyebrow: "06 — Contact",
    h1: "Let's build something real",
    intro: "",
    processEyebrow: "Process",
    processTitle: "Four steps, start to handover",
    processSub: "Simple on purpose — you should never need a project manager to know what's happening.",
    steps: [
      {
        num: "01",
        title: "Tell me the idea",
        desc: "Send the form or an email — a paragraph is enough. I reply within 48 hours with questions that sharpen the scope.",
      },
      {
        num: "02",
        title: "Free scoping",
        desc: "Together we pin down features, stack and timeline. You get a written technical direction and a fixed estimate. No commitment.",
      },
      {
        num: "03",
        title: "Sprints & demos",
        desc: "Weekly milestones, each demo-able. Progress is visible at every step — you always know exactly where the project stands.",
      },
      {
        num: "04",
        title: "Handover, complete",
        desc: "Production deployment plus full source code, docs and API notes. You can extend it yourself or with anyone else.",
      },
    ],
    commitEyebrow: "Commitments",
    commitTitle: "What you can rely on",
    promises: [
      {
        title: "Free requirement assessment",
        desc: "Every inquiry gets a technical direction and estimate within 48 hours — and it costs nothing to get it.",
      },
      {
        title: "Milestone-based delivery",
        desc: "Work advances milestone by milestone. Each stage is confirmed before the next one starts; progress is never a black box.",
      },
      {
        title: "Complete source handover",
        desc: "All code, all docs, all access. No proprietary lock-in: the project is yours from the first commit.",
      },
      {
        title: "Post-launch support",
        desc: "30 days of bug fixes included after every delivery, with maintenance available as an ongoing partner plan.",
      },
    ],
    emailLabel: "Email",
    formTitle: "Project inquiry",
    formNote: "",
  },
  projectsPage: {
    eyebrow: "Work",
    title: "Projects",
    sub: "Everything here is work I have actually built. Personal and experimental work is labeled plainly — no case is presented as a client delivery unless it is one.",
    empty: "No projects in this category yet.",
    bottomNote: "Items labeled “Personal Project” or “Experimental” are self-built work, not client deliveries. Concept covers are AI-generated artwork, not product screenshots.",
    conceptCover: "Concept cover",
    all: "All",
    categories: { Web: "Web", AI: "AI", Automation: "Automation", "Open Source": "Open Source" },
  },
  detail: {
    allProjects: "All projects",
    timeline: "Timeline",
    stack: "Technology stack",
    highlights: "Case highlights",
    overview: "Case overview",
    honest: "Honest status",
    approach: "Approach",
    likeTitle: "Like this direction?",
    likeDesc: "I take on a small number of projects at a time. Start with a scoping conversation — free and no commitment.",
    startCta: "Start a project",
    visit: "Visit live site",
    conceptCoverNote: "Concept cover — AI-generated artwork, not a product screenshot.",
    kinds: {
      "Personal Project": "Personal Project",
      Experimental: "Experimental",
      "Open Source": "Open Source",
      "Client Project": "Client Project",
    },
  },
  notFound: {
    label: "404 —",
    title: "This page didn't bloom.",
    desc: "The address you followed doesn't exist. The studio, however, does — start from the homepage.",
    back: "Back home",
  },
  form: {
    name: "Your name",
    email: "Email",
    type: "Project type",
    types: ["Web", "AI application", "SaaS / MVP", "Automation", "API integration", "Other"],
    budget: "Budget range",
    budgets: ["Under $1,500", "$1,500 – $4,000", "$4,000 – $12,000", "$12,000+", "Not sure yet"],
    message: "Tell me about the project",
    messagePh: "What are you building, who is it for, and what does success look like?",
    send: "Send inquiry via email",
    note: "This form opens your email client with a pre-filled message — it does not store data on a server.",
    sentTitle: "Your email draft is ready",
    sentDesc: "Your mail client has opened with the inquiry pre-filled. Send it when ready — no backend, no data stored on this site.",
  },
};

const uiZh: UI = {
  nav: ["首页", "服务", "案例", "关于", "联系"],
  navCta: "开始项目",
  studio: "工作室",
  footerNote: "独立数字工作室，打造 AI 应用、Web 产品与自动化工具。",
  remote: "远程 · 全球",
  navigate: "导航",
  contactHead: "联系方式",
  inquiryForm: "项目咨询表单 →",
  rights: "版权所有",
  footerTag: "独立数字工作室 · AI · 网页 · 自动化",
  hero: {
    tagline: "独立数字工作室",
    slogan: "从创意到数字产品。",
    sub: "我们设计并打造数字体验、AI 应用与软件解决方案。",
    explore: "浏览案例",
    start: "开始项目",
    stats: [
      { v: "5", l: "服务方向" },
      { v: "100%", l: "源码交付" },
      { v: "48h", l: "响应时间" },
    ],
    liveName: "AI 媒体工作室",
    liveLabel: "进行中",
  },
  services: {
    eyebrow: "服务范围",
    title: "服务",
    sub: "每个项目都为你定制——以下是最常交付的五条服务线，均可按你的具体需求调整。",
    moreTitle: "有更具体的需求？",
    moreDesc: "如果你的项目是它们的混合体，直接告诉我——最合适的服务线往往还不存在。",
    moreCta: "描述一下",
  },
  projects: {
    eyebrow: "精选案例",
    title: "案例",
    sub: "客户项目、个人构建与开放实验——每个案例都如实标注真实状态。",
    viewAll: "查看全部案例",
  },
  why: {
    eyebrow: "为什么选择 OBlossom",
    title: "为什么选择这个工作室",
    sub: "比机构更小，比模板更精。四条原则塑造每个项目。",
    items: [
      {
        title: "精简高效",
        desc: "一人工作室，直接负责。没有客户经理，没有转手——设计你架构的人，就是写代码的人。",
      },
      {
        title: "AI 原生开发",
        desc: "AI 工具融入每个迭代：更快的生成、自动审查，以及把模型当一等公民而非演示功能的产品。",
      },
      {
        title: "快速交付",
        desc: "MVP 以天计、以周计。固定里程碑，每一步进度可见，尽可能部署在免费级基础设施上。",
      },
      {
        title: "开源思维",
        desc: "完整源码、诚实文档、宽松许可。你可以扩展、审计并自托管一切——交付之后，成果依然有用。",
      },
    ],
  },
  pricing: {
    eyebrow: "透明报价",
    title: "价格",
    sub: "区间清晰，没有隐藏费用。免费评估确认后，最终报价固定——开工前你总是知道价格。",
    note: "区间仅供参考，可按范围调整。没有推荐语，没有压力——你拿到的报价就是你要付的钱。",
    mostCommon: "最受欢迎",
  },
  faq: {
    eyebrow: "常见问题",
    title: "问题，直白回答",
    sub: "开始之前人们常问的事。如果这里没有你的问题，直接问——一天内回复。",
  },
  contact: {
    eyebrow: "联系我们",
    title: "聊聊你的项目",
    sub: "几行字就够开始：你在做什么、给谁用、大概什么时候要上线。",
    emailLabel: "邮箱",
    responseLabel: "响应",
    responseValue: "48 小时内回复，附技术方向与报价",
    inquiryTitle: "项目咨询",
    inquiryNote: "打开预填好的邮件——本站不存储任何数据。",
  },
  about: {
    eyebrow: "03 — 关于",
    h1: "一个工作室，一个标准。",
    sub: "独立数字工作室 · OBlossom",
    p1: "OBlossom 是一家刻意保持窄业务面的独立数字工作室：AI 应用、Web 产品、SaaS MVP 与自动化工具。范围小意味着工程不被稀释——每个项目的每一行代码都得到同样的专注。",
    p2: "工作室刻意保持精简。没有客户经理、没有销售层、没有团队转手：评估你项目的人就是建造它的人。对创始团队和小组而言，这意味着更快的答复、更低的交付成本，和一个真正属于你的产品——完整源码，无锁定。",
    stats: [
      { v: "AI 优先", l: "产品重心" },
      { v: "100%", l: "源码交付" },
      { v: "远程", l: "全球 · " },
    ],
    skillsEyebrow: "能力",
    skillsTitle: "核心技能",
    skillsSub: "该深的地方深，够宽以交付完整产品。",
    skillGroups: ["前端", "后端与 API", "AI 工程", "数据与自动化", "基础设施"],
    journeyEyebrow: "历程",
    journeyTitle: "工作室如何走到这里",
    journey: [
      {
        num: "2021",
        title: "开源起步",
        desc: "开始交付：上游贡献与别人可复用的小型公开工具。把一切公开记录的习惯，成为工作室的默认。",
      },
      {
        num: "2023",
        title: "AI 转向",
        desc: "当 LLM 应用不再是演示而是产品界面时，全面投入——生成管线、助手、智能体工作流。",
      },
      {
        num: "现在",
        title: "OBlossom 成为工作室",
        desc: "一个负责到底的工程师，几条专注的业务线，代码完全开放：每次交付都包含完整源码。",
      },
    ],
    ctaTitle: "准备好做点什么了吗？",
    ctaDesc: "免费评估对话是最快确认是否契合的方式。",
    seeWork: "看看作品",
    start: "开始项目",
  },
  contactPage: {
    eyebrow: "06 — 联系",
    h1: "做点真实的东西",
    intro: "OBlossom 以工作室规模工作：同时只做少量项目，每个都由一名负责到底的工程师开发。流程简单，价格事先固定，源码始终完全属于你。",
    processEyebrow: "流程",
    processTitle: "四个步骤，从开始到交付",
    processSub: "刻意保持简单——你不需要项目经理也能随时知道进展。",
    steps: [
      {
        num: "01",
        title: "说说你的想法",
        desc: "填表单或发邮件——一段话就够。48 小时内我会带着帮你明确范围的问题回复。",
      },
      {
        num: "02",
        title: "免费评估",
        desc: "一起敲定功能、技术栈与时间线。你拿到书面的技术方向和固定报价。无需承诺。",
      },
      {
        num: "03",
        title: "迭代与演示",
        desc: "每周里程碑，每一步可演示。进度全程可见——你永远清楚项目处于什么位置。",
      },
      {
        num: "04",
        title: "完整交付",
        desc: "生产部署加完整源码、文档与 API 说明。你可以自己扩展，也可以交给任何人。",
      },
    ],
    commitEyebrow: "承诺",
    commitTitle: "你可以依赖什么",
    promises: [
      {
        title: "免费需求评估",
        desc: "每个咨询 48 小时内拿到技术方向与报价——而且免费。",
      },
      {
        title: "按里程碑交付",
        desc: "工作按里程碑推进。每个阶段确认后才开始下一个；进度从不黑箱。",
      },
      {
        title: "完整源码交付",
        desc: "全部代码、全部文档、全部权限。没有私有锁定：从第一个提交起项目就属于你。",
      },
      {
        title: "上线后支持",
        desc: "每次交付含 30 天 bug 修复，长期维护可走伙伴计划。",
      },
    ],
    emailLabel: "邮箱",
    formTitle: "项目咨询",
    formNote: "表单会在你的邮件客户端打开预填好的邮件——直接发到 info@oblossom.xyz，不存储任何数据。",
  },
  projectsPage: {
    eyebrow: "作品",
    title: "案例",
    sub: "这里每一项都是真实构建的作品。个人与实验性工作都如实标注——没有案例被包装成客户交付，除非它真的是。",
    empty: "该分类暂时没有案例。",
    bottomNote: "标注为“个人项目”或“实验性”的是自研工作，非客户交付。概念封面为 AI 生成的意境图，并非产品截图。",
    conceptCover: "概念封面",
    all: "全部",
    categories: { Web: "Web", AI: "AI", Automation: "自动化", "Open Source": "开源" },
  },
  detail: {
    allProjects: "全部案例",
    timeline: "周期",
    stack: "技术栈",
    highlights: "案例亮点",
    overview: "案例概览",
    honest: "如实状态",
    approach: "方法",
    likeTitle: "喜欢这个方向？",
    likeDesc: "我同时只接少量项目。从一次评估对话开始——免费，无承诺。",
    startCta: "开始项目",
    visit: "访问线上站点",
    conceptCoverNote: "概念封面：AI 生成的意境图，并非产品截图。",
    kinds: {
      "Personal Project": "个人项目",
      Experimental: "实验性",
      "Open Source": "开源",
      "Client Project": "客户项目",
    },
  },
  notFound: {
    label: "404 —",
    title: "这页没有绽放。",
    desc: "你访问的地址不存在。但工作室在——从首页开始。",
    back: "回到首页",
  },
  form: {
    name: "你的称呼",
    email: "邮箱",
    type: "项目类型",
    types: ["网页", "AI 应用", "SaaS / MVP", "自动化", "API 集成", "其他"],
    budget: "预算区间",
    budgets: ["$1,500 以下", "$1,500 – $4,000", "$4,000 – $12,000", "$12,000+", "还没定"],
    message: "说说项目",
    messagePh: "你在做什么？给谁用？成功是什么样？",
    send: "通过邮件发送咨询",
    note: "此表单在你的邮件客户端打开预填消息——不向服务器存储数据。",
    sentTitle: "邮件草稿已备好",
    sentDesc: "邮件客户端已打开预填内容。随时发送——没有后端，本站不存数据。",
  },
};

const servicesZh: Service[] = [
  {
    id: "web",
    num: "01",
    title: "网页开发",
    desc: "营销站、门户与 Web 应用，基于现代框架构建——快速、可访问、完全属于你。",
    tags: ["Next.js", "React", "Tailwind"],
    note: "适合需要精致、可维护线上存在的团队",
    price: "起 $1,200",
    duration: "2–4 周",
  },
  {
    id: "ai",
    num: "02",
    title: "AI 应用开发",
    desc: "LLM 驱动的产品：聊天助手、图像与视频生成管线、RAG 搜索与智能体工作流。",
    tags: ["LLM APIs", "RAG", "Agents"],
    note: "适合以 AI 为核心功能的产品",
    price: "起 $2,500",
    duration: "2–6 周",
  },
  {
    id: "saas",
    num: "03",
    title: "SaaS 与 MVP 开发",
    desc: "从验证过的想法到可发布产品，按冲刺推进——含认证、计费与订阅制架构。",
    tags: ["Stripe", "Auth", "Multi-tenant"],
    note: "适合冲向第一个付费用户的创始人",
    price: "起 $3,500",
    duration: "3–8 周",
  },
  {
    id: "automation",
    num: "04",
    title: "工作流自动化",
    desc: "把工具串起来：数据抓取、定时任务、Webhook、CI/CD 与报表管线，无人值守运行。",
    tags: ["Scheduling", "Webhooks", "CI/CD"],
    note: "适合被重复手工步骤淹没的团队",
    price: "起 $800",
    duration: "1–2 周",
  },
  {
    id: "api",
    num: "05",
    title: "API 集成",
    desc: "REST、GraphQL 与 WebSocket 集成——OAuth 流程与第三方平台干净地接入你的产品。",
    tags: ["REST", "GraphQL", "OAuth 2.0"],
    note: "适合必须与其他服务通信的产品",
    price: "起 $600",
    duration: "1–3 周",
  },
];

const pricingZh: PricingTier[] = [
  {
    id: "mvp",
    name: "MVP 冲刺",
    price: "起 $1,500",
    priceNote: "1–3 周",
    tagline: "快速验证想法。聚焦构建，让真实产品尽早面对真实用户。",
    features: ["一条核心流程，端到端", "需要时含认证 + 支付", "部署到生产环境", "交接文档与源码"],
    cta: "开始项目",
  },
  {
    id: "product",
    name: "产品构建",
    price: "$4,000 – $12,000",
    priceNote: "4–10 周",
    tagline: "完整的生产级产品：架构、集成、仪表盘与迭代循环。",
    features: ["按冲刺定功能范围", "AI 能力：模型、RAG、智能体", "管理后台与数据分析", "预发 + 生产环境", "上线后 30 天 bug 修复"],
    cta: "定制你的构建",
    featured: true,
  },
  {
    id: "partner",
    name: "工作室伙伴",
    price: "起 $1,500",
    priceNote: "每月",
    tagline: "持续合作的工程伙伴：月度路线图与优先支持。",
    features: ["预留产能，月度路线图", "AI 工具与自动化升级", "性能与安全审查", "直连，没有客户经理"],
    cta: "成为伙伴",
  },
];

const faqsZh = [
  {
    q: "我们多快能上线？",
    a: "MVP 通常 1–3 周上生产，完整产品 4–10 周。免费评估后你会拿到带里程碑日期的固定时间表，每一步进度都可见。",
  },
  {
    q: "交付时我到底拿到什么？",
    a: "完整源码、部署与文档、API 说明。项目结构保证你（或任何开发者）能接手扩展——无锁定、无混淆。",
  },
  {
    q: "如何开始？",
    a: "提交咨询表单或发邮件描述想法。48 小时内你会收到技术方向和透明报价——免费，且无继续合作的承诺。",
  },
  {
    q: "AI 模型费用怎么算？",
    a: "AI 项目使用你自己的 API 账号，成本随用量走。我为效率设计：缓存、提示纪律与模型路由，压低每次请求的开销。",
  },
  {
    q: "项目中需求变了怎么办？",
    a: "约定范围内的小调整不加钱。涉及范围或架构的变化会事先讨论，在继续之前就时间表与价格达成一致。",
  },
];

const projectsZh: DisplayProject[] = [
  {
    slug: "alloomi",
    title: "Alloomi",
    category: "AI",
    kind: "Client Project",
    subtitle: "面向专业工作的 AI 数字员工",
    description:
      "面向专业工作（当前聚焦法律）的 AI 数字员工：合同审查与 Word 内改签、有据可查的检索备忘录、基于团队模板的起草，以及对案件的持续跟进——外加会议、交接与进度汇报的“日常工作”层。Web 应用与桌面端（macOS / Windows / Linux）。",
    duration: "持续维护",
    stackCount: 5,
    highlightCount: 4,
    tech: ["检索增强（RAG）", "Word 文档处理", "Web + 桌面端", "自学习技能（Skills）", "安全与隐私控制"],
    cover: "/screenshots/alloomi.png",
    coverAlt: "Alloomi 官网首页——蓝橙渐变背景与 AI 数字员工主视觉",
    coverKind: "screenshot",
    liveUrl: "https://alloomi.ai",
    overview: [
      { label: "状态", value: "已上线" },
      { label: "类别", value: "AI · 法律科技" },
      { label: "技术栈", value: "5 项" },
      { label: "亮点", value: "4" },
    ],
    highlights: [
      {
        title: "合同审查与改签",
        desc: "把对方修改与你的客户指示和谈判历史对照，逐条给出理由，再在原 Word 文件中接受或修改。",
      },
      {
        title: "有据可查的检索",
        desc: "检索备忘录把每个结论连到法条或判例，并标出仍待确认的事实；可接入本地检索来源。",
      },
      {
        title: "可复用技能",
        desc: "把团队偏好与模式沉淀为可复用的技能，随工作持续精化。",
      },
      {
        title: "案件跟进闭环",
        desc: "新草稿、期限与客户变化自动转成具体下一步，关键动作始终由人批准。",
      },
    ],
    approach: "产品定位是员工而不是聊天框：跨项目与文档保持上下文，主动推进工作，关键动作始终经过人工确认。",
    note: "客户项目，线上：alloomi.ai",
  },
  {
    slug: "news-hacker",
    title: "News Hacker",
    category: "Web",
    kind: "Client Project",
    subtitle: "科技新闻聚合平台",
    description:
      "持续更新的科技新闻平台：跨 AI、安全、产品与工程领域的故事采集、去重与策展——含分类信息流、热榜、搜索与 RSS。",
    duration: "持续维护",
    stackCount: 5,
    highlightCount: 4,
    tech: ["Next.js", "Node.js", "定时管线", "RSS API", "TypeScript"],
    cover: "/screenshots/newshacker.png",
    coverAlt: "News Hacker 首页——带分类筛选的科技新闻聚合信息流",
    coverKind: "screenshot",
    liveUrl: "https://newshacker.me",
    overview: [
      { label: "状态", value: "已上线" },
      { label: "类别", value: "Web 平台" },
      { label: "技术栈", value: "5 项" },
      { label: "亮点", value: "4" },
    ],
    highlights: [
      {
        title: "多源聚合",
        desc: "定时采集器从多个来源拉取，去重与排序后，首页无需人工编辑即保持信息密度。",
      },
      {
        title: "分类与热榜",
        desc: "按主题划分信息流——AI、加密、安全、编程、产品等——热榜呈现当天动态。",
      },
      {
        title: "搜索与归档",
        desc: "对故事归档做全文搜索与时间筛选，老文章依然可达。",
      },
      {
        title: "RSS 分发",
        desc: "公开 RSS 端点保持订阅同步，也方便任何平台集成。",
      },
    ],
    approach: "管线定时运行，站点自动更新；界面保持轻量、移动优先，随时可读。",
    note: "客户项目，线上：newshacker.me",
  },
  {
    slug: "superpower-health",
    title: "Superpower",
    category: "Web",
    kind: "Client Project",
    subtitle: "健康会员与生物标志物检测",
    description:
      "美国健康会员的营销与商务体验：100+ 生物标志物血检、个性化方案与 AI 健康问答——含结账、捆绑、礼品与企业计划。",
    duration: "持续维护",
    stackCount: 5,
    highlightCount: 4,
    tech: ["无头商务", "CMS 内容引擎", "会员 App 漏斗", "SEO 与对比页", "分析与 A/B 实验"],
    cover: "/screenshots/superpower.png",
    coverAlt: "Superpower 官网主视觉——雪地中的血检试管与节日会员优惠",
    coverKind: "screenshot",
    liveUrl: "https://superpower.com",
    overview: [
      { label: "状态", value: "已上线" },
      { label: "类别", value: "健康 / SaaS" },
      { label: "技术栈", value: "5 项" },
      { label: "亮点", value: "4" },
    ],
    highlights: [
      {
        title: "转化优先的架构",
        desc: "处处只有一个主行动：清晰的价格卡、信任要素与异议处理 FAQ，全部把访客导向开通会员。",
      },
      {
        title: "捆绑、礼品与企业计划",
        desc: "多条购买路径——仅会员、血检 + 基因组捆绑、礼品与 B2B 企业计划——各有独立结账流程。",
      },
      {
        title: "SEO 对比内容",
        desc: "结构化的对比页承接研究阶段流量，导入转化漏斗。",
      },
      {
        title: "网站到 App 的漏斗",
        desc: "营销站干净地交接给会员 App，结果、方案与临床支持都在 App 内。",
      },
    ],
    approach: "站点按漏斗工程化：价格、信任要素与 FAQ 按实验调优；内容页同时服务人和搜索引擎。",
    note: "客户项目，线上：superpower.com",
  },
  {
    slug: "kailash-energy",
    title: "Kailash Energy",
    category: "Web",
    kind: "Client Project",
    subtitle: "跨境 DTC 电商",
    description:
      "面向喜马拉雅与藏地文化商品的 Shopify 商店——珠宝、法物与供品——围绕叙事化商品陈列、活动页与会员奖励构建。",
    duration: "持续维护",
    stackCount: 5,
    highlightCount: 4,
    tech: ["Shopify 主题开发", "叙事化商品集合", "测验与活动漏斗", "会员奖励", "多币种结账"],
    cover: "/screenshots/kailash.png",
    coverAlt: "Kailash Energy 店铺首页——喜马拉雅织女与织机主视觉",
    coverKind: "screenshot",
    liveUrl: "https://kailashenergy.com",
    overview: [
      { label: "状态", value: "已上线" },
      { label: "类别", value: "电商" },
      { label: "技术栈", value: "5 项" },
      { label: "亮点", value: "4" },
    ],
    highlights: [
      {
        title: "叙事化商品陈列",
        desc: "产品不只按类目组织，还按材质故事与心意组织——“材质诗”、“召唤”——引导发现并提升客单价。",
      },
      {
        title: "交互式测验漏斗",
        desc: "一句“你的心咒是什么”把首次访客个性化地带进集合页。",
      },
      {
        title: "活动与加购",
        desc: "季节优惠与法事加购（酥油灯、经幡）叠加在任意订单上，结构为重复互动设计。",
      },
      {
        title: "奖励与内容层",
        desc: "会员奖励计划加故事与声景内容，让品牌在两次购买之间保持鲜活。",
      },
    ],
    approach: "陈列以故事领先，而不是类目树：材质、心意与法事语境塑造整条浏览路径。",
    note: "客户项目，线上：kailashenergy.com",
  },
  {
    slug: "ai-media-studio",
    title: "AI Media Studio",
    category: "AI",
    kind: "Personal Project",
    subtitle: "AI 图像与视频生成平台",
    description: "跨多个模型提供商的图像与视频统一工作台。一个界面、一份历史，作品库把每次生成都当作一等资产。",
    duration: "持续维护",
    stackCount: 6,
    highlightCount: 4,
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "LLM APIs", "PostgreSQL"],
    cover: "/covers/ai-media-studio.jpg",
    coverAlt: "概念封面——暖象牙台面上铜、玫瑰与鼠尾草色的磨砂玻璃板",
    coverKind: "concept",
    overview: [
      { label: "状态", value: "进行中" },
      { label: "类别", value: "AI 平台" },
      { label: "技术栈", value: "6 项" },
      { label: "亮点", value: "4" },
    ],
    highlights: [
      {
        title: "多提供商生成",
        desc: "单一界面切换图像与视频模型；生成带完整提示与参数历史。",
      },
      {
        title: "作品优先的作品库",
        desc: "每个输出都被保存、标记、可浏览——个人资产库而不是散落的下载。",
      },
      {
        title: "提示工作台",
        desc: "结构化提示构建，带风格预设与参数控制，为迭代而生而非一次性生成。",
      },
      {
        title: "轻量部署",
        desc: "静态优先架构、极小 API 面，免费级即可部署，无需付费数据库。",
      },
    ],
    approach: "提供商 API 被归一化到同一个生成契约：新模型是配置变更而非重构。界面深色、信息密集，为评审与迭代速度优化。",
    note: "这是我正在开发的个人项目——不是已交付的客户案例。",
  },
  {
    slug: "ai-dev-tools",
    title: "AI Dev Tools & Automation",
    category: "Automation",
    kind: "Experimental",
    subtitle: "AI 辅助开发与工作流工具",
    description: "一套小而锋利的工具：AI 辅助代码评审、工作流自动化与数据管线，把数小时的重复工程压缩到几分钟。",
    duration: "持续维护",
    stackCount: 5,
    highlightCount: 4,
    tech: ["TypeScript", "Node.js", "CLI", "LLM APIs", "GitHub Actions"],
    cover: "/covers/ai-dev-tools.jpg",
    coverAlt: "概念封面——铜杆与灰绿线圈连接的象牙色动态机械雕塑",
    coverKind: "concept",
    overview: [
      { label: "状态", value: "实验性" },
      { label: "类别", value: "工具" },
      { label: "技术栈", value: "5 项" },
      { label: "亮点", value: "4" },
    ],
    highlights: [
      {
        title: "AI 代码评审",
        desc: "结构化评审在问题落地前标记风险、风格与安全——每条发现都有理由。",
      },
      {
        title: "工作流自动化",
        desc: "同步、转换、通知的任务链以数据定义，定时调度，单一仪表盘可观测。",
      },
      {
        title: "数据管线",
        desc: "抓取、清洗、聚合的任务执行器，设计上就是“无聊”的：幂等、有日志、可重试。",
      },
      {
        title: "CLI 优先的人机工效",
        desc: "每个工具都是可脚本化的小 CLI，终端与 CI 通用。",
      },
    ],
    approach: "每个工具刻意小而可组合。LLM 调用被严格的提示与输出校验包裹，自动化保持可预期；全部跑在免费或自托管基础设施上。",
    note: "实验性工具——能力在演进，结果因负载而异。非客户交付。",
  },
  {
    slug: "open-source",
    title: "Open-Source Contributions & Tools",
    category: "Open Source",
    kind: "Open Source",
    subtitle: "社区贡献与自研工具",
    description: "持续贡献线：上游项目的修复与功能，外加发布的小型开放工具，供其他团队直接使用与构建。",
    duration: "持续维护",
    stackCount: 5,
    highlightCount: 4,
    tech: ["TypeScript", "Python", "Shell", "CI/CD", "Docs"],
    cover: "/covers/open-source.jpg",
    coverAlt: "概念封面——铜环与灰绿玻璃珠构成的平衡星图吊饰",
    coverKind: "concept",
    overview: [
      { label: "状态", value: "进行中" },
      { label: "类别", value: "开源" },
      { label: "技术栈", value: "5 项" },
      { label: "亮点", value: "4" },
    ],
    highlights: [
      {
        title: "上游贡献",
        desc: "进入维护中项目的 bug 修复与功能，带测试覆盖与评审纪律。",
      },
      {
        title: "自研工具",
        desc: "针对常见痛点的聚焦小工具：解析、生成、迁移——开箱即用。",
      },
      {
        title: "文档与复现",
        desc: "每个贡献都带最小复现实例与文档，修复能存活在 issue 之外。",
      },
      {
        title: "友好的许可",
        desc: "宽松许可与干净历史，公司与个人都能无摩擦集成。",
      },
    ],
    approach: "开源既是练习也是产品：贡献保持基本功锋利，发布的工具是客户工作的真实接口——展示一个项目如何交付、并被记录。",
    note: "持续的社区与个人工作。没有把任何单项贡献包装成商业交付。",
  },
  {
    slug: "cross-border-commerce",
    title: "Cross-Border Commerce Site",
    category: "Web",
    kind: "Personal Project",
    subtitle: "多市场 storefront",
    description: "为跨市场销售构建的跨境电子商务 storefront：本地化商品页、多币种定价，以及扛得住真实结账边缘情况的订单流。",
    duration: "6 周",
    stackCount: 5,
    highlightCount: 4,
    tech: ["Next.js", "TypeScript", "Stripe", "i18n", "Cloudflare Pages"],
    cover: "/covers/cross-border-commerce.jpg",
    coverAlt: "概念封面——象牙色地球仪、纸包包裹与铜色缎带",
    coverKind: "concept",
    overview: [
      { label: "周期", value: "6 周" },
      { label: "类别", value: "电商" },
      { label: "技术栈", value: "5 项" },
      { label: "亮点", value: "4" },
    ],
    highlights: [
      {
        title: "本地化商品目录",
        desc: "各市场共享数据、独立内容，一次编辑全渠道生效。",
      },
      {
        title: "多币种结账",
        desc: "区域定价走同一支付通道，降低国际买家弃购。",
      },
      {
        title: "边缘性能",
        desc: "静态优先的边缘渲染：任何地区都快首屏，无需付费后端。",
      },
      {
        title: "订单可观测性",
        desc: "订单、退款与履约状态的紧凑管理视图——足以经营商店，小到可维护。",
      },
    ],
    approach: "storefront 是静态优先的产品加一层薄 API，可上免费托管。商务逻辑保持无聊且可测；一切花哨都隔离在结账背后。",
    note: "用于商务实验的个人项目——不是面向外部客户交付的案例。",
  },
];

type Dict = {
  lang: Lang;
  ui: UI;
  services: Service[];
  pricing: PricingTier[];
  faqs: { q: string; a: string }[];
  projects: DisplayProject[];
};

const dict: Record<Lang, Dict> = {
  en: {
    lang: "en",
    ui: uiEn,
    services: servicesEn,
    pricing: pricingEn,
    faqs: faqsEn,
    projects: projectsEn.map(toDisplay),
  },
  zh: {
    lang: "zh",
    ui: uiZh,
    services: servicesZh,
    pricing: pricingZh,
    faqs: faqsZh,
    projects: projectsZh,
  },
};

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  d: Dict;
};

const LangContext = createContext<Ctx>({ lang: "en", setLang: () => {}, d: dict.en });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("oblossom-lang");
      if (saved === "zh" || saved === "en") setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("oblossom-lang", l);
    } catch {}
  };

  return <LangContext.Provider value={{ lang, setLang, d: dict[lang] }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

export function useT() {
  const { d } = useLang();
  return d.ui;
}

export function useContent() {
  const { d } = useLang();
  return { services: d.services, pricing: d.pricing, faqs: d.faqs, projects: d.projects };
}
