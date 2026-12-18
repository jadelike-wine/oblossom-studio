"use client";

import { Check, GitCommit, Mail, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { useT } from "@/lib/i18n";

const promiseIcons = [Check, ShieldCheck, GitCommit, Mail];

export default function ContactPage() {
  const t = useT();
  const c = t.contactPage;

  return (
    <section className="border-b border-line bg-bg-alt/40">
      <div className="mx-auto max-w-[1200px] px-4 pt-16 py-12 md:px-5 md:py-16">
        <Reveal>
          <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.22em] text-copper uppercase">
            <span className="inline-block h-px w-8 bg-copper" />
            {c.eyebrow}
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink md:text-5xl">
            {c.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mute">{c.intro}</p>
        </Reveal>

        <div className="mt-12">
          <SectionHeading
            index="01"
            eyebrow={c.processEyebrow}
            title={c.processTitle}
            sub={c.processSub}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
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
            <SectionHeading index="02" eyebrow={c.commitEyebrow} title={c.commitTitle} />
            <div className="grid gap-4 sm:grid-cols-2">
              {c.promises.map((p, i) => {
                const Icon = promiseIcons[i];
                return (
                  <Reveal key={i} delay={i * 70}>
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
                    <p className="text-[11.5px] text-mute">{c.emailLabel}</p>
                    <p className="text-[13.5px] font-medium text-ink">{site.email}</p>
                  </div>
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <div className="rounded-2xl border border-line bg-card p-6 shadow-lift md:p-8">
              <h2 className="text-[17px] font-semibold text-ink">{c.formTitle}</h2>
              <p className="mt-1.5 mb-6 text-[12.5px] text-mute">{c.formNote}</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
