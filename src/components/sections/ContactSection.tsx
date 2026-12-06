"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, FileDown, Mail } from "lucide-react";
import { useState } from "react";
import { KineticText } from "@/components/interactive/KineticText";
import { Magnetic } from "@/components/interactive/Magnetic";
import { SpotlightCard } from "@/components/interactive/SpotlightCard";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[340px] w-[680px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, var(--accent-bright) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SpotlightCard className="p-7 sm:p-12">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
                04 / Get In Touch
              </p>
              <KineticText
                as="h2"
                lines={["Let’s engineer", "something remarkable."]}
                className="text-3xl font-bold text-[var(--fg)] sm:text-5xl"
              />
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                Whether you&apos;re hiring for a full-stack or mobile role, planning a
                product collaboration, or want to talk architecture — I&apos;d love to
                hear from you.
              </p>

              {/* Direct Email + Copy + Resume Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.2}>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    data-cursor="SEND EMAIL"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-fg)] transition-transform hover:scale-[1.02]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{PROFILE.email}</span>
                  </a>
                </Magnetic>

                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="COPY"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 font-mono text-xs text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.resumePath}
                  download="Jhon_Drhy_M_Salangsang_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-3 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>

            {/* Social Links Grid */}
            <div className="lg:col-span-5">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-[var(--fg-faint)]">
                Connect Online
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {PROFILE.socials.map((social, idx) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)]/80 px-4 py-3 transition-all hover:border-[var(--accent)]/50 hover:bg-[var(--bg-subtle)]"
                  >
                    <div>
                      <span className="text-sm font-semibold text-[var(--fg)]">
                        {social.label}
                      </span>
                      <span className="ml-2 font-mono text-[11px] text-[var(--fg-faint)]">
                        {social.handle}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--fg-faint)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
