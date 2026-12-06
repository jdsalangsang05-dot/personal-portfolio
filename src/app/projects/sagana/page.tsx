import type { Metadata } from "next";
import { SaganaCaseStudyClient } from "@/components/sections/SaganaCaseStudyClient";
import { SAGANA } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "SAGANA — Flagship Case Study",
  description: SAGANA.summary,
  openGraph: {
    title: "SAGANA — Agriculture Marketplace & Farm Management System",
    description: SAGANA.summary,
    images: [{ url: "/images/sagana/trio-overview.jpg", width: 1200, height: 630 }],
  },
};

export default function SaganaCaseStudyPage() {
  return <SaganaCaseStudyClient />;
}
