import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import type { LegalDocument } from "../data/legal";
import { useSeo } from "../hooks/useSeo";

export default function LegalPage({ document }: { document: LegalDocument }) {
  useSeo({ title: document.title, description: document.description, path: document.path });
  return (
    <div className="min-h-screen bg-[#ffffff]">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0f172a] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white">Skip to main content</a>
        <div className="max-w-3xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#2563eb] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to site
          </Link>
          <Link to="/" className="flex items-center">
            <img src="/images/logo-nav.webp" alt="LuxScales Agency" className="h-9 w-auto object-contain" />
          </Link>
        </div>
      </header>
      <main id="main-content" className="max-w-3xl mx-auto px-5 lg:px-8 py-12 lg:py-16">
        <h1 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mb-3 leading-tight">
          {document.title}
        </h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: {document.updated}</p>
        <p className="text-lg text-gray-600 leading-relaxed mb-10">{document.intro}</p>
        {document.sections.map((section) => (
          <section key={section.heading} className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-gray-900 mb-3">{section.heading}</h2>
            {section.body.map((block, index) =>
              Array.isArray(block) ? (
                <ul key={index} className="list-disc pl-5 space-y-2 mb-4 text-gray-600 leading-relaxed">
                  {block.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p key={index} className="text-gray-600 leading-relaxed mb-4">
                  {block}
                </p>
              ),
            )}
          </section>
        ))}
        <div className="pt-8 border-t border-gray-100 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <a href="mailto:lustro@luxscalesmarketing.com" className="text-[#2563eb] hover:underline">
            lustro@luxscalesmarketing.com
          </a>
          <a href="tel:+233543039695" className="text-[#2563eb] hover:underline">
            +233 543039695
          </a>
          <Link
            to={document.path === "/privacy" ? "/terms" : "/privacy"}
            className="text-[#2563eb] hover:underline"
          >
            {document.path === "/privacy" ? "Terms of Service" : "Privacy Policy"}
          </Link>
        </div>
      </main>
    </div>
  );
}
