"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileDown,
  Github,
  Layers,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
} from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { PROFILE, SAGANA } from "@/data/portfolio";

interface CommandItem {
  id: string;
  label: string;
  subtitle: string;
  group: "Navigate" | "Actions" | "External";
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  const goSection = (hash: string) => {
    setOpen(false);
    if (pathname !== "/") {
      router.push(`/${hash}`);
      return;
    }
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "sagana-case-study",
        label: "Open SAGANA Full Case Study",
        subtitle: "Architecture, 4-role portals, metrics & screen gallery",
        group: "Navigate",
        icon: <Sparkles className="h-4 w-4 text-[var(--accent)]" />,
        run: () => {
          setOpen(false);
          router.push("/projects/sagana");
        },
      },
      {
        id: "nav-work",
        label: "Flagship Showcase — SAGANA",
        subtitle: "Jump to the interactive 4-role explorer",
        group: "Navigate",
        icon: <Layers className="h-4 w-4" />,
        run: () => goSection("#work"),
      },
      {
        id: "nav-capabilities",
        label: "Capabilities & Tech Stack",
        subtitle: "Flutter, Supabase, PostgreSQL, Next.js & Security",
        group: "Navigate",
        icon: <Code2 className="h-4 w-4" />,
        run: () => goSection("#capabilities"),
      },
      {
        id: "nav-about",
        label: "About, Photo Deck & Credentials",
        subtitle: "Education, Cisco & Java certifications",
        group: "Navigate",
        icon: <User className="h-4 w-4" />,
        run: () => goSection("#about"),
      },
      {
        id: "nav-contact",
        label: "Contact & Social Profiles",
        subtitle: "Start a conversation or connect online",
        group: "Navigate",
        icon: <Mail className="h-4 w-4" />,
        run: () => goSection("#contact"),
      },
      {
        id: "action-theme",
        label: `Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} Mode`,
        subtitle: "Toggle between Architectural Light & Obsidian Dark",
        group: "Actions",
        icon:
          resolvedTheme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          ),
        run: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          setOpen(false);
        },
      },
      {
        id: "action-resume",
        label: "Download Resume (PDF)",
        subtitle: "Jhon_Drhy_M_Salangsang_Resume.pdf",
        group: "Actions",
        icon: <FileDown className="h-4 w-4" />,
        run: () => {
          const link = document.createElement("a");
          link.href = PROFILE.resumePath;
          link.download = "Jhon_Drhy_M_Salangsang_Resume.pdf";
          link.click();
          setOpen(false);
        },
      },
      {
        id: "action-email",
        label: copied ? "Email Copied!" : "Copy Email Address",
        subtitle: PROFILE.email,
        group: "Actions",
        icon: copied ? (
          <Check className="h-4 w-4 text-[var(--accent)]" />
        ) : (
          <Copy className="h-4 w-4" />
        ),
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            setOpen(false);
          }, 700);
        },
      },
      {
        id: "ext-github",
        label: "GitHub Profile",
        subtitle: "github.com/jdsalangsang05-dot",
        group: "External",
        icon: <Github className="h-4 w-4" />,
        run: () => {
          window.open(PROFILE.socials[0].href, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "ext-sagana-repo",
        label: "SAGANA Repository",
        subtitle: "github.com/Drhylicious/SAGANA",
        group: "External",
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => {
          window.open(SAGANA.repoUrl, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "ext-linkedin",
        label: "LinkedIn Profile",
        subtitle: "Connect with Jhon Drhy M. Salangsang",
        group: "External",
        icon: <Linkedin className="h-4 w-4" />,
        run: () => {
          window.open(PROFILE.socials[1].href, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [resolvedTheme, copied, pathname]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onNav = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener("keydown", onNav);
    return () => window.removeEventListener("keydown", onNav);
  }, [open, filtered, selectedIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/55 px-4 pt-[14vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--fg-muted)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, section, or action..."
                className="w-full bg-transparent text-sm text-[var(--fg)] outline-none placeholder:text-[var(--fg-faint)]"
              />
              <kbd className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-[var(--fg-muted)]">
                  No commands match &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        active
                          ? "bg-[var(--accent-soft)] text-[var(--fg)]"
                          : "text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                            active
                              ? "border-[var(--accent)]/40 bg-[var(--bg-elevated)] text-[var(--accent)]"
                              : "border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)]"
                          }`}
                        >
                          {item.icon}
                        </span>
                        <div>
                          <div className="text-sm font-medium text-[var(--fg)]">
                            {item.label}
                          </div>
                          <div className="text-xs text-[var(--fg-muted)]">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-faint)]">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)]/50 px-4 py-2 font-mono text-[10px] text-[var(--fg-faint)]">
              <span>JD // DRHYLICIOUS COMMAND</span>
              <span>↑↓ Navigate · ↵ Select</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
