import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { faqs } from "../../data/content";

export default function Faq({ onContact }: { onContact: () => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" data-section className="scroll-mt-24 px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-[1344px] gap-12 md:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="section-label">
            <span /> Straight answers
          </p>
          <h2 className="mt-6 font-display text-5xl leading-[0.98] tracking-[-0.045em] text-[#0f172a] sm:text-6xl lg:text-7xl">
            Asked by realtors.
            <br />
            <em className="text-[#2563eb]">Answered honestly.</em>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-black/60">
            No pressure and no jargon. If your question isn&rsquo;t here, ask it on your strategy call.
          </p>
          <button onClick={onContact} className="group mt-8 flex items-center gap-3 text-sm font-bold text-[#172554]">
            Ask us anything
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#172554] text-[#d4a853] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </span>
          </button>
        </div>

        <div>
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div key={faq.question} className="border-t border-black/12 last:border-b">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : index)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-lg font-bold tracking-[-0.02em] text-[#0f172a]">{faq.question}</span>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                      open ? "rotate-45 border-[#172554] bg-[#d4a853] text-[#172554]" : "border-black/20 text-black/60"
                    }`}
                  >
                    <Plus size={16} />
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <p className="overflow-hidden pr-14 text-[15px] leading-relaxed text-black/65">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
