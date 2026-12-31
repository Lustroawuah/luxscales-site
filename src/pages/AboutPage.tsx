import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import Header from "../components/remix/Header";
import Footer from "../components/remix/Footer";
import ContactModal from "../components/remix/ContactModal";
import { useSeo } from "../hooks/useSeo";

const DOES = [
  "Meta ads on Facebook and Instagram, written and managed for your market",
  "Short qualification funnels that sort serious movers from browsers",
  "Instant AI follow-up and confirmation, so no hot lead waits",
  "Direct calendar booking with the lead's answers attached",
  "CRM pipeline tracking from first click to signed client",
];

const DIFFERENT = [
  "Flat $1,000/month management with $0 setup — no tiered packages, no percentage-of-spend maths",
  "Month-to-month terms. We earn the next month with results, not contracts",
  "Your ad account, your CRM, your leads — you own everything we build",
  "A guarantee with teeth: at least 15 qualified leads in 30 days on a $1,500/month starter budget, or we keep working free",
];

export default function AboutPage() {
  const [contactOpen, setContactOpen] = useState(false);
  useSeo({
    title: "About",
    description:
      "LuxScales builds Meta ads, qualification funnels and AI follow-up systems that deliver qualified buyer & seller leads to realtors. Flat $1,000/mo, $0 setup.",
    path: "/about",
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a]">
      <Header onContact={() => setContactOpen(true)} />
      <main id="main-content" className="px-5 pb-24 pt-32 sm:px-8 lg:px-12 lg:pt-40">
        <div className="mx-auto max-w-[900px]">
          <p className="section-label">
            <span /> About LuxScales
          </p>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-[-0.04em] text-[#172554] sm:text-6xl">
            Client acquisition, <span className="italic text-[#2563eb]">built for realtors.</span>
          </h1>
          <p className="mt-8 text-lg leading-relaxed text-black/65">
            LuxScales helps licensed realtors and their teams build a predictable client acquisition
            system with Meta ads — turning clicks into booked appointments, in accounts you own.
          </p>
          <p className="mt-5 leading-relaxed text-black/65">
            Most agents don&rsquo;t have a lead problem; they have a lead-quality problem — shared
            portal inquiries, cold contacts chased days late, evenings spent on people who were never
            ready to move. We built LuxScales to fix that: one connected system where ads reach your
            local market, a short form qualifies intent, follow-up starts instantly, and ready leads
            book straight onto your calendar.
          </p>

          <h2 className="mt-14 font-display text-3xl font-bold text-[#172554]">What we do</h2>
          <ul className="mt-6 space-y-3">
            {DOES.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-relaxed text-black/70">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#dbeafe] text-[#2563eb]">
                  <Check size={13} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-black/65">
            You can walk through{" "}
            <Link to="/#system" className="font-semibold text-[#2563eb] underline decoration-[#2563eb]/40 underline-offset-4 hover:decoration-[#2563eb]">
              the five-room system
            </Link>{" "}
            on our homepage to see exactly what happens between a click and a signed client.
          </p>

          <h2 className="mt-14 font-display text-3xl font-bold text-[#172554]">Who we work with</h2>
          <p className="mt-5 leading-relaxed text-black/65">
            Licensed realtors, solo agents, teams and brokerages in the US, Canada, Europe, Dubai and
            Africa who want a steady flow of qualified buyer and seller leads without hiring a marketing
            department. We work in your market, with your listings, under your name.
          </p>

          <h2 className="mt-14 font-display text-3xl font-bold text-[#172554]">How we&rsquo;re different</h2>
          <ul className="mt-6 space-y-3">
            {DIFFERENT.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-relaxed text-black/70">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#fef3c7] text-[#8a6d1f]">
                  <Check size={13} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-16 rounded-[28px] bg-[#172554] px-7 py-10 text-white sm:px-10">
            <h2 className="font-display text-3xl font-bold">See what this looks like in your market.</h2>
            <p className="mt-3 max-w-xl text-white/70">
              Book a free 30-minute strategy call. We&rsquo;ll audit your current lead flow and map the
              system around your listings, budget and goals.
            </p>
            <button
              onClick={() => setContactOpen(true)}
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#d4a853] py-2 pl-7 pr-2 text-sm font-extrabold text-[#0f172a] transition-transform duration-300 hover:scale-[1.03]"
            >
              Book a growth call
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#172554] text-[#d4a853] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </span>
            </button>
          </div>
        </div>
      </main>
      <Footer onContact={() => setContactOpen(true)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
