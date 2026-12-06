"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Expand,
  Github,
  Layers,
  ShieldCheck,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { KineticText } from "@/components/interactive/KineticText";
import { Magnetic } from "@/components/interactive/Magnetic";
import { SpotlightCard } from "@/components/interactive/SpotlightCard";
import { PROFILE, SAGANA } from "@/data/portfolio";

export function SaganaCaseStudyClient() {
  const [lightboxItem, setLightboxItem] = useState<
    (typeof SAGANA.gallery)[number] | null
  >(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem]);

  return (
    <article className="relative pt-28 pb-24 sm:pt-36">
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-x-0 top-0 h-[520px] [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Breadcrumb */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-faint)]">
            CASE STUDY 01 · FULL-STACK MOBILE SYSTEM
          </span>
        </div>

        {/* Hero Header */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-white p-1.5 shadow-sm">
                <Image
                  src={SAGANA.icon}
                  alt="SAGANA Logo"
                  fill
                  sizes="48px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                  {SAGANA.role}
                </p>
                <p className="font-mono text-[11px] text-[var(--fg-faint)]">
                  {SAGANA.type}
                </p>
              </div>
            </div>

            <KineticText
              as="h1"
              lines={["SAGANA", "Agricultural Ecosystem"]}
              className="text-4xl font-bold leading-[1.03] text-[var(--fg)] sm:text-6xl"
            />

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
              {SAGANA.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Magnetic strength={0.2}>
              <a
                href={SAGANA.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="GITHUB ↗"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-fg)]"
              >
                <Github className="h-4 w-4" />
                <span>View Repository</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Verified Metrics Row */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {SAGANA.metrics.map((metric) => (
            <SpotlightCard key={metric.label} className="p-5">
              <p className="font-display text-3xl font-bold text-[var(--fg)]">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--fg)]">
                {metric.label}
              </p>
              <p className="mt-1 text-xs text-[var(--fg-muted)]">{metric.detail}</p>
            </SpotlightCard>
          ))}
        </div>

        {/* Flagship Trio Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="mt-10 overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 shadow-2xl sm:p-5"
        >
          <div
            role="button"
            tabIndex={0}
            data-cursor="ZOOM"
            onClick={() => setLightboxItem(SAGANA.gallery[0])}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setLightboxItem(SAGANA.gallery[0]);
            }}
            className="group relative aspect-[16/11] w-full cursor-zoom-in overflow-hidden rounded-2xl bg-[#f7faf7]"
          >
            <Image
              src={SAGANA.gallery[0].src}
              alt={SAGANA.gallery[0].title}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1100px"
              className="object-contain transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2">
            <p className="text-xs text-[var(--fg-muted)]">
              <strong className="text-[var(--fg)]">Live Application Screens:</strong>{" "}
              Farmer Home (Offline Sync), Buyer Marketplace, and Manager Executive Dashboard.
            </p>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
              Click any visual to expand
            </span>
          </div>
        </motion.div>

        {/* Problem & Solution */}
        <section className="mt-16 grid gap-6 md:grid-cols-2">
          <SpotlightCard className="p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--fg-faint)]">
              01 / The Challenge
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-[var(--fg)]">
              Fragmented Cooperative Operations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
              {SAGANA.problem}
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              02 / The Solution
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-[var(--fg)]">
              Role-Isolated, Database-First Architecture
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
              {SAGANA.solution}
            </p>
          </SpotlightCard>
        </section>

        {/* 4 Engineering Pillars */}
        <section className="mt-20">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
            03 / System Architecture
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
            How SAGANA stays reliable under real-world conditions.
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {SAGANA.architecturePillars.map((pillar) => (
              <SpotlightCard key={pillar.index} className="p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    PILLAR {pillar.index}
                  </span>
                  <Layers className="h-4 w-4 text-[var(--fg-faint)]" />
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[var(--fg)]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {pillar.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* 4-Role Breakdown */}
        <section className="mt-20">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
            04 / Role-Based Access Control
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
            Four tailored portals, one unified PostgreSQL source of truth.
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {SAGANA.roles.map((role) => (
              <SpotlightCard key={role.id} className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-[var(--fg)]">
                    {role.label} Portal
                  </h3>
                  <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                    {role.badge}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--fg-muted)]">{role.summary}</p>
                <ul className="mt-4 space-y-2">
                  {role.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-xs text-[var(--fg)]">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-[11px] text-[var(--fg-muted)]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                  <span>{role.securityNote}</span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* Full Screen & Diagram Gallery */}
        <section id="gallery" className="mt-20 scroll-mt-24">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
            05 / Interface &amp; Architecture Gallery
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
            Captured directly from SAGANA.
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {SAGANA.gallery.slice(1).map((item) => (
              <SpotlightCard
                key={item.src}
                cursorLabel="EXPAND"
                className={item.wide ? "md:col-span-2" : ""}
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group block w-full text-left"
                >
                  <div
                    className={`relative w-full overflow-hidden border-b border-[var(--border)] bg-[#f7faf7] ${
                      item.wide ? "aspect-[16/10]" : "aspect-[4/5] max-h-[540px]"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes={item.wide ? "(max-width: 1200px) 100vw, 1100px" : "540px"}
                      className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/90 text-zinc-900 opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-[var(--fg)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--fg-muted)]">{item.caption}</p>
                  </div>
                </button>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              Interested in how this was built?
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[var(--fg)]">
              Let&apos;s talk full-stack architecture.
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)]"
            >
              <span>Contact {PROFILE.shortName}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--fg)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Portfolio Home</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
                <div>
                  <h4 className="font-display text-sm font-semibold">
                    {lightboxItem.title}
                  </h4>
                  <p className="text-xs text-zinc-400">{lightboxItem.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-zinc-300 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative h-[74vh] w-full bg-[#f7faf7]">
                <Image
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  fill
                  sizes="95vw"
                  className="object-contain p-4"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
