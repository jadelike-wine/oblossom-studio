"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Github, Mail } from "lucide-react";
import { site } from "@/lib/site";

export function Dock() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 md:right-5 md:bottom-5">
      {showTop ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="flex size-11 items-center justify-center rounded-full border border-line bg-card text-mute shadow-soft transition-all hover:text-copper"
        >
          <ArrowUp size={17} />
        </button>
      ) : null}
      <a
        href={site.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        className="flex size-11 items-center justify-center rounded-full border border-line bg-card text-mute shadow-soft transition-all hover:text-copper"
      >
        <Github size={17} />
      </a>
      <a
        href={`mailto:${site.email}`}
        aria-label="Email"
        className="flex size-11 items-center justify-center rounded-full bg-copper text-white shadow-lift transition-all hover:bg-copper-deep"
      >
        <Mail size={17} />
      </a>
    </div>
  );
}
