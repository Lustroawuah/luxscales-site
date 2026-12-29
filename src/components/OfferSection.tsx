import { ArrowRight, Gift, ShieldCheck } from "lucide-react";
import BookCallButton from "./BookCallButton";
import Reveal from "./Reveal";

const stack = [
  {
    name: "Meta Ads Engine",
    desc: "Hyper-local Facebook & Instagram campaigns in your ad account, creative tested weekly.",
    value: "$2,000",
  },
  {
    name: "Qualification Funnel",
    desc: "Buyer + seller paths that screen timeline, budget and intent before anyone reaches you.",
    value: "$1,500",
  },
  {
    name: "AI Confirmation System",
    desc: "Instant AI message in under 60 seconds — to book your offer or deliver your lead magnet, 24/7.",
    value: "$1,250",
  },
  {
    name: "CRM Pipeline Build",
    desc: "Full pipeline (New → Qualified → Booked → Client), set up for you or integrated with your current CRM.",
    value: "$1,500",
  },
  {
    name: "Lead Magnet Pack",
    desc: "Done-for-you magnet funnel (home-value or buyer guide) so not-ready prospects stay warm.",
    value: "$750",
  },
  {
    name: "Optimization & Dashboard",
    desc: "Weekly optimization plus live reporting on spend, cost per lead and booked calls.",
    value: "$497/mo",
  },
];

const bonuses = [
  {
    name: "White-Glove Launch",
    desc: "Funnel, CRM and AI live in 7 days — your pipeline starts in week one, not \"soon.\"",
  },
  {
    name: "No-Reply Rescue",
    desc: "Quiet leads are automatically re-engaged through the pipeline until they book or opt out.",
  },
  {
    name: "Market Proof Dashboard",
    desc: "Spend, cost per lead, cost per booked call and pipeline stages — live, no PDF archaeology.",
  },
];

