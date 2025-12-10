import { Hero } from "@/components/home/Hero";
import { Clients } from "@/components/home/Clients";
import { Portfolio } from "@/components/home/Portfolio";
import { CaseStudies } from "@/components/home/CaseStudies";
import { About } from "@/components/home/About";
import { Testimonials } from "@/components/home/Testimonials";
import { Team } from "@/components/home/Team";
import { Contact } from "@/components/home/Contact";
import { Preloader } from "@/components/ui/Preloader";

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Preloader />
      <Hero />
      <Clients />
      <Portfolio />
      <CaseStudies />
      <About />
      <Testimonials />
      <Team />
      <Contact />
    </main>
  );
}
