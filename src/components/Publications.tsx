import { ExternalLink, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  note?: string;
  year: string;
  summary: string;
  links?: { label: string; href: string }[];
}

export const publications: Publication[] = [
  {
    title: "How and What Does a World Model Remember?",
    authors: "A. Dua (sole author)",
    venue: "NeurIPS 2026 Workshop on Continual World Models (CWM)",
    note: "Spotlight talk · also a poster at the NeurIPS 2026 IAEval workshop",
    year: "2026",
    summary:
      "Inference-time ablation of the memory stack of an interactive video world model (Matrix-Game 3.0), scored by a palindromic mirror test of long-horizon spatial consistency. Most consistency comes from short-term context plus one pinned frame, and eight retrieval slots beat the shipped five.",
    links: [
      { label: "visual explainer", href: "https://duashmita.github.io/world-model-memory/" },
      { label: "pdf", href: "https://duashmita.github.io/world-model-memory/Dua_2026_What_Does_a_World_Model_Remember.pdf" },
    ],
  },
  {
    title:
      "“I didn't know it was this close”: TouchingSpace, an Audio-Haptic Map for Blind and Low-Vision Readers",
    authors: "L. Liu, Y. Wang, J. Qu, A. Dua, D. T. Lee, L. H. Gilpin",
    venue: "ACM CHI 2027, Pittsburgh",
    note: "To appear",
    year: "2027",
    summary: "An audio-haptic map that helps blind and low-vision readers explore spatial layouts.",
    links: [{ label: "arxiv", href: "https://arxiv.org/abs/2609.36404" }],
  },
  {
    title: "Engram: Personality-Parameterized Schema Memory for NPC Cognitive Diversity",
    authors: "A. Dua, D. Kriplani, K. Devgan",
    venue: "Foundations of Digital Games (FDG 2026), Copenhagen",
    year: "2026",
    summary:
      "Big Five traits parameterize Prolog memory-encoding rules, so agents form different memories from identical experiences.",
    links: [{ label: "demo", href: "https://duashmita.github.io/engram" }],
  },
  {
    title:
      "From Anonymous Shapes to Named Places: A Tool for Braille and Place-Semantic Annotation of Tactile Maps",
    authors: "L. Liu, A. Dua, J. Qu, D. T. Lee, L. H. Gilpin",
    venue: "ACM ASSETS 2026 (demo track)",
    year: "2026",
    summary: "A tool for adding braille labels and place semantics to tactile maps.",
    links: [{ label: "arxiv", href: "https://arxiv.org/abs/2608.23820" }],
  },
];

export const Authors = ({ text }: { text: string }) => {
  // bold my own name
  const parts = text.split(/(A\. Dua)/);
  return (
    <>
      {parts.map((p, i) =>
        p === "A. Dua" ? (
          <strong key={i} className="text-foreground font-semibold">
            {p}
          </strong>
        ) : (
          p
        ),
      )}
    </>
  );
};

const Publications = () => {
  return (
    <section id="publications" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl px-0">
        <div className="mb-10 flex items-end justify-between gap-4 scroll-reveal">
          <div>
            <p className="eyebrow mb-2">papers</p>
            <h2 className="text-foreground">publications</h2>
          </div>
          <Link to="/publications" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
            all publications <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {publications.map((pub, i) => (
            <article
              key={pub.title}
              className={`group grid md:grid-cols-[80px_1fr] gap-2 md:gap-8 py-5 scroll-reveal reveal-delay-${Math.min(i + 1, 4)}`}
            >
              <span className="font-mono text-sm text-muted-foreground pt-0.5">{pub.year}</span>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                  {pub.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1.5">
                  <Authors text={pub.authors} />
                </p>
                <p className="text-sm mt-1">
                  <span className="italic text-primary">{pub.venue}</span>
                  {pub.note && (
                    <span className="ml-2 inline-block font-mono text-[11px] uppercase tracking-wider text-accent-foreground bg-accent/80 px-1.5 py-0.5 rounded align-middle">
                      {pub.note.split(" · ")[0]}
                    </span>
                  )}
                </p>
                {pub.note?.includes(" · ") && (
                  <p className="text-xs text-muted-foreground mt-1">{pub.note.split(" · ").slice(1).join(" · ")}</p>
                )}
                {/* summary kept in the data for reference, not shown: titles say enough */}
                {pub.links && (
                  <div className="flex gap-4 mt-3">
                    {pub.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary link-underline"
                      >
                        {l.label}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;
