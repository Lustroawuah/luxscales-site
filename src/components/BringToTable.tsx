import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import BookCallButton from "./BookCallButton";
import Reveal from "./Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

const pillars = [
  {
    num: "01",
    title: "Meta Ads That Attract",
    tagline: "Hyper-local demand, on tap",
    desc: "Facebook & Instagram campaigns engineered to reach active buyers and sellers in your service area — so inquiries come from intent, not luck.",
    image: "/images/neighborhood.webp",
    alt: "Residential neighborhood targeted by local Meta ads",
    bullets: ["Hyper-local targeting around your core market", "Ad creative and copy tested and refined weekly", "Full cost-per-lead transparency — you own the ad account"],
    spec: "Built for a starting ad investment of $1,500/mo",
  },
  {
    num: "02",
    title: "Funnels That Qualify",
    tagline: "Filter before you ever call",
    desc: "Every click lands on a fast, mobile-first funnel that confirms timeline, budget and intent — so only motivated prospects reach your calendar.",
    image: "/images/interior.webp",
    alt: "Family touring a home with their real estate agent",
    bullets: ["Separate buyer and seller paths, tailored to your market", "Short screening questions that filter out tire-kickers", "Lead magnet delivery for prospects not ready to talk yet"],
    spec: "Mobile-first · Screened for budget & timeline",
  },
  {
    num: "03",
    title: "AI That Confirms & Books",
    tagline: "Under 60 seconds, around the clock",
    desc: "The moment a lead qualifies, an AI confirmation message engages them — inviting them to book your offer, or sending your lead magnet instantly.",
    image: "/images/realtor.webp",
    alt: "Realtor handing keys to a happy couple while AI confirms the next step",
    bullets: ["Instant AI confirmation to book the call — in under 60 seconds", "Lead magnet sent automatically when timing isn't right", "Works evenings and weekends, while you're at showings"],
    spec: "First response in under 60 seconds",
  },
  {
    num: "04",
    title: "CRM Pipeline That Tracks",
    tagline: "No lead left in a spreadsheet",
    desc: "Every qualified lead's details are stored in your CRM and moved through clear stages — from new inquiry to booked conversation to client.",
    image: "/images/hero-house.jpg",
    alt: "New homeowners receiving their keys",
    bullets: ["Full CRM setup included — or integrated with your current one", "Clear stages: New → Qualified → Booked → Client", "Live visibility on every lead, every stage, every outcome"],
    spec: "Setup included · $0 setup fee",
  },
];

export default function BringToTable() {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="relative scroll-mt-20 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-14 lg:mb-20">
          <Reveal className="lg:col-span-7">
            <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase text-[#2563eb] mb-4">
              What we bring to the table
            </span>
            <h2 className="canvas-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#17140f]">
              One system.
              <br />
              <span className="italic">Four</span> connected pieces.
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5">
            <p className="text-lg text-gray-600 leading-relaxed max-w-md lg:ml-auto">
              Most agencies sell you ads and disappear. We bring the whole table — attraction, qualification,
              instant confirmation and tracking — built as one pipeline. Expand each piece to see how it works.
            </p>
          </Reveal>
        </div>

        <div className="border-t border-gray-200">
          {pillars.map((p, i) => {
            const isOpen = open === i;
            return (
              <div key={p.num} className="border-b border-gray-200">
                <Reveal delay={i * 60}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="group w-full flex items-center gap-4 sm:gap-8 py-6 sm:py-8 text-left cursor-pointer"
                  >
                    <span className={`font-sans font-extrabold tracking-tight text-lg sm:text-xl font-bold w-10 flex-shrink-0 transition-colors ${isOpen ? "text-[#b8923f]" : "text-gray-400 group-hover:text-[#2563eb]"}`}>
                      {p.num}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className={`block font-sans font-extrabold tracking-tight text-2xl sm:text-4xl font-bold leading-tight transition-colors ${isOpen ? "text-[#1e3a8a]" : "text-[#17140f] group-hover:text-[#2563eb]"}`}>
                        {p.title}
                      </span>
                      <span className="block text-sm text-gray-500 mt-1">{p.tagline}</span>
                    </span>
                    <span className={`flex h-11 w-11 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${isOpen ? "rotate-45 bg-[#17140f] border-[#17140f] text-white" : "border-gray-300 text-gray-600 group-hover:border-[#2563eb] group-hover:text-[#2563eb]"}`}>
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </button>
                </Reveal>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`panel-${p.num}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 sm:pl-[4.5rem] grid md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-5 overflow-hidden rounded-[24px] border border-gray-200/80 shadow-soft group">
                          <img src={p.image} alt={p.alt} className="canvas-card-img aspect-[4/3] w-full object-cover" />
                        </div>
                        <div className="md:col-span-7">
                          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">{p.desc}</p>
                          <ul className="mt-5 space-y-2.5">
                            {p.bullets.map((b, bi) => (
                              <motion.li
                                key={b}
                                initial={{ opacity: 0, x: -14 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + bi * 0.08, duration: 0.45, ease }}
                                className="flex items-start gap-2.5 text-gray-700"
                              >
                                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#eff6ff] text-[#2563eb]">
                                  <Check className="h-3 w-3" strokeWidth={3} />
                                </span>
                                <span className="text-[15px] leading-relaxed">{b}</span>
                              </motion.li>
                            ))}
                          </ul>
                          <div className="mt-6 flex flex-wrap items-center gap-4">
                            <span className="inline-flex rounded-full bg-[#f1eae0] border border-gray-200 px-3.5 py-1.5 text-xs font-semibold text-[#1e3a8a]">{p.spec}</span>
                            <BookCallButton className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:text-[#1e3a8a] link-underline">
                              Map this for my market <ArrowRight className="h-4 w-4" />
                            </BookCallButton>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
