"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { navLinks } from "@/lib/data";
import { site } from "@/lib/site";
import { cn, scrollToId } from "@/lib/utils";

type Command = {
  id: string;
  label: string;
  hint: string;
  group: string;
  run: () => void;
};

type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const [toast, setToast] = useState<string | null>(null);

  const close = useCallback(() => {
    onOpenChange(false);
    setQuery("");
    setActiveIndex(0);
  }, [onOpenChange]);

  const commands = useMemo<Command[]>(() => {
    const navCommands: Command[] = navLinks.map((link) => ({
      id: `nav-${link.id}`,
      label: `Go to ${link.label}`,
      hint: `#${link.id}`,
      group: "Navigate",
      run: () => {
        scrollToId(link.id);
        close();
      },
    }));

    const actionCommands: Command[] = [
      {
        id: "copy-email",
        label: "Copy email",
        hint: site.email,
        group: "Actions",
        run: async () => {
          try {
            await navigator.clipboard.writeText(site.email);
            setToast("Email copied");
            setTimeout(() => setToast(null), 2000);
          } catch {
            setToast("Could not copy");
            setTimeout(() => setToast(null), 2000);
          }
          close();
        },
      },
      {
        id: "open-github",
        label: "Open GitHub",
        hint: "iamsaqibs",
        group: "Actions",
        run: () => {
          window.open(site.github, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "open-linkedin",
        label: "Open LinkedIn",
        hint: "iamsaqibs",
        group: "Actions",
        run: () => {
          window.open(site.linkedin, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "download-resume",
        label: "Download resume",
        hint: "PDF",
        group: "Actions",
        run: () => {
          const a = document.createElement("a");
          a.href = site.resumePath;
          a.download = "Saqib-Saeed-Resume.pdf";
          a.click();
          close();
        },
      },
      {
        id: "mailto",
        label: "Compose email",
        hint: "mailto",
        group: "Actions",
        run: () => {
          window.location.href = `mailto:${site.email}`;
          close();
        },
      },
    ];

    return [...navCommands, ...actionCommands];
  }, [close]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 10);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isPalette = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if (isPalette) {
        e.preventDefault();
        onOpenChange(!open);
        return;
      }
      if (!open) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange, close]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const runActive = () => {
    const cmd = filtered[activeIndex];
    if (cmd) cmd.run();
  };

  return (
    <>
      {toast ? (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-md border border-line bg-ink px-4 py-2 font-mono text-xs text-chalk shadow-lg"
        >
          {toast}
        </div>
      ) : null}

      {open ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[15vh]">
          <button
            type="button"
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            aria-label="Close command palette"
            onClick={close}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="relative w-full max-w-lg overflow-hidden rounded-lg border border-line bg-chalk shadow-2xl"
          >
            <div className="border-b border-line px-4 py-3">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex((i) => Math.max(i - 1, 0));
                  } else if (e.key === "Enter") {
                    e.preventDefault();
                    runActive();
                  }
                }}
                placeholder="Jump to a section, copy email, open links…"
                className="w-full bg-transparent font-sans text-base text-ink outline-none placeholder:text-ink-muted"
                aria-autocomplete="list"
                aria-controls="command-list"
              />
            </div>
            <ul id="command-list" role="listbox" className="max-h-72 overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <li className="px-4 py-6 text-center font-mono text-xs text-ink-muted">No matches</li>
              ) : (
                filtered.map((cmd, index) => (
                  <li key={cmd.id} role="option" aria-selected={index === activeIndex}>
                    <button
                      type="button"
                      className={cn(
                        "flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors",
                        index === activeIndex ? "bg-signal-soft text-ink" : "hover:bg-mist/80",
                      )}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => cmd.run()}
                    >
                      <span>
                        <span className="block text-sm font-medium">{cmd.label}</span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                          {cmd.group}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-ink-muted">{cmd.hint}</span>
                    </button>
                  </li>
                ))
              )}
            </ul>
            <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[10px] text-ink-muted">
              <span>↑↓ navigate · ↵ select · esc close</span>
              <span>⌘K</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
