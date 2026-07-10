"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/site";
import { scrollToId } from "@/lib/utils";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex h-[100svh] min-h-[36rem] flex-col justify-end overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-mist via-paper to-paper" />
      <div className="schematic-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.p
          className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-signal"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {site.title} · {site.location}
        </motion.p>

        <motion.h1
          className="font-display text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-tight text-ink"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
        >
          {site.shortName}
        </motion.h1>

        <motion.p
          className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
        >
          {site.tagline} I ship full-stack systems that stay reliable under load—Laravel, React, GCP, and the pipelines that keep them honest.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-3"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease: "easeOut" }}
        >
          <a
            href="#work"
            className="inline-flex items-center rounded-md bg-signal px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-chalk transition-colors hover:bg-ink"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("work");
            }}
          >
            View work
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-md border border-line bg-chalk px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:border-signal hover:text-signal"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("contact");
            }}
          >
            Contact
          </a>
        </motion.div>
      </div>
    </section>
  );
}
