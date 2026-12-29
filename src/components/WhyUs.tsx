import { ArrowRight } from "lucide-react";
import BookCallButton from "./BookCallButton";
import Reveal from "./Reveal";
import { reasons } from "../data/content";

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#2563eb] mb-4">
            Why LuxScales
          </span>
          <h2 className="font-sans font-extrabold tracking-tight text-4xl lg:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            A growth partner built to
            <br />
            <span className="text-gradient-gold-animated">earn your trust</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            You get our full focus, senior-level effort, and a partner who treats your pipeline like
            their own reputation — because your growth is the business.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((item, index) => (
            <Reveal
              key={item.title}
              direction={index % 2 === 0 ? "left" : "right"}
              delay={`stagger-${(index % 2) + 1}`}
            >
              <div className="group relative bg-white rounded-3xl p-8 shadow-soft border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:border-[#2563eb]/30 overflow-hidden h-full glow-border shimmer-line">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#2563eb]/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative flex items-start gap-5">
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] shadow-glow glow-pulse">
                    <item.icon className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-sans font-extrabold tracking-tight text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{item.description}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal direction="scale" className="mt-10">
          <div className="relative rounded-3xl bg-gradient-to-r from-[#2563eb]/8 to-[#D4A853]/8 border border-[#2563eb]/15 p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 glow-border overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2563eb] to-transparent" />
            <div className="flex items-center gap-4 text-center lg:text-left">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-soft flex-shrink-0 glow-pulse">
                <ArrowRight className="h-6 w-6 text-[#2563eb] rotate-[-45deg]" strokeWidth={2.5} />
              </span>
              <div>
                <h3 className="font-sans font-extrabold tracking-tight text-xl font-bold text-gray-900">
                  Our promise: perform, or walk away.
                </h3>
                <p className="text-gray-600 text-sm mt-1 max-w-xl">
                  No long-term contracts. No setup fees. We bet on our system every month — and if it doesn't
                  deliver, you're free to leave, no questions asked.
                </p>
              </div>
            </div>
            <BookCallButton className="btn-primary flex-shrink-0">
              Start Risk-Free
              <ArrowRight className="h-4 w-4" />
            </BookCallButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
