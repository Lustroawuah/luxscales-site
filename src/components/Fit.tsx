import { ArrowRight, Check, X } from "lucide-react";
import BookCallButton from "./BookCallButton";
import Reveal from "./Reveal";

const painPoints = [
  {
    number: "01",
    title: "Cold leads that stop replying.",
    description:
      "You buy a list or boost a post, call them twice, and hear nothing back. Your evenings disappear chasing people who aren't ready to move.",
  },
  {
    number: "02",
    title: "Referrals that arrive in waves.",
    description:
      "Word of mouth is great when it shows up — but you can't predict next month's pipeline or turn it up when things slow down.",
  },
  {
    number: "03",
    title: "Replies delayed by showings.",
    description:
      "You're with clients all day. By the time you reply to a new inquiry, they've already booked with another agent.",
  },
  {
    number: "04",
    title: "Agencies that only hand you ads.",
    description:
      "They send over raw phone numbers and disappear — leaving you to build the funnel, qualification, and follow-up yourself.",
  },
];

const readyIf = [
  "You're a licensed real estate agent, team lead, or broker.",
  "You have room for more qualified buyer or seller conversations.",
  "You want a repeatable system, not another one-off boosted post.",
  "You value plain numbers and direct communication over hype.",
];

const notForYouIf = [
  "You're not licensed yet (we'd be glad to talk once you are).",
  "You're looking for overnight magic without talking to leads.",
  "You want someone to close deals for you.",
  "You aren't willing to follow up with pre-screened prospects.",
];

export default function Fit() {
  return (
    <section id="fit" className="scroll-mt-20 relative py-24 lg:py-32 bg-[#f1eae0] border-y border-gray-200/70">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          <Reveal className="lg:col-span-5">
            <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase text-[#2563eb] mb-4">
              Is It For You
            </span>
            <h2 className="font-sans font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl font-bold text-[#17140f] leading-[1.12] mb-5">
              Sound familiar?
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-md">
              Most realtors reach out when they're done relying on luck, cold lists, and unpredictable
              referral cycles.
            </p>
          </Reveal>

          <div className="lg:col-span-7 divide-y divide-gray-200 border-y border-gray-200">
            {painPoints.map((item, index) => (
              <Reveal key={item.number} delay={index * 60}>
                <div className="py-6 sm:py-7 grid sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                  <span className="sm:col-span-2 text-xs font-semibold tracking-widest text-[#b8923f]">
                    {item.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-sans font-extrabold tracking-tight text-xl font-bold text-[#17140f] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 rounded-3xl overflow-hidden border border-gray-200 bg-white">
          <div className="p-8 sm:p-10 md:border-r border-b md:border-b-0 border-gray-200">
            <div className="flex items-center gap-3 mb-7">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563eb] text-white">
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              <h3 className="font-sans font-extrabold tracking-tight text-2xl font-bold text-[#17140f]">You're ready if…</h3>
            </div>
            <ul className="space-y-4">
              {readyIf.map((point) => (
                <li key={point} className="flex items-start gap-3 text-gray-700 leading-relaxed">
                  <Check className="h-4 w-4 text-[#2563eb] flex-shrink-0 mt-1" strokeWidth={2.5} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 sm:p-10 bg-[#f1eae0]/60">
            <div className="flex items-center gap-3 mb-7">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-200 text-gray-600">
                <X className="h-4 w-4" strokeWidth={3} />
              </span>
              <h3 className="font-sans font-extrabold tracking-tight text-2xl font-bold text-[#17140f]">Not for you if…</h3>
            </div>
            <ul className="space-y-4">
              {notForYouIf.map((point) => (
                <li key={point} className="flex items-start gap-3 text-gray-600 leading-relaxed">
                  <X className="h-4 w-4 text-gray-400 flex-shrink-0 mt-1" strokeWidth={2.5} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Reveal delay={100}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm sm:text-base text-gray-600 text-center sm:text-left">
              Not sure which side you're on? A 30-minute call will give you a straight answer.
            </p>
            <BookCallButton className="btn-primary text-sm !py-3 !px-6 whitespace-nowrap">
              Book a Free Strategy Call
              <ArrowRight className="h-4 w-4" />
            </BookCallButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
