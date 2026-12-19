// Major milestones only. `highlight` items get the accent dot and bold text.
const news: { date: string; text: string; highlight?: boolean }[] = [
  { date: "dec 2026", text: "touchingspace, our audio-haptic map for blind and low-vision readers, accepted at chi 2027", highlight: true },
  { date: "dec 2026", text: "spotlight talk at the neurips 2026 continual world models workshop", highlight: true },
  { date: "2026", text: "tactile-map annotation tool accepted at acm assets 2026" },
  { date: "sept 2026", text: "touchingspace, an audio-haptic map for blind and low-vision readers, on arxiv" },
  { date: "aug 2026", text: "engram published at fdg 2026, copenhagen", highlight: true },
  { date: "may 2026", text: "pewter won the dean’s award, baskin engineering" },
];

const interests = ["world models", "long-horizon memory", "sequence models", "human–ai interaction"];

const News = () => {
  return (
    <section id="timeline" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl px-0">
        <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-12">
          <div className="scroll-reveal">
            <p className="eyebrow mb-2">milestones</p>
            <h2 className="text-foreground">timeline</h2>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {interests.map((t) => (
                <span key={t} className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <ol className="relative border-l border-border">
              {news.map((item, i) => (
                <li key={item.text} className={`group relative pl-6 pb-5 last:pb-0 scroll-reveal reveal-delay-${Math.min(i + 1, 4)}`}>
                  <span
                    className={`absolute -left-[5px] top-[7px] h-[9px] w-[9px] rounded-full border-2 transition-transform group-hover:scale-150 ${
                      item.highlight ? "bg-accent border-accent" : "bg-background border-primary/60"
                    }`}
                  />
                  <div className="flex flex-col sm:flex-row sm:gap-6">
                    <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider pt-1 sm:w-20 shrink-0">
                      {item.date}
                    </span>
                    <p className={item.highlight ? "text-foreground font-medium" : "text-muted-foreground"}>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;
