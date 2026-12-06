"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Command, FileDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { JdMonogram } from "@/components/brand/JdMonogram";
import { Magnetic } from "@/components/interactive/Magnetic";
import { ThemeToggle } from "@/components/interactive/ThemeToggle";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Flagship", href: "/#work" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-3.5 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "border-[var(--border-strong)] bg-[var(--bg-elevated)]/85 shadow-lg backdrop-blur-xl"
            : "border-[var(--border)] bg-[var(--bg-elevated)]/65 backdrop-blur-md"
        }`}
      >
        {/* Left: Brand Monogram */}
        <Magnetic strength={0.2}>
          <Link href="/" className="group flex items-center gap-2.5">
            <JdMonogram
              size={34}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-sm font-semibold tracking-tight text-[var(--fg)]">
                {PROFILE.shortName}
              </span>
              <span className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-[var(--fg-faint)]">
                Lead / Full-Stack
              </span>
            </div>
          </Link>
        </Magnetic>

        {/* Center: Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/projects/sagana"
            className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium tracking-wide transition-colors ${
              pathname === "/projects/sagana"
                ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                : "text-[var(--accent)] hover:bg-[var(--accent-soft)]"
            }`}
          >
            SAGANA ↗
          </Link>
        </div>

        {/* Right: Command Palette, Theme Toggle, Resume */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open Command Palette"
            className="hidden items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)]/80 px-2.5 py-1.5 font-mono text-[11px] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] lg:inline-flex"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>

          <ThemeToggle />

          <Magnetic strength={0.18}>
            <a
              href={PROFILE.resumePath}
              download="Jhon_Drhy_M_Salangsang_Resume.pdf"
              className="hidden items-center gap-1.5 rounded-full bg-[var(--fg)] px-3.5 py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 shadow-xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/projects/sagana"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 font-mono text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)]"
              >
                SAGANA CASE STUDY ↗
              </Link>
              <div className="mt-2 flex items-center gap-2 border-t border-[var(--border)] pt-3">
                <a
                  href={PROFILE.resumePath}
                  download="Jhon_Drhy_M_Salangsang_Resume.pdf"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--fg)] px-4 py-2.5 text-xs font-semibold text-[var(--bg)]"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  Download Resume PDF
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openCommandPalette();
                  }}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-[var(--border)] px-3 py-2.5 font-mono text-xs text-[var(--fg-muted)]"
                >
                  <Command className="h-3.5 w-3.5" />K
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
