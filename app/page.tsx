import Hero from "@/components/hero";
import Services from "@/components/services";
import Values from "@/components/values";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full font-sans bg-brand-teal">
      <Hero />
      <Services />
      <Values />
    </main>
  );
}