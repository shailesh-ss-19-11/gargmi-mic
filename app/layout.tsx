import type { Metadata } from "next";
import { Geist } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "GARGI MINERALS INDUSTRY CONSULTANT | ISO 9001:2015 Certified",
  description:
    "Gargi Minerals Industry Consultant — a wide variety of rocks, minerals, gemstones, diamonds, bracelets. Expert geological survey, groundwater investigation & rainwater harvesting services.",
  keywords:
    "minerals, rocks, gemstones, diamonds, pukhraj, geological survey, groundwater, rainwater harvesting, India",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
