import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck2,
  Check,
  Database,
  Home,
  MousePointerClick,
  Pause,
  Play,
  Sparkles,
  Target,
} from "lucide-react";
import Reveal from "./Reveal";

const ease = [0.16, 1, 0.3, 1] as const;
const STEP_MS = 3000;

const steps = [
  {
    id: "ad",
    num: "01",
    title: "They tap your ad",
    desc: "A hyper-local Meta ad reaches active buyers and sellers in your exact service area — creative built for your market, not generic templates.",
    icon: Target,
  },
  {
    id: "qualify",
    num: "02",
    title: "The funnel qualifies them",
    desc: "A short, mobile-first funnel confirms timeline, budget and intent before they ever reach you. Tire-kickers get filtered out automatically.",
    icon: MousePointerClick,
  },
  {
    id: "ai",
    num: "03",
    title: "AI confirms in <60 seconds",
    desc: "Every qualified lead instantly receives an AI confirmation message to book your offer — or your lead magnet if they're not ready to talk yet.",
    icon: Sparkles,
  },
  {
    id: "booked-values",
    num: "04",
    title: "Booked. Stored. In your pipeline.",
    desc: "Their answers land in your CRM and move through clear stages — so you always know who to call, who booked, and who's ready to move.",
    icon: CalendarCheck2,
  },
];

