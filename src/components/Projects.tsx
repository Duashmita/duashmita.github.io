import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LensImage, ProjectMedia, type Media } from "./ProjectMedia";
import pewter1 from "@/assets/pewter-1.jpg";
import pewter2 from "@/assets/pewter-2.jpg";
import engramPipeline from "@/assets/engram/engram-5.png";
import engramTranscript from "@/assets/engram/engram-6.png";

// MG3 world-model memory
import mg3Mirror     from "@/assets/mg3/mirror-pair.png";
import mg3Curves     from "@/assets/mg3/separation-curves.png";
import mg3Forest     from "@/assets/mg3/ablation-forest.png";

// Qwen-Image interpretability
import qwenGrid      from "@/assets/qwen-image/qwen-image-grid.jpg";
import qwenDiversity from "@/assets/qwen-image/qwen-diversity.jpg";
import qwenAttention from "@/assets/qwen-image/qwen-attention.jpg";

// RobotDLSS restyle demo
import rdSplit       from "@/assets/robotdlss/robotdlss-split.jpg";
import rdStyles      from "@/assets/robotdlss/robotdlss-styles.jpg";
import rdReference   from "@/assets/robotdlss/robotdlss-reference.jpg";

// Pewter
import pewterMain     from "@/assets/pewter-main.png";
import pewterDiagram  from "@/assets/pewter-diagram.png";
import pewterAccuracy from "@/assets/pewter-accuracy.png";

// Engram
import engramOcean   from "@/assets/engram/engram-1.png";
import engramSystem  from "@/assets/engram/engram-4.png";
import engramSession from "@/assets/engram/engram-2.png";

interface Section {
  image: string;
  imageAlt: string;
  label: string;
  description: string;
  /** figures/plots read better on white than flush against the dark theme */
  figure?: boolean;
  /** optional video / interactive version; the image stays as the fallback and alt text */
  media?: Media;
}

interface Project {
  title: string;
  slogan: string;
  skills: string;
  date: string;
  badge?: string;
  liveUrl?: string;
  sections: Section[];
}

