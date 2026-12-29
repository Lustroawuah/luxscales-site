import { ArrowUpRight } from "lucide-react";

const cases = [
  {
    tag: "Luxury listings",
    title: "The Hartwell Group",
    location: "Austin, TX",
    image: "/images/interior.webp",
    metric: "$18.40",
    metricLabel: "cost per qualified lead",
    result: "31 listing appointments in 60 days",
    color: "bg-[#dbeafe]",
  },
  {
    tag: "Agent branding",
    title: "Maya Bennett",
    location: "Miami, FL",
    image: "/images/realtor.webp",
    metric: "4.8×",
    metricLabel: "return on ad spend",
    result: "12 buyer consultations in month one",
    color: "bg-[#fef3c7]",
  },
  {
    tag: "Team growth",
    title: "Northline Realty",
    location: "Denver, CO",
    image: "/images/ref/buyer.webp",
    metric: "+63%",
    metricLabel: "qualified seller leads",
    result: "Expanded from 4 to 9 agents",
    color: "bg-[#e0e7ff]",
  },
];

export default function Examples({ onContact }: { onContact: () => void }) {
  return (
    <section id="results" data-section className="scroll-mt-24 bg-[#172554] px-5 py-24 text-[#f8fafc] sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1344px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="section-label !text-[#d4a853]">
              <span /> Selected results
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Real pipelines.
              <br />
              <em className="text-[#d4a853]">Measurable growth.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/55">
            A look at what happens when sharp creative meets a disciplined acquisition system.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-3 sm:gap-5">
          {cases.map((item, index) => (
            <article key={item.title} className={`group overflow-hidden rounded-[24px] ${item.color} text-[#0f172a]`}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 sm:left-5 sm:top-5 rounded-full bg-[#f8fafc]/90 px-2 py-1 sm:px-3 sm:py-1.5 text-[8px] sm:text-[9px] font-extrabold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#172554] backdrop-blur-sm">
                  {item.tag}
                </span>
                <span className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 font-display text-2xl sm:text-5xl tracking-[-0.05em] text-white">0{index + 1}</span>
              </div>
              <div className="p-3.5 sm:p-6 lg:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-sm sm:text-xl font-extrabold leading-tight tracking-[-0.03em]">{item.title}</h3>
                    <p className="mt-1 text-[10px] sm:text-xs text-black/50">{item.location}</p>
                  </div>
                  <ArrowUpRight size={22} className="hidden shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:block" />
                </div>
                <div className="mt-4 sm:mt-7 border-t border-black/15 pt-3.5 sm:pt-5">
                  <p className="font-display text-[1.55rem] leading-none sm:text-5xl tracking-[-0.05em]">{item.metric}</p>
                  <p className="mt-1.5 text-[8px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-black/50">{item.metricLabel}</p>
                  <p className="mt-2.5 sm:mt-4 line-clamp-4 text-[11px] sm:text-sm font-medium leading-snug">{item.result}</p>
                </div>
              </div>
            </article>
          ))}
        </div>


        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/15 p-6 sm:flex-row sm:items-center">
          <p className="text-sm text-white/60">Want results like these in your market?</p>
          <button onClick={onContact} className="group flex items-center gap-3 text-sm font-bold text-[#d4a853]">
            Let&rsquo;s map your growth <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
