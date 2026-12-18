"use client";

import Link from "next/link";
import { GitFork, MapPin, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useT } from "@/lib/i18n";

const skillItems = [
  ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vite"],
  ["Node.js", "REST", "GraphQL", "OAuth 2.0", "WebSockets"],
  ["LLM apps", "RAG pipelines", "Agents", "Prompt engineering", "Model routing"],
  ["PostgreSQL", "Redis", "Scheduling", "CI/CD", "Data pipelines"],
  ["Docker", "Cloudflare Pages", "Edge rendering", "Monitoring", "Zero-cost deploys"],
];

export default function AboutPage() {
  const t = useT();
  const a = t.about;

  return (
    <section className="border-b border-line bg-bg-alt/40">
      <div className="mx-auto max-w-[1200px] px-4 pt-16 py-12 md:px-5 md:py-16">
        <Reveal>
          <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.22em] text-copper uppercase">
            <span className="inline-block h-px w-8 bg-copper" />
            {a.eyebrow}
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink md:text-5xl">
            {a.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mute">{a.sub}</p>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-9 grid gap-8 text-[14px] leading-relaxed text-mute lg:grid-cols-2">
            <p>{a.p1}</p>
            <p>{a.p2}</p>
          </div>
        </Reveal>
        <Reveal delay={160}>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-5 border-t border-line pt-8">
            {a.stats.map((s) => (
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
        <SectionHeading index="04" eyebrow={a.skillsEyebrow} title={a.skillsTitle} sub={a.skillsSub} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillItems.map((items, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="h-full rounded-2xl border border-line bg-card p-5 shadow-soft">
                <h3 className="text-[14px] font-semibold text-ink">{a.skillGroups[i]}</h3>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {items.map((it) => (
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
          <SectionHeading index="05" eyebrow={a.journeyEyebrow} title={a.journeyTitle} />
          <ol className="relative space-y-8 border-l border-line pl-7">
            {a.journey.map((p, i) => (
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
              <h2 className="font-display text-xl font-medium text-ink">{a.ctaTitle}</h2>
              <p className="mt-1.5 text-[13px] text-mute">{a.ctaDesc}</p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-alt px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-copper hover:text-copper"
              >
                <GitFork size={14} />
                {a.seeWork}
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-bg transition-transform hover:-translate-y-px"
              >
                {a.start} <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
