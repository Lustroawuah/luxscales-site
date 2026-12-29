import { useState } from "react";
import { Calculator } from "lucide-react";
import Reveal from "./Reveal";

interface Slider {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  format: (v: number) => string;
}

const money = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;
const pct = (v: number) => `${v}%`;

export default function RoiCalculator() {
  const [spend, setSpend] = useState(1500);
  const [cpl, setCpl] = useState(20);
  const [leadToApt, setLeadToApt] = useState(8);
  const [aptToClose, setAptToClose] = useState(15);
  const [commission, setCommission] = useState(9000);

  const sliders: Slider[] = [
    { id: "spend", label: "Monthly ad spend (to Meta)", min: 1500, max: 10000, step: 250, value: spend, format: money },
    { id: "cpl", label: "Cost per lead", min: 5, max: 100, step: 1, value: cpl, format: money },
    { id: "leadtoapt", label: "Leads that book an appointment", min: 2, max: 30, step: 1, value: leadToApt, format: pct },
    { id: "apttoclose", label: "Appointments that close", min: 5, max: 40, step: 1, value: aptToClose, format: pct },
    { id: "commission", label: "Average commission to you", min: 3000, max: 30000, step: 500, value: commission, format: money },
  ];

  const setters: Record<string, (v: number) => void> = {
    spend: setSpend,
    cpl: setCpl,
    leadtoapt: setLeadToApt,
    apttoclose: setAptToClose,
    commission: setCommission,
  };

  const leads = spend / Math.max(cpl, 1);
  const appointments = leads * (leadToApt / 100);
  const closings = appointments * (aptToClose / 100);
  const modeledCommission = closings * commission;
  const multiple = spend > 0 ? modeledCommission / spend : 0;

  const outputs = [
    { label: "Leads per month", value: `${Math.round(leads)}` },
    { label: "Appointments per month", value: appointments.toFixed(1) },
    { label: "Closings from one month of spend", value: closings.toFixed(1) },
  ];

  return (
    <section id="calculator" className="scroll-mt-20 relative bg-[#f1eae0] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#b8923f] mb-4">
            <Calculator className="h-4 w-4" /> Run your own numbers
          </span>
          <h2 className="font-sans font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl text-[#17140f] leading-[1.05] max-w-3xl">
            Weigh the <span className="italic text-[#b8923f]">numbers</span>.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-gray-600 leading-relaxed">
            Set your own assumptions and see what a month of advertising would need to do. The starting values are
            examples, not benchmarks.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="h-full rounded-[28px] border border-gray-200 bg-white p-8 lg:p-10 shadow-soft">
              <div className="space-y-8">
                {sliders.map((s) => (
                  <div key={s.id}>
                    <div className="flex items-baseline justify-between gap-4">
                      <label htmlFor={`roi-${s.id}`} className="font-medium text-[#17140f]">
                        {s.label}
                      </label>
                      <span className="canvas-display text-xl font-extrabold text-[#1e3a8a]">{s.format(s.value)}</span>
                    </div>
                    <input
                      id={`roi-${s.id}`}
                      type="range"
                      min={s.min}
                      max={s.max}
                      step={s.step}
                      value={s.value}
                      onChange={(e) => setters[s.id](Number(e.target.value))}
                      className="mt-3 w-full accent-[#2563eb]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-2">
            <div className="relative h-full overflow-hidden rounded-[28px] bg-[#172554] p-8 lg:p-10 text-white shadow-[0_24px_60px_rgba(23,37,84,0.35)]">
              <div className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#2563eb]/30 blur-3xl" aria-hidden />
              <div className="relative space-y-6">
                {outputs.map((o) => (
                  <div key={o.label} className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-5">
                    <span className="text-blue-100/80">{o.label}</span>
                    <span className="canvas-display text-3xl font-extrabold">{o.value}</span>
                  </div>
                ))}
                <div>
                  <p className="text-sm text-blue-100/70">Modeled commission from one month of ad spend</p>
                  <p className="canvas-display mt-2 text-5xl font-extrabold text-[#d4a853]">{money(modeledCommission)}</p>
                  <p className="mt-2 text-sm font-semibold text-blue-100/80">
                    {multiple.toFixed(1)}× the ad spend, before the $1,000/mo management fee and other costs
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-blue-200/60">
                  This is arithmetic on your own assumptions, not a forecast or a promise. Real results vary by
                  market, offer and follow-up speed — and closings often arrive months after the lead does.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
