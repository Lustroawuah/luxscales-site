import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

const phases = [
  {
    days: "Days 1–14",
    title: "Build & launch",
    description:
      "Strategy call, offer, creative, funnel, CRM pipeline and AI follow-up — built in accounts you own, then ads go live.",
    points: ["Market & offer mapped", "Funnel + CRM + instant follow-up live", "Campaigns launched in your ad account"],
  },
  {
    days: "Days 15–30",
    title: "Test & first qualified leads",
    description:
      "We test angles and tighten the form questions using your feedback on lead quality — and hit the day-30 mark.",
    points: [
      "Creative and angles tested weekly",
      "Questions refined from real lead feedback",
      "30-day guarantee checkpoint: 15 qualified leads",
    ],
    highlight: true,
  },
  {
    days: "Days 31–90",
    title: "Refine, nurture & scale",
    description:
      "Budget moves to what actually books calls. Nurture starts waking up earlier leads while new ones keep coming in.",
    points: ["Spend shifts to top-performing ads", "Long-term nurture reactivates old leads", "Cost-per-booked-call reporting monthly"],
  },
];

export default function First90Days() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal>
          <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase text-[#b8923f] mb-4">
            What to expect
          </span>
          <h2 className="font-sans font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl text-[#17140f] leading-[1.05] max-w-3xl">
            Your first <span className="italic text-[#b8923f]">90 days</span>.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-gray-600 leading-relaxed">
            No mystery, no waiting months to see anything. Here is exactly how the first three months unfold.
          </p>
        </Reveal>

        <div className="relative mt-14 grid gap-6 lg:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-10 hidden border-t-2 border-dashed border-[#17140f]/15 lg:block" aria-hidden />
          {phases.map((phase, i) => (
            <Reveal key={phase.days} delay={i * 120}>
              <div
                className={`relative h-full rounded-[28px] p-8 ${
                  phase.highlight
                    ? "border-2 border-[#d4a853]/60 bg-white shadow-[0_24px_60px_rgba(23,37,84,0.14)]"
                    : "border border-gray-200 bg-white shadow-soft"
                }`}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-[#17140f] px-4 py-1.5 text-sm font-bold text-white">
                  {phase.days}
                </span>
                <h3 className="mt-5 font-sans font-extrabold tracking-tight text-2xl text-[#17140f]">{phase.title}</h3>
                <p className="mt-3 leading-relaxed text-gray-600">{phase.description}</p>
                <ul className="mt-6 space-y-2.5">
                  {phase.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[15px] text-gray-700">
                      <span className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-[#d4a853]" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[24px] bg-[#f1eae0] px-8 py-6 sm:flex-row sm:items-center">
            <p className="max-w-2xl leading-relaxed text-[#17140f]">
              Judge the first 90 days on <strong>qualified leads and booked calls</strong> — closings follow
              conversations, and conversations take time.
            </p>
            <a
              href="#offer"
              className="inline-flex flex-shrink-0 items-center gap-1.5 font-semibold text-[#2563eb] hover:text-[#1e3a8a] link-underline"
            >
              See the 30-day guarantee <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
