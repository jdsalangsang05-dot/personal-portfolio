"use client";

import { cn } from "@/lib/utils";

interface JdMonogramProps {
  className?: string;
  size?: number;
}

export function JdMonogram({ className, size = 36 }: JdMonogramProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="JD Monogram"
      className={cn("shrink-0", className)}
    >
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="13.5"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="2"
      />
      <path
        d="M17.5 19.5H26.5V38C26.5 42.1421 23.1421 45.5 19 45.5H15V40.2H18.4C19.95 40.2 21.2 38.95 21.2 37.4V24.8H17.5V19.5Z"
        fill="var(--fg)"
      />
      <path
        d="M31.5 19.5H41C47.3 19.5 51.5 23.6 51.5 32.5C51.5 41.4 47.3 45.5 41 45.5H31.5V19.5ZM36.8 24.8V40.2H40.7C44.1 40.2 46 37.9 46 32.5C46 27.1 44.1 24.8 40.7 24.8H36.8Z"
        fill="var(--fg)"
      />
      <circle cx="49" cy="15.5" r="3.5" fill="var(--accent)" />
    </svg>
  );
}
