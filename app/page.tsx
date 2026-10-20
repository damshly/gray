import Hero from "@/components/hero";
import ServicesPreview from "@/components/home/services-preview";
import Values from "@/components/home/values";
import AboutTeaser from "@/components/home/about-teaser";
import HowWeWork from "@/components/home/how-we-work";
import Audience from "@/components/home/audience";
import Process from "@/components/home/process";
import Faq from "@/components/home/faq";
import ConsultationCta from "@/components/consultation-cta";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-brand-teal font-sans">
      <Hero />
      <ServicesPreview />
      <Values />
      <AboutTeaser />
      <HowWeWork />
      <Audience />
      <Process />
      <Faq />
      <ConsultationCta />
    </main>
  );
}
