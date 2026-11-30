const news: { date: string; text: string; highlight?: boolean }[] = [
  {
    date: "dec 2026",
    text: "spotlight talk at the neurips 2026 continual world models workshop, plus a poster at iaeval, for “how and what does a world model remember?”",
    highlight: true,
  },
  {
    date: "oct 2026",
    text: "joined formula slugs (ucsc formula sae) low voltage, 1 of 6 picked from ~50. designing an esp32-s3/can remote e-stop receiver pcb.",
  },
  {
    date: "sept 2026",
    text: "touchingspace, an audio-haptic map for blind and low-vision readers, is on arxiv.",
  },
  {
    date: "aug 2026",
    text: "tactile-map braille & place-semantic annotation tool is on arxiv.",
  },
  {
    date: "2026",
    text: "engram presented at foundations of digital games (fdg 2026) in copenhagen.",
    highlight: true,
  },
  {
    date: "2026",
    text: "pewter received the dean’s award, baskin school of engineering.",
  },
  {
    date: "jun 2026",
    text: "became co-president of the santa cruz ai club. i run the paper reading group and taught a lecture on training a mini world model from scratch.",
  },
];

const News = () => (
  <section id="news" className="py-20 px-4">
    <div className="container mx-auto max-w-6xl px-0">
      <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-12">
        <div className="scroll-reveal">
          <p className="eyebrow mb-2">recently</p>
          <h2 className="text-foreground">news</h2>
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
            research interests: world models, long-horizon memory in video generation, sequence
            models, human–ai interaction.
          </p>
        </div>

        <ol className="relative border-l border-border">
          {news.map((item, i) => (
            <li
              key={i}
              className={`group relative pl-6 pb-6 last:pb-0 scroll-reveal reveal-delay-${Math.min(i + 1, 4)}`}
            >
              <span
                className={`absolute -left-[5px] top-[7px] h-[9px] w-[9px] rounded-full border-2 transition-transform group-hover:scale-125 ${
                  item.highlight
                    ? "bg-accent border-accent"
                    : "bg-background border-primary/60"
                }`}
              />
              <div className="flex flex-col sm:flex-row sm:gap-6">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider pt-1 sm:w-20 shrink-0">
                  {item.date}
                </span>
                <p
                  className={`leading-relaxed ${
                    item.highlight ? "text-foreground font-medium" : "text-muted-foreground"
                  }`}
                >
                  {item.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default News;
