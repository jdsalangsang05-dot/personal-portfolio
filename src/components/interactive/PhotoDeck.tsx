"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Layers } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { PortraitPhoto } from "@/lib/photos";
import { cn } from "@/lib/utils";

interface PhotoDeckProps {
  photos: PortraitPhoto[];
  className?: string;
}

export function PhotoDeck({ photos, className }: PhotoDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const count = photos.length;
  const hasMultiple = count > 1;

  const goNext = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const goPrev = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (!hasMultiple) return;
    if (info.offset.x < -60 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 60 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -py * 8, rotateY: px * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  if (count === 0) return null;

  const current = photos[activeIndex];
  const nextPreview = hasMultiple ? photos[(activeIndex + 1) % count] : null;
  const thirdPreview = count > 2 ? photos[(activeIndex + 2) % count] : null;

  return (
    <div className={cn("relative mx-auto w-full max-w-[360px] select-none", className)}>
      {/* Architectural corner calibration brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[28px] border border-dashed border-[var(--border-strong)]/60"
      />

      {/* Stack shadows for multiple photos */}
      {thirdPreview && (
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-4 translate-y-3 rotate-[4deg] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] opacity-45"
        />
      )}
      {nextPreview && (
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-2 translate-y-2 rotate-[2deg] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] opacity-75"
        >
          <Image
            src={nextPreview.src}
            alt=""
            fill
            sizes="360px"
            className="object-cover object-top opacity-40"
          />
        </div>
      )}

      {/* Primary interactive card */}
      <div
        style={{ perspective: 900 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <AnimatePresence mode="popLayout">
          <motion.div
            key={current.id}
            data-cursor={hasMultiple ? "DRAG" : "JD // PORTRAIT"}
            drag={hasMultiple ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.28}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
            }}
            exit={{ opacity: 0, scale: 0.92, x: -40 }}
            transition={{ type: "spring", stiffness: 240, damping: 24 }}
            className={cn(
              "relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl",
              hasMultiple && "cursor-grab active:cursor-grabbing"
            )}
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              priority
              sizes="(max-width: 768px) 90vw, 360px"
              className="object-cover object-top"
            />

            {/* Subtle editorial bottom gradient */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

            {/* Top tag */}
            <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
              <span className="rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[10px] tracking-widest text-white backdrop-blur-md">
                {current.tag}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-emerald-300 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                BOAC, PH
              </span>
            </div>

            {/* Bottom caption */}
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-white">
              <div>
                <p className="font-display text-sm font-semibold tracking-tight">
                  {current.caption}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/75">
                  Lead &amp; Full-Stack Developer
                </p>
              </div>
              <span className="font-mono text-[11px] text-white/80">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls bar: activates interactive stack controls automatically as photos grow */}
      <div className="mt-4 flex items-center justify-between px-1">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--fg-muted)]">
          <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>
            {hasMultiple
              ? `Drag or cycle ${count} gallery frames`
              : "Expandable Portrait Deck · Ready for Gallery"}
          </span>
        </div>
        {hasMultiple && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