const projects: Project[] = [
  {
    title: "What does a world model remember?",
    slogan: "Ablating the memory stack of an interactive video world model (Matrix-Game 3.0)",
    skills: "PyTorch + Video World Models + Ablation Studies",
    date: "2026 · Sole author",
    badge: "NeurIPS 2026 CWM Workshop · Spotlight",
    liveUrl: "https://duashmita.github.io/world-model-memory/",
    sections: [
      {
        image: mg3Mirror,
        imageAlt: "Mirror test: the outbound frame next to the frame generated after walking back",
        media: { kind: "video", src: "/world-model-memory/media/teaser.mp4", poster: "/world-model-memory/media/teaser.webp", caption: ["released model", "long-term memory off"] },
        label: "problem",
        description:
          "Interactive world models are said to remember: to hold a scene steady while you walk away and back. Matrix-Game 3.0 credits this to three mechanisms: a retrieved memory bank, a pinned “sink” frame and camera conditioning. Its report doesn't test any of them on its own.",
      },
      {
        image: mg3Curves,
        imageAlt: "Mirror LPIPS against frame separation for the baseline and the ablations",
        media: { kind: "viz", name: "memwalk" },
        label: "approach",
        figure: true,
        description:
          "Switch each mechanism off at inference, with frozen weights, and score a mirror test: walk out, turn around, walk home. Does the model draw the same hallway? Every comparison uses paired seeds and cluster-bootstrap confidence intervals, beyond the model's 16-frame short-term window.",
      },
      {
        image: mg3Forest,
        imageAlt: "Forest plot of paired LPIPS deltas for each ablation",
        media: { kind: "viz", name: "forest" },
        label: "result",
        figure: true,
        description:
          "Removing the bank costs +0.067 LPIPS, the most reliable effect measured. But random slots recover 83% of its value and the pinned sink alone 57%, and 8 retrieval slots beat the shipped 5. What the model mostly remembers is its last sixteen frames, plus a postcard of home.",
      },
    ],
  },
  {
    title: "Where do prompt words act in a diffusion model?",
    slogan: "Tracing token influence through Qwen-Image's attention and denoising steps",
    skills: "Interpretability + Diffusion Models + Embedding Analysis",
    date: "Fall 2026 · CMPM 280G",
    badge: "Interpretability probe",
    liveUrl: "https://duashmita.github.io/qwen-image-interp/",
    sections: [
      {
        image: qwenGrid,
        imageAlt: "Grid of Qwen-Image generations for four topics, clean prompts next to prompts with noise words",
        label: "problem",
        figure: true,
        description:
          "Text-to-image prompts are full of extra words. Which ones actually steer the picture? We mixed random noise words into prompts (wedding dress, fantasy creature, chair, battlefield), either straight into the image prompt or through a small language model rewrite, with the seed held fixed.",
      },
      {
        image: qwenAttention,
        imageAlt: "Share of attention to the priming phrase, stem, topic words and other words across denoising steps",
        label: "approach",
        figure: true,
        description:
          "I ran the interpretability side: how much attention each part of the prompt gets at each denoising step of open-weight Qwen-Image, and where the denoising trajectories of clean and noisy prompts split apart. Image diversity was scored with DINOv2 and CLIP distances.",
      },
      {
        image: qwenDiversity,
        imageAlt: "DINOv2 and CLIP distances between images for varied seeds versus varied noise words",
        media: { kind: "viz", name: "diversity" },
        label: "result",
        figure: true,
        description:
          "Early tokens win: the priming phrase rises to 46% of attention while topic words fall to 16%, and the image mostly takes shape in the first 2 of 8 steps. Noise injected straight into the prompt is mostly absorbed (DINOv2: wedding dress 0.27 vs 0.28), so real variety has to start upstream, in text.",
      },
    ],
  },
  {
    title: "One physics sim, three art styles",
    slogan: "Repainting a greybox Genesis sim as photoreal, anime and claymation with a neural renderer",
    skills: "Neural Rendering + Simulation + Video Evaluation",
    date: "Dec 2026 · Sole author",
    badge: "Frame explorer",
    liveUrl: "https://duashmita.github.io/robotdlss-restyle/",
    sections: [
      {
        image: rdSplit,
        imageAlt: "The same frame split down the middle: flat grey sim on the left, photoreal render on the right",
        media: { kind: "wipe", left: { label: "raw sim", src: "/robotdlss-restyle/media/raw.mp4" }, right: { label: "photoreal", src: "/robotdlss-restyle/media/style_1.mp4" } },
        label: "problem",
        description:
          "Game sims start as flat grey boxes. Can a neural renderer give one run a finished look from a text prompt, while the geometry, camera and motion stay exactly as simulated? I built a 10 s greybox level in Genesis with one humanoid on a curved path and a smooth third-person camera.",
      },
      {
        image: rdReference,
        imageAlt: "Anime-style reference image of the level that the renderer was given",
        media: { kind: "switch", options: [ { label: "raw sim", src: "/robotdlss-restyle/media/raw.mp4" }, { label: "depth", src: "/robotdlss-restyle/media/depth.mp4" }, { label: "instance ids", src: "/robotdlss-restyle/media/ids.mp4" }, { label: "photoreal", src: "/robotdlss-restyle/media/style_1.mp4" }, { label: "anime", src: "/robotdlss-restyle/media/style_2.mp4" }, { label: "claymation", src: "/robotdlss-restyle/media/style_3.mp4" } ] },
        label: "approach",
        description:
          "RobotDLSS has no text input, so each prompt goes to FLUX.2 [klein], which repaints a few sim views into 8 style references. RobotDLSS then renders all 240 frames from the sim's colour, depth, instance ids and camera pose, about 3 minutes per style on one H200.",
      },
      {
        image: rdStyles,
        imageAlt: "Four versions of one frame: raw sim, photoreal, anime and claymation",
        media: { kind: "viz", name: "flicker" },
        label: "result",
        description:
          "Styled frames sit within 0.09 px of the sim and keep 97%+ of the character's outline within 3 px. Flicker is 3 to 4 times the flat sim's, partly texture. The whole run cost $2.46 of GPU time. The write-up has a frame-by-frame explorer.",
      },
    ],
  },
  {
    title: "Engram",
    slogan: "Personality-Parameterized Schema Memory for NPC Cognitive Diversity",
    skills: "Prolog + LLMs + Neuro-Symbolic AI",
    date: "2025 – 2026",
    badge: "FDG 2026 · Copenhagen",
    liveUrl: "https://duashmita.github.io/engram",
    sections: [
      {
        image: engramOcean,
        imageAlt: "OCEAN personality radar chart for NPC Jeanie",
        label: "problem",
        description:
          "NPCs share identical memory structures regardless of personality. A high-N (neurotic) NPC and a high-A (agreeable) NPC process the same threat identically, so their behavior comes out cognitively flat and indistinguishable.",
      },
      {
        image: engramSystem,
        imageAlt: "Engram full system architecture diagram",
        label: "solution",
        description:
          "Parameterises OCEAN (Big Five) personality traits with Prolog-based memory encoding rules. Player input flows through threat assessment, memory retrieval and a Prolog verification check before LLM dialogue generation. The NPC's trait profile weights each stage.",
      },
      {
        image: engramSession,
        imageAlt: "Session window showing NPC memories across conversations",
        media: { kind: "gallery", images: [ { src: engramSession, alt: "Session window showing NPC memories across conversations" }, { src: engramPipeline, alt: "Pipeline trace of each player turn" }, { src: engramTranscript, alt: "Transcript of a conversation with the NPC" } ] },
        label: "result",
        description:
          "Trait-consistent cognitive diversity without manual scripting. Memory retrieval errors reduced by ~54%. NPCs with identical experiences form structurally different memories based on who they are. Published at FDG 2026 with D. Kriplani and K. Devgan.",
      },
    ],
  },
  {
    title: "Pewter",
    slogan: "A mixed-initiative, natural-language tilemap designer",
    skills: "LLM Agents + Wave Function Collapse + User Studies",
    date: "Sep 2025 – Present",
    badge: "Dean's Award · Baskin Engineering",
    liveUrl: "https://pewter-classic-aaaaaaaaaaaaaaaaaa.vercel.app/?_vercel_share=Uq4de7RWU1nKA9oXpKS4JsaQC53AASZj",
    sections: [
      {
        image: pewterMain,
        imageAlt: "Pewter Platformer main interface",
        media: { kind: "gallery", images: [ { src: pewterMain, alt: "Pewter Platformer title screen" }, { src: pewter1, alt: "Problem statement: the agent was stuck in a validation loop" } ] },
        label: "problem",
        description:
          "Pewter's level-design agent fell into a validation loop. It kept asking questions to confirm its design without calling any tool, so it never actually changed the level.",
      },
      {
        image: pewterDiagram,
        imageAlt: "Pewter system diagram",
        media: { kind: "gallery", images: [ { src: pewter2, alt: "Pewter level editor with the design assistant chat" }, { src: pewterDiagram, alt: "Pewter system diagram" } ] },
        label: "solution",
        description:
          "Rewrote the system prompt to be action-first, and added a lightweight conversation-state guardrail that limits repeated follow-up questions and resets on tool calls. Now running user studies of LLM-assisted level design against a no-assistant baseline.",
      },
      {
        image: pewterAccuracy,
        imageAlt: "Pewter accuracy results",
        media: { kind: "viz", name: "loops" },
        label: "result",
        description:
          "Benchmarked over 30+ scenarios: loop-rate 78.7% → 46.3%, a 41% cut in validation-loop errors. Recognised with the Dean's Award, Baskin School of Engineering.",
      },
    ],
  },
];

