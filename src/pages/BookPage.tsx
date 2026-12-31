import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Check, Clock, ShieldCheck, Sparkles, Video } from "lucide-react";
import { useSeo } from "../hooks/useSeo";
import { CAL_URL, showInlineCalendar } from "../lib/cal";

interface Lead {
  name?: string;
  email?: string;
  phone?: string;
  city?: string;
}

const AGENDA = [
  "Audit of your current lead flow",
  "Where you're losing qualified clients",
  "A custom plan to hit your goals",
  "How our system fits your market",
];

export default function BookPage() {
  const navigate = useNavigate();
  const { name, email, phone, city }: Lead = useLocation().state || {};
  const calendarRef = useRef<HTMLDivElement>(null);
  useSeo({
    title: "Book Your Free Strategy Call",
    description: "Pick a time for your free client-acquisition strategy call with LuxScales Agency.",
    path: "/book",
    noindex: true,
  });
  useEffect(() => {
    const element = calendarRef.current;
    if (!element) {
      return;
    }
    const details: Record<string, string> = {};
    if (name) details.name = name;
    if (email) details.email = email;
    const notes = [phone ? `Phone: ${phone}` : "", city ? `City: ${city}` : ""].filter(Boolean).join(" · ");
    if (notes) details.notes = notes;
    showInlineCalendar(element, details);
    return () => element.replaceChildren();
  }, [name, email, phone, city]);
  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a]">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f8fafc]/90 backdrop-blur-xl">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0f172a] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white">Skip to main content</a>
        <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-5 sm:px-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-sm font-semibold text-black/55 transition-colors hover:text-[#0f172a]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to site
          </button>
          <a href="/" className="flex items-center">
            <img src="/images/logo-nav.webp" alt="LuxScales Agency" className="h-10 w-auto object-contain" />
          </a>
        </div>
      </header>
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4a853]/40 bg-[#fdf6e3] px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#8a6d1f]">
            <Sparkles className="h-3.5 w-3.5 text-[#b8923f]" />
            Free 30-minute strategy call
          </span>
          <h1 className="mb-4 font-display text-4xl font-bold leading-[1.08] text-[#172554] sm:text-5xl lg:text-6xl">
            Pick a time that <span className="italic text-[#2563eb]">works for you</span>
          </h1>
          <p className="text-base leading-relaxed text-black/60 sm:text-lg">
            {name ? `Thanks, ${name.split(" ")[0]}! ` : ""}Times are shown in your own time zone — pick whatever suits you.
          </p>
        </div>
        <div className="rounded-[28px] border border-black/10 bg-white p-2 shadow-[0_24px_60px_rgba(23,37,84,0.10)] sm:p-4">
          <div ref={calendarRef} className="min-h-[560px]" />
        </div>
        <p className="mb-12 mt-4 text-center text-sm text-black/50">
          Calendar not loading?{" "}
          <a href={CAL_URL} target="_blank" rel="noopener" className="text-[#2563eb] underline">
            Open it on Cal.com
          </a>
        </p>
        <div className="mx-auto grid max-w-3xl gap-8 rounded-[28px] border border-[#172554]/10 bg-white p-6 shadow-[0_18px_45px_rgba(23,37,84,0.08)] sm:grid-cols-2 sm:p-8">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-[#172554]">What we'll cover</h2>
            <ul className="space-y-2.5 text-sm text-black/65">
              {AGENDA.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#d4a853] text-[#172554]">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-[#172554]">How it works</h2>
            <ul className="space-y-2.5 text-sm text-black/65">
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#2563eb]" />
                30 minutes, free of charge
              </li>
              <li className="flex items-start gap-2.5">
                <Video className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#2563eb]" />
                Video call, with the link sent to your email
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#2563eb]" />
                Your time is confirmed as soon as you book
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
