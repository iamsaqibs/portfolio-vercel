"use client";

import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/lib/data";

export function Work() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="work" className="scroll-mt-24 border-t border-line bg-mist/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">Selected work</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Systems that shipped
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Case studies from healthcare, telecom, academia, and commerce—focused on outcomes, not demos.
          </p>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
          {projects.map((project, index) => (
            <motion.li
              key={project.id}
              className="group bg-chalk p-6 transition-colors hover:bg-paper sm:p-8"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              whileHover={reduceMotion ? undefined : { y: -2 }}
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-copper">
                  {project.subtitle}
                </p>
                {project.period ? (
                  <span className="font-mono text-[10px] text-ink-muted">{project.period}</span>
                ) : null}
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-ink transition-colors group-hover:text-signal">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.summary}</p>
              <ul className="mt-5 space-y-2">
                {project.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-2.5 text-sm text-ink">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-signal" aria-hidden />
                    {outcome}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-sm border border-line bg-mist/50 px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
