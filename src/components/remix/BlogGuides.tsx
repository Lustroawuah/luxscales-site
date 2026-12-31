import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { getPostBySlug } from "../../data/blog";

const SLUGS = [
  "meta-ads-cost-per-lead-realtors-2026",
  "speed-to-lead-real-estate",
  "real-estate-lead-generation-guide",
];

export default function BlogGuides() {
  const posts = SLUGS.flatMap((slug) => {
    const post = getPostBySlug(slug);
    return post ? [post] : [];
  });

  return (
    <section data-section className="px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
      <div className="mx-auto max-w-[1344px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-label">
              <span /> From the blog
            </p>
            <h2 className="mt-6 font-display text-4xl leading-[1.02] tracking-[-0.04em] text-[#0f172a] sm:text-5xl lg:text-6xl">
              Guides realtors are <em className="text-[#2563eb]">reading.</em>
            </h2>
          </div>
          <Link
            to="/blog"
            className="group flex items-center gap-3 text-sm font-bold text-[#172554]"
          >
            Visit the blog
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#d4a853] text-[#0f172a] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group flex flex-col rounded-3xl border border-black/12 bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(15,23,42,0.10)]"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#2563eb]">
                {post.category}
              </p>
              <h3 className="mt-4 font-display text-[22px] leading-snug text-[#0f172a]">
                {post.title}
              </h3>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-black/60">
                {post.excerpt}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-[#172554]">
                Read the guide
                <span className="grid h-7 w-7 place-items-center rounded-full border border-black/15 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={14} />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
