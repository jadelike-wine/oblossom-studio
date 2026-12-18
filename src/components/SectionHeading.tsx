import { Reveal } from "@/components/Reveal";

export function SectionHeading({
  index,
  eyebrow,
  title,
  sub,
}: {
  index: string;
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <Reveal>
      <div className="mb-10 flex flex-col gap-4 md:mb-14">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold tracking-[0.25em] text-copper uppercase">{index} —</span>
          <span className="text-xs font-semibold tracking-[0.25em] text-mute uppercase">{eyebrow}</span>
        </div>
        <div>
          <h2 className="font-display text-3xl leading-tight font-medium tracking-tight text-ink md:text-4xl">{title}</h2>
          {sub ? <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-mute">{sub}</p> : null}
        </div>
      </div>
    </Reveal>
  );
}
