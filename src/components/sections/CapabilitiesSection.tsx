"use client";

import { motion } from "framer-motion";
import { Cpu, Database, Globe, Shield } from "lucide-react";
import { KineticText } from "@/components/interactive/KineticText";
import { SpotlightCard } from "@/components/interactive/SpotlightCard";
import { CAPABILITIES } from "@/data/portfolio";

const ICONS = {
  mobile: Cpu,
  backend: Database,
  web: Globe,
  craft: Shield,
} as const;

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-24 border-b border-[var(--border)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
            02 / Technical Capabilities
          </p>
          <KineticText
            as="h2"
            lines={["Full-stack depth across", "mobile, cloud & web."]}
            className="text-3xl font-bold text-[var(--fg)] sm:text-5xl"
          />
          <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)]">
            From client state and smooth interfaces to PostgreSQL triggers, Row-Level
            Security, and automated regression suites — engineered as one cohesive stack.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid gap-4 md:grid-cols-12">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = ICONS[cap.id];
            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className={cap.span}
              >
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--accent)]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs text-[var(--fg-faint)]">
                          {cap.index}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[var(--fg)] sm:text-2xl">
                        {cap.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                        {cap.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                      {cap.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)] transition-colors group-hover:border-[var(--accent)]/30 group-hover:text-[var(--fg)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
