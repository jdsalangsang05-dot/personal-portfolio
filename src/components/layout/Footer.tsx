import Link from "next/link";
import { JdMonogram } from "@/components/brand/JdMonogram";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <JdMonogram size={30} />
          <div>
            <p className="font-display text-sm font-semibold text-[var(--fg)]">
              {PROFILE.name}
            </p>
            <p className="font-mono text-[11px] text-[var(--fg-faint)]">
              Crafted under{" "}
              <span className="text-[var(--accent)]">{PROFILE.handle}</span> ·{" "}
              {PROFILE.location}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-[var(--fg-muted)]">
          <Link href="/projects/sagana" className="transition-colors hover:text-[var(--accent)]">
            SAGANA Case Study
          </Link>
          <a
            href={PROFILE.resumePath}
            download="Jhon_Drhy_M_Salangsang_Resume.pdf"
            className="transition-colors hover:text-[var(--accent)]"
          >
            Resume PDF
          </a>
          <span className="text-[var(--fg-faint)]">
            © {year} JD · Press ⌘K / Ctrl+K
          </span>
        </div>
      </div>
    </footer>
  );
}
