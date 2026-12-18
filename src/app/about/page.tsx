import type { Metadata } from "next";
import Link from "next/link";
import { GitFork, MapPin, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description: "OBlossom is an independent digital studio focused on AI applications, web products and automation.",
};

const skillGroups = [
  {
    title: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    title: "Backend & APIs",
    items: ["Node.js", "REST", "GraphQL", "OAuth 2.0", "WebSockets"],
  },
  {
    title: "AI Engineering",
    items: ["LLM apps", "RAG pipelines", "Agents", "Prompt engineering", "Model routing"],
  },
  {
    title: "Data & Automation",
    items: ["PostgreSQL", "Redis", "Scheduling", "CI/CD", "Data pipelines"],
  },
  {
    title: "Infrastructure",
    items: ["Docker", "Cloudflare Pages", "Edge rendering", "Monitoring", "Zero-cost deploys"],
  },
];

const principles = [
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
];

export default function AboutPage() {
  return (
    <section className="border-b border-line bg-bg-alt/40">
      <div className="mx-auto max-w-[1200px] px-4 pt-16 py-12 md:px-5 md:py-16">
        <Reveal>
          <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.22em] text-copper uppercase">
            <span className="inline-block h-px w-8 bg-copper" />
            03 — About
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink md:text-5xl">
            One studio. One standard.
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mute">{site.tagline} · {site.name}</p>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-9 grid gap-8 text-[14px] leading-relaxed text-mute lg:grid-cols-2">
            <p>
              OBlossom is an independent digital studio focused on a deliberately narrow range of work: AI
              applications, web products, SaaS MVPs and automation tooling. Small scope means the engineering is
              never diluted — every line of code on every project gets the same attention.
            </p>
            <p>
              The studio is deliberately lean. No account managers, no sales layer, no hand-offs between teams:
              the person who scopes your project is the person who builds it. For founders and small teams that
              means faster answers, cheaper delivery and a product they actually own — complete source code, no
              lock-in.
            </p>
          </div>
        </Reveal>
        <Reveal delay={160}>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-5 border-t border-line pt-8">
            {[
              { v: "AI-first", l: "product focus" },
              { v: "100%", l: "source code delivered" },
              { v: "Remote", l: "worldwide · " },
            ].map((s) => (
              <div key={s.l} className="flex items-center gap-3">
                <dt className="sr-only">{s.l}</dt>
                <dd className="font-display text-2xl font-medium text-ink">{s.v}</dd>
                <span className="flex items-center gap-1.5 text-[12.5px] text-mute">
                  <MapPin size={13} className="text-copper" />
                  {s.l}
                </span>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 pb-16 md:px-5">
        <SectionHeading index="04" eyebrow="Capabilities" title="Core skills" sub="Deep where it matters, broad enough to ship complete products." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 60}>
              <div className="h-full rounded-2xl border border-line bg-card p-5 shadow-soft">
                <h3 className="text-[14px] font-semibold text-ink">{g.title}</h3>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="rounded-full border border-line bg-bg-alt px-2.5 py-1 text-[11.5px] font-medium text-mute"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16">
          <SectionHeading index="05" eyebrow="Journey" title="How the studio got here" />
          <ol className="relative space-y-8 border-l border-line pl-7">
            {principles.map((p, i) => (
              <Reveal key={p.num} delay={i * 70}>
                <li className="relative">
                  <span className="absolute -left-[35px] top-1 flex size-3.5 items-center justify-center rounded-full border-2 border-copper bg-bg" />
                  <p className="text-[11px] font-bold tracking-[0.22em] text-copper uppercase">{p.num}</p>
                  <h3 className="mt-1 text-[16px] font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-mute">{p.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal>
          <div className="mt-16 flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-card p-7 shadow-soft md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-xl font-medium text-ink">Ready to build something?</h2>
              <p className="mt-1.5 text-[13px] text-mute">A free scoping conversation is the fastest way to see if we fit.</p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-alt px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-copper hover:text-copper"
              >
                <GitFork size={14} />
                See the work
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-bg transition-transform hover:-translate-y-px"
              >
                Start a project <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
