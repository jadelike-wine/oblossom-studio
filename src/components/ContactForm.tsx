"use client";

import { useState, type FormEvent } from "react";
import { MailOpen } from "lucide-react";
import { site } from "@/lib/site";
import { useT } from "@/lib/i18n";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const t = useT();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Project type: ${data.get("type")}`,
      `Budget: ${data.get("budget")}`,
      "",
      `Details:`,
      String(data.get("message") ?? ""),
    ];
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `[OBlossom] Project inquiry from ${data.get("name")}`
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  const inputCls =
    "w-full rounded-xl border border-line bg-bg-alt/60 px-4 py-3 text-[14px] text-ink placeholder:text-mute/70 outline-none transition-colors focus:border-copper";

  return (
    <div>
      {sent ? (
        <div className="rounded-2xl border border-sage/40 bg-card p-6 text-center shadow-soft">
          <MailOpen size={22} className="mx-auto text-sage" />
          <p className="mt-3 text-[14px] font-medium text-ink">{t.form.sentTitle}</p>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-mute">{t.form.sentDesc}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium tracking-wide text-mute">{t.form.name}</span>
            <input name="name" required className={inputCls} placeholder="Ada Lovelace" />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium tracking-wide text-mute">{t.form.email}</span>
            <input name="email" type="email" required className={inputCls} placeholder="you@example.com" />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium tracking-wide text-mute">{t.form.type}</span>
            <select name="type" className={inputCls} defaultValue={t.form.types[0]}>
              {t.form.types.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium tracking-wide text-mute">{t.form.budget}</span>
            <select name="budget" className={inputCls} defaultValue={t.form.budgets[0]}>
              {t.form.budgets.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 md:col-span-2">
            <span className="text-[12px] font-medium tracking-wide text-mute">{t.form.message}</span>
            <textarea
              name="message"
              required
              rows={5}
              className={`${inputCls} resize-y`}
              placeholder={t.form.messagePh}
            />
          </label>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13.5px] font-semibold text-bg transition-transform hover:-translate-y-px"
            >
              <MailOpen size={15} className="text-copper" />
              {t.form.send}
            </button>
            <p className="mt-3 text-[11.5px] text-mute/80">{t.form.note}</p>
          </div>
        </form>
      )}
    </div>
  );
}
