import { Check } from "lucide-react";
import type { PricingTier } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export function PricingCard({ tier, index, mostCommon }: { tier: PricingTier; index: number; mostCommon: string }) {
  return (
    <Reveal delay={index * 80}>
      <div
        className={`relative flex h-full flex-col rounded-2xl border p-7 ${
          tier.featured
            ? "border-copper/50 bg-card shadow-lift"
            : "border-line bg-card shadow-soft"
        }`}
      >
        {tier.featured ? (
          <span className="absolute -top-3 left-6 rounded-full bg-copper px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-white uppercase">
            {mostCommon}
          </span>
        ) : null}
        <h3 className="text-[17px] font-semibold text-ink">{tier.name}</h3>
        <p className="mt-2 flex-1 text-[13px] leading-relaxed text-mute">{tier.tagline}</p>
        <div className="mt-5">
          <span className="font-display text-3xl font-medium tracking-tight text-ink">{tier.price}</span>
          <span className="ml-2 text-[12.5px] text-mute">{tier.priceNote}</span>
        </div>
        <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
          {tier.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-[13px] leading-snug text-ink/85">
              <Check size={14} className="mt-0.5 shrink-0 text-sage" />
              {f}
            </li>
          ))}
        </ul>
        <a
          href="/contact"
          className={`mt-7 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all hover:-translate-y-px ${
            tier.featured ? "bg-copper text-white hover:bg-copper-deep" : "border border-ink/20 text-ink hover:border-copper hover:text-copper"
          }`}
        >
          {tier.cta}
        </a>
      </div>
    </Reveal>
  );
}
