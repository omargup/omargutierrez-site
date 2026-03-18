import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Teaching from "@/components/Teaching";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <Publications />
      <Teaching />
      <Contact />
    </main>
  );
}
