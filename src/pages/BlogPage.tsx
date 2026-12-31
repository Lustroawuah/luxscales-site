import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import ContactModal from "../components/remix/ContactModal";
import Footer from "../components/remix/Footer";
import Header from "../components/remix/Header";
import Reveal from "../components/Reveal";
import { blogPosts, readingTime } from "../data/blog";
import { useSeo } from "../hooks/useSeo";

const SITE_URL = "https://luxscalesmarketing.com";

export default function BlogPage() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);

  useSeo({
    title: "Real Estate Markets & Lead Generation Blog",
    description:
      "Housing market research for the US, Canada, Europe, Dubai and Africa — plus Meta ads benchmarks and lead-generation playbooks for realtors.",
    path: "/blog",
  });

  // Rendered in JSX (not a client effect) so the prerendered static HTML
  // includes the Blog schema for crawlers that don't run JavaScript.
  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "LuxScales Blog",
    url: `${SITE_URL}/blog`,
    description:
      "Real estate market research and client-acquisition playbooks for licensed realtors across the US, Canada, Europe, Dubai and Africa.",
    publisher: {
      "@type": "Organization",
      name: "LuxScales",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo-full.jpg` },
    },
    blogPost: blogPosts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE_URL}/blog/${p.slug}`,
      datePublished: p.datePublished,
    })),
  };

  const [featured, ...rest] = blogPosts;

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogLd).replace(/</g, "\\u003c") }}
      />
      <Header onContact={openContact} />
      <main id="main-content" className="pb-24 pt-32 lg:pt-40">
        <div className="mx-auto max-w-[1344px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="section-label">
              <span /> LuxScales Research
            </p>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-[1.05] tracking-[-0.03em] text-[#172554] sm:text-6xl lg:text-7xl">
              Markets move fast.{" "}
              <span className="italic text-[#2563eb]">We track them.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-black/60">
              Data-led briefings on the US, Canadian, European, Dubai and African housing markets — plus the
              lead-generation economics behind filling your pipeline in each one.
            </p>
          </Reveal>

          <h2 className="sr-only">Featured article and latest guides</h2>

          {/* Featured post */}
          <Reveal delay={120} className="mt-14">
            <Link to={`/blog/${featured.slug}`} className="group grid items-stretch gap-6 lg:grid-cols-12">
              <span className="block overflow-hidden rounded-[28px] border border-black/10 shadow-[0_24px_60px_rgba(23,37,84,0.12)] lg:col-span-7">
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </span>
              <span className="flex flex-col justify-center rounded-[28px] bg-[#172554] p-8 text-white lg:col-span-5 lg:p-10">
                <span className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                  <span className="rounded-full bg-[#d4a853] px-3 py-1 text-[#172554]">{featured.region}</span>
                  <span className="text-blue-200/80">{featured.category}</span>
                </span>
                <span className="mt-5 font-display text-3xl font-bold leading-tight transition-colors group-hover:text-[#d4a853] lg:text-4xl">
                  {featured.title}
                </span>
                <span className="mt-4 leading-relaxed text-blue-100/80">{featured.excerpt}</span>
                <span className="mt-6 flex items-center gap-4 text-sm text-blue-200/70">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4" /> {featured.datePublished}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="h-4 w-4" /> {readingTime(featured)} min read
                  </span>
                </span>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-white">
                  Read the briefing <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          </Reveal>

          {/* Grid */}
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 90}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-[0_18px_45px_rgba(23,37,84,0.12)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(23,37,84,0.16)]">
                  <Link to={`/blog/${post.slug}`} className="flex h-full flex-col" aria-label={post.title}>
                    <span className="relative block overflow-hidden">
                      <img src={post.image} alt={post.imageAlt} className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" loading="lazy" />
                      <span className="absolute left-3 top-3 inline-flex rounded-full bg-[#d4a853] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#172554]">
                        {post.region}
                      </span>
                      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#172554] backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#d4a853]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </span>
                    <span className="flex flex-1 flex-col p-6">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#2563eb]">{post.category}</span>
                      <span className="mt-2 font-display text-[22px] font-bold leading-snug text-[#172554] transition-colors group-hover:text-[#2563eb]">
                        {post.title}
                      </span>
                      <span className="mt-2.5 text-sm leading-relaxed text-black/60 line-clamp-3">{post.excerpt}</span>
                      <span className="mt-auto flex items-center gap-3 pt-5 text-xs text-black/40">
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="h-3.5 w-3.5" /> {post.datePublished}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock3 className="h-3.5 w-3.5" /> {readingTime(post)} min read
                        </span>
                      </span>
                    </span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </main>
      <Footer onContact={openContact} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
