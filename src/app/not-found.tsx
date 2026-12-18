"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";

export default function NotFound() {
  const t = useT();
  const n = t.notFound;

  return (
    <section className="flex min-h-[60vh] items-center">
      <div className="mx-auto max-w-[1200px] px-4 py-24 text-center md:px-5">
        <p className="text-[12px] font-semibold tracking-[0.25em] text-copper uppercase">{n.label}</p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-ink md:text-5xl">{n.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-mute">{n.desc}</p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13.5px] font-semibold text-bg transition-transform hover:-translate-y-px"
        >
          {n.back}
        </Link>
      </div>
    </section>
  );
}
