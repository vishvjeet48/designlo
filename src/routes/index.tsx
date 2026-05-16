import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Projects } from "@/components/site/Projects";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { Testimonials } from "@/components/site/Testimonials";
import { Moodboard } from "@/components/site/Moodboard";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Design Story — Calm, Considered Interior Design Studio" },
      {
        name: "description",
        content:
          "The Design Story is an interior studio crafting calm, considered residential and commercial spaces shaped by light, material and memory.",
      },
      { property: "og:title", content: "The Design Story — Interior Studio" },
      {
        property: "og:description",
        content:
          "Editorial interior design from a small studio. Residential, commercial and renovation projects rooted in restraint and craft.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="grain bg-background text-foreground">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <Process />
        <Testimonials />
        <Moodboard />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
