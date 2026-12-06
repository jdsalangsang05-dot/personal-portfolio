"use client";

import { useEffect } from "react";

export function ConsoleEasterEgg() {
  useEffect(() => {
    const titleStyle =
      "font-family: monospace; font-size: 16px; font-weight: 700; color: #10B981; background: #09090B; padding: 8px 14px; border-radius: 6px; border: 1px solid #10B981;";
    const bodyStyle =
      "font-family: monospace; font-size: 12px; color: #A1A1AA; line-height: 1.6;";

    console.log("%c JD // DRHYLICIOUS ", titleStyle);
    console.log(
      "%cHey fellow developer — thanks for inspecting under the hood.\nBuilt with Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion & GSAP.\nFlagship system: SAGANA (https://github.com/Drhylicious/SAGANA)\nPress Ctrl+K / ⌘K anywhere to launch the Command Palette.",
      bodyStyle
    );
  }, []);

  return null;
}
