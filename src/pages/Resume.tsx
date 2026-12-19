import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import type { ReactNode } from "react";

interface Entry {
  title: string;
  org: string;
  dates: string;
  bullets?: ReactNode[];
}

const research: Entry[] = [
  {
    title: "undergraduate researcher, advised by prof. jim whitehead",
    org: "augmented design lab, uc santa cruz",
    dates: "sept 2025 – present",
    bullets: [
      <>
        pewter, a mixed-initiative natural-language tilemap designer (<b>dean's award</b>, baskin school of
        engineering): redesigned system prompts to cut llm validation-loop errors <b>41%</b>, from 78.7% to 46.3%
        across 30+ scenarios
      </>,
      "running user studies of human–ai co-creative, llm-assisted level design, measuring creative exploration against a no-assistant baseline",
    ],
  },
  {
    title: "undergraduate researcher, advised by prof. leilani gilpin",
    org: "ai explainability and accountability (aiea) lab, uc santa cruz",
    dates: "april 2025 – present",
    bullets: [
      "co-authored two papers on audio-haptic and tactile maps for blind and low-vision readers, including a chi 2027 full paper",
      "lead the ten-student touching space × scai team turning the research prototype into a product",
      <>
        neurosymbolic kv-cache memory for long-context episodic recall in video multimodal llms; a
        verification-backed retrieval ranker cut errors by about <b>54%</b>
      </>,
    ],
  },
  {
    title: "open-source contributor",
    org: "terraforma by overture maps",
    dates: "march 2026 – june 2026",
    bullets: [
      "built a map-qa evaluation framework (rag context relevance, accuracy, ranking) and an rlhf-style context re-ranking loop",
    ],
  },
];

const other: Entry[] = [
  {
    title: "llm integration specialist",
    org: "kaido: trainer",
    dates: "april 2026 – present",
    bullets: ["llm-powered companion ai for an educational electronics rpg on a portable handheld device"],
  },
  {
    title: "website designer",
    org: "undergraduate admissions office, ucsc",
    dates: "dec 2024 – present",
    bullets: ["maintained and redesigned 15+ pages of the admissions site serving 50,000+ prospective students a year"],
  },
  {
    title: "ai/ml intern",
    org: "sowiz",
    dates: "june – july 2025",
    bullets: ["built rag workflows in langchain for a dealer-support agent and a gamified sales platform"],
  },
];

const publications = [
  {
    title: "how and what does a world model remember?",
    meta: (
      <>
        <b>a. dua</b> (sole author) · neurips 2026 workshop on continual world models (cwm),{" "}
        <b>spotlight talk</b>; neurips 2026 iaeval workshop, poster
      </>
    ),
  },
  {
    title: "engram: personality-parameterized schema memory for npc cognitive diversity",
    meta: (
      <>
        <b>a. dua</b>, d. kriplani, k. devgan · foundations of digital games (fdg 2026), copenhagen ·{" "}
        <a className="text-primary link-underline" href="https://duashmita.github.io/engram" target="_blank" rel="noopener noreferrer">
          demo
        </a>
      </>
    ),
  },
  {
    title:
      "“i didn't know it was this close”: touchingspace, an audio-haptic map for blind and low-vision readers",
    meta: (
      <>
        l. liu, y. wang, j. qu, <b>a. dua</b>, d. t. lee, l. h. gilpin · <b>acm chi 2027</b>, pittsburgh (to appear) · arxiv:2609.36404
      </>
    ),
  },
  {
    title: "from anonymous shapes to named places: a tool for braille and place-semantic annotation of tactile maps",
    meta: (
      <>
        l. liu, <b>a. dua</b>, j. qu, d. t. lee, l. h. gilpin · arxiv:2608.23820, aug 2026
      </>
    ),
  },
];

const skills: [string, string][] = [
  ["languages", "python, c/c++, javascript/typescript, prolog, c#"],
  [
    "ml & ai",
    "pytorch, video world models and diffusion (matrix-game, diamond), kv-cache memory and rag, computer vision (opencv, vlms), llm agents, rl",
  ],
  ["research methods", "ablation studies, cluster-bootstrap cis, user studies, accessibility and hci"],
  ["hardware", "arduino, esp32, can bus, pcb design, 3d printing"],
  ["tools", "unity, blender, kubernetes, git"],
];

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid md:grid-cols-[180px_1fr] gap-3 md:gap-10 py-10 border-t border-border">
    <h2 className="eyebrow pt-1">{title}</h2>
    <div>{children}</div>
  </section>
);

