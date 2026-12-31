import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useSeo } from "../hooks/useSeo";

export default function NotFoundPage() {
  useSeo({
    title: "Page Not Found",
    description: "This page doesn't exist. Head back to the LuxScales homepage or browse the blog.",
    path: "/404",
    noindex: true,
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a]">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f8fafc]/90 backdrop-blur-xl">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0f172a] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link to="/" aria-label="LuxScales home" className="flex items-center gap-2.5">
            <img src="/images/logo-nav.webp" alt="LuxScales" className="h-10 w-auto object-contain" />
          </Link>
          <Link to="/book" className="flex items-center gap-2 rounded-full bg-[#0f172a] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1e3a8a]">
            Book a growth call
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>

      <main id="main-content" className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="section-label justify-center">
            <span /> 404 — Page not found
          </p>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-[-0.04em] text-[#172554] sm:text-6xl">
            This page took a <span className="italic text-[#2563eb]">wrong turn.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md leading-relaxed text-black/60">
            The page you&rsquo;re looking for has moved or doesn&rsquo;t exist. Let&rsquo;s get you back
            to the good stuff.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0f172a] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#1e3a8a]"
            >
              <ArrowLeft size={16} />
              Back to homepage
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2.5 rounded-full border border-black/20 px-6 py-4 text-sm font-bold transition-colors hover:bg-white/70"
            >
              Browse the blog
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
