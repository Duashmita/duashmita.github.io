import { useState } from "react";
import { ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Authors, publications } from "@/components/Publications";
import { useSeo } from "@/hooks/use-seo";
import engramImg from "@/assets/engram/engram-4.png";
import tactileImg from "@/assets/tactile-map-fig1.jpg"; // Fig. 1 of the ASSETS paper

// Pictures for papers that have one (keyed by title prefix). Others show a plain tile.
const THUMBS: Record<string, string> = {
  "How and What Does a World Model Remember?": "/world-model-memory/media/teaser.webp",
  "Engram:": engramImg,
  "From Anonymous Shapes": tactileImg,
};
const thumbFor = (title: string) => Object.entries(THUMBS).find(([k]) => title.startsWith(k))?.[1];

// Kind of venue, worked out from the venue text, for the filter chips.
const kindOf = (venue: string) => (/arxiv/i.test(venue) ? "preprint" : /workshop/i.test(venue) ? "workshop" : "conference");
const FILTERS = ["all", "conference", "workshop", "preprint"] as const;

const PublicationsPage = () => {
  useSeo({
    title: "Publications | Ashmita Dua",
    description: "Papers by Ashmita Dua on world models, NPC memory and accessible maps.",
    canonicalPath: "/publications",
  });
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [firstOnly, setFirstOnly] = useState(false);
  const list = publications.filter(
    (p) => (filter === "all" || kindOf(p.venue) === filter) && (!firstOnly || p.authors.startsWith("A. Dua")),
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-28 pb-16 px-4">
        <div className="container mx-auto max-w-5xl px-0">
          <header className="mb-8">
            <p className="eyebrow mb-2">papers</p>
            <h1 className="mb-3">publications</h1>
            <p className="text-muted-foreground">
              {publications.length} papers · {publications.filter((p) => p.authors.startsWith("A. Dua")).length} first-author
            </p>
          </header>

          {/* filters */}
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                  filter === f ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
            <label className="ml-auto flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
              <input type="checkbox" checked={firstOnly} onChange={(e) => setFirstOnly(e.target.checked)} className="accent-primary" />
              first author only
            </label>
          </div>

          <div className="space-y-5">
            {list.map((pub) => {
              const thumb = thumbFor(pub.title);
              return (
                <article key={pub.title} className="glass-card card-hover rounded-xl p-5 md:p-6 grid md:grid-cols-[200px_1fr] gap-5 animate-fade-in">
                  <div className="aspect-[16/10] md:aspect-auto md:h-full min-h-[110px] overflow-hidden rounded-lg border border-border bg-muted">
                    {thumb ? (
                      <img src={thumb} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                    ) : (
                      <div className="grid h-full w-full place-items-center font-mono text-xs uppercase tracking-wider text-primary/70">
                        {kindOf(pub.venue)} · {pub.year}
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        {kindOf(pub.venue)} · {pub.year}
                      </span>
                      {pub.note && (
                        <span className="rounded bg-accent/85 px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent-foreground">
                          {pub.note.split(" · ")[0]}
                        </span>
                      )}
                    </div>
                    <h2 className="text-lg md:text-xl font-semibold leading-snug text-foreground">{pub.title}</h2>
                    <p className="mt-1.5 text-sm text-muted-foreground"><Authors text={pub.authors} /></p>
                    <p className="mt-1 text-sm italic text-primary">{pub.venue}</p>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{pub.summary}</p>
                    {pub.links && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {pub.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-sm text-foreground hover:border-primary hover:text-primary transition-colors">
                            {l.label} <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
            {list.length === 0 && <p className="text-muted-foreground">No papers match these filters.</p>}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PublicationsPage;
