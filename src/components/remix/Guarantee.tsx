import { Quote, ShieldCheck } from "lucide-react";

export default function Guarantee() {
  return (
    <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-[1344px] overflow-hidden rounded-[30px] bg-[#eff6ff]">
        <div className="grid grid-cols-[0.85fr_1.15fr]">
          <div className="relative overflow-hidden">
            <img
              src="/images/realtor.webp"
              alt="Agent handing keys to a happy couple at their new home"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 sm:bottom-7 sm:left-7 text-white">
              <p className="font-display text-base leading-tight sm:text-3xl">The LuxScales Guarantee</p>
              <p className="mt-1 hidden text-xs text-white/75 sm:block">30-Day Qualified-Lead Guarantee</p>
            </div>
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:p-16">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#172554] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#d4a853]">
                <ShieldCheck size={14} /> Guaranteed
              </span>
              <Quote size={38} strokeWidth={1.2} className="text-[#172554]/25" />
            </div>
            <blockquote className="mt-6 sm:mt-10 font-display text-[clamp(1.3rem,4vw,3.8rem)] leading-[1.12] tracking-[-0.03em] text-[#0f172a]">
              &ldquo;If we don&rsquo;t deliver at least 15 qualified leads in your first 30 days, we keep working your
              campaign for free until we do.&rdquo;
            </blockquote>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-black/15 pt-6 text-xs font-semibold text-[#0f172a]">
              <span>
                <strong className="text-xl">15</strong>
                <br />
                <span className="font-normal text-black/55">qualified leads guaranteed</span>
              </span>
              <span>
                <strong className="text-xl">30 days</strong>
                <br />
                <span className="font-normal text-black/55">from launch</span>
              </span>
              <span>
                <strong className="text-xl">$0</strong>
                <br />
                <span className="font-normal text-black/55">setup fee</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
