import fs from "node:fs";
import path from "node:path";

export interface PortraitPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
}

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

/**
 * Dynamically discovers every image dropped into `public/images/me/`.
 * Adding new portraits later requires zero code changes — just place them
 * in `public/images/me/` and the interactive Photo Deck scales automatically.
 */
export function getPortraitPhotos(): PortraitPhoto[] {
  const meDir = path.join(process.cwd(), "public", "images", "me");

  if (!fs.existsSync(meDir)) {
    return [];
  }

  const files = fs
    .readdirSync(meDir)
    .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  return files.map((file, index) => {
    const cleanBase = path
      .basename(file, path.extname(file))
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

    return {
      id: `portrait-${index + 1}`,
      src: `/images/me/${file}`,
      alt:
        index === 0
          ? "Jhon Drhy M. Salangsang — Lead & Full-Stack Developer"
          : `Jhon Drhy M. Salangsang — ${cleanBase}`,
      caption:
        index === 0
          ? "Jhon Drhy M. Salangsang"
          : cleanBase,
      tag: `FRAME ${String(index + 1).padStart(2, "0")}`,
    };
  });
}
