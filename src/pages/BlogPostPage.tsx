import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, CalendarDays, Check, ChevronRight, Clock3, ExternalLink } from "lucide-react";
import ContactModal from "../components/remix/ContactModal";
import Footer from "../components/remix/Footer";
import Header from "../components/remix/Header";
import Reveal from "../components/Reveal";
import { blogPosts, getPostBySlug, readingTime } from "../data/blog";
import { useSeo } from "../hooks/useSeo";

const SITE_URL = "https://luxscalesmarketing.com";

// Renders **bold** and [label](url) markdown-lite inline in post copy.
// LuxScales URLs become client-side router links; external URLs open in a new tab.
function renderRich(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) {
      return (
        <strong key={i} className="font-semibold text-[#0f172a]">
          {bold[1]}
        </strong>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, url] = link;
      const cls =
        "font-semibold text-[#2563eb] underline decoration-[#2563eb]/40 underline-offset-4 transition-colors hover:decoration-[#2563eb]";
      if (url.startsWith("https://luxscalesmarketing.com")) {
        const path = url.replace("https://luxscalesmarketing.com", "") || "/";
        return (
          <Link key={i} to={path} className={cls}>
            {label}
          </Link>
        );
      }
      return (
        <a key={i} href={url} target="_blank" rel="noopener" className={cls}>
          {label}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = slug ? getPostBySlug(slug) : undefined;
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);

  useSeo({
    title: post ? post.title : "Article not found",
    titleSuffix: false,
    description: post?.metaDescription ?? "",
    path: post ? `/blog/${post.slug}` : "/blog",
  });

  // Article-specific meta tags. Prerendered pages already have these in
  // static HTML, so upsert (update-or-create) instead of appending duplicates.
  // JSON-LD is rendered in JSX below so it exists in the static HTML too.
  useEffect(() => {
    if (!post) return;
    const created: HTMLMetaElement[] = [];
    const upsertMeta = (property: string, content: string) => {
      let tag = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
        created.push(tag);
      }
      tag.setAttribute("content", content);
    };
    upsertMeta("og:type", "article");
    upsertMeta("article:published_time", post.datePublished);
    upsertMeta("article:modified_time", post.dateModified);
    upsertMeta("article:section", post.category);
    return () => {
      created.forEach((m) => m.remove());
    };
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  const related = [
    ...blogPosts.filter((p) => p.slug !== post.slug && (p.region === post.region || p.category === post.category)),
    ...blogPosts.filter((p) => p.slug !== post.slug),
  ]
    .filter((p, i, arr) => arr.findIndex((x) => x.slug === p.slug) === i)
    .slice(0, 3);

  const articleUrl = `${SITE_URL}/blog/${post.slug}`;
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: [`${SITE_URL}${post.image}`],
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    author: { "@type": "Organization", name: "LuxScales Research Desk", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "LuxScales",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo-full.jpg` },
    },
    articleSection: post.category,
    inLanguage: "en",
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  const crumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: articleUrl },
    ],
  };
  const jsonLd = [articleLd, faqLd, crumbLd];

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a]">
      {jsonLd.map((ld, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
        />
      ))}
      <Header onContact={openContact} />
      <main id="main-content" className="pb-24 pt-32 lg:pt-40">
        <article className="mx-auto max-w-4xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-sm text-black/50">
            <Link to="/" className="transition-colors hover:text-[#2563eb]">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 text-black/25" />
            <Link to="/blog" className="transition-colors hover:text-[#2563eb]">Blog</Link>
            <ChevronRight className="h-3.5 w-3.5 text-black/25" />
            <span className="max-w-[320px] font-semibold text-[#172554] line-clamp-1 sm:max-w-none">{post.region}</span>
          </nav>

          <span className="mb-5 inline-flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#d4a853] px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-[#172554]">{post.region}</span>
            <span className="rounded-full border border-[#172554]/15 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[#172554]">{post.category}</span>
          </span>

          <h1 className="font-display text-4xl font-bold leading-[1.12] text-[#172554] sm:text-5xl lg:text-[3.4rem]">{post.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-black/60">{post.excerpt}</p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-black/10 pb-8 text-sm text-black/55">
            <span>
              By <span className="font-semibold text-[#172554]">LuxScales Research Desk</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-[#2563eb]" />
              <time dateTime={post.datePublished}>{post.datePublished}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-4 w-4 text-[#2563eb]" /> {readingTime(post)} min read
            </span>
          </div>

          <figure className="mt-10">
            <img
              src={post.image}
              alt={post.imageAlt}
              className="aspect-[16/8] w-full rounded-[28px] border border-black/10 object-cover shadow-[0_24px_60px_rgba(23,37,84,0.12)]"
            />
            <figcaption className="mt-3 text-sm text-black/40">{post.imageAlt}</figcaption>
          </figure>

          <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {post.keyStats.map((s) => (
              <div key={s.label} className="flex flex-col rounded-[20px] border border-[#172554]/10 bg-white p-5 shadow-[0_10px_30px_rgba(23,37,84,0.06)]">
                <dt className="order-2 mt-1.5 text-xs leading-relaxed text-black/50">{s.label}</dt>
                <dd className="order-1 font-display text-2xl font-bold text-[#172554] sm:text-3xl">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 space-y-5">
            {post.intro.map((para, i) => (
              <p key={i} className="text-[17px] leading-[1.85] text-black/70 first:text-xl first:leading-[1.8] sm:text-lg">
                {renderRich(para)}
              </p>
            ))}
          </div>

          {post.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="mb-5 font-display text-3xl font-bold leading-tight text-[#172554] sm:text-4xl">{section.heading}</h2>
              <div className="space-y-5">
                {section.paragraphs.map((para, i) => (
                  <p key={i} className="text-[17px] leading-[1.85] text-black/70 sm:text-lg">
                    {renderRich(para)}
                  </p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-6 space-y-3 rounded-[20px] border border-[#2563eb]/15 bg-[#eff6ff] p-6">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 leading-relaxed text-black/70">
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-white text-[#2563eb] shadow-sm">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span>{renderRich(b)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="mt-14 rounded-[20px] border border-[#172554]/10 bg-white p-6 shadow-[0_10px_30px_rgba(23,37,84,0.06)] sm:p-8" aria-labelledby="sources-heading">
            <h2 id="sources-heading" className="mb-4 text-sm font-bold uppercase tracking-widest text-[#2563eb]">
              Sources & further reading
            </h2>
            <ol className="list-inside list-decimal space-y-2.5 text-black/70">
              {post.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#172554] transition-colors hover:text-[#2563eb]"
                  >
                    {s.label} <ExternalLink className="h-3.5 w-3.5 text-black/30" />
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs leading-relaxed text-black/40">
              Market figures are forecasts and reported data from the sources above, accurate as of December 2026. Conditions vary by city and segment — verify locally before pricing or investing decisions.
            </p>
          </section>

          <section className="mt-14" aria-labelledby="article-faq-heading">
            <h2 id="article-faq-heading" className="mb-6 font-display text-3xl font-bold text-[#172554] sm:text-4xl">
              Frequently asked questions
            </h2>
            <div className="space-y-4">
              {post.faqs.map((f) => (
                <div key={f.question} className="rounded-[20px] border border-[#172554]/10 bg-white p-6">
                  <h3 className="font-display text-lg font-bold text-[#172554]">{f.question}</h3>
                  <p className="mt-2 leading-relaxed text-black/60">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <Reveal direction="scale" className="mt-16">
            <div className="relative overflow-hidden rounded-[28px] bg-[#172554] p-8 text-center text-white shadow-[0_24px_60px_rgba(23,37,84,0.25)] sm:p-12">
              <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-[#d4a853]/25" aria-hidden />
              <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-[#d4a853]/20" aria-hidden />
              <div className="relative">
                <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{post.ctaHeading}</h2>
                <p className="mx-auto mt-4 max-w-xl leading-relaxed text-blue-100/80">{post.ctaText}</p>
                <button
                  onClick={openContact}
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#d4a853] px-7 py-3.5 text-sm font-bold text-[#172554] transition-all duration-300 hover:bg-[#e3bc67] hover:shadow-lg"
                >
                  Book a free strategy call <ArrowRight className="h-4 w-4" />
                </button>
                <p className="mt-3 text-xs text-blue-100/60">30 minutes · No setup fee · Month-to-month terms</p>
              </div>
            </div>
          </Reveal>
        </article>

        <section className="mx-auto mt-24 max-w-[1344px] px-5 sm:px-8 lg:px-12" aria-labelledby="related-heading">
          <div className="mb-8 flex items-end justify-between gap-6">
            <h2 id="related-heading" className="font-display text-3xl font-bold text-[#172554] sm:text-4xl">
              Keep reading
            </h2>
            <Link to="/blog" className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#2563eb] hover:text-[#1e3a8a]">
              All articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} to={`/blog/${r.slug}`} className="group block overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-[0_18px_45px_rgba(23,37,84,0.12)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(23,37,84,0.16)]">
                <span className="block overflow-hidden">
                  <img src={r.image} alt={r.imageAlt} className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" loading="lazy" />
                </span>
                <span className="block p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#b8923f]">{r.region} · {r.category}</span>
                  <span className="mt-2 block font-display text-[22px] font-bold leading-snug text-[#172554] transition-colors group-hover:text-[#2563eb]">{r.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer onContact={openContact} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
