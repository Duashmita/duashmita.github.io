import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { parseLocalDate } from "@/lib/utils";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";

// Picture-first cards for every post in one horizontal, swipeable row.
// Cards snap into place; the arrow buttons scroll by roughly one card.
// Posts with their own page (`url`) open it directly; the rest go to /blog/:slug.
const BlogPreview = () => {
  const row = useRef<HTMLDivElement>(null);
  // whether there is more to scroll in each direction (greys out the arrows)
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = row.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  };
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // scroll by one card width (first card's width + the gap)
  const slide = (dir: 1 | -1) => {
    const el = row.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: "smooth" });
  };

  const arrow =
    "grid h-9 w-9 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary disabled:opacity-30 disabled:pointer-events-none";

  return (
    <section id="blog-preview" className="py-16 px-4">
      <div className="container mx-auto max-w-6xl px-0">
        <div className="mb-8 flex items-end justify-between gap-4 scroll-reveal">
          <div>
            <p className="eyebrow mb-2">writing</p>
            <h2 className="text-foreground">blog / notes</h2>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/blog" className="mr-2 hidden sm:inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
              all notes <ArrowRight className="h-4 w-4" />
            </Link>
            <button type="button" className={arrow} onClick={() => slide(-1)} disabled={edge.start} aria-label="Previous posts">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" className={arrow} onClick={() => slide(1)} disabled={edge.end} aria-label="Next posts">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* the sliding row: native horizontal scroll with snap points, scrollbar hidden */}
        <div
          ref={row}
          onScroll={update}
          className="-mx-4 px-4 flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-4 scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {blogPosts.map((post) => (
            <a
              key={post.slug}
              href={post.url ?? `#/blog/${post.slug}`}
              className="glass-card card-hover rounded-xl overflow-hidden group block shrink-0 snap-start w-[78%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                {post.cover ? (
                  <img
                    src={post.cover}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full grid place-items-center text-primary/60">
                    <BookOpen className="h-10 w-10" />
                  </div>
                )}
              </div>
              <div className="p-5">
                <p className="font-mono text-xs tracking-wider uppercase text-muted-foreground mb-2">
                  {parseLocalDate(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </p>
                <h3 className="text-lg font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
