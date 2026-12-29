import { ArrowUpRight } from "lucide-react";

const items = [
  {
    number: "01",
    title: "Meta ads engine",
    text: "Hyper-targeted campaigns that put your listings and expertise in front of ready-to-move buyers and sellers.",
    icon: "target" as const,
  },
  {
    number: "02",
    title: "Qualification funnel",
    text: "Landing pages and forms that ask about budget, timeline and intent — qualified contacts, not window shoppers.",
    icon: "layout" as const,
  },
  {
    number: "03",
    title: "AI follow-up",
    text: "An AI confirmation in under 60 seconds, a lead magnet for the not-yet-ready, and nurture that keeps every conversation moving.",
    icon: "message" as const,
  },
  {
    number: "04",
    title: "Clear reporting",
    text: "A simple dashboard showing cost per lead, booked calls and revenue — not vanity metrics.",
    icon: "chart" as const,
  },
];

export default function System() {
  return (
    <section id="system" data-section className="scroll-mt-24 px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1344px]">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="section-label">
              <span /> The LuxScales system
            </p>
            <h2 className="mt-6 max-w-[560px] font-display text-5xl leading-[0.98] tracking-[-0.045em] text-[#0f172a] sm:text-6xl lg:text-7xl">
              More than ads.
              <br />A <em className="text-[#2563eb]">client acquisition</em> machine.
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="max-w-xl text-lg leading-relaxed text-black/65">
              We connect the dots between a scroll-stopping ad, a qualification funnel that does the screening, and
              follow-up that turns interest into booked appointments — tracked in one pipeline you own.
            </p>
            <a href="#process" className="group mt-7 flex w-fit items-center gap-3 border-b border-black pb-2 text-sm font-bold text-[#0f172a]">
              See how it works
              <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <article key={item.number} className="group relative min-h-[310px] bg-[#f8fafc] p-7 transition-colors duration-500 hover:bg-[#d4a853] sm:p-8">
              <div className="flex items-start justify-between">
                <span className="text-xs font-bold tracking-[0.16em] text-black/40">{item.number}</span>
                <ServiceIcon type={item.icon} />
              </div>
              <div className="mt-16">
                <h3 className="text-xl font-bold tracking-[-0.03em] text-[#0f172a]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-black/60">{item.text}</p>
              </div>
              <ArrowUpRight className="absolute bottom-7 right-7 translate-y-2 text-black/0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-black" size={20} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceIcon({ type }: { type: "target" | "layout" | "message" | "chart" }) {
  if (type === "target") return <TargetIcon />;
  if (type === "layout") return <LayoutIcon />;
  if (type === "message") return <MessageIcon />;
  return <ChartIcon />;
}

function TargetIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="text-[#172554]">
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

function LayoutIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="text-[#172554]">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 9v11" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="text-[#172554]">
      <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5H5l-3 2v-6.5A7.5 7.5 0 0 1 11.5 4h1A7.5 7.5 0 0 1 20 11.5Z" />
      <path d="M8 11h7M8 14h4" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="text-[#172554]">
      <path d="M4 4v16h16M8 15l4-5 3 3 5-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
