import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Minerals & Gemstones Catalogue — 130+ Natural Stones",
  description:
    "Browse 130+ natural minerals, rocks, precious & semi-precious gemstones, rudraksha, bracelets and decorative stones from Gargi Minerals Industry Consultant, Nagpur. ISO 9001:2015 certified — enquire on WhatsApp.",
  keywords: [
    "gemstones catalogue",
    "minerals catalogue India",
    "buy natural gemstones Nagpur",
    "precious stones",
    "semi-precious stones",
    "crystal specimens",
    "rudraksha",
    "gemstone bracelets",
  ],
  alternates: {
    canonical: "/stones",
  },
  openGraph: {
    type: "website",
    url: "https://www.gargimic.com/stones",
    title: "Minerals & Gemstones Catalogue — Gargi Minerals Industry Consultant",
    description:
      "130+ natural minerals, rocks & gemstones — precious, semi-precious, rudraksha, bracelets and decorative stones. ISO 9001:2015 certified supplier in Nagpur.",
    images: [{ url: "/assets/gmic-logo.jpg", width: 382, height: 435, alt: "GMIC gemstones catalogue" }],
  },
};

export default function StonesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
