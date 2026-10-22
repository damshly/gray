import type { Metadata } from "next";
import { Archivo, Hanken_Grotesk } from "next/font/google";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { siteConfig } from "@/config/site";
import "./globals.css";

/**
 * Archivo carries the identity: expanded for headlines, condensed for the
 * engraved labels. Hanken Grotesk is the workhorse for reading.
 */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hanken",
});

export const metadata: Metadata = {
  title: "Reinigungsfirma Rottweil | MK Reinigung",
  description: siteConfig.description,
};

const motionFlag = `document.documentElement.dataset.motion=window.matchMedia('(prefers-reduced-motion: no-preference)').matches?'on':'off';`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      dir="ltr"
      className={`${archivo.variable} ${hanken.variable}`}
    >
      <body className="min-h-screen bg-porcelain font-sans text-ink antialiased flex flex-col">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
        <Navbar />
        <div className="flex-1 flex flex-col">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
