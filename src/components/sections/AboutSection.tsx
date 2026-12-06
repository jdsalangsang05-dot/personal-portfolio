"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Languages, Sparkles } from "lucide-react";
import { KineticText } from "@/components/interactive/KineticText";
import { SpotlightCard } from "@/components/interactive/SpotlightCard";
import { CERTIFICATIONS, EDUCATION, PROFILE } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-b border-[var(--border)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Narrative & Identity */}
          <div className="lg:col-span-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
              03 / About &amp; Credentials
            </p>
            <KineticText
              as="h2"
              lines={["Disciplined engineering,", "creative curiosity."]}
              className="text-3xl font-bold text-[var(--fg)] sm:text-4xl"
            />

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
              {PROFILE.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Personal Identity & Languages */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--fg-faint)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Personal Handle
                </div>
                <p className="mt-1.5 font-display text-base font-semibold text-[var(--fg)]">
                  {PROFILE.handle}
                </p>
                <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                  Creative &amp; Dev Alias
                </p>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--fg-faint)]">
                  <Languages className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Languages
                </div>
                <div className="mt-1.5 space-y-0.5">
                  {PROFILE.languages.map((lang) => (
                    <p key={lang.name} className="text-xs text-[var(--fg)]">
                      <span className="font-semibold">{lang.name}</span>{" "}
                      <span className="text-[var(--fg-muted)]">· {lang.level}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Education + Certifications Timeline */}
          <div className="space-y-6 lg:col-span-7">
            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
            >
              <SpotlightCard className="p-6 sm:p-7">
                <div className="mb-5 flex items-center gap-2.5">
                  <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--fg)]">
                    Education
                  </h3>
                </div>

                <div className="space-y-5">
                  {EDUCATION.map((item) => (
                    <div
                      key={`${item.institution}-${item.period}`}
                      className="relative border-l border-[var(--border-strong)] pl-5"
                    >
                      <span className="absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full bg-[var(--accent)]" />
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-[var(--fg)]">
                          {item.institution}
                        </h4>
                        <span className="font-mono text-[11px] text-[var(--fg-faint)]">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                        {item.credential}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Certifications Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <SpotlightCard className="p-6 sm:p-7">
                <div className="mb-5 flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-[var(--accent)]" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--fg)]">
                    Certifications &amp; Technical Training
                  </h3>
                </div>

                <div className="divide-y divide-[var(--border)]">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="flex flex-col justify-between gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-start"
                    >
                      <div>
                        <p className="font-display text-sm font-semibold text-[var(--fg)]">
                          {cert.title}
                        </p>
                        {"detail" in cert && cert.detail && (
                          <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                            {cert.detail}
                          </p>
                        )}
                        <p className="mt-1 font-mono text-[11px] text-[var(--fg-faint)]">
                          {cert.issuer}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                          {cert.category}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--fg-faint)]">
                          {cert.date}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