function PhoneScreen({ step }: { step: number }) {
  return (
    <div className="relative h-full">
      <AnimatePresence initial={false}>
        {step === 0 && (
          <motion.div key="ad" className="absolute inset-0 p-4" initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -32 }} transition={{ duration: 0.5, ease }}>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3">Sponsored · Your ad</p>
            <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-soft">
              <img src="/images/neighborhood.webp" alt="" className="h-28 w-full object-cover" />
              <div className="p-3.5 bg-white">
                <p className="text-sm font-bold text-[#17140f] leading-snug">Thinking of selling in the next 3 months?</p>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">See what homes like yours are actually selling for — free, in about 60 seconds.</p>
                <span className="mt-3 inline-flex w-full justify-center rounded-full bg-[#2563eb] py-2 text-xs font-semibold text-white">Get my free home value</span>
              </div>
            </div>
            <motion.span
              className="absolute right-10 bottom-24 flex h-9 w-9 items-center justify-center rounded-full bg-[#d4a853] text-white shadow-lg"
              animate={{ scale: [1, 1.18, 1], y: [0, -4, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <MousePointerClick className="h-4 w-4" />
            </motion.span>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="qualify" className="absolute inset-0 p-4 flex flex-col" initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -32 }} transition={{ duration: 0.5, ease }}>
            <div className="flex items-center justify-between mb-1">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">Your qualification funnel</p>
              <span className="text-[10px] font-bold text-[#2563eb]">2 of 3</span>
            </div>
            <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden mb-5">
              <motion.div className="h-full bg-gradient-to-r from-[#2563eb] to-[#d4a853] rounded-full" initial={{ width: "30%" }} animate={{ width: "68%" }} transition={{ duration: 0.9, ease }} />
            </div>
            <p className="text-base font-bold text-[#17140f] leading-snug">When are you thinking of moving?</p>
            <div className="mt-4 space-y-2">
              {["Just curious for now", "Within 3 months", "ASAP — I'm ready"].map((opt, i) => (
                <motion.div
                  key={opt}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.18, duration: 0.45, ease }}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-sm font-medium ${
                    i === 1 ? "border-[#2563eb] bg-[#eff6ff] text-[#1e3a8a]" : "border-gray-200 bg-white text-gray-600"
                  }`}
                >
                  {opt}
                  {i === 1 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563eb] text-white"><Check className="h-3 w-3" strokeWidth={3} /></span>}
                </motion.div>
              ))}
            </div>
            <p className="mt-auto text-xs text-gray-400">Timeline, budget &amp; intent — confirmed before you call.</p>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="ai" className="absolute inset-0 p-4 flex flex-col" initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -32 }} transition={{ duration: 0.5, ease }}>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3">AI confirmation · under 60 seconds</p>
            <div className="space-y-2.5">
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.45, ease }} className="max-w-[85%] rounded-2xl rounded-bl-md bg-[#eff6ff] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#17140f]">
                Hi Sarah — thanks for checking your home value. Based on your answers, you&apos;re looking to move within 3 months. Want me to book your free strategy session?
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.45, ease }} className="ml-auto max-w-[70%] rounded-2xl rounded-br-md bg-[#2563eb] px-3.5 py-2.5 text-[13px] text-white w-fit">
                Yes, let&apos;s do it ✓
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="flex gap-1 items-center rounded-full bg-gray-100 w-fit px-3 py-2" aria-hidden>
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-gray-400" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-gray-400" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-gray-400" />
              </motion.div>
            </div>
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.45, ease }} className="mt-auto inline-flex w-full justify-center rounded-full bg-[#17140f] py-2.5 text-xs font-semibold text-white">
              Book my free session →
            </motion.span>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="booked" className="absolute inset-0 p-4 flex flex-col items-center text-center pt-8" initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -32 }} transition={{ duration: 0.5, ease }}>
            <motion.span
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 16 }}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] text-white shadow-glow"
            >
              <CalendarCheck2 className="h-7 w-7" />
            </motion.span>
            <p className="mt-4 text-base font-bold text-[#17140f]">Booked — you&apos;re on the calendar</p>
            <p className="mt-1 text-sm text-gray-500">Tuesday · 10:30 AM · Free strategy session</p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.45, ease }} className="mt-5 w-full rounded-2xl border border-[#2563eb]/15 bg-[#eff6ff] p-3.5 text-left">
              <p className="flex items-center gap-2 text-xs font-semibold text-[#1e3a8a]"><Database className="h-3.5 w-3.5" /> Saved to your CRM pipeline</p>
              <p className="mt-1 text-xs text-gray-600">Sarah M. · Seller · 3-month timeline · Stage: <span className="font-semibold text-[#2563eb]">Booked call</span></p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PipelineDemo() {
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [playing, setPlaying] = useState(() => {
    if (typeof window === "undefined") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearInterval(t);
  }, [playing, cycle]);

  const pick = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
    setPlaying(true);
  };

  return (
    <section id="demo" className="relative scroll-mt-20 py-24 lg:py-32 bg-[#f1eae0] border-y border-gray-200/70 overflow-hidden">
      <div className="pointer-events-none absolute -top-32 right-[-8%] h-96 w-96 rounded-full bg-[#2563eb]/8 blur-3xl" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase text-[#2563eb] mb-4">
                The system in motion
              </span>
              <h2 className="font-sans font-extrabold tracking-tight text-4xl sm:text-5xl font-bold text-[#17140f] leading-[1.08] mb-5">
                Watch a lead become <span className="italic">booked.</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg mb-10">
                This is the exact journey every LuxScales lead takes — from first tap to a confirmed
                conversation on your calendar. Tap any step to replay it.
              </p>
            </Reveal>

            <div className="space-y-2" role="tablist" aria-label="Lead journey steps">
              {steps.map((s, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => pick(i)}
                    className={`relative w-full text-left rounded-2xl border px-5 py-4 transition-all duration-500 cursor-pointer overflow-hidden ${
                      isActive ? "border-[#2563eb]/30 bg-white shadow-soft" : "border-transparent hover:bg-white/70"
                    }`}
                  >
                    {isActive && playing && (
                      <motion.span
                        key={`bar-${active}`}
                        className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-[#2563eb] to-[#d4a853]"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                      />
                    )}
                    <span className="flex items-start gap-4">
                      <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl transition-colors duration-500 ${isActive ? "bg-[#2563eb] text-white" : "bg-gray-100 text-gray-500"}`}>
                        <s.icon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className={`block text-xs font-bold tracking-widest ${isActive ? "text-[#b8923f]" : "text-gray-400"}`}>{s.num}</span>
                        <span className={`block font-sans font-extrabold tracking-tight text-lg font-bold leading-tight ${isActive ? "text-[#17140f]" : "text-gray-500"}`}>{s.title}</span>
                        {isActive && (
                          <motion.span
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            transition={{ duration: 0.45, ease }}
                            className="block text-sm text-gray-600 leading-relaxed mt-1.5"
                          >
                            {s.desc}
                          </motion.span>
                        )}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause animation" : "Play animation"}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#17140f] text-white hover:bg-[#1e3a8a] transition-colors cursor-pointer"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-[1px]" />}
              </button>
              <p className="text-sm text-gray-500">Illustrated example of the LuxScales journey — every lead follows the same path.</p>
            </div>
          </div>

          <Reveal direction="right" className="lg:col-span-6">
            <div className="relative mx-auto max-w-[520px]">
              <div className="absolute -inset-6 bg-gradient-to-br from-[#2563eb]/12 via-transparent to-[#d4a853]/15 rounded-[3rem] blur-xl" aria-hidden />
              <div className="relative grid sm:grid-cols-[240px_1fr] gap-5">
                {/* Phone */}
                <div className="mx-auto w-[240px] rounded-[36px] border border-gray-200 bg-[#17140f] p-2 shadow-[0_30px_70px_rgba(15,23,42,0.28)]">
                  <div className="relative h-[420px] overflow-hidden rounded-[28px] bg-white">
                    <div className="flex items-center justify-between px-4 pt-3 pb-2 border-b border-gray-100">
                      <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#17140f]"><Home className="h-3.5 w-3.5 text-[#2563eb]" /> LuxScales system</span>
                      <span className="h-4 w-10 rounded-full bg-gray-900" aria-hidden />
                    </div>
                    <div className="relative h-[calc(100%-41px)]">
                      <PhoneScreen step={active} />
                    </div>
                  </div>
                </div>

                {/* CRM board */}
                <div className="rounded-[28px] border border-gray-200 bg-white p-4 shadow-soft self-center">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
                    <Database className="h-4 w-4 text-[#2563eb]" /> Your CRM pipeline
                  </p>
                  <div className="space-y-2">
                    {[
                      { label: "New lead", stage: 0 },
                      { label: "Qualified", stage: 1 },
                      { label: "Booked call", stage: 3 },
                    ].map((col) => {
                      const lit = active >= col.stage;
                      const current = active === col.stage || (col.stage === 3 && active === 2);
                      return (
                        <div
                          key={col.label}
                          className={`rounded-xl border px-3.5 py-3 transition-all duration-700 ${
                            current ? "border-[#2563eb] bg-[#eff6ff] shadow-soft scale-[1.03]" : lit ? "border-gray-200 bg-[#f1eae0]" : "border-gray-100 bg-white opacity-50"
                          }`}
                        >
                          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{col.label}</p>
                          <p className="mt-1 text-sm font-semibold text-[#17140f]">Sarah M. <span className="font-normal text-gray-500">· Seller</span></p>
                          {lit && <p className="text-xs text-gray-500">3-month timeline · verified intent</p>}
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-3 text-xs text-gray-400 leading-relaxed">Every answer, stage and next step — tracked in one place.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
