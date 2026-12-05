import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { JsonLd } from "@/components/seo/json-ld";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { siteConfig } from "@/config/site";
import { BASE_URL, DEFAULT_OG_IMAGE, SITE_LOCALE, SITE_NAME } from "@/config/seo";
import {
  graph,
  localBusinessSchema,
  websiteSchema,
} from "@/lib/schema";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  // Only used by numeric labels below the fold; keeping it off the preload
  // list keeps 29 KB out of the critical path for the LCP text.
  preload: false,
});

/** Verification tokens arrive through the environment at build time. */
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Reinigungsfirma Rottweil | MK Reinigung",
    // Pages supply the bare title; the brand is appended once, everywhere.
    template: "%s | MK Reinigung",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: SITE_LOCALE,
    url: `${BASE_URL}/`,
    siteName: SITE_NAME,
    title: "Reinigungsfirma Rottweil | MK Reinigung",
    description: siteConfig.description,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "MK Reinigung Rottweil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reinigungsfirma Rottweil | MK Reinigung",
    description: siteConfig.description,
    images: [DEFAULT_OG_IMAGE],
  },
  formatDetection: { telephone: true, address: true, email: true },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#1D4145",
  colorScheme: "dark",
};

// Runs before first paint: only visitors who accept motion get the reveal
// animation. The flag never hides anything on its own — see Reveal.
const motionFlag = `document.documentElement.dataset.motion=window.matchMedia('(prefers-reduced-motion: no-preference)').matches?'on':'off';`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" dir="ltr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased bg-brand-deep text-white flex flex-col">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
        <JsonLd
          id="site-schema"
          data={graph([localBusinessSchema(), websiteSchema()])}
        />
        <Navbar />
        <div className="flex-1 flex flex-col">{children}</div>
        <Footer />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
