import type { Metadata } from "next";
import Hero from "@/components/hero";
import Services from "@/components/services";
import Values from "@/components/values";
import About from "@/components/about";
import HowWeWork from "@/components/how-we-work";
import Audiences from "@/components/audiences";
import Process from "@/components/process";
import Faq from "@/components/faq";
import FinalCta from "@/components/final-cta";
import { DEFAULT_OG_IMAGE, pageMetadata } from "@/config/seo";

export const metadata: Metadata = pageMetadata({
  title: "Reinigungsfirma Rottweil – Gebäudereinigung",
  description:
    "Reinigungsfirma in Rottweil für Unterhalts-, Glas- & Spezialreinigung. Für Gewerbe und Privatkunden – Umfang und Intervalle individuell abgestimmt.",
  path: "/",
  absoluteTitle: true,
  image: DEFAULT_OG_IMAGE,
  imageAlt: "MK Reinigung Rottweil",
});

export default function Home() {
  return (
    <main className="relative min-h-screen w-full font-sans bg-brand-ink">
      <Hero />
      <Services />
      <Values />
      <About />
      <HowWeWork />
      <Audiences />
      <Process />
      <Faq />
      <FinalCta />
    </main>
  );
}
