"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site";
import { BlossomMark } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
            Studio
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-mute transition-colors hover:bg-bg-alt hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <div className="ml-3 flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/contact"
              className="rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-bg transition-transform hover:-translate-y-px"
            >
              Start a Project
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
            {site.nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-bg-alt"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-ink px-4 py-3 text-center text-[14px] font-semibold text-bg"
            >
              Start a Project
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
