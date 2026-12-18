"use client";

import { ProjectsGrid } from "@/components/ProjectsGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { useT } from "@/lib/i18n";

export default function ProjectsPage() {
  const t = useT();
  const p = t.projectsPage;

  return (
    <section className="border-b border-line bg-bg-alt/40">
      <div className="mx-auto max-w-[1200px] px-4 pt-16 py-12 md:px-5 md:py-16">
        <SectionHeading index="02" eyebrow={p.eyebrow} title={p.title} sub={p.sub} />
      </div>
      <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-5">
        <ProjectsGrid />
      </div>
    </section>
  );
}
