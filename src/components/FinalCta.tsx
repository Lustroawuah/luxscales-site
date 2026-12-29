import { ArrowRight, Check, Gift, Mail, Phone, ShieldCheck } from "lucide-react";
import BookCallButton from "./BookCallButton";
import Reveal from "./Reveal";
import { offer } from "../data/content";

export default function FinalCta() {
  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="relative rounded-[2.5rem] bg-gradient-to-br from-[#1e3a8a] via-[#2563eb] to-[#17140f] overflow-hidden shadow-2xl">
          <div className="absolute inset-0 dot-pattern opacity-20" />
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#D4A853]/20 rounded-full blur-3xl animate-float" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float-slow" />
          <Reveal direction="scale" className="relative text-center text-white p-8 lg:p-16">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#D4A853] mb-4">
              Ready to Scale?
            </span>
            <h2 className="canvas-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-5">
              Let's build your
              <br />
              <span className="font-sans font-extrabold tracking-tight italic font-semibold text-[#d4a853]">booked</span> pipeline.
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-xl mx-auto">
              Tell us a bit about your business, then book your free strategy call. We'll audit your current
              lead flow and map out exactly how to fill your pipeline with qualified clients — every single
              month.
            </p>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 mb-8 max-w-2xl mx-auto">
              {[
                "30-min personalized strategy session",
                "Free audit of your current lead flow",
                "A clear plan to hit your client goals",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-white/90 text-sm">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 flex-shrink-0">
                    <Check className="h-3 w-3 text-white" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="max-w-xl mx-auto mb-8 rounded-2xl border border-[#D4A853]/40 bg-[#D4A853]/10 p-5 flex items-start gap-4 text-left">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#D4A853]/20">
                <Gift className="h-5 w-5 text-[#D4A853]" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#D4A853]">
                    {offer.bonus.title}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wide bg-[#D4A853] text-[#1e3a8a] rounded-full px-2 py-0.5">
                    {offer.bonus.value}
                  </span>
                </div>
                <p className="text-sm text-white/85 leading-relaxed">{offer.bonus.description}</p>
              </div>
            </div>
            <BookCallButton>
              Book a Free Strategy Call
              <ArrowRight className="h-4 w-4" />
            </BookCallButton>
            <p className="text-xs text-white/50 mt-4">No commitment. No spam. Just a real conversation.</p>
            <div className="max-w-xl mx-auto mt-8 flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 p-4 text-left">
              <ShieldCheck className="h-6 w-6 text-[#D4A853] flex-shrink-0" />
              <p className="text-sm text-white/80">
                <span className="font-semibold text-white">{offer.guarantee.title}:</span>{" "}
                {offer.guarantee.description}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm text-white/70 mt-8 pt-8 border-t border-white/10 max-w-md mx-auto">
              <a
                href="tel:+233543039695"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 text-[#D4A853]" />
                +233 543039695
              </a>
              <a
                href="mailto:lustro@luxscalesmarketing.com"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-[#D4A853]" />
                lustro@luxscalesmarketing.com
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
