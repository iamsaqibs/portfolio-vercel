"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { experience, type Experience } from "@/lib/data";
import { cn } from "@/lib/utils";

function StatusChip({ status }: { status: Experience["status"] }) {
  const isLive = status === "live";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em]",
        isLive ? "bg-signal-soft text-signal" : "bg-copper-soft text-copper",
      )}
    >
      <span
        className={cn("size-1.5 rounded-full", isLive ? "bg-signal" : "bg-copper")}
        aria-hidden
      />
      {isLive ? "Live" : "Shipped"}
    </span>
  );
}

export function Pipeline() {
  const [activeId, setActiveId] = useState(experience[0]?.id ?? "");
  const active = experience.find((e) => e.id === activeId) ?? experience[0];
  const reduceMotion = useReducedMotion();

  return (
    <section id="pipeline" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">Release pipeline</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Career as a deploy graph
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
            Each node is a stage that shipped. Select a release to inspect impact, stack, and highlights.
          </p>
        </div>

        <div className="pipeline-scroll -mx-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8">
          <ol className="flex min-w-max items-stretch gap-0 pb-4">
            {experience.map((job, index) => {
              const selected = job.id === activeId;
              return (
                <li key={job.id} className="flex items-center">
                  <motion.button
                    type="button"
                    onClick={() => setActiveId(job.id)}
                    className={cn(
                      "group relative flex w-[220px] flex-col rounded-md border bg-chalk p-4 text-left transition-colors",
                      selected
                        ? "border-signal shadow-[0_0_0_1px_var(--signal)]"
                        : "border-line hover:border-ink/30",
                    )}
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                    aria-pressed={selected}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <StatusChip status={job.status} />
                      <span className="font-mono text-[10px] text-ink-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <span className="font-display text-lg font-semibold leading-tight text-ink">
                      {job.company}
                    </span>
                    <span className="mt-1 text-sm text-ink-muted">{job.role}</span>
                    <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      {job.start} — {job.end}
                    </span>
                  </motion.button>
                  {index < experience.length - 1 ? (
                    <div
                      className="mx-1 flex h-px w-8 shrink-0 items-center sm:w-12"
                      aria-hidden
                    >
                      <div className="h-px w-full bg-line" />
                      <div className="size-1.5 shrink-0 rounded-full bg-line" />
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>

        {active ? (
          <motion.div
            key={active.id}
            className="mt-8 rounded-md border border-line bg-chalk p-6 sm:p-8"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {active.role} · {active.company}
                </h3>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  {active.location} · {active.start} — {active.end}
                </p>
              </div>
              <StatusChip status={active.status} />
            </div>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-muted">{active.impact}</p>
            <ul className="mt-6 space-y-2.5">
              {active.highlights.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-signal" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {active.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-line bg-mist/60 px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
