import { Check, X } from "lucide-react";
import Reveal from "./Reveal";

const hoping = [
  "Boosting a post and hoping someone calls",
  "Paying for shared portal leads other agents also get",
  "Replying hours later, between showings",
  "No idea which dollar produced which client",
];

const system = [
  "Campaigns built around one clear offer per audience",
  "Every contact in a CRM pipeline you own",
  "AI confirmation in under 60 seconds, then steady nurture",
  "Cost per booked call you can actually see",
];

export default function SystemVsHoping() {
  return (
    <section className="relative bg-[#f1eae0] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal>
          <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase text-[#b8923f] mb-4">
            The real problem
          </span>
          <h2 className="font-sans font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl text-[#17140f] leading-[1.05] max-w-4xl">
            Most agents don&rsquo;t have a lead problem. They have a{" "}
            <span className="italic text-[#b8923f]">system</span> problem.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[28px] border border-gray-200 bg-white p-8 lg:p-10 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                  <X className="h-5 w-5" strokeWidth={2.5} />
                </span>
                <h3 className="font-sans font-extrabold tracking-tight text-2xl text-[#17140f]">Hoping for business</h3>
              </div>
              <ul className="mt-8 space-y-5">
                {hoping.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-600 leading-relaxed">
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-50 text-red-400">
                      <X className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative h-full overflow-hidden rounded-[28px] bg-[#172554] p-8 lg:p-10 text-white shadow-[0_24px_60px_rgba(23,37,84,0.35)]">
              <div className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#d4a853]/20 blur-3xl" aria-hidden />
              <div className="relative flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d4a853] text-[#172554]">
                  <Check className="h-5 w-5" strokeWidth={3} />
                </span>
                <h3 className="font-sans font-extrabold tracking-tight text-2xl">Running a system</h3>
              </div>
              <ul className="relative mt-8 space-y-5">
                {system.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-blue-50/90 leading-relaxed">
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#d4a853]/20 text-[#d4a853]">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
