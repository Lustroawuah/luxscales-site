import { Link } from "react-router-dom";
import { ArrowUpRight, Facebook, Instagram, Linkedin } from "lucide-react";

export default function Footer({ onContact }: { onContact: () => void }) {
  return (
    <footer className="px-5 pb-8 pt-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1344px]">
        <div className="grid gap-12 border-b border-black/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.6fr_0.6fr_0.8fr]">
          <div>
            <a href="#home" className="flex w-fit items-center gap-2.5" aria-label="LuxScales home">
              <img src="/images/logo-footer.webp" alt="LuxScales" className="h-11 w-auto object-contain" />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-black/55">
              The client acquisition system for realtors and realty teams ready to grow with intention.
            </p>
            <button onClick={onContact} className="group mt-6 flex items-center gap-2 text-sm font-bold text-[#172554]">
              Start a conversation
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>
          <div>
            <p className="footer-heading">Explore</p>
            <div className="mt-5 flex flex-col gap-3 text-sm text-black/55">
              <a href="#system" className="hover:text-[#2563eb]">The system</a>
              <a href="#results" className="hover:text-[#2563eb]">Examples</a>
              <a href="#process" className="hover:text-[#2563eb]">Process</a>
              <a href="#faq" className="hover:text-[#2563eb]">FAQ</a>
              <Link to="/blog" className="hover:text-[#2563eb]">Blog</Link>
              <Link to="/about" className="hover:text-[#2563eb]">About</Link>
            </div>
          </div>
          <div>
            <p className="footer-heading">Connect</p>
            <div className="mt-5 flex flex-col gap-3 text-sm text-black/55">
              <a href="mailto:lustro@luxscalesmarketing.com" className="hover:text-[#2563eb]">lustro@luxscalesmarketing.com</a>
              <a href="https://www.instagram.com/luxscales.leads/" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex items-center gap-2 hover:text-[#2563eb]">
                <Instagram size={14} /> Instagram
              </a>
              <a href="https://www.facebook.com/profile.php?id=61584496462101" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex items-center gap-2 hover:text-[#2563eb]">
                <Facebook size={14} /> Facebook
              </a>
              <a href="https://www.linkedin.com/company/luxscales-marketign/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex items-center gap-2 hover:text-[#2563eb]">
                <Linkedin size={14} /> LinkedIn
              </a>
              <a href="tel:+233543039695" className="hover:text-[#2563eb]">+233 54 303 9695</a>
            </div>
          </div>
          <div className="lg:text-right">
            <p className="footer-heading">Serving</p>
            <p className="mt-5 text-sm text-black/55">
              The US, Canada, Europe, Dubai &amp; Africa
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#172554]/20 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#172554]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" /> Accepting new clients
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-6 text-[10px] text-black/40 sm:flex-row">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {new Date().getFullYear()} LuxScales. All rights reserved.</span>
            <Link to="/privacy" className="hover:text-[#2563eb]">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#2563eb]">Terms of Service</Link>
          </p>
          <p>Built for the business of real estate.</p>
        </div>
        <p className="pt-3 text-[10px] leading-relaxed text-black/35">
          Advertising follows Meta&rsquo;s Housing Special Ad Category and Fair Housing principles. Not affiliated
          with or endorsed by Meta.
        </p>
      </div>
    </footer>
  );
}
