"use client";

import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { BlossomMark } from "@/components/Logo";
import { useLang, useT } from "@/lib/i18n";

export function Footer() {
  const year = new Date().getFullYear();
  const { lang } = useLang();
  const t = useT();
  const footerNote = lang === "zh" ? t.footerNote : site.footerNote;

  return (
    <footer className="border-t border-line bg-bg-alt/60">
      <div className="mx-auto max-w-[1200px] px-4 py-14 md:px-5">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <BlossomMark size={26} />
              <span className="font-display text-xl font-semibold tracking-tight">{site.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-mute">{footerNote}</p>
            <p className="mt-5 flex items-center gap-2 text-[13px] text-mute">
              <MapPin size={14} className="text-copper" />
              {t.remote}
            </p>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-mute uppercase">{t.navigate}</h3>
            <ul className="mt-4 space-y-2.5">
              {site.nav.map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[13.5px] text-ink/80 transition-colors hover:text-copper"
                  >
                    {t.nav[i]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-mute uppercase">{t.contactHead}</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 text-[13.5px] text-ink/80 transition-colors hover:text-copper"
                >
                  <Mail size={14} className="text-copper" />
                  {site.email}
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[13.5px] text-ink/80 transition-colors hover:text-copper"
                >
                  {t.inquiryForm}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-[12px] text-mute md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.fullName}. {t.rights}
          </p>
          <p>{t.footerTag}</p>
        </div>
      </div>
    </footer>
  );
}
