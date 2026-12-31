import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import Header from "../components/remix/Header";
import Hero from "../components/remix/Hero";
import BuyerMindsets from "../components/remix/BuyerMindsets";
import System from "../components/remix/System";
import Examples from "../components/remix/Examples";
import Calculator from "../components/remix/Calculator";
import WalkLead from "../components/remix/WalkLead";
import OneAd from "../components/remix/OneAd";
import Process from "../components/remix/Process";
import Guarantee from "../components/remix/Guarantee";
import Faq from "../components/remix/Faq";
import BlogGuides from "../components/remix/BlogGuides";
import Footer from "../components/remix/Footer";
import ContactModal from "../components/remix/ContactModal";
import { useSeo } from "../hooks/useSeo";

const stats: [string, string][] = [
  ["30 days", "Guarantee window — or we work free"],
  ["$0", "Setup fee, month-to-month terms"],
  ["$1,500/mo", "Starter ad spend, in your account"],
  ["100%", "You own the ad account, CRM & leads"],
];

export default function HomePage() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);

  useSeo({
    title: "",
    description:
      "LuxScales helps realtors acquire qualified clients every month using Meta ads, qualification funnels, AI confirmation, and CRM pipelines. Book a free strategy call today.",
    path: "/",
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] selection:bg-[#d4a853] selection:text-[#172554]">
      <Header onContact={openContact} />

      <main id="main-content">
        <Hero onContact={openContact} />

        <section className="border-y border-black/10 bg-[#eff6ff]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-4 px-3 sm:px-8 lg:px-12">
            {stats.map(([value, label], index) => (
              <div key={label} className={`px-2.5 py-5 sm:px-5 sm:py-7 lg:px-7 lg:py-9 ${index > 0 ? "border-l border-black/10" : ""}`}>
                <p className="font-display text-[clamp(12px,4.1vw,20px)] tracking-[-0.04em] text-[#172554] sm:text-3xl lg:text-4xl xl:text-5xl">{value}</p>
                <p className="mt-1.5 sm:mt-2 text-[9px] sm:text-xs font-medium leading-snug sm:leading-relaxed text-black/55">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <BuyerMindsets />
        <System />
        <Examples onContact={openContact} />
        <WalkLead />
          <OneAd />
          <Calculator onContact={openContact} />
        <Process />
        <Guarantee />
        <Faq onContact={openContact} />
        <BlogGuides />

        <section className="px-3 pb-3 sm:px-5 sm:pb-5">
          <div className="relative overflow-hidden rounded-[30px] bg-[#172554] px-6 py-20 text-[#f8fafc] sm:px-12 lg:px-20 lg:py-28">
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-[#d4a853]/25" />
            <div className="pointer-events-none absolute -right-4 -top-4 h-64 w-64 rounded-full border border-[#d4a853]/25" />
            <div className="relative mx-auto max-w-[1240px]">
              <p className="section-label !text-[#d4a853]">
                <span /> Your next chapter
              </p>
              <div className="mt-7 flex flex-col justify-between gap-10 md:flex-row md:items-end">
                <h2 className="max-w-[780px] font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-8xl">
                  Let&rsquo;s build your
                  <br />
                  <em className="text-[#d4a853]">unfair advantage.</em>
                </h2>
                <button onClick={openContact} className="group flex w-fit shrink-0 items-center gap-4 rounded-full bg-[#d4a853] py-2 pl-7 pr-2 text-sm font-extrabold text-[#0f172a] transition-transform duration-300 hover:scale-[1.03]">
                  Book a growth call
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-[#172554] text-[#d4a853] transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={20} />
                  </span>
                </button>
              </div>
              <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-xs text-white/55">
                {["No long-term contracts", "30-day qualified-lead guarantee", "Built for real estate"].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <Check size={14} className="text-[#d4a853]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onContact={openContact} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
