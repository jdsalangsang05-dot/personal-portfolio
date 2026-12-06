"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [interactive, setInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        const val = labelled.getAttribute("data-cursor");
        setLabel(val && val.trim().length > 0 ? val : null);
      } else {
        setLabel(null);
      }

      const clickable = target?.closest(
        'a, button, [role="button"], input, textarea, [data-interactive="true"]'
      );
      setInteractive(Boolean(clickable));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
      style={{
        x: smoothX,
        y: smoothY,
        opacity: visible ? 1 : 0,
      }}
    >
      <AnimatePresence mode="wait">
        {label ? (
          <motion.div
            key="pill"
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.75, opacity: 0 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="-translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[var(--accent)] bg-[var(--accent)] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-fg)] shadow-lg"
          >
            {label}
          </motion.div>
        ) : (
          <motion.div
            key="ring"
            animate={{
              width: interactive ? 34 : 18,
              height: interactive ? 34 : 18,
              borderColor: interactive ? "var(--accent)" : "var(--border-strong)",
              backgroundColor: interactive ? "var(--accent-soft)" : "transparent",
            }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="-translate-x-1/2 -translate-y-1/2 rounded-full border"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
