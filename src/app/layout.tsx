import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { ConsoleEasterEgg } from "@/components/brand/ConsoleEasterEgg";
import { CommandPalette } from "@/components/interactive/CommandPalette";
import { CustomCursor } from "@/components/interactive/CustomCursor";
import { ScrollProgress } from "@/components/interactive/ScrollProgress";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://personal-portfolio-seven-smoky-99.vercel.app"),
  title: {
    default: `${PROFILE.name} — ${PROFILE.role}`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.tagline,
  keywords: [
    "Jhon Drhy Salangsang",
    "Drhylicious",
    "Lead Developer",
    "Full-Stack Developer",
    "Flutter Developer",
    "Supabase",
    "PostgreSQL",
    "Next.js",
    "SAGANA",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.tagline,
    url: "https://personal-portfolio-seven-smoky-99.vercel.app",
    siteName: `${PROFILE.shortName} · Portfolio`,
    type: "website",
    images: [
      {
        url: "/images/sagana/trio-overview.jpg",
        width: 1200,
        height: 630,
        alt: "Jhon Drhy M. Salangsang — Lead & Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.tagline,
    images: ["/images/sagana/trio-overview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg)] text-[var(--fg)] antialiased">
        <ThemeProvider>
          <ScrollProgress />
          <CustomCursor />
          <CommandPalette />
          <ConsoleEasterEgg />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
