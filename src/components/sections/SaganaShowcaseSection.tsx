"use client";

import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { KineticText } from "@/components/interactive/KineticText";
import { Magnetic } from "@/components/interactive/Magnetic";
import { SpotlightCard } from "@/components/interactive/SpotlightCard";
import { SAGANA } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function SaganaShowcaseSection() {
  const [activeRoleId, setActiveRoleId] = useState(SAGANA.roles[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  const activeRole =
    SAGANA.roles.find((r) => r.id === activeRoleId) ?? SAGANA.roles[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sagana-metric-card", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".sagana-metrics-grid",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative scroll-mt-24 border-b border-[var(--border)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2.5">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
                01 / Flagship System
              </span>
              <span className="h-px w-8 bg-[var(--border-strong)]" />
              <span className="font-mono text-xs text-[var(--fg-faint)]">
                {SAGANA.role}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-white p-1.5 shadow-sm">
                <Image
                  src={SAGANA.icon}
                  alt="SAGANA Logo"
                  fill
                  sizes="48px"
                  className="object-contain p-1"
                />
              </div>
              <KineticText
                as="h2"
                lines={["SAGANA"]}
                className="text-4xl font-bold text-[var(--fg)] sm:text-5xl"
              />
            </div>

            <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
              {SAGANA.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Magnetic strength={0.2}>
              <Link
                href="/projects/sagana"
                data-cursor="OPEN CASE STUDY"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                <span>Read Full Case Study</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Magnetic>
            <a
              href={SAGANA.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Github className="h-4 w-4" />
              <span>Source</span>
            </a>
          </div>
        </div>

        {/* Engineering Metrics Strip */}
        <div className="sagana-metrics-grid mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {SAGANA.metrics.map((metric) => (
            <SpotlightCard key={metric.label} className="sagana-metric-card p-5">
              <p className="font-display text-3xl font-bold text-[var(--fg)] sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[var(--fg)]">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                {metric.detail}
              </p>
            </SpotlightCard>
          ))}
        </div>

        {/* Interactive 4-Role Portal Explorer */}
        <SpotlightCard className="mt-8 p-6 sm:p-8 lg:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left: Role Switcher & Narrative */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
                  <Smartphone className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Interactive Role-Based Portal Explorer
                </span>
                <span className="hidden font-mono text-[10px] uppercase tracking-wider text-[var(--fg-faint)] sm:inline">
                  Live App Captures
                </span>
              </div>

              {/* Role Tabs */}
              <div
                role="tablist"
                aria-label="SAGANA User Roles"
                className="mt-4 inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-1.5"
              >
                {SAGANA.roles.map((role) => {
                  const isActive = role.id === activeRole.id;
                  return (
                    <button
                      key={role.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveRoleId(role.id)}
                      className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        isActive
                          ? "text-[var(--accent-fg)]"
                          : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="saganaRolePill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-[var(--accent)]"
                        />
                      )}
                      <span className="relative z-10">{role.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Role Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRole.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className="mt-7"
                >
                  <span className="inline-block rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent)]">
                    {activeRole.badge}
                  </span>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
                    {activeRole.headline}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                    {activeRole.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {activeRole.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-[var(--fg)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Security Guard Callout */}
                  <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)]/80 px-4 py-3 font-mono text-xs text-[var(--fg-muted)]">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>{activeRole.securityNote}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Tech Stack Tags */}
              <div className="mt-7 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-6">
                {SAGANA.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Architectural Phone Hardware Frame with Real Screen */}
            <div className="flex flex-col items-center lg:col-span-5">
              <div className="relative mx-auto w-full max-w-[295px]">
                {/* Ambient glow behind phone */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-full opacity-30 blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
                  }}
                />

                {/* Phone Bezel */}
                <div
                  data-cursor={`${activeRole.label.toUpperCase()} UI`}
                  className="relative overflow-hidden rounded-[36px] border-[6px] border-zinc-900 bg-zinc-950 p-1.5 shadow-2xl ring-1 ring-white/10 dark:border-zinc-800"
                >
                  {/* Dynamic Island notch */}
                  <div className="pointer-events-none absolute left-1/2 top-3 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-zinc-950/90" />

                  <div className="relative aspect-[9/19.2] w-full overflow-hidden rounded-[28px] bg-[#f7faf7]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeRole.screenshot}
                        initial={{ opacity: 0, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={activeRole.screenshot}
                          alt={activeRole.screenshotAlt}
                          fill
                          sizes="295px"
                          className="object-cover object-top"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Caption beneath phone */}
                <div className="mt-4 flex items-center justify-between px-2 font-mono text-[11px] text-[var(--fg-faint)]">
                  <span>SAGANA · {activeRole.label} View</span>
                  <Link
                    href="/projects/sagana#gallery"
                    className="text-[var(--accent)] hover:underline"
                  >
                    +7 Screens →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
