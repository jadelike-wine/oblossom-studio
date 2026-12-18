import type { Metadata } from "next";
import { Check, Github, Mail, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with OBlossom — free scoping, transparent estimates, reply within 48 hours.",
};

const steps = [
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
];

const promises = [
  {
    icon: Check,
    title: "Free requirement assessment",
    desc: "Every inquiry gets a technical direction and estimate within 48 hours — and it costs nothing to get it.",
  },
  {
    icon: ShieldCheck,
    title: "Milestone-based delivery",
    desc: "Work advances milestone by milestone. Each stage is confirmed before the next one starts; progress is never a black box.",
  },
  {
    icon: Github,
    title: "Complete source handover",
    desc: "All code, all docs, all access. No proprietary lock-in: the project is yours from the first commit.",
  },
  {
    icon: Mail,
    title: "Post-launch support",
    desc: "30 days of bug fixes included after every delivery, with maintenance available as an ongoing partner plan.",
  },
];

export default function ContactPage() {
  return (
    <section className="border-b border-line bg-bg-alt/40">
      <div className="mx-auto max-w-[1200px] px-4 pt-16 py-12 md:px-5 md:py-16">
        <Reveal>
          <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.22em] text-copper uppercase">
            <span className="inline-block h-px w-8 bg-copper" />
            06 — Contact
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink md:text-5xl">
            Let&apos;s build something real
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mute">
            {site.name} works at studio scale: a small number of projects at a time, each one engineered by a
            single accountable developer. The process is simple, the price is fixed up front, and the source code
            is always fully yours.
          </p>
        </Reveal>

        <div className="mt-12">
          <SectionHeading index="01" eyebrow="Process" title="Four steps, start to handover" sub="Simple on purpose — you should never need a project manager to know what's happening." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.num} delay={i * 70}>
                <div className="h-full rounded-2xl border border-line bg-card p-5 shadow-soft">
                  <span className="font-display text-2xl font-medium text-copper">{s.num}</span>
                  <h3 className="mt-3 text-[14.5px] font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-mute">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 py-14 md:px-5">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading index="02" eyebrow="Commitments" title="What you can rely on" />
            <div className="grid gap-4 sm:grid-cols-2">
              {promises.map((p, i) => {
                const Icon = p.icon;
                return (
                  <Reveal key={p.title} delay={i * 70}>
                    <div className="h-full rounded-2xl border border-line bg-card p-5 shadow-soft">
                      <Icon size={18} className="text-copper" />
                      <h3 className="mt-3 text-[14px] font-semibold text-ink">{p.title}</h3>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-mute">{p.desc}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            <Reveal delay={150}>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 rounded-xl border border-line bg-card p-4 shadow-soft transition-colors hover:border-copper"
                >
                  <Mail size={16} className="shrink-0 text-copper" />
                  <div>
                    <p className="text-[11.5px] text-mute">Email</p>
                    <p className="text-[13.5px] font-medium text-ink">{site.email}</p>
                  </div>
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-line bg-card p-4 shadow-soft transition-colors hover:border-copper"
                >
                  <Github size={16} className="shrink-0 text-copper" />
                  <div>
                    <p className="text-[11.5px] text-mute">GitHub</p>
                    <p className="text-[13.5px] font-medium text-ink">{site.githubLabel}</p>
                  </div>
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <div className="rounded-2xl border border-line bg-card p-6 shadow-lift md:p-8">
              <h2 className="text-[17px] font-semibold text-ink">Project inquiry</h2>
              <p className="mt-1.5 mb-6 text-[12.5px] text-mute">
                The form opens a pre-filled email in your mail client — it sends directly to {site.email} and
                stores nothing.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
