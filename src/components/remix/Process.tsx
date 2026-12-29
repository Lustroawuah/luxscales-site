import { ArrowUpRight } from "lucide-react";

const steps = [
  { number: "01", title: "Diagnose", text: "We audit your market, offer, pipeline, and current marketing to find the gaps costing you clients.", detail: "Day 1" },
  { number: "02", title: "Design", text: "We build your offer, creative angle, qualification funnel, and follow-up journey around your ideal client.", detail: "Days 2–7" },
  { number: "03", title: "Launch", text: "Campaigns go live in your ad account with tracking and a clear plan for testing what works.", detail: "Days 8–14" },
  { number: "04", title: "Scale", text: "We optimize weekly, report transparently, and expand as the pipeline proves out — starting with the 30-day guarantee checkpoint.", detail: "Ongoing" },
];

export default function Process() {
  return (
    <section id="process" data-section className="scroll-mt-24 border-y border-black/10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1344px]">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="section-label">
              <span /> The process
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[0.98] tracking-[-0.045em] text-[#0f172a] sm:text-6xl lg:text-7xl">
              From scattered marketing to a <em className="text-[#2563eb]">scalable system.</em>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-black/60">
              No black boxes. No &ldquo;set it and forget it.&rdquo; Just a clear, collaborative process built to create momentum fast.
            </p>
          </div>

          <div className="relative">
            <div className="absolute bottom-8 left-[27px] top-8 w-px bg-black/15" />
            <div className="space-y-3">
              {steps.map((step) => (
                <article key={step.number} className="group relative flex gap-5 rounded-2xl border border-transparent p-4 transition-all duration-300 hover:border-black/10 hover:bg-white/60 sm:gap-7 sm:p-6">
                  <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-black/15 bg-[#f8fafc] text-xs font-extrabold text-[#172554] transition-colors duration-300 group-hover:border-[#172554] group-hover:bg-[#d4a853]">
                    {step.number}
                  </div>
                  <div className="pb-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-extrabold tracking-[-0.04em] text-[#0f172a]">{step.title}</h3>
                      <span className="rounded-full bg-[#172554]/5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-black/45">{step.detail}</span>
                    </div>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-black/60">{step.text}</p>
                  </div>
                  <ArrowUpRight size={18} className="ml-auto mt-1 shrink-0 text-black/20 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563eb]" />
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
