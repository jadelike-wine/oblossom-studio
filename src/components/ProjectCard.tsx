"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { DisplayProject } from "@/lib/i18n";
import { useLang, useT } from "@/lib/i18n";
import { Reveal } from "@/components/Reveal";
import { TechChip } from "@/components/TechChip";

export function ProjectCard({ project, index }: { project: DisplayProject; index: number }) {
  const { lang } = useLang();
  const t = useT();
  const catLabel = lang === "zh" ? t.projectsPage.categories[project.category] : project.category;
  const kindLabel = t.detail.kinds[project.kind] ?? project.kind;

  return (
    <Reveal delay={index * 80}>
      <Link
        href={`/projects/${project.slug}`}
        className="group block h-full overflow-hidden rounded-2xl border border-line bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
      >
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg-alt">
          <Image
            src={project.cover}
            alt={project.coverAlt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute top-3 left-3 rounded-full border border-line bg-card/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-ink backdrop-blur-sm">
            {catLabel}
          </span>
          <span className="absolute top-3 right-3 flex items-center gap-1.5">
            {project.liveUrl ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-copper px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#faf9f5] uppercase">
                Live
                <ExternalLink size={10} />
              </span>
            ) : null}
            <span className="rounded-full bg-ink/70 px-2.5 py-1 text-[10px] font-medium tracking-wide text-bg uppercase backdrop-blur-sm">
              {kindLabel}
            </span>
          </span>
          {project.coverKind === "concept" ? (
            <span className="absolute bottom-3 left-3 rounded-full border border-line/70 bg-card/85 px-2.5 py-1 text-[10px] font-medium tracking-wide text-mute backdrop-blur-sm">
              {t.projectsPage.conceptCover}
            </span>
          ) : null}
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[16px] font-semibold text-ink">{project.title}</h3>
              <p className="mt-1 text-[12.5px] text-mute">{project.subtitle}</p>
            </div>
            <span className="mt-0.5 text-mute transition-all group-hover:translate-x-0.5 group-hover:text-copper">
              <ArrowUpRight size={16} />
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 3).map((t2) => (
              <TechChip key={t2} label={t2} />
            ))}
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
