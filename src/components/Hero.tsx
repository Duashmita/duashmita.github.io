import { Github, GraduationCap, Linkedin, Mail, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroRun } from "./PixelDino";

// Hero: the blue layout from before the full-screen maze game (commit 14c7ed6),
// with the current 2026 wording and tagline kept. The bottom strip is a small
// HeroRun draws the ground line; the duck on it (ScrollRunner) leaps down to the bottom bar as you scroll.
// MazeGame.tsx is no longer imported here but is left in the repo.
const Hero = () => {
  // Shared look for the social icon buttons.
  const iconBtn =
    "bg-primary-foreground/10 border-primary-foreground/30 hover:bg-primary-foreground/20 text-primary-foreground h-12 w-12 hover:scale-110 transition-transform";

  return (
    <section className="relative bg-primary overflow-hidden px-4">
      <div className="container mx-auto max-w-6xl px-0 pt-16 pb-28 md:pt-20 md:pb-36">
        {/* pt clears the fixed navbar */}
        <div className="max-w-2xl pt-4 md:pt-6 pl-4 md:pl-8">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-4 leading-tight">
            hey! ashmita here{" "}
            <span className="text-[0.6em] align-middle" style={{ color: "#FFD43B" }}>:)</span>
          </h1>

          <div className="space-y-4 mb-6">
            <p className="text-base md:text-lg text-primary-foreground/85 leading-relaxed">
              ce student at uc santa cruz researching how world models{" "}
              <span style={{ color: "hsl(var(--accent))" }}>remember</span>, so robots
              can find their way through the real world.
            </p>
            <p className="text-xs md:text-sm text-primary-foreground/55 font-mono tracking-wide">
              <span style={{ color: "hsl(var(--accent))" }}>world models</span> ·{" "}
              <span style={{ color: "hsl(var(--accent))" }}>memory</span> ·{" "}
              <span style={{ color: "hsl(var(--accent))" }}>robotics</span>
            </p>
          </div>

          <div className="flex gap-4">
            <Button variant="outline" size="icon" asChild className={iconBtn}>
              <a href="https://www.linkedin.com/in/duashmita/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild className={iconBtn}>
              <a href="mailto:duashmita@gmail.com" aria-label="Email">
                <Mail className="h-6 w-6" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild className={iconBtn}>
              <a href="https://github.com/duashmita" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-6 w-6" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild className={iconBtn}>
              <a href="https://x.com/duashmita" target="_blank" rel="noopener noreferrer" aria-label="X">
                <Twitter className="h-6 w-6" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild className={iconBtn}>
              <a href="https://scholar.google.com/citations?user=cEHs8-wAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" aria-label="Google Scholar">
                <GraduationCap className="h-6 w-6" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      <HeroRun />
    </section>
  );
};

export default Hero;
