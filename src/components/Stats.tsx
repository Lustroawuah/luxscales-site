import { stats } from "../data/content";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="relative py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-widest uppercase text-[#2563eb] mb-5">
            What We Do
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0f172a] leading-[1.2] max-w-5xl mb-16">
            We build the system that brings licensed realtors{" "}
            <span className="inline-block align-middle mx-1 overflow-hidden rounded-full border border-gray-200 shadow-soft h-10 w-20 sm:h-12 sm:w-24">
              <img src="/images/realtor.webp" alt="Realtor meeting a client" className="h-full w-full object-cover" />
            </span>{" "}
            motivated buyers{" "}
            <span className="inline-block align-middle mx-1 overflow-hidden rounded-full border border-gray-200 shadow-soft h-10 w-20 sm:h-12 sm:w-24">
              <img src="/images/interior.webp" alt="Modern home interior" className="h-full w-full object-cover" />
            </span>{" "}
            ready sellers{" "}
            <span className="inline-block align-middle mx-1 overflow-hidden rounded-full border border-gray-200 shadow-soft h-10 w-20 sm:h-12 sm:w-24">
              <img
                src="/images/neighborhood.webp"
                alt="Suburban residential neighborhood"
                className="h-full w-full object-cover"
              />
            </span>{" "}
            and predictable monthly conversations.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-10 border-t border-gray-200">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80}>
              <div className="rounded-2xl border border-gray-100 bg-[#f8fafc] p-6 hover:border-[#2563eb]/25 transition-colors">
                <div className="flex items-center gap-2 text-[#2563eb] mb-3">
                  <stat.icon className="h-5 w-5" />
                </div>
                <div className="font-serif text-3xl sm:text-4xl font-bold text-[#1e3a8a] mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
