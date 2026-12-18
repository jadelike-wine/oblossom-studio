"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Terminal, GitFork, Zap, Layers, Bot, Plug } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectCard } from "@/components/ProjectCard";
import { PricingCard } from "@/components/PricingCard";
import { FaqAccordion } from "@/components/Faq";
import { ContactForm } from "@/components/ContactForm";
import { useContent, useT } from "@/lib/i18n";

const whyIcons = [Zap, Bot, Sparkles, GitFork];

export default function HomePage() {
  const t = useT();
  const { services, pricing, faqs, projects } = useContent();
  const heroProject = projects.find((p) => p.slug === "ai-media-studio") ?? projects[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 py-20 md:grid-cols-[1.1fr_0.9fr] md:px-5 md:py-28">
          <div>
            <Reveal>
              <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.22em] text-copper uppercase">
                <span className="inline-block h-px w-8 bg-copper" />
                {site.name} · {t.hero.tagline}
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink sm:text-5xl lg:text-[3.6rem]">
                {t.hero.slogan}
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-mute">{t.hero.sub}</p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13.5px] font-semibold text-bg transition-all hover:-translate-y-px hover:shadow-lift"
                >
                  {t.hero.explore}
                  <ArrowRight size={15} className="text-copper" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3 text-[13.5px] font-semibold text-ink transition-all hover:-translate-y-px hover:border-copper hover:text-copper"
                >
                  {t.hero.start}
                </Link>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-7">
                {t.hero.stats.map((s) => (
                  <div key={s.l}>
                    <dt className="sr-only">{s.l}</dt>
                    <dd className="font-display text-2xl font-medium text-ink">
                      {s.v}
                      <span className="ml-2 font-sans text-[12px] font-normal tracking-wide text-mute lowercase">{s.l}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <Reveal delay={200} className="hidden md:block">
            <div className="relative">
              <div className="rounded-2xl border border-line bg-card p-3 shadow-lift">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-bg-alt">
                  <Image
                    src={heroProject.cover}
                    alt={heroProject.coverAlt}
                    fill
                    priority
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-xl border border-line bg-card px-4 py-3 shadow-soft">
                <p className="text-[11px] font-medium tracking-wide text-mute">{t.hero.liveName}</p>
                <p className="mt-0.5 text-[13px] font-semibold text-copper">{t.hero.liveLabel}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-20 border-t border-line bg-bg-alt/50">
        <div className="mx-auto max-w-[1200px] px-4 py-20 md:px-5 md:py-24">
          <SectionHeading index="01" eyebrow={t.services.eyebrow} title={t.services.title} sub={t.services.sub} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
            <Reveal delay={services.length * 70}>
              <div className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-line bg-transparent p-6 text-center">
                <Layers size={22} className="mx-auto text-copper" />
                <h3 className="mt-4 text-[15px] font-semibold text-ink">{t.services.moreTitle}</h3>
                <p className="mx-auto mt-2 max-w-[240px] text-[13px] leading-relaxed text-mute">
                  {t.services.moreDesc}
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 self-center text-[13px] font-semibold text-copper hover:underline"
                >
                  {t.services.moreCta} <ArrowRight size={13} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="scroll-mt-20">
        <div className="mx-auto max-w-[1200px] px-4 py-20 md:px-5 md:py-24">
          <SectionHeading
            index="02"
            eyebrow={t.projects.eyebrow}
            title={t.projects.title}
            sub={t.projects.sub}
          />
          <div className="grid gap-5 md:grid-cols-2">
            {projects.slice(0, 6).map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
          <Reveal delay={120}>
            <div className="mt-8 text-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-copper hover:underline"
              >
                {t.projects.viewAll} <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why choose us */}
      <section id="why" className="scroll-mt-20 border-t border-line bg-bg-alt/50">
        <div className="mx-auto max-w-[1200px] px-4 py-20 md:px-5 md:py-24">
          <SectionHeading index="03" eyebrow={t.why.eyebrow} title={t.why.title} sub={t.why.sub} />
          <div className="grid gap-5 sm:grid-cols-2">
            {t.why.items.map((item, i) => {
              const Icon = whyIcons[i];
              return (
                <Reveal key={i} delay={i * 80}>
                  <div className="flex h-full gap-5 rounded-2xl border border-line bg-card p-6 shadow-soft">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-copper/10 text-copper">
                      <Icon size={19} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.2em] text-mute">{String(i + 1).padStart(2, "0")}</p>
                      <h3 className="mt-1 text-[15.5px] font-semibold text-ink">{item.title}</h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-mute">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20">
        <div className="mx-auto max-w-[1200px] px-4 py-20 md:px-5 md:py-24">
          <SectionHeading index="04" eyebrow={t.pricing.eyebrow} title={t.pricing.title} sub={t.pricing.sub} />
          <div className="grid gap-5 md:grid-cols-3">
            {pricing.map((tier, i) => (
              <PricingCard key={tier.id} tier={tier} index={i} mostCommon={t.pricing.mostCommon} />
            ))}
          </div>
          <Reveal delay={150}>
            <p className="mt-8 text-center text-[12.5px] text-mute">{t.pricing.note}</p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-line bg-bg-alt/50">
        <div className="mx-auto max-w-[1200px] px-4 py-20 md:px-5 md:py-24">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading index="05" eyebrow={t.faq.eyebrow} title={t.faq.title} sub={t.faq.sub} />
            <Reveal delay={100}>
              <FaqAccordion items={faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20">
        <div className="mx-auto max-w-[1200px] px-4 py-20 md:px-5 md:py-24">
          <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <div className="md:sticky md:top-24">
                <SectionHeading
                  index="06"
                  eyebrow={t.contact.eyebrow}
                  title={t.contact.title}
                  sub={t.contact.sub}
                />
                <div className="space-y-4">
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-3 rounded-xl border border-line bg-card p-4 shadow-soft transition-colors hover:border-copper"
                  >
                    <Plug size={17} className="text-copper" />
                    <div>
                      <p className="text-[12px] text-mute">{t.contact.emailLabel}</p>
                      <p className="text-[14px] font-medium text-ink">{site.email}</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 rounded-xl border border-line bg-card p-4 shadow-soft">
                    <Terminal size={17} className="text-sage" />
                    <div>
                      <p className="text-[12px] text-mute">{t.contact.responseLabel}</p>
                      <p className="text-[14px] font-medium text-ink">{t.contact.responseValue}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-2xl border border-line bg-card p-6 shadow-soft md:p-8">
                <h3 className="text-[16px] font-semibold text-ink">{t.contact.inquiryTitle}</h3>
                <p className="mt-1.5 mb-6 text-[12.5px] text-mute">{t.contact.inquiryNote}</p>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
