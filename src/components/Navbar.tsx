"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Globe, Menu, X } from "lucide-react";
import { site } from "@/lib/site";
import { BlossomMark } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useLang, useT } from "@/lib/i18n";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang } = useLang();
  const t = useT();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const langBtn = (
    <button
      type="button"
      onClick={() => setLang(lang === "en" ? "zh" : "en")}
      aria-label={lang === "en" ? "切换到中文" : "Switch to English"}
      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:border-copper hover:text-copper"
    >
      <Globe size={13} className="text-copper" />
      {lang === "en" ? "中" : "EN"}
    </button>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 md:px-5">
        <Link href="/" className="flex items-center gap-2.5 text-ink" onClick={() => setOpen(false)}>
          <span className="text-ink">
            <BlossomMark />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">{site.name}</span>
          <span className="hidden rounded-full border border-line bg-bg-alt px-2 py-0.5 text-[10px] font-medium tracking-[0.14em] text-mute uppercase sm:inline-block">
            {t.studio}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {site.nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-mute transition-colors hover:bg-bg-alt hover:text-ink"
            >
              {t.nav[i]}
            </Link>
          ))}
          <div className="ml-3 flex items-center gap-2.5">
            {langBtn}
            <ThemeToggle />
            <Link
              href="/contact"
              className="rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-bg transition-transform hover:-translate-y-px"
            >
              {t.navCta}
            </Link>
          </div>
        </nav>

        <div className="flex items-center gap-2.5 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-card text-ink"
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-bg/95 backdrop-blur-md md:hidden">
          <nav className="mx-auto flex max-w-[1200px] flex-col gap-1 px-4 py-4">
            {site.nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-bg-alt"
              >
                {t.nav[i]}
              </Link>
            ))}
            <div className="mt-1 flex items-center justify-between rounded-lg px-3 py-2">
              <span className="text-[13px] text-mute">{lang === "en" ? "切换语言" : "Language"}</span>
              <button
                type="button"
                onClick={() => setLang(lang === "en" ? "zh" : "en")}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-copper"
              >
                <Globe size={14} />
                {lang === "en" ? "中文" : "English"}
              </button>
            </div>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-ink px-4 py-3 text-center text-[14px] font-semibold text-bg"
            >
              {t.navCta}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
