"use client";

import { useState } from "react";
import { projectCategories } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { useContent, useT } from "@/lib/i18n";

export function ProjectsGrid() {
  const categories = projectCategories.filter((c) => c !== "All");
  const [active, setActive] = useState<string>("All");
  const { projects } = useContent();
  const t = useT();

  const catLabel = (c: string) => (c === "All" ? t.projectsPage.all : t.projectsPage.categories[c] ?? c);
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <Reveal>
        <div className="flex flex-wrap gap-2">
          {(["All", ...categories] as const).map((c) => {
            const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
            const isActive = active === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12.5px] font-medium transition-all ${
                  isActive
                    ? "border-ink bg-ink text-bg"
                    : "border-line bg-card text-mute hover:border-copper hover:text-copper"
                }`}
              >
                {catLabel(c)}
                <span className={`text-[11px] ${isActive ? "text-bg/60" : "text-mute/60"}`}>{count}</span>
              </button>
            );
          })}
        </div>
      </Reveal>
      <div key={active} className="mt-8 grid gap-5 md:grid-cols-2">
        {visible.map((p, i) => (
          <Reveal key={p.slug} delay={i * 60}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>
      {visible.length === 0 ? <p className="py-16 text-center text-[13.5px] text-mute">{t.projectsPage.empty}</p> : null}
      <Reveal delay={100}>
        <p className="mt-10 text-center text-[12.5px] text-mute">{t.projectsPage.bottomNote}</p>
      </Reveal>
    </div>
  );
}
