import BookCallButton from "./BookCallButton";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { navLinks } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  useEffect(() => {
    const m = () => setScrolled(window.scrollY > 24);
    m();
    window.addEventListener("scroll", m);
    return () => window.removeEventListener("scroll", m);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}
    >
      <motion.div
        style={{ scaleX: progress }}
        className="absolute top-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-[#2563eb] via-[#1e3a8a] to-[#d4a853]"
        aria-hidden
      />
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div
          className={`flex items-center justify-between rounded-full transition-all duration-500 ${scrolled ? "glass shadow-soft px-5 py-3" : "px-2 py-2"}`}
        >
          <a href="#home" className="flex items-center group">
            <img
              src="/images/logo-nav.webp"
              alt="LuxScales Agency"
              className="h-10 lg:h-11 w-auto object-contain"
            />
          </a>
          <nav className="hidden lg:flex items-center gap-9">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-gray-600 hover:text-[#2563eb] transition-colors duration-300 link-underline"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/blog" className="text-sm font-medium text-gray-600 hover:text-[#2563eb] transition-colors duration-300 link-underline px-1">
              Blog
            </Link>
            <BookCallButton className="btn-primary !py-3 !px-7 text-sm">Book a Call</BookCallButton>
          </div>
          <button
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && (
          <div className="lg:hidden mt-3 glass rounded-3xl shadow-soft p-6">
            <nav className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-gray-700 hover:bg-[#2563eb]/8 hover:text-[#2563eb] transition-colors font-medium"
                >
                  {item.label}
                </a>
              ))}
              <Link
                to="/blog"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-gray-700 hover:bg-[#2563eb]/8 hover:text-[#2563eb] transition-colors font-medium"
              >
                Blog
              </Link>
              <BookCallButton className="btn-primary mt-3 justify-center">Book a Call</BookCallButton>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
