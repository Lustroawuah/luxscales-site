import { useState } from "react";
import { ArrowRight, Check, Database, Funnel, Target } from "lucide-react";
import BookCallButton from "./BookCallButton";
import Reveal from "./Reveal";

interface SystemTab {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: typeof Target;
  specs: { label: string; value: string }[];
  bullets: string[];
  roadmapTitle: string;
  roadmap: { stage: string; detail: string }[];
}

const tabs: SystemTab[] = [
  {
    id: "ads",
    label: "Meta Ads",
    eyebrow: "01 · Attract local intent",
    title: "Facebook & Instagram Ads",
    description:
      "Hyper-local campaigns built to reach active buyers and sellers in your service area. You keep full ownership of your ad account and see every dollar spent.",
    image: "/images/neighborhood.webp",
    imageAlt: "Residential neighborhood with modern homes",
    icon: Target,
    specs: [
      { label: "Platform", value: "Facebook & IG" },
      { label: "Setup fee", value: "$0 included" },
      { label: "Ownership", value: "Your account" },
      { label: "Terms", value: "Month-to-month" },
    ],
    bullets: [
      "Hyper-local targeting around your core market",
      "Ad creative and copy tested and refined weekly",
      "Full cost-per-lead and spend transparency",
    ],
    roadmapTitle: "Your first 30 days on Meta",
    roadmap: [
      { stage: "Days 1–7", detail: "Audience research, offer angle & creative built" },
      { stage: "Days 8–14", detail: "Campaigns launch & first qualified leads arrive" },
      { stage: "Days 15–30", detail: "Weekly optimization to lower cost per lead" },
    ],
  },
  {
    id: "funnels",
    label: "Conversion Funnels",
    eyebrow: "02 · Filter before you call",
    title: "Qualification Funnels",
    description:
      "Instead of sending clicks to a generic form, every prospect goes through a fast mobile-first funnel that screens for timeline, budget, and intent.",
    image: "/images/interior.webp",
    imageAlt: "Bright modern living room interior",
    icon: Funnel,
    specs: [
      { label: "Built for", value: "Mobile traffic" },
      { label: "Screening", value: "Budget & intent" },
      { label: "Setup fee", value: "$0 included" },
      { label: "Hosting", value: "Done for you" },
    ],
    bullets: [
      "Custom landing pages tailored to buyers or sellers",
      "Pre-qualification questions that filter out tire-kickers",
      "Ongoing split tests to lift conversion rates",
    ],
    roadmapTitle: "How a click becomes a lead",
    roadmap: [
      { stage: "Step 01", detail: "Local prospect taps your ad on their phone" },
      { stage: "Step 02", detail: "Short questions confirm timeline, market & intent" },
      { stage: "Step 03", detail: "Qualified prospects move straight to booking" },
    ],
  },
  {
    id: "crm",
    label: "AI & CRM Pipeline",
    eyebrow: "03 · Respond in under 60 seconds",
    title: "AI Confirmation + CRM Pipeline",
    description:
      "Every qualified lead gets an instant AI confirmation message to book your offer — or receives your lead magnet right away — while all their details are stored in your CRM and moved through a structured pipeline.",
    image: "/images/realtor.webp",
    imageAlt: "Realtor reviewing property plans with a client",
    icon: Database,
    specs: [
      { label: "First reply", value: "Under 60 sec" },
      { label: "Automation", value: "AI messaging" },
      { label: "CRM setup", value: "Included free" },
      { label: "Visibility", value: "Live pipeline" },
    ],
    bullets: [
      "Instant AI confirmation message to book the call or deliver your lead magnet",
      "Full CRM pipeline setup where every lead's details are stored and tracked",
      "Clear deal stages so you always know who is ready to move",
    ],
    roadmapTitle: "What happens after they qualify",
    roadmap: [
      { stage: "< 60 sec", detail: "AI sends confirmation to book your offer or get the lead magnet" },
      { stage: "Stored", detail: "All answers and contact info save directly into your CRM" },
      { stage: "Pipeline", detail: "Leads move through clear stages until you close" },
    ],
  },
];

export default function SystemTabs() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <section id="services" className="scroll-mt-20 relative py-24 lg:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-gray-200 mb-12">
            <div className="max-w-xl">
              <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase text-[#2563eb] mb-4">
                The Complete System
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0f172a] leading-[1.12]">
                Three connected pieces. One pipeline.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="System components"
              className="flex flex-wrap gap-2 self-start lg:self-auto"
            >
              {tabs.map((tab) => {
                const isActive = tab.id === active.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(tab.id)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "bg-[#1e3a8a] border-[#1e3a8a] text-white"
                        : "bg-white border-gray-200 text-gray-600 hover:border-[#2563eb] hover:text-[#1e3a8a]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-gray-200 aspect-[4/3] mb-7 bg-gray-100">
              <img
                src={active.image}
                alt={active.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#2563eb] mb-4">
              {active.roadmapTitle}
            </p>
            <ol className="divide-y divide-gray-200 border-y border-gray-200">
              {active.roadmap.map((step) => (
                <li key={step.stage} className="py-3.5 flex items-baseline gap-4 text-sm">
                  <span className="font-semibold text-[#1e3a8a] w-20 flex-shrink-0">{step.stage}</span>
                  <span className="text-gray-600">{step.detail}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#b8923f] mb-3">
              {active.eyebrow}
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#0f172a] mb-4 leading-tight">
              {active.title}
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{active.description}</p>

            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 py-6 border-y border-gray-200 mb-8">
              {active.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-gray-400 mb-1">
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-semibold text-[#0f172a]">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <ul className="space-y-3.5 mb-10">
              {active.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-gray-700 leading-relaxed">
                  <Check className="h-4 w-4 text-[#2563eb] flex-shrink-0 mt-1" strokeWidth={2.5} />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                No setup fee · Month-to-month · Qualified-Lead Guarantee
              </p>
              <BookCallButton className="btn-primary text-sm !py-3.5 !px-7 whitespace-nowrap">
                Book a Free Strategy Call
                <ArrowRight className="h-4 w-4" />
              </BookCallButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
