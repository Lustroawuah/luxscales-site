import { ArrowRight } from "lucide-react";
import BookCallButton from "./BookCallButton";
import Reveal from "./Reveal";

const methodSteps = [
  {
    number: "01",
    phase: "Day 1",
    title: "Audit",
    description:
      "We map your market, ideal buyer or seller profile, follow-up gaps, and monthly conversation goal on a plain 30-minute call.",
  },
  {
    number: "02",
    phase: "Days 2–7",
    title: "Build",
    description:
      "We build your ad creative, qualification funnel, AI confirmation assistant, lead magnet delivery, and CRM pipeline. No setup fee.",
  },
  {
    number: "03",
    phase: "Days 8–14",
    title: "Launch",
    description:
      "Campaigns go live in your own Meta ad account. Leads flow into your CRM, get screened, and receive a reply in under 60 seconds.",
  },
  {
    number: "04",
    phase: "Ongoing",
    title: "Optimize",
    description:
      "We test new creative, refine targeting, and review cost per lead and booked calls with you every month.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 relative py-24 lg:py-32 bg-[#17140f] text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/15 mb-14">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase text-[#d4a853] mb-4">
                The LuxScales Method
              </span>
              <h2 className="font-sans font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.12] mb-4">
                Four steps, from call to booked leads.
              </h2>
              <p className="text-lg text-blue-100/80 leading-relaxed">
                A clear, repeatable rollout — so you always know which step we're on and what it's for.
              </p>
            </div>
            <BookCallButton className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#17140f] hover:bg-[#eff6ff] transition-colors self-start lg:self-auto whitespace-nowrap">
              Book a Free Strategy Call
              <ArrowRight className="h-4 w-4" />
            </BookCallButton>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {methodSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 80}>
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/15">
                  <span className="font-sans font-extrabold tracking-tight text-4xl font-bold text-[#d4a853]">{step.number}</span>
                  <span className="text-xs font-semibold uppercase tracking-widest text-blue-200/80">
                    {step.phase}
                  </span>
                </div>
                <h3 className="font-sans font-extrabold tracking-tight text-2xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-sm text-blue-100/75 leading-relaxed">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
