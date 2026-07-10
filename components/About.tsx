"use client";

import { motion, useReducedMotion } from "framer-motion";
import { aboutParagraphs, certifications, education } from "@/lib/data";

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="scroll-mt-24 border-t border-line bg-mist/30 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">About</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Constant under change
          </h2>
          <div className="mt-6 space-y-4">
            {aboutParagraphs.map((paragraph, index) => (
              <motion.p
                key={paragraph.slice(0, 24)}
                className="text-base leading-relaxed text-ink-muted"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="rounded-md border border-line bg-chalk p-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">Education</h3>
            <p className="mt-3 font-display text-xl font-semibold text-ink">{education.degree}</p>
            <p className="mt-1 text-sm text-ink-muted">
              {education.school} · {education.location}
            </p>
            <p className="mt-2 font-mono text-[11px] text-ink-muted">{education.period}</p>
          </div>

          <div className="rounded-md border border-line bg-chalk p-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              Certifications
            </h3>
            <ul className="mt-4 space-y-2.5">
              {certifications.map((cert) => (
                <li key={cert} className="flex gap-2.5 text-sm text-ink">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-copper" aria-hidden />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
