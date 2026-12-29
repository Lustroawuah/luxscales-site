import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { blogPosts, readingTime } from "../data/blog";
import Reveal from "./Reveal";

export default function BlogTeaser() {
  const picks = [blogPosts[3], blogPosts[4], blogPosts[5]].filter(Boolean);
  return (
    <section id="blog" className="relative scroll-mt-20 py-24 lg:py-28 bg-[#f1eae0] border-t border-gray-200/70">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <Reveal>
            <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase text-[#2563eb] mb-4">
              From the LuxScales blog
            </span>
            <h2 className="canvas-display text-4xl sm:text-5xl font-extrabold text-[#17140f]">
              Market research, <span className="italic">minus the fluff.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:text-[#1e3a8a] link-underline"
            >
              View all research <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {picks.map((post, i) => (
            <Reveal key={post.slug} delay={i * 100}>
              <Link
                to={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-gray-200 bg-white shadow-soft hover:shadow-[0_24px_60px_rgba(23,37,84,0.16)] hover:-translate-y-1 transition-all duration-500"
              >
                <span className="relative block overflow-hidden">
                  <img src={post.image} alt={post.imageAlt} className="canvas-card-img aspect-[16/9] w-full object-cover" loading="lazy" />
                  <span className="absolute top-3 left-3 inline-flex rounded-full bg-white/90 backdrop-blur px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#1e3a8a]">
                    {post.region}
                  </span>
                  <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur text-[#17140f] transition-all duration-500 group-hover:bg-[#17140f] group-hover:text-white group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="font-sans font-extrabold tracking-tight text-xl font-bold leading-snug text-[#17140f] group-hover:text-[#2563eb] transition-colors">
                    {post.title}
                  </span>
                  <span className="mt-2 text-sm text-gray-600 leading-relaxed line-clamp-3">{post.excerpt}</span>
                  <span className="mt-auto pt-4 text-xs text-gray-400">{readingTime(post)} min read</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
