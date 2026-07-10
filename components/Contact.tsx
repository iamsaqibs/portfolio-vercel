"use client";

import { site } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">Contact</p>
        <h2 className="mt-2 max-w-xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Let&apos;s build the next release
        </h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
          Open to senior engineering roles, consulting, and collaborations where reliability and clear delivery matter.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href={`mailto:${site.email}`}
            className="group rounded-md border border-line bg-chalk p-5 transition-colors hover:border-signal"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">Email</span>
            <p className="mt-2 break-all text-base text-ink group-hover:text-signal">{site.email}</p>
          </a>
          <a
            href={site.phoneHref}
            className="group rounded-md border border-line bg-chalk p-5 transition-colors hover:border-signal"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">Phone</span>
            <p className="mt-2 text-base text-ink group-hover:text-signal">{site.phone}</p>
          </a>
          <a
            href={site.resumePath}
            download
            className="group rounded-md border border-line bg-chalk p-5 transition-colors hover:border-signal sm:col-span-2 lg:col-span-1"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">Resume</span>
            <p className="mt-2 text-base text-ink group-hover:text-signal">Download PDF</p>
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-[0.14em] text-ink underline-offset-4 hover:text-signal hover:underline"
          >
            GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-[0.14em] text-ink underline-offset-4 hover:text-signal hover:underline"
          >
            LinkedIn
          </a>
          <a
            href={site.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-[0.14em] text-ink underline-offset-4 hover:text-signal hover:underline"
          >
            Twitter
          </a>
        </div>
      </div>
    </section>
  );
}
