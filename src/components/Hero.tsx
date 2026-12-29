import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown, ArrowRight, CalendarCheck2, Check, Play, ShieldCheck, Sparkles } from "lucide-react";
import type { MouseEvent } from "react";
import BookCallButton from "./BookCallButton";

const ease = [0.16, 1, 0.3, 1] as const;

function RevealLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function FloatCard({
  mx,
  my,
  depth,
  className = "",
  children,
  delay = 0,
}: {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  depth: number;
  className?: string;
  children: React.ReactNode;
  delay?: number;
}) {
  const x = useTransform(mx, (v) => v * depth * 18);
  const y = useTransform(my, (v) => v * depth * 12);
  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0, y: 48 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section id="home" onMouseMove={onMove} className="relative pt-32 sm:pt-36 lg:pt-44 pb-14 lg:pb-20 overflow-hidden">
      {/* soft brand glows */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-[#2563eb]/10 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute top-1/2 left-[-12%] h-[380px] w-[380px] rounded-full bg-[#d4a853]/10 blur-3xl" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="flex flex-wrap items-center gap-3 mb-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-white/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1e3a8a]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563eb] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2563eb]" />
            </span>
            Client acquisition for licensed realtors
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
            <ShieldCheck className="h-3.5 w-3.5 text-[#b8923f]" />
            $0 setup fee · Month-to-month · 30-day guarantee
          </span>
        </motion.div>

        <h1 className="canvas-display text-[#17140f] font-extrabold text-[15vw] leading-[0.98] sm:text-7xl lg:text-[6.2rem] xl:text-[7rem]">
          <RevealLine delay={0.1}>
            We build <span className="italic">clarity.</span>
          </RevealLine>
          <RevealLine delay={0.22}>
            We book{" "}
            <span className="inline-block align-middle mx-1 sm:mx-2 h-[0.72em] w-[1.7em] overflow-hidden rounded-full border border-gray-200 shadow-soft">
              <img src="/images/neighborhood.webp" alt="" className="h-full w-full object-cover" />
            </span>{" "}
            <span className="italic text-[#b8923f]">clients.</span>
          </RevealLine>
        </h1>

        <div className="mt-8 lg:mt-10 grid lg:grid-cols-12 gap-8 items-end">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
            className="lg:col-span-5 text-lg lg:text-xl text-gray-600 leading-relaxed max-w-xl"
          >
            LuxScales is a done-for-you pipeline for realtors who are done chasing: Meta ads that attract,
            a funnel that qualifies, AI that confirms in under 60 seconds, and a CRM that never loses a lead.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.58, ease }}
            className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center gap-4 lg:justify-end"
          >
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5" aria-hidden>
                {["AL", "TM", "BK"].map((initials, i) => (
                  <span
                    key={initials}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold text-white shadow-soft ${
                      i === 0 ? "bg-[#2563eb]" : i === 1 ? "bg-[#1e3a8a]" : "bg-[#b8923f]"
                    }`}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-snug max-w-[210px]">
                Built exclusively for <span className="font-semibold text-[#17140f]">licensed agents, team leads &amp; brokers</span>
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <BookCallButton className="btn-primary justify-center">
                Book a Free Strategy Call
                <ArrowRight className="h-4 w-4" />
              </BookCallButton>
              <a href="#demo" className="btn-secondary justify-center">
                <Play className="h-4 w-4" />
                Watch a lead get booked
              </a>
            </div>
          </motion.div>
        </div>

        {/* Canvasly-style floating collage */}
        <div className="mt-14 lg:mt-20 grid grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          <FloatCard mx={sx} my={sy} depth={0.5} delay={0.7} className="lg:col-span-5 group">
            <div className="overflow-hidden rounded-[28px] border border-gray-200/80 shadow-[0_24px_60px_rgba(23,37,84,0.14)]">
              <img src="/images/hero-house.jpg" alt="Realtor handing over the keys to smiling new homeowners" className="canvas-card-img aspect-[4/3] w-full object-cover" />
            </div>
            <div className="mt-4 flex items-start gap-3">
              <span className="canvas-display text-2xl font-extrabold text-[#1e3a8a]">&lt;60s</span>
              <div>
                <p className="text-sm font-semibold text-[#17140f] leading-tight">AI confirmation speed</p>
                <p className="text-xs text-gray-500 mt-0.5">Replies while you&apos;re in a showing</p>
              </div>
            </div>
          </FloatCard>

          <FloatCard mx={sx} my={sy} depth={1} delay={0.85} className="lg:col-span-4 lg:mt-16 group">
            <div className="overflow-hidden rounded-[28px] border border-gray-200/80 shadow-[0_24px_60px_rgba(23,37,84,0.14)]">
              <img src="/images/realtor.webp" alt="Realtor handing keys to a happy couple buying their first home" className="canvas-card-img aspect-[4/3] w-full object-cover" />
            </div>
            <div className="mt-4 flex items-start gap-3">
              <span className="canvas-display text-2xl font-extrabold text-[#1e3a8a]">Qualified</span>
              <div>
                <p className="text-sm font-semibold text-[#17140f] leading-tight">Screened before you call</p>
                <p className="text-xs text-gray-500 mt-0.5">Budget, timeline &amp; intent confirmed</p>
              </div>
            </div>
          </FloatCard>

          <FloatCard mx={sx} my={sy} depth={1.5} delay={1} className="col-span-2 lg:col-span-3 lg:mt-6">
            <div className="relative overflow-hidden rounded-[28px] bg-[#17140f] p-6 sm:p-7 text-white shadow-[0_24px_60px_rgba(23,37,84,0.35)] h-full min-h-[220px] flex flex-col">
              <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[#d4a853]/25 blur-3xl" aria-hidden />
              <Sparkles className="h-6 w-6 text-[#d4a853] mb-4 relative" />
              <p className="canvas-display text-4xl sm:text-5xl font-extrabold relative">
                30<span className="text-[#d4a853] text-2xl align-top"> days</span>
              </p>
              <p className="mt-2 text-sm font-semibold relative">Qualified-Lead Guarantee</p>
              <p className="mt-1.5 text-sm text-blue-100/75 leading-relaxed relative">
                Qualified, pre-screened leads in your first 30 days — or we work free until we deliver.
              </p>
              <div className="mt-auto pt-5 relative">
                <div className="flex items-center gap-2 text-xs font-medium text-blue-100/80">
                  <CalendarCheck2 className="h-4 w-4 text-[#d4a853]" />
                  Booked conversations, not raw phone numbers
                </div>
                <ul className="mt-3 space-y-1.5 text-xs text-blue-100/70">
                  {["No setup fee", "You own the ad account"].map((t) => (
                    <li key={t} className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-[#d4a853]" strokeWidth={3} /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <a href="#services" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:text-[#1e3a8a] link-underline">
              See the system <ArrowDown className="h-4 w-4" />
            </a>
          </FloatCard>
        </div>
      </div>
    </section>
  );
}
