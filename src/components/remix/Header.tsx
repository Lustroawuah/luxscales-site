import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";

const navItems = [
  { label: "The system", href: "#system", id: "system" },
  { label: "Examples", href: "#results", id: "results" },
  { label: "Process", href: "#process", id: "process" },
  { label: "FAQ", href: "#faq", id: "faq" },
  { label: "Blog", href: "/blog", id: "blog" },
];

export default function Header({ onContact }: { onContact: () => void }) {
  const { pathname } = useLocation();
  const prefix = pathname === "/" ? "" : "/";
  const hrefFor = (href: string) => (href.startsWith("/") ? href : `${prefix}${href}`);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openContact = () => {
    setMobileOpen(false);
    onContact();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-black/10 bg-[#f8fafc]/90 backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0f172a] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href={pathname === "/" ? "#home" : "/"} className="group flex items-center gap-2.5" aria-label="LuxScales home">
          <img src="/images/logo-nav.webp" alt="LuxScales" className="h-10 w-auto object-contain" />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={hrefFor(item.href)}
              className={`relative text-[13px] font-semibold transition-colors hover:text-[#0f172a] ${activeSection === item.id ? "text-[#0f172a]" : "text-black/55"}`}
            >
              {item.label}
              <span className={`absolute -bottom-2 left-0 h-px bg-[#2563eb] transition-all duration-300 ${activeSection === item.id ? "w-full" : "w-0"}`} />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={openContact}
            className="group hidden items-center gap-2 rounded-full bg-[#0f172a] px-5 py-3 text-[12px] font-bold text-white transition-all duration-300 hover:bg-[#1e3a8a] hover:shadow-lg sm:flex"
          >
            Book a growth call
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
          <button
            onClick={() => setMobileOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-full border border-black/15 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-black/10 bg-[#f8fafc] px-5 pb-7 pt-4 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={hrefFor(item.href)}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-black/10 py-4 text-lg font-semibold"
              >
                {item.label}
                <ArrowUpRight size={18} />
              </a>
            ))}
          </nav>
          <button
            onClick={openContact}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#0f172a] px-5 py-3.5 text-sm font-bold text-white"
          >
            Book a growth call <ArrowUpRight size={16} />
          </button>
        </div>
      )}
    </header>
  );
}