const EntryBlock = ({ e }: { e: Entry }) => (
  <div>
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
      <h3 className="text-lg font-semibold text-foreground">{e.org}</h3>
      <span className="text-muted-foreground font-mono text-xs shrink-0">{e.dates}</span>
    </div>
    <p className="text-sm text-primary mb-2">{e.title}</p>
    {e.bullets && (
      <ul className="text-muted-foreground leading-relaxed space-y-1.5 [&_b]:text-foreground [&_b]:font-semibold">
        {e.bullets.map((b, i) => (
          <li key={i} className="pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-primary/60">
            {b}
          </li>
        ))}
      </ul>
    )}
  </div>
);

const Resume = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 px-4 pb-16">
        <div className="container mx-auto max-w-4xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2">cv</p>
              <h1 className="text-foreground">ashmita dua</h1>
              <p className="text-muted-foreground mt-2 max-w-xl">
                research interests: world models, long-horizon memory in video generation, sequence models,
                human–ai interaction.
              </p>
            </div>
            <Button variant="default" size="lg" className="gap-2 shrink-0" asChild>
              <a href="/Ashmita_Dua_Resume.pdf" download="Ashmita_Dua_CV.pdf">
                <Download size={18} />
                download pdf
              </a>
            </Button>
          </div>

          <Section title="education">
            <EntryBlock
              e={{
                org: "university of california, santa cruz",
                title: "b.s. computer science, minor in computer engineering · gpa 3.7/4.0, dean's honor list",
                dates: "sept 2024 – june 2028 (expected)",
              }}
            />
            <p className="text-muted-foreground text-sm mt-2">
              coursework: deep learning, machine learning, algorithms, brain-inspired neural networks, procedural
              content generation
            </p>
          </Section>

          <Section title="research">
            <div className="space-y-8">
              {research.map((e) => (
                <EntryBlock key={e.org} e={e} />
              ))}
            </div>
          </Section>

          <Section title="publications">
            <ol className="space-y-5">
              {publications.map((p) => (
                <li key={p.title}>
                  <p className="font-semibold text-foreground leading-snug">{p.title}</p>
                  <p className="text-sm text-muted-foreground mt-1 [&_b]:text-foreground">{p.meta}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="projects">
            <ul className="space-y-3 text-muted-foreground leading-relaxed">
              <li>
                <span className="text-foreground font-semibold">engram × pewter sandbox</span>: engram agents as
                villagers in a phaser game, with a prolog contradiction check, running fully locally via ollama
              </li>
              <li>
                <span className="text-foreground font-semibold">sam spatial staging</span> (siggraph ’26 world labs
                hackathon): turns llm instructions into 3d edits via spatial relations and a transform resolver;
                qwen 2.5-vl checks placements from renders
              </li>
              <li>
                <span className="text-foreground font-semibold">woven</span>: mood-guided interactive storytelling
                with 87% emotional-arc accuracy (aiea lab, 2025)
              </li>
            </ul>
          </Section>

          <Section title="leadership">
            <ul className="space-y-3 text-muted-foreground leading-relaxed">
              <li>
                <span className="text-foreground font-semibold">santa cruz ai club (scai)</span>, co-president · june
                2026 – present. runs the paper reading group; taught a lecture on training a mini world model from
                scratch
              </li>
              <li>
                <span className="text-foreground font-semibold">formula slugs (ucsc formula sae)</span>, low voltage ·
                oct 2026 – present. 1 of 6 picked from ~50; designing an esp32-s3/can remote e-stop receiver pcb
              </li>
              <li>
                <span className="text-foreground font-semibold">tutor</span>, cse 12 computer systems and assembly
                language · <span className="text-foreground font-semibold">member</span>, rewriting the code
              </li>
              <li>
                <span className="text-foreground font-semibold">goldman sachs possibilities summit</span>, selected
                delegate (1 of 100 nationally) · jan 2025
              </li>
            </ul>
          </Section>

          <Section title="other experience">
            <div className="space-y-6">
              {other.map((e) => (
                <EntryBlock key={e.org} e={e} />
              ))}
            </div>
          </Section>

          <Section title="skills">
            <dl className="space-y-2">
              {skills.map(([k, v]) => (
                <div key={k} className="grid sm:grid-cols-[150px_1fr] gap-1">
                  <dt className="text-foreground font-semibold">{k}</dt>
                  <dd className="text-muted-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </Section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Resume;
