import type { Metadata } from "next";
import { Geist } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import ContentProvider from "@/components/ContentProvider";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

const SITE_URL = "https://www.gargimic.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gargi Minerals Industry Consultant | Minerals, Gemstones & Geological Survey — Nagpur",
    template: "%s | Gargi Minerals Industry Consultant",
  },
  description:
    "Gargi Minerals Industry Consultant (GMIC), Nagpur — ISO 9001:2015 certified supplier of natural minerals, rocks, gemstones, diamonds, rudraksha & bracelets, and expert geological, groundwater survey & rainwater harvesting services across India.",
  keywords: [
    "Gargi Minerals Industry Consultant",
    "GMIC Nagpur",
    "minerals supplier India",
    "gemstones supplier Nagpur",
    "natural mineral specimens",
    "rocks and minerals",
    "precious gemstones",
    "semi-precious stones",
    "diamonds",
    "rudraksha",
    "geological survey",
    "geophysical survey",
    "groundwater survey Nagpur",
    "hydrogeological survey",
    "borewell survey",
    "rainwater harvesting Nagpur",
    "CGWA NOC consultant",
    "mineral identification",
    "gemological valuation",
    "Dr. R.A. Rathod",
  ],
  authors: [{ name: "Gargi Minerals Industry Consultant" }],
  creator: "Gargi Minerals Industry Consultant",
  publisher: "Gargi Minerals Industry Consultant",
  applicationName: "Gargi Minerals Industry Consultant",
  category: "Minerals, Gemstones & Geological Services",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Gargi Minerals Industry Consultant",
    title: "Gargi Minerals Industry Consultant | Minerals, Gemstones & Geological Survey — Nagpur",
    description:
      "ISO 9001:2015 certified supplier of natural minerals, gemstones & diamonds, and expert geological, groundwater survey & rainwater harvesting services across India.",
    images: [
      {
        url: "/assets/gmic-logo.jpg",
        width: 382,
        height: 435,
        alt: "Gargi Minerals Industry Consultant logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gargi Minerals Industry Consultant — Minerals, Gemstones & Geological Services",
    description:
      "ISO 9001:2015 certified minerals & gemstones supplier and geological / groundwater / rainwater harvesting consultant based in Nagpur, serving all of India.",
    images: ["/assets/gmic-logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Once you register the site in Google Search Console, paste the token here:
  // verification: { google: "your-google-site-verification-token" },
};

// ── Structured data (JSON-LD) — helps Google show a rich local-business result ──
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#organization`,
  name: "Gargi Minerals Industry Consultant",
  alternateName: "GMIC",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/gmic-logo.jpg`,
  image: `${SITE_URL}/assets/gmic-logo.jpg`,
  description:
    "ISO 9001:2015 certified supplier of natural minerals, rocks, gemstones, diamonds, rudraksha & bracelets, and provider of geological, geophysical, groundwater survey and rainwater harvesting services.",
  email: "gargi.mic@gmail.com",
  telephone: "+91-9156457004",
  founder: { "@type": "Person", name: "Dr. R.A. Rathod" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "142, Darshan Colony, Nandanvan Layout",
    addressLocality: "Nagpur",
    addressRegion: "Maharashtra",
    postalCode: "440024",
    addressCountry: "IN",
  },
  areaServed: { "@type": "Country", name: "India" },
  sameAs: ["https://wa.me/919156457004"],
  knowsAbout: [
    "Minerals",
    "Gemstones",
    "Geological Survey",
    "Groundwater Investigation",
    "Rainwater Harvesting",
    "Mineral Identification",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Products & Services",
    itemListElement: [
      { "@type": "OfferCatalog", name: "Precious & Semi-Precious Gemstones" },
      { "@type": "OfferCatalog", name: "Natural Mineral & Rock Specimens" },
      { "@type": "OfferCatalog", name: "Geological & Geophysical Survey" },
      { "@type": "OfferCatalog", name: "Groundwater Survey & Rainwater Harvesting" },
    ],
  },
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Gargi Minerals Industry Consultant",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        <ThemeProvider>
          <ContentProvider>{children}</ContentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
