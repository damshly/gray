import type { Metadata } from "next";
import Hero from "@/components/hero";
import TrustBar from "@/components/home/trust-bar";
import AboutTeaser from "@/components/home/about-teaser";
import ServicesPreview from "@/components/home/services-preview";
import Audience from "@/components/home/audience";
import Values from "@/components/home/values";
import Process from "@/components/home/process";
import LocalArea from "@/components/home/local-area";
import Faq from "@/components/home/faq";
import ConsultationCta from "@/components/consultation-cta";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Reinigungsfirma Rottweil | MK Reinigung",
  description:
    "MK Reinigung in Rottweil: Unterhalts-, Büro-, Fenster-, Glas-, Grund- und Baureinigung für Gewerbe und Privatkunden. Jetzt unverbindlich anfragen.",
  openGraph: {
    title: "Reinigungsfirma Rottweil | MK Reinigung",
    description:
      "MK Reinigung in Rottweil: Unterhalts-, Büro-, Fenster-, Glas-, Grund- und Baureinigung für Gewerbe und Privatkunden. Jetzt unverbindlich anfragen.",
    url: "/",
    siteName: siteConfig.name,
  },
};

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-brand-teal font-sans">
      <Hero />
      <TrustBar />
      <AboutTeaser />
      <ServicesPreview />
      <Audience />
      <Values />
      <Process />
      <LocalArea />
      <Faq />
      <ConsultationCta />
    </main>
  );
}