export default function OfferSection() {
  return (
    <section id="offer" className="relative scroll-mt-20 py-24 lg:py-32 overflow-hidden">
      <div className="pointer-events-none absolute -bottom-40 left-[-10%] h-[420px] w-[420px] rounded-full bg-[#2563eb]/8 blur-3xl" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal className="max-w-4xl">
          <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase text-[#2563eb] mb-4">
            The Offer
          </span>
          <h2 className="canvas-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#17140f] leading-[1.02]">
            The 30-Day <span className="italic">Booked Pipeline</span> System
          </h2>
          <p className="mt-6 text-xl text-gray-600 leading-relaxed max-w-3xl">
            We install your complete client-acquisition system and deliver at least{" "}
            <strong className="text-[#17140f]">15 qualified, pre-screened buyer or seller leads in your first 30 days</strong>{" "}
            — or we keep working for free until we do. Qualified means completed qualification: confirmed timeline,
            budget and verified contact details. Not raw form-fillers.
          </p>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-12 gap-8 items-start">
          {/* Value stack */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-[28px] border border-gray-200 bg-white shadow-soft overflow-hidden">
              <div className="px-6 sm:px-8 py-5 bg-[#17140f] text-white flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-sans font-extrabold tracking-tight text-xl font-bold">Everything included in your system</h3>
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-200/80">Done for you</span>
              </div>
              <ul className="divide-y divide-gray-100">
                {stack.map((item, i) => (
                  <Reveal key={item.name} delay={i * 50}>
                    <li className="flex items-start justify-between gap-4 px-6 sm:px-8 py-5">
                      <div>
                        <p className="font-semibold text-[#17140f]">
                          <span className="mr-2 text-sm font-bold text-[#b8923f]">{String(i + 1).padStart(2, "0")}</span>
                          {item.name}
                        </p>
                        <p className="mt-1 text-sm text-gray-600 leading-relaxed max-w-lg">{item.desc}</p>
                      </div>
                      <span className="flex-shrink-0 rounded-full bg-[#eff6ff] px-3 py-1 text-sm font-bold text-[#1e3a8a]">{item.value}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
              <div className="px-6 sm:px-8 py-5 bg-[#f1eae0] border-t border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold uppercase tracking-wider text-gray-500">Total first-month value</span>
                <span className="canvas-display text-2xl font-extrabold text-[#1e3a8a]">$7,497</span>
              </div>
            </div>

            <div className="mt-6 grid sm:grid-cols-3 gap-4">
              {bonuses.map((b, i) => (
                <Reveal key={b.name} delay={i * 80}>
                  <div className="h-full rounded-2xl border border-[#d4a853]/35 bg-[#d4a853]/8 p-5">
                    <Gift className="h-5 w-5 text-[#b8923f] mb-2.5" />
                    <p className="font-sans font-extrabold tracking-tight text-base font-bold text-[#17140f]">{b.name}</p>
                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">{b.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          {/* Price + guarantee */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <Reveal direction="right">
              <div className="rounded-[28px] bg-[#17140f] p-8 text-white shadow-[0_24px_60px_rgba(23,37,84,0.35)] relative overflow-hidden">
                <div className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#d4a853]/20 blur-3xl" aria-hidden />
                <h3 className="canvas-display text-2xl font-extrabold relative">Simple, transparent pricing</h3>
                <ul className="mt-6 space-y-5 relative">
                  <li className="flex items-baseline justify-between gap-4 pb-5 border-b border-white/10">
                    <span className="text-blue-100/80">Setup fee</span>
                    <span className="canvas-display text-3xl font-extrabold text-[#d4a853]">$0</span>
                  </li>
                  <li className="flex items-baseline justify-between gap-4 pb-5 border-b border-white/10">
                    <span className="text-blue-100/80">Ad spend (to Meta, your account)</span>
                    <span className="canvas-display text-2xl font-extrabold">from $1,500/mo</span>
                  </li>
                  <li className="flex items-baseline justify-between gap-4 pb-5 border-b border-white/10">
                    <span className="text-blue-100/80">Management fee</span>
                    <span className="canvas-display text-2xl font-extrabold text-right">$1,000/mo</span>
                  </li>
                  <li className="flex items-baseline justify-between gap-4">
                    <span className="text-blue-100/80">All-in starting at</span>
                    <span className="canvas-display text-xl font-extrabold text-[#d4a853]">$2,500/mo</span>
                  </li>
                </ul>
                <p className="mt-5 text-sm text-blue-100/70 leading-relaxed relative">
                  Month-to-month, no lock-in. One flat management fee — $1,000/mo, whatever your market. You own
                  the ad account, the CRM and every lead.
                </p>
                <BookCallButton className="btn-primary mt-7 justify-center w-full relative">
                  Claim your 30-day pipeline <ArrowRight className="h-4 w-4" />
                </BookCallButton>
              </div>
            </Reveal>

            <Reveal direction="right" delay={120}>
              <div className="rounded-[28px] border-2 border-[#d4a853]/50 bg-white p-8 shadow-soft">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#d4a853]/15 text-[#b8923f]">
                    <ShieldCheck className="h-6 w-6" />
                  </span>
                  <h3 className="font-sans font-extrabold tracking-tight text-2xl font-bold text-[#17140f]">The 30-Day Qualified Pipeline Guarantee</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  If we don&apos;t deliver at least <strong className="text-[#1e3a8a]">15 qualified leads</strong> within
                  your first 30 days of launch — on the $1,500/mo starter ad investment —{" "}
                  <strong className="text-[#17140f]">we keep optimizing and working your campaign for free until we do.</strong>{" "}
                  No extra cost. No fine print. You keep the ad account, CRM and every lead either way.
                </p>
                <p className="mt-4 text-xs text-gray-400 leading-relaxed">
                  Qualified = completed funnel with confirmed timeline, budget and verified contact details. Guarantee
                  applies with the starter ad investment in your owned account and your attendance at booked conversations.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
