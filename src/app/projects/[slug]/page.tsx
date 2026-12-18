import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Info } from "lucide-react";
import { projects, bySlug } from "@/lib/projects";
import { Reveal } from "@/components/Reveal";
import { MockScreen } from "@/components/MockScreen";
import { TechChip } from "@/components/TechChip";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(slug);
  return {
    title: p ? p.title : "Project",
    description: p?.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();

  return (
    <article className="border-b border-line">
      <div className="border-b border-line bg-bg-alt/40">
        <div className="mx-auto max-w-[1200px] px-4 pt-14 pb-10 md:px-5 md:pt-16">
          <Reveal>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-[12.5px] font-medium text-mute transition-colors hover:text-copper"
            >
              <ArrowLeft size={14} />
              All projects
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-line bg-card px-3 py-1 text-[11px] font-semibold tracking-wide text-ink uppercase">
                {p.category}
              </span>
              <span className="rounded-full bg-copper/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-copper-deep uppercase">
                {p.kind}
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl leading-tight font-medium tracking-tight text-ink md:text-4xl">
              {p.title}
            </h1>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-mute">{p.description}</p>
          </Reveal>
          <Reveal delay={160}>
            <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-3">
              {[
                { v: p.duration, l: "Timeline" },
                { v: `${p.stackCount} items`, l: "Technology stack" },
                { v: `${p.highlightCount}`, l: "Case highlights" },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="text-[11px] font-semibold tracking-[0.18em] text-mute uppercase">{s.l}</dt>
                  <dd className="mt-1 font-display text-xl font-medium text-ink">{s.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <TechChip key={t} label={t} />
              ))}
            </div>
            {p.liveUrl ? (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-copper px-5 py-2.5 text-[13px] font-semibold text-[#faf9f5] transition-all hover:-translate-y-px hover:shadow-lift"
              >
                Visit live site
                <ArrowUpRight size={14} />
              </a>
            ) : null}
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-5">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-line bg-card p-3 shadow-soft">
            <div className="overflow-hidden rounded-xl">
              <MockScreen variant={p.mockup} />
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Reveal>
              <h2 className="font-display text-2xl font-medium text-ink">Case overview</h2>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {p.overview.map((o) => (
                  <div key={o.label} className="rounded-xl border border-line bg-card p-4 shadow-soft">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-mute uppercase">{o.label}</p>
                    <p className="mt-1.5 text-[15px] font-semibold text-ink">{o.value}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-5 rounded-xl border border-sage/30 bg-card p-4">
                <p className="flex items-center gap-2 text-[12px] font-semibold tracking-wide text-sage uppercase">
                  <Info size={14} />
                  Honest status
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-mute">{p.note}</p>
              </div>
            </Reveal>
          </div>
          <div>
            <Reveal>
              <h2 className="font-display text-2xl font-medium text-ink">Highlights</h2>
              <ol className="mt-6 space-y-4">
                {p.highlights.map((h, i) => (
                  <li key={h.title} className="flex gap-4 rounded-xl border border-line bg-card p-4.5 shadow-soft">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-copper/10 text-[12px] font-bold text-copper">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="flex items-center gap-2 text-[14px] font-semibold text-ink">
                        {h.title}
                        <Check size={13} className="text-sage" />
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-mute">{h.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-5 rounded-xl border border-line bg-bg-alt/60 p-5">
                <h3 className="text-[13px] font-semibold tracking-wide text-ink uppercase">Approach</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-mute">{p.approach}</p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={100}>
          <div className="mt-14 rounded-2xl border border-line bg-bg-alt/60 p-8 text-center">
            <h2 className="font-display text-2xl font-medium text-ink">Like this direction?</h2>
            <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-mute">
              I take on a small number of projects at a time. Start with a scoping conversation — free and no
              commitment.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13.5px] font-semibold text-bg transition-all hover:-translate-y-px hover:shadow-lift"
            >
              Start a project
            </Link>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
