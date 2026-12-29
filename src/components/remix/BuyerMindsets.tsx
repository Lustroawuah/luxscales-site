import { RotateCcw, Search, Zap } from "lucide-react";

const mindsets = [
  {
    icon: Search,
    title: "They research in private first",
    text: "By the time buyers and sellers reach out, they've already compared agents online. The offer they click decides who they talk to.",
  },
  {
    icon: Zap,
    title: "Seconds decide who wins",
    text: "Most agents reply hours later, between showings. An instant response while interest is hot is the difference between a booked call and a dead lead.",
  },
  {
    icon: RotateCcw,
    title: "Not-ready today ≠ never",
    text: "Most people aren't ready this month. Steady nurture keeps you top of mind until their timeline opens — then you're the first call they make.",
  },
];

export default function BuyerMindsets() {
  return (
    <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1344px]">
        <p className="section-label">
          <span /> Buyer mindsets
        </p>
        <h2 className="mt-6 max-w-[640px] font-display text-5xl leading-[0.98] tracking-[-0.045em] text-[#0f172a] sm:text-6xl lg:text-7xl">
          Buyers <em className="text-[#2563eb]">changed.</em>
          <br />
          Your marketing should too.
        </h2>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-black/10 bg-black/10 md:grid-cols-3">
          {mindsets.map((m) => (
            <article key={m.title} className="group bg-[#f8fafc] p-7 transition-colors duration-500 hover:bg-[#eff6ff] sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#172554] text-[#d4a853] transition-transform duration-300 group-hover:rotate-6">
                <m.icon size={20} />
              </span>
              <h3 className="mt-8 text-xl font-bold tracking-[-0.03em] text-[#0f172a]">{m.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-black/60">{m.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
