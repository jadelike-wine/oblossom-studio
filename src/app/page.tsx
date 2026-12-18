import Link from "next/link";
import { ArrowRight, Sparkles, Terminal, GitFork, Zap, Layers, Bot, Plug } from "lucide-react";
import { site, services, pricing, faqs } from "@/lib/site";
import { projects } from "@/lib/projects";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectCard } from "@/components/ProjectCard";
import { PricingCard } from "@/components/PricingCard";
import { FaqAccordion } from "@/components/Faq";
import { MockScreen } from "@/components/MockScreen";
import { ContactForm } from "@/components/ContactForm";

const whyItems = [
  {
    num: "01",
    icon: Zap,
    title: "Lean & Efficient",
    desc: "A studio of one, directly accountable. No account managers, no hand-offs — the person who designs your architecture is the person who writes the code.",
  },
  {
    num: "02",
    icon: Bot,
    title: "AI-Native Development",
    desc: "AI tooling is built into every sprint: faster generation, automated reviews, and products where models are a first-class feature, not a demo.",
  },
  {
    num: "03",
    icon: Sparkles,
    title: "Fast Delivery",
    desc: "MVPs in days-to-weeks. Fixed milestones, visible progress at each step, and production deployments on free-tier infrastructure where possible.",
  },
  {
    num: "04",
    icon: GitFork,
    title: "Open Source Mindset",
    desc: "Complete source code, honest docs, permissive patterns. You can extend, audit and self-host everything — the work stays useful after handover.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 py-20 md:grid-cols-[1.1fr_0.9fr] md:px-5 md:py-28">
          <div>
            <Reveal>
              <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.22em] text-copper uppercase">
                <span className="inline-block h-px w-8 bg-copper" />
                {site.name} · {site.tagline}
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink sm:text-5xl lg:text-[3.6rem]">
                {site.slogan}
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-mute">{site.heroSub}</p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13.5px] font-semibold text-bg transition-all hover:-translate-y-px hover:shadow-lift"
                >
                  Explore Our Work
                  <ArrowRight size={15} className="text-copper" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3 text-[13.5px] font-semibold text-ink transition-all hover:-translate-y-px hover:border-copper hover:text-copper"
                >
                  Start a Project
                </Link>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-7">
                {[
                  { v: "5", l: "service lines" },
                  { v: "100%", l: "source code delivered" },
                  { v: "48h", l: "response time" },
                ].map((s) => (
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
                <div className="overflow-hidden rounded-xl">
                  <MockScreen variant="gallery" />
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-xl border border-line bg-card px-4 py-3 shadow-soft">
                <p className="text-[11px] font-medium tracking-wide text-mute">AI MEDIA STUDIO</p>
                <p className="mt-0.5 text-[13px] font-semibold text-copper">Live project</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-20 border-t border-line bg-bg-alt/50">
        <div className="mx-auto max-w-[1200px] px-4 py-20 md:px-5 md:py-24">
          <SectionHeading
            index="01"
            eyebrow="What I do"
            title="Services"
            sub="Every engagement is scoped for you — these are the five tracks I ship most, each adjustable to your exact requirements."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
            <Reveal delay={services.length * 70}>
              <div className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-line bg-transparent p-6 text-center">
                <Layers size={22} className="mx-auto text-copper" />
                <h3 className="mt-4 text-[15px] font-semibold text-ink">Something more specific?</h3>
                <p className="mx-auto mt-2 max-w-[240px] text-[13px] leading-relaxed text-mute">
                  If your project is a mix of these, tell me — the right track is usually one that doesn&apos;t exist yet.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 self-center text-[13px] font-semibold text-copper hover:underline"
                >
                  Describe it <ArrowRight size={13} />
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
            eyebrow="Selected work"
            title="Projects"
            sub="Work I build and maintain — personal, experimental and open. Each case is labeled honestly; nothing here is presented as a client delivery that isn't one."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
          <Reveal delay={120}>
            <div className="mt-8 text-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-copper hover:underline"
              >
                View all cases <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why choose us */}
      <section id="why" className="scroll-mt-20 border-t border-line bg-bg-alt/50">
        <div className="mx-auto max-w-[1200px] px-4 py-20 md:px-5 md:py-24">
          <SectionHeading
            index="03"
            eyebrow="Why OBlossom"
            title="Why work with this studio"
            sub="Smaller than an agency, sharper than a template. Four principles shape every project."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {whyItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.num} delay={i * 80}>
                  <div className="flex h-full gap-5 rounded-2xl border border-line bg-card p-6 shadow-soft">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-copper/10 text-copper">
                      <Icon size={19} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.2em] text-mute">{item.num}</p>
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
          <SectionHeading
            index="04"
            eyebrow="Transparent ranges"
            title="Pricing"
            sub="Clear ranges, no hidden fees. The final quote is fixed after a free scoping conversation — you always know the price before work starts."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {pricing.map((t, i) => (
              <PricingCard key={t.id} tier={t} index={i} />
            ))}
          </div>
          <Reveal delay={150}>
            <p className="mt-8 text-center text-[12.5px] text-mute">
              Ranges are indicative and configurable per scope. No testimonials, no pressure — the quote you get is
              the quote you pay.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-line bg-bg-alt/50">
        <div className="mx-auto max-w-[1200px] px-4 py-20 md:px-5 md:py-24">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              index="05"
              eyebrow="FAQ"
              title="Questions, answered plainly"
              sub="The things people ask before starting. If yours isn't here, ask directly — it takes a day."
            />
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
                  eyebrow="Get in touch"
                  title="Tell me about your project"
                  sub="A few lines are enough to start: what you're building, who it's for, and roughly when you want it live."
                />
                <div className="space-y-4">
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-3 rounded-xl border border-line bg-card p-4 shadow-soft transition-colors hover:border-copper"
                  >
                    <Plug size={17} className="text-copper" />
                    <div>
                      <p className="text-[12px] text-mute">Email</p>
                      <p className="text-[14px] font-medium text-ink">{site.email}</p>
                    </div>
                  </a>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-line bg-card p-4 shadow-soft transition-colors hover:border-copper"
                  >
                    <GitFork size={17} className="text-copper" />
                    <div>
                      <p className="text-[12px] text-mute">GitHub</p>
                      <p className="text-[14px] font-medium text-ink">{site.githubLabel}</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 rounded-xl border border-line bg-card p-4 shadow-soft">
                    <Terminal size={17} className="text-sage" />
                    <div>
                      <p className="text-[12px] text-mute">Response</p>
                      <p className="text-[14px] font-medium text-ink">Within 48 hours, with direction and estimate</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-2xl border border-line bg-card p-6 shadow-soft md:p-8">
                <h3 className="text-[16px] font-semibold text-ink">Project inquiry</h3>
                <p className="mt-1.5 mb-6 text-[12.5px] text-mute">
                  Opens a pre-filled email — nothing is stored on this site.
                </p>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
