import { useState } from "react";
import { ChevronDown, Mail, Phone } from "lucide-react";
import { faqs } from "../data/content";
import Reveal from "./Reveal";

const faqGroups = [
  {
    id: "getting-started",
    label: "Getting Started",
    items: [faqs[0], faqs[5]],
  },
  {
    id: "system",
    label: "The System",
    items: [faqs[1], faqs[2], faqs[3], faqs[6]],
  },
  {
    id: "terms",
    label: "Terms & Guarantee",
    items: [faqs[4], faqs[7]],
  },
];

export default function Faq() {
  const [activeGroupId, setActiveGroupId] = useState(faqGroups[0].id);
  const [openQuestion, setOpenQuestion] = useState<string | null>(faqs[0].question);

  const activeGroup = faqGroups.find((g) => g.id === activeGroupId) ?? faqGroups[0];

  const handleGroupChange = (id: string) => {
    setActiveGroupId(id);
    const nextGroup = faqGroups.find((g) => g.id === id);
    setOpenQuestion(nextGroup?.items[0]?.question ?? null);
  };

  return (
    <section id="faq" className="scroll-mt-20 relative py-24 lg:py-32 bg-[#f1eae0] border-t border-gray-200/70">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-4">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#2563eb] mb-4">
              Questions
            </span>
            <h2 className="font-sans font-extrabold tracking-tight text-3xl sm:text-4xl font-bold text-[#17140f] leading-tight mb-4">
              What realtors ask on the first call.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Straight answers — no fine print, no pressure. Still have a question? Reach out directly.
            </p>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-soft space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563eb]">
                Talk to LuxScales
              </p>
              <a
                href="mailto:lustro@luxscalesmarketing.com"
                className="flex items-center gap-2.5 text-sm font-medium text-[#17140f] hover:text-[#2563eb] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#2563eb]" />
                lustro@luxscalesmarketing.com
              </a>
              <a
                href="tel:+233543039695"
                className="flex items-center gap-2.5 text-sm font-medium text-[#17140f] hover:text-[#2563eb] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#2563eb]" />
                +233 54 303 9695
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <div
              role="tablist"
              aria-label="FAQ categories"
              className="flex flex-wrap gap-2 mb-6"
            >
              {faqGroups.map((group) => {
                const isActive = group.id === activeGroup.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleGroupChange(group.id)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#2563eb] border-[#2563eb] text-white"
                        : "bg-white border-gray-200 text-gray-600 hover:border-[#2563eb]/40 hover:text-[#1e3a8a]"
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              {activeGroup.items.map((item) => {
                const isOpen = openQuestion === item.question;
                return (
                  <div
                    key={item.question}
                    className="rounded-2xl border border-gray-200/80 bg-white overflow-hidden transition-colors hover:border-[#2563eb]/30"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenQuestion(isOpen ? null : item.question)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                    >
                      <span className="font-sans font-extrabold tracking-tight text-lg font-semibold text-[#17140f]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#2563eb] flex-shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
