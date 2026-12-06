"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Command, FileDown, MapPin } from "lucide-react";
import Link from "next/link";
import { KineticText } from "@/components/interactive/KineticText";
import { Magnetic } from "@/components/interactive/Magnetic";
import { PhotoDeck } from "@/components/interactive/PhotoDeck";
import { PROFILE } from "@/data/portfolio";
import type { PortraitPhoto } from "@/lib/photos";

interface HeroSectionProps {
  photos: PortraitPhoto[];
}

export function HeroSection({ photos }: HeroSectionProps) {
  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Architectural grid + ambient atmospheric glow */}
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_38%,transparent_82%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-35 blur-[120px] dark:opacity-25"
        style={{
          background:
            "radial-gradient(circle, var(--accent-bright) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top architectural meta strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/90 px-3 py-1 font-mono text-[11px] text-[var(--fg-muted)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px] text-[var(--fg-faint)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
              {PROFILE.location}
            </span>
            <span className="hidden sm:inline">{PROFILE.coordinates}</span>
          </div>
        </motion.div>

        {/* Main 12-column editorial grid */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Kinetic Typography & Positioning */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]"
            >
              00 / {PROFILE.role}
            </motion.p>

            <KineticText
              as="h1"
              lines={["Engineering resilient", "full-stack systems", "built to scale."]}
              className="text-4xl font-bold leading-[1.02] text-[var(--fg)] sm:text-6xl lg:text-[4.2rem]"
              delay={0.08}
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg"
            >
              I&apos;m <strong className="font-semibold text-[var(--fg)]">{PROFILE.name}</strong>{" "}
              — crafting production-grade mobile ecosystems, PostgreSQL-enforced backends,
              and modern web experiences with meticulous attention to architecture and UX.
            </motion.p>

            {/* Primary Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.44 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic strength={0.22}>
                <Link
                  href="#work"
                  data-cursor="EXPLORE"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-fg)] shadow-sm transition-transform hover:scale-[1.02]"
                >
                  <span>Explore Flagship Work</span>
                  <ArrowDownRight className="h-4 w-4" />
                </Link>
              </Magnetic>

              <Magnetic strength={0.18}>
                <a
                  href={PROFILE.resumePath}
                  download="Jhon_Drhy_M_Salangsang_Resume.pdf"
                  data-cursor="DOWNLOAD PDF"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Resume PDF</span>
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={openCommandPalette}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                <Command className="h-3.5 w-3.5" />
                <span>Press Ctrl+K</span>
              </button>
            </motion.div>

            {/* Engineering Proof Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.54 }}
              className="mt-12 grid grid-cols-3 gap-4 border-t border-[var(--border)] pt-6"
            >
              <div>
                <p className="font-display text-2xl font-bold text-[var(--fg)] sm:text-3xl">
                  470+
                </p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-faint)]">
                  Dart Modules
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[var(--fg)] sm:text-3xl">
                  164
                </p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-faint)]">
                  Automated Tests
                </p>
              </div>
              <div>
                <Link
                  href="/projects/sagana"
                  className="group inline-flex flex-col"
                  data-cursor="CASE STUDY ↗"
                >
                  <span className="inline-flex items-center gap-1 font-display text-2xl font-bold text-[var(--accent)] sm:text-3xl">
                    SAGANA
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-faint)]">
                    Flagship System
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right: Interactive Portrait / Expandable Photo Deck */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <PhotoDeck photos={photos} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
