import Hero from "@/components/hero";
import Services from "@/components/services";
import Values from "@/components/values";
import About from "@/components/about";
import HowWeWork from "@/components/how-we-work";
import Audiences from "@/components/audiences";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full font-sans bg-brand-teal">
      <Hero />
      <Services />
      <Values />
      <About />
      <HowWeWork />
      <Audiences />
    </main>
  );
}