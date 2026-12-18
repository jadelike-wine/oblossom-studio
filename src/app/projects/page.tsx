import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected work from OBlossom — AI platforms, automation tooling, open source and commerce experiments.",
};

export default function ProjectsPage() {
  return (
    <section className="border-b border-line bg-bg-alt/40">
      <div className="mx-auto max-w-[1200px] px-4 pt-16 py-12 md:px-5 md:py-16">
        <SectionHeading
          index="02"
          eyebrow="Work"
          title="Projects"
          sub="Everything here is work I have actually built. Personal and experimental work is labeled plainly — no case is presented as a client delivery unless it is one."
        />
      </div>
      <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-5">
        <ProjectsGrid />
      </div>
    </section>
  );
}
