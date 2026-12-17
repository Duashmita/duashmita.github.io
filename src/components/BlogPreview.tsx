import { Link } from "react-router-dom";
import { parseLocalDate } from "@/lib/utils";
import { ArrowRight, BookOpen } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";

// Picture-first cards for the three newest posts. Posts with their own page
// (`url`) open it directly; the rest go to /blog/:slug.
const BlogPreview = () => {
  const posts = blogPosts.slice(0, 3);

  return (
    <section id="blog-preview" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl px-0">
        <div className="mb-10 flex items-end justify-between gap-4 scroll-reveal">
          <div>
            <p className="eyebrow mb-2">writing</p>
            <h2 className="text-foreground">blog / notes</h2>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
            all notes <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <a
              key={post.slug}
              href={post.url ?? `#/blog/${post.slug}`}
              className={`glass-card card-hover rounded-xl overflow-hidden group block scroll-reveal reveal-delay-${i + 1}`}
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