// Projects kept in the data (and on the projects grid page) but hidden from the home page.
const HIDDEN_ON_HOME = ["Engram", "Pewter"];
const shown = projects.filter((p) => !HIDDEN_ON_HOME.includes(p.title));

const Projects = () => {
  return (
    <section id="projects" className="pt-8 pb-16 px-4">
      <div className="container mx-auto max-w-6xl px-0">
        <div className="mb-10 scroll-reveal">
          <p className="eyebrow mb-2">selected work</p>
          <h2 className="text-foreground">research &amp; projects</h2>
        </div>
        <div className="space-y-24">
          {shown.map((project, index) => (
            <div key={index}>
              <div className="space-y-6">
                {/* sticky header */}
                <div className="sticky top-[86px] z-10 liquid-glass rounded-2xl py-5 px-6">
                  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                    <div className="space-y-2">
                      {project.badge && (
                        <span className="inline-block font-mono text-[11px] uppercase tracking-wider text-accent-foreground bg-accent/80 px-2 py-0.5 rounded">
                          {project.badge}
                        </span>
                      )}
                      <h3 className="text-2xl md:text-4xl font-semibold text-foreground">
                        {project.title}
                      </h3>
                      <div className="space-y-2">
                        <p className="text-lg text-muted-foreground">{project.slogan}</p>
                        <div className="w-12 h-px bg-muted-foreground/30" />
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground font-mono">
                        <span>{project.skills}</span>
                        <span>•</span>
                        <span>{project.date}</span>
                      </div>
                    </div>
                    {project.liveUrl && (
                      <Button variant="default" size="lg" asChild className="shrink-0">
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          check it out →
                        </a>
                      </Button>
                    )}
                  </div>
                </div>

                {/* content rows */}
                <div className="space-y-12">
                  {project.sections.map((section, sectionIndex) => {
                    const isEven = sectionIndex % 2 === 0;
                    // result section: highlight numbers in primary color
                    const isResult = section.label === "result";
                    return (
                      <div
                        key={sectionIndex}
                        className={`grid md:grid-cols-2 gap-12 items-center scroll-reveal reveal-delay-${Math.min(sectionIndex + 1, 4)}`}
                      >
                        <div className={isEven ? "md:order-1" : "md:order-2"}>
                          {section.media
                            ? <ProjectMedia media={section.media} />
                            : <LensImage src={section.image} alt={section.imageAlt} figure={section.figure} />}
                        </div>
                        <div className={isEven ? "md:order-2" : "md:order-1"}>
                          <p className="eyebrow mb-3">{section.label}</p>
                          <p className="text-muted-foreground leading-relaxed text-base md:text-lg whitespace-pre-line">
                            {isResult
                              ? section.description.split(/(\+?\d+\.?\d*%|\d+\.?\d*\s*→\s*\d+\.?\d*%|~\d+%|\+\d+\.\d+ LPIPS)/).map((part, i) =>
                                  i % 2 === 1
                                    ? <span key={i} className="text-foreground font-semibold">{part}</span>
                                    : part
                                )
                              : section.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {index < shown.length - 1 && (
                <div className="w-full h-px bg-muted-foreground/20 mt-24" />
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-16 scroll-reveal">
          <Button variant="outline" size="lg" asChild>
            <Link to="/projects-grid">check out more projects →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
