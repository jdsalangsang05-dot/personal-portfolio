"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface KineticTextProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p";
}

export function KineticText({
  lines,
  className,
  lineClassName,
  delay = 0,
  as = "h2",
}: KineticTextProps) {
  const Tag = as;

  return (
    <Tag className={cn("font-display tracking-tight", className)}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="block overflow-hidden py-[0.06em]">
          <motion.span
            className={cn("block", lineClassName)}
            initial={{ y: "105%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.72,
              delay: delay + index * 0.09,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
