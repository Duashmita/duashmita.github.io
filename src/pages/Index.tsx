import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import News from "@/components/News";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import BlogPreview from "@/components/BlogPreview";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { ScrollRunner } from "@/components/PixelDino";

// Sections the bottom runner marks with a cactus (id must match the section's id).
const SECTIONS = [
  { id: "timeline", label: "timeline" },
  { id: "projects", label: "projects" },
  { id: "publications", label: "papers" },
  { id: "blog-preview", label: "blog" },
  { id: "contact", label: "contact" },
];

const Index = () => {
  return (
    // pb-14 keeps the footer clear of the runner strip
    <div className="min-h-screen pb-14">
      <Navbar overHero />
      <Hero />
      <News />
      <Projects />
      <Publications />
      <BlogPreview />
      <Contact />
      <Footer />
      <ScrollRunner sections={SECTIONS} />
    </div>
  );
};

export default Index;
