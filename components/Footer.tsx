import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-[11px] text-ink-muted">
          © {year} {site.name}
        </p>
        <p className="font-mono text-[11px] text-ink-muted">{site.tagline}</p>
      </div>
    </footer>
  );
}
