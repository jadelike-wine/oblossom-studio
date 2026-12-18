"use client";

import { useState, type FormEvent } from "react";
import { MailOpen } from "lucide-react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);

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
          <p className="mt-3 text-[14px] font-medium text-ink">Your email draft is ready</p>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-mute">
            Your mail client has opened with the inquiry pre-filled. Send it when ready — no backend, no
            data stored on this site.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium tracking-wide text-mute">Your name</span>
            <input name="name" required className={inputCls} placeholder="Ada Lovelace" />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium tracking-wide text-mute">Email</span>
            <input name="email" type="email" required className={inputCls} placeholder="you@example.com" />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium tracking-wide text-mute">Project type</span>
            <select name="type" className={inputCls} defaultValue="Web">
              <option>Web</option>
              <option>AI application</option>
              <option>SaaS / MVP</option>
              <option>Automation</option>
              <option>API integration</option>
              <option>Other</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium tracking-wide text-mute">Budget range</span>
            <select name="budget" className={inputCls} defaultValue="Under $1,500">
              <option>Under $1,500</option>
              <option>$1,500 – $4,000</option>
              <option>$4,000 – $12,000</option>
              <option>$12,000+</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5 md:col-span-2">
            <span className="text-[12px] font-medium tracking-wide text-mute">Tell me about the project</span>
            <textarea
              name="message"
              required
              rows={5}
              className={`${inputCls} resize-y`}
              placeholder="What are you building, who is it for, and what does success look like?"
            />
          </label>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13.5px] font-semibold text-bg transition-transform hover:-translate-y-px"
            >
              <MailOpen size={15} className="text-copper" />
              Send inquiry via email
            </button>
            <p className="mt-3 text-[11.5px] text-mute/80">
              This form opens your email client with a pre-filled message — it does not store data on a server.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
