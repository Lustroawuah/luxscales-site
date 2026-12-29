import { useMemo, useState } from "react";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const TOTAL_WINDOWS = 112;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffledIndices(count: number, seed: number) {
  const rand = mulberry32(seed);
  const arr = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const ORDER = shuffledIndices(TOTAL_WINDOWS, 42);

const fmt1 = (v: number) => Number(v.toFixed(1)).toString();

export default function Calculator({ onContact }: { onContact: () => void }) {
  const [budget, setBudget] = useState(1500);
  const [cpl, setCpl] = useState(25);
  const [bookRate, setBookRate] = useState(15);
  const [closeRate, setCloseRate] = useState(20);
  const [commission, setCommission] = useState(8000);

  const calc = useMemo(() => {
    const leads = budget / Math.max(cpl, 1);
    const appointments = leads * (bookRate / 100);
    const clients = appointments * (closeRate / 100);
    const totalCommission = clients * commission;
    const costPerClient = clients > 0 ? budget / clients : 0;
    return { leads, appointments, clients, totalCommission, costPerClient };
  }, [budget, cpl, bookRate, closeRate, commission]);

  const windows = useMemo(() => {
    const litLeads = Math.min(Math.round(calc.leads), TOTAL_WINDOWS);
    const litAppointments = Math.min(Math.round(calc.appointments), TOTAL_WINDOWS - litLeads);
    const litClients = Math.min(Math.round(calc.clients), litAppointments);
    const roles = new Array<string>(TOTAL_WINDOWS).fill("dark");
    ORDER.slice(0, litLeads).forEach((idx, i) => {
      roles[idx] = i % 3 === 0 ? "lead-alt" : "lead";
    });
    ORDER.slice(litLeads, litLeads + litAppointments).forEach((idx, i) => {
      roles[idx] = i < litClients ? "client" : "appointment";
    });
    return roles;
  }, [calc]);

  const windowColor = (role: string) =>
    role === "lead"
      ? "bg-[#4a6fc0]"
      : role === "lead-alt"
        ? "bg-[#6488d4]"
        : role === "appointment"
          ? "bg-[#b8923f]"
          : role === "client"
            ? "bg-[#f0a832]"
            : "bg-[#1a2c52]";

  const sliders = [
    { id: "budget", label: "Monthly ad budget", value: budget, min: 1500, max: 15000, step: 250, display: currency.format(budget), set: setBudget },
    { id: "cpl", label: "Cost per lead", value: cpl, min: 10, max: 80, step: 1, display: currency.format(cpl), set: setCpl },
    { id: "book", label: "Leads who book an appointment", value: bookRate, min: 5, max: 40, step: 1, display: `${bookRate}%`, set: setBookRate },
    { id: "close", label: "Appointments that become clients", value: closeRate, min: 5, max: 40, step: 1, display: `${closeRate}%`, set: setCloseRate },
    { id: "commission", label: "Your average commission", value: commission, min: 3000, max: 25000, step: 500, display: currency.format(commission), set: setCommission },
  ];

  return (
    <section id="numbers" className="scroll-mt-24 bg-[#0b1e3f] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1344px]">
        <h2 className="font-sans text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
          See if the math
          <br />
          works for you
        </h2>
        <p className="mt-4 max-w-md text-base leading-relaxed text-blue-100/70 sm:text-lg">
          Put in your own figures. The starting values are placeholders, and the result is arithmetic rather than a promise.
        </p>

        <div className="mt-10 grid items-start gap-6 sm:gap-8 md:mt-12 md:grid-cols-2 md:gap-10 lg:gap-16">
          {/* Sliders */}
          <div className="space-y-8">
            {sliders.map((s) => {
              const progress = ((s.value - s.min) / (s.max - s.min)) * 100;
              return (
                <label key={s.id} className="block">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="text-[15px] text-white/85">{s.label}</span>
                    <span className="text-base font-bold tabular-nums">{s.display}</span>
                  </span>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={s.value}
                    onChange={(e) => s.set(Number(e.target.value))}
                    className="dark-range mt-3.5 w-full"
                    style={{ "--range-progress": `${progress}%` } as React.CSSProperties}
                    aria-label={s.label}
                  />
                </label>
              );
            })}
          </div>

          {/* Lit windows + outputs */}
          <div>
            <div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5 sm:gap-2" role="img" aria-label={`${Math.round(calc.leads)} lit windows, one per lead in a month`}>
              {windows.map((role, i) => (
                <span key={i} className={`aspect-square w-full transition-colors duration-500 ${windowColor(role)}`} />
              ))}
            </div>
            <p className="mt-4 text-blue-100/60">Each lit window is one lead in a month.</p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div>
                <p className="font-sans text-3xl font-extrabold tracking-tight sm:text-4xl">{fmt1(calc.leads)}</p>
                <p className="mt-1.5 flex items-center gap-2 text-sm text-blue-100/60">
                  <span className="h-2.5 w-2.5 bg-[#4a6fc0]" aria-hidden /> Leads
                </p>
              </div>
              <div>
                <p className="font-sans text-3xl font-extrabold tracking-tight sm:text-4xl">{fmt1(calc.appointments)}</p>
                <p className="mt-1.5 flex items-center gap-2 text-sm text-blue-100/60">
                  <span className="h-2.5 w-2.5 bg-[#b8923f]" aria-hidden /> Appointments
                </p>
              </div>
              <div>
                <p className="font-sans text-3xl font-extrabold tracking-tight sm:text-4xl">{fmt1(calc.clients)}</p>
                <p className="mt-1.5 flex items-center gap-2 text-sm text-blue-100/60">
                  <span className="h-2.5 w-2.5 bg-[#f0a832]" aria-hidden /> Clients
                </p>
              </div>
            </div>

            <p className="mt-8 text-lg leading-relaxed text-white/85">
              That is <span className="font-bold text-[#f0a832]">{currency.format(Math.round(calc.totalCommission))}</span> in
              commission a month, at <span className="font-bold text-[#f0a832]">{currency.format(Math.round(calc.costPerClient))}</span> in
              ad spend per client.
            </p>
            <p className="mt-2 text-sm text-blue-100/50">Agency fees are not included.</p>

            <button
              onClick={onContact}
              className="mt-7 rounded-lg bg-[#f0a832] px-6 py-3.5 text-sm font-extrabold text-[#0b1e3f] transition-all duration-300 hover:bg-[#f5bc5a] hover:shadow-lg"
            >
              Bring these numbers to a call
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
