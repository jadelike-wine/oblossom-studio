import { CheckCircle2 } from "lucide-react";
import type { Service } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { TechChip } from "@/components/TechChip";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Reveal delay={index * 70}>
      <article className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
        <div className="flex items-start justify-between">
          <span className="text-xs font-semibold tracking-[0.2em] text-copper">{service.num}</span>
          <span className="rounded-full border border-line bg-bg-alt px-2.5 py-1 text-[11px] font-medium text-mute">
            {service.price}
          </span>
        </div>
        <h3 className="mt-5 text-[17px] font-semibold text-ink">{service.title}</h3>
        <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-mute">{service.desc}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {service.tags.map((t) => (
            <TechChip key={t} label={t} />
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <span className="inline-flex items-center gap-1.5 text-[12px] text-mute">
            <CheckCircle2 size={13} className="text-sage" />
            {service.note}
          </span>
          <span className="text-[12px] font-medium text-mute/80">{service.duration}</span>
        </div>
      </article>
    </Reveal>
  );
}
