"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/data";
import { site } from "@/lib/site";
import { cn, scrollToId } from "@/lib/utils";

type NavProps = {
  onOpenPalette: () => void;
};

export function Nav({ onOpenPalette }: NavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled ? "border-b border-line/80 bg-paper/90 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-ink"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          {site.shortName}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-signal"
              onClick={(e) => {
                e.preventDefault();
                scrollToId(link.id);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 rounded-md border border-line bg-chalk px-2.5 py-1.5 font-mono text-[11px] text-ink-muted transition-colors hover:border-signal hover:text-signal"
            aria-label="Open command palette"
          >
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded bg-mist px-1.5 py-0.5 text-[10px] text-ink">⌘K</kbd>
          </button>
          <a
            href="#contact"
            className="hidden rounded-md bg-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-chalk transition-colors hover:bg-signal sm:inline-flex"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("contact");
            }}
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
