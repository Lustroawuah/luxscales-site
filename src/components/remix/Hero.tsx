import { ArrowDown, ArrowUpRight, CalendarCheck2, Filter, Play, Target } from "lucide-react";

export default function Hero({ onContact }: { onContact: () => void }) {
  return (
    <section id="home" data-section className="relative overflow-hidden px-5 pb-16 pt-[120px] sm:px-8 sm:pb-20 lg:px-12 lg:pb-24 lg:pt-[142px]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="relative mx-auto grid max-w-[1344px] items-center gap-12 md:grid-cols-[1.08fr_0.92fr] md:gap-10 lg:gap-16">
        <div className="relative z-10 min-w-0">
          <div className="hero-in inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/50 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.15em] backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563eb] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2563eb]" />
            </span>
            Client growth for real estate professionals
          </div>

          <h1 className="hero-in hero-delay-1 mt-7 font-display text-[clamp(2.5rem,12vw,3.6rem)] lg:text-[clamp(3.6rem,7.1vw,7.4rem)] leading-[0.88] tracking-[-0.055em] text-[#0f172a]">
            Turn attention
            <br />
            into{" "}
            <em className="relative whitespace-nowrap text-[#2563eb]">
              appointments.
              <svg className="absolute -bottom-3 left-0 w-full text-[#d4a853]" viewBox="0 0 500 20" fill="none" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 13C130 2 330 3 497 10" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </em>
          </h1>

          <p className="hero-in hero-delay-2 mt-9 max-w-[520px] text-base leading-relaxed text-black/65 sm:text-lg">
            We help licensed realtors and their teams build a predictable client acquisition system with Meta ads —
            turning clicks into booked appointments, in accounts you own.
          </p>

          <div className="hero-in hero-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center md:flex-col md:items-stretch lg:flex-row lg:flex-wrap">
            <button
              onClick={onContact}
              className="group flex items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[#0f172a] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#1e3a8a] hover:shadow-xl"
            >
              Get your growth plan
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#d4a853] text-[#0f172a] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </span>
            </button>
            <a href="#system" className="group flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-black/20 px-6 py-4 text-sm font-bold transition-colors hover:bg-white/60">
              <span className="grid h-6 w-6 place-items-center rounded-full border border-black/20">
                <Play size={10} fill="currentColor" />
              </span>
              See how it works
            </a>
          </div>

          <div className="hero-in hero-delay-4 mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[
                { icon: Target, bg: "bg-[#dbeafe]" },
                { icon: Filter, bg: "bg-[#fef3c7]" },
                { icon: CalendarCheck2, bg: "bg-[#d4a853]" },
              ].map(({ icon: Icon, bg }, index) => (
                <div key={index} className={`grid h-9 w-9 place-items-center rounded-full border-2 border-[#f8fafc] text-[#172554] ${bg}`}>
                  <Icon size={15} />
                </div>
              ))}
            </div>
            <p className="text-[11px] leading-relaxed text-black/55">
              <span className="font-bold text-[#0f172a]">Built for licensed realtors.</span>
              <br />
              Solo agents, teams &amp; brokerages.
            </p>
          </div>
        </div>

        <div className="hero-in hero-delay-2 relative mx-auto w-full min-w-0 max-w-[590px] md:mx-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[180px_180px_28px_28px] bg-[#dbeafe] sm:rounded-[220px_220px_32px_32px]">
            <img
              src="/images/ref/listing.webp"
              alt="Modern luxury home at dusk"
              className="h-full w-full object-cover transition-transform duration-[1.5s] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <div className="absolute left-1/2 top-12 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
              The LuxScales approach
            </div>
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-white/70">From click to closing</p>
                <p className="mt-1 font-display text-3xl tracking-tight">A system, not a gamble.</p>
              </div>
              <a href="#system" aria-label="Explore the system" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#d4a853] text-[#0f172a] transition-transform hover:rotate-45">
                <ArrowDown size={20} />
              </a>
            </div>
          </div>

          <div className="absolute -left-3 top-[42%] rounded-2xl border border-black/10 bg-[#f8fafc] p-4 shadow-[0_20px_60px_rgba(15,23,42,0.16)] sm:-left-8 sm:p-5 md:-left-4 lg:-left-8">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#2563eb] text-white">
                <CalendarCheck2 size={18} />
              </span>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-black/45">Qualified leads</p>
                <p className="text-lg font-extrabold tracking-tight text-[#0f172a]">
                  15 <span className="text-[10px] font-medium text-black/45">guaranteed in 30 days</span>
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 right-3 rotate-[-4deg] rounded-xl bg-[#d4a853] px-5 py-3 shadow-lg sm:right-8">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#172554]">Less guessing. More closings.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
