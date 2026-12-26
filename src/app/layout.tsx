import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { ScrollRevealProvider } from "@/components/ScrollRevealProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { LOGO_SRC, SITE_URL, STRUCTURED_DATA } from "@/lib/constants";
import "./globals.css";
import "@/styles/sections.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const TITLE = "Nineyard Consult | Pan-African Strategy & Market Entry Advisory";
const DESCRIPTION =
  "Pan-African strategy, market intelligence and business development. Nineyard Consult helps companies enter, compete and grow across Africa's most dynamic markets.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Africa business consulting",
    "African market entry",
    "pan-African strategy",
    "Africa market research",
    "Africa tender support",
    "Nairobi consulting firm",
  ],
  authors: [{ name: "Nineyard Consult Group Limited" }],
  robots: { index: true, follow: true },
  alternates: { canonical: `${SITE_URL}/` },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Nineyard Consult",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Nineyard Consult Group — Pan-African Strategy & Business Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/og-image.png`],
  },
  verification: {
    google: "vfMui2gQK_2s_R2TUOvDkuZuU55asFPcIhO4c-d3vIM",
  },
  other: {
    "geo.region": "KE",
    "geo.placename": "Nairobi",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e1117",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body>
        <GoogleAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <ScrollRevealProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ScrollRevealProvider>
      </body>
    </html>
  );
}
