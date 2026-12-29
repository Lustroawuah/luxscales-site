import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { stats } from "../data/content";
import BookCallButton from "./BookCallButton";
import Reveal from "./Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

function PillImg({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="group inline-block align-middle mx-1.5 overflow-hidden rounded-full border border-gray-200 shadow-soft h-[0.85em] w-[1.9em] -translate-y-[0.06em]">
      <img src={src} alt={alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
    </span>
  );
}

const featured = [
  {
    title: "Buyer Pipeline",
    note: "Screened for timeline & budget before you call",
    image: "/images/buyer-couple.webp",
    alt: "Happy couple holding a home sign in front of their new house",
  },
  {
    title: "Seller Pipeline",
    note: "Home-value led, intent confirmed, AI-booked",
    image: "/images/seller-home.webp",
    alt: "Beautiful home at twilight marketed through the seller pipeline",
  },
];

export default function Statement() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal>
          <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase text-[#2563eb] mb-5">
            The LuxScales philosophy
          </span>
          <h2 className="canvas-display text-[11vw] sm:text-6xl lg:text-[4.6rem] font-extrabold text-[#17140f] leading-[1.04] max-w-6xl">
            Leads are not decoration.{" "}
            <PillImg src="/images/realtor.webp" alt="Realtor with a client" /> A{" "}
            <span className="italic">pipeline</span> is{" "}
            <PillImg src="/images/interior.webp" alt="Family touring a home with their agent" /> direction —{" "}
            qualified buyers, ready sellers <PillImg src="/images/hero-house.jpg" alt="Realtor handing keys to new homeowners" /> and
            predictable monthly conversations.
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-5 justify-between border-b border-gray-200 pb-12">
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              Ads alone don&apos;t grow a real estate business — a system does. LuxScales connects attention to
              booked conversations: every stage designed, measured and owned by you.
            </p>
            <BookCallButton className="btn-secondary flex-shrink-0 justify-center">
              See if you qualify <ArrowRight className="h-4 w-4" />
            </BookCallButton>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 py-12 border-b border-gray-200">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
            >
              <div className="flex items-center gap-2 text-[#2563eb] mb-2">
                <stat.icon className="h-5 w-5" />
              </div>
              <div className="canvas-display text-4xl sm:text-5xl font-extrabold text-[#1e3a8a]">{stat.value}</div>
              <div className="text-sm text-gray-600 font-medium mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Canvasly-style featured grid, translated to our two pipeline paths */}
        <div className="mt-16 flex items-end justify-between gap-6 mb-8">
          <Reveal>
            <h3 className="canvas-display text-3xl sm:text-4xl font-extrabold text-[#17140f]">
              Inside the system
            </h3>
            <p className="text-gray-500 mt-2 max-w-xl">
              The two conversation paths we build and manage for licensed realtors — personalized to your market on the call.
            </p>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((f, i) => (
            <Reveal key={f.title} delay={i * 120} direction={i === 0 ? "left" : "right"}>
              <a href="#demo" className="group block">
                <div className="relative overflow-hidden rounded-[28px] border border-gray-200/80 shadow-[0_24px_60px_rgba(23,37,84,0.12)]">
                  <img src={f.image} alt={f.alt} className="canvas-card-img aspect-[16/10] w-full object-cover" />
                  <span className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 backdrop-blur text-[#17140f] transition-all duration-500 group-hover:bg-[#17140f] group-hover:text-white group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                  <span className="absolute bottom-4 left-4 inline-flex rounded-full bg-[#17140f]/85 backdrop-blur px-3.5 py-1.5 text-xs font-semibold text-white">
                    {f.note}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between px-1">
                  <span className="font-sans font-extrabold tracking-tight text-2xl font-bold text-[#17140f] group-hover:text-[#2563eb] transition-colors">{f.title}</span>
                  <span className="text-sm font-medium text-gray-400">Watch it run ↓</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
