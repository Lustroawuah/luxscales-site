import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MoreHorizontal } from "lucide-react";
import Reveal from "./Reveal";

interface AdExample {
  id: string;
  label: string;
  image: string;
  imageAlt: string;
  copy: string;
  headline: string;
  cta: string;
  produces: string;
  blurb: string;
  questions: string[];
}

const ads: AdExample[] = [
  {
    id: "seller",
    label: "Seller ad",
    image: "/images/ref/seller.webp",
    imageAlt: "Home exterior used in a seller lead generation ad",
    copy: "Curious what your home could sell for this season? Get a local pricing report prepared by an agent, not an algorithm.",
    headline: "What is your home worth today?",
    cta: "Get report",
    produces: "Listing appointments",
    blurb: "A specific, useful offer gives a homeowner a reason to raise their hand months before they call an agent.",
    questions: ["Property address", "When are you thinking of selling?", "Best number to reach you"],
  },
  {
    id: "buyer",
    label: "Buyer ad",
    image: "/images/ref/buyer.webp",
    imageAlt: "Bright living room used in a buyer shortlist ad",
    copy: "A weekly shortlist of homes in the neighborhoods you pick, with honest notes on each one.",
    headline: "See the homes worth touring",
    cta: "Sign up",
    produces: "Buyer consultations",
    blurb: "Qualifying questions separate active buyers from casual scrollers before your phone ever rings.",
    questions: ["Areas you are considering", "Price range", "Are you pre-approved?"],
  },
  {
    id: "listing",
    label: "Listing ad",
    image: "/images/ref/listing.webp",
    imageAlt: "Stone and timber home with lit windows at dusk in a listing ad",
    copy: "New to market: warm light, stone and timber, and room to breathe. Book a private showing.",
    headline: "Tour it before the weekend",
    cta: "Book now",
    produces: "Showings and new contacts",
    blurb: "One great listing introduces you to buyers, neighbors and future sellers all at once.",
    questions: ["Preferred showing time", "Do you have a home to sell?", "Email and phone"],
  },
];

export default function AdShowcase() {
  const [active, setActive] = useState(0);
  const ad = ads[active];

  return (
    <section id="ads" className="scroll-mt-20 relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal>
          <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase text-[#b8923f] mb-4">
            Ad examples
          </span>
          <h2 className="font-sans font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl text-[#17140f] leading-[1.05] max-w-3xl">
            Three ads, three kinds of <span className="italic text-[#b8923f]">client</span>.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-gray-600 leading-relaxed">
            This is what your market sees. Each ad runs one specific offer, asks three qualifying questions, and
            sends the answers straight into your pipeline.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Ad examples">
            {ads.map((a, i) => (
              <button
                key={a.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  i === active
                    ? "bg-[#17140f] text-white shadow-soft"
                    : "bg-white text-[#17140f] border border-gray-300 hover:border-[#17140f]"
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={ad.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mt-10 grid items-start gap-10 lg:grid-cols-2"
          >
            {/* Ad mock */}
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-[0_24px_60px_rgba(23,37,84,0.16)]">
              <div className="flex items-center gap-3 px-5 pt-5 pb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#172554] text-sm font-extrabold text-white">
                  Y
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-bold text-[#17140f]">Your Brokerage</span>
                  <span className="block text-xs text-gray-500">Sponsored</span>
                </span>
                <MoreHorizontal className="ml-auto h-5 w-5 text-gray-400" aria-hidden />
              </div>
              <p className="px-5 pb-4 text-[15px] leading-relaxed text-gray-700">{ad.copy}</p>
              <img src={ad.image} alt={ad.imageAlt} className="aspect-[16/10] w-full object-cover" loading="lazy" />
              <div className="flex items-center justify-between gap-4 bg-gray-50 px-5 py-4">
                <span className="leading-tight">
                  <span className="block text-[15px] font-bold text-[#17140f]">{ad.headline}</span>
                  <span className="block text-xs text-gray-500">yourbrokerage.com</span>
                </span>
                <span className="flex-shrink-0 rounded-lg bg-[#17140f] px-4 py-2 text-sm font-semibold text-white">
                  {ad.cta}
                </span>
              </div>
            </div>

            {/* Breakdown */}
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b8923f]">Built to produce</span>
              <h3 className="mt-2 font-sans font-extrabold tracking-tight text-3xl lg:text-4xl text-[#17140f]">
                {ad.produces}
              </h3>
              <p className="mt-4 max-w-lg text-lg text-gray-600 leading-relaxed">{ad.blurb}</p>

              <div className="mt-8 rounded-[24px] border border-gray-200 bg-white p-6 shadow-soft">
                <h4 className="font-sans font-extrabold tracking-tight text-lg text-[#17140f]">The lead form asks</h4>
                <ol className="mt-4 space-y-3">
                  {ad.questions.map((q, i) => (
                    <li key={q} className="flex items-center gap-3 text-gray-700">
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#d4a853]/15 text-sm font-extrabold text-[#b8923f]">
                        {i + 1}
                      </span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="mt-5 text-sm text-gray-400">
                Sample creative for illustration. Yours is written around your market, brand and listings.
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
