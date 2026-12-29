import { useState } from "react";
import { Minus, Plus } from "lucide-react";

interface Room {
  id: string;
  label: string;
  title: string;
  text: string;
  yourPart: string;
  className: string;
}

const rooms: Room[] = [
  {
    id: "ads",
    label: "Ads",
    title: "Ads reach your local market",
    text: "We write, design and run campaigns on Facebook and Instagram for the area you work in. Each one makes a single offer to sellers or to buyers.",
    yourPart: "Approve the ads and tell us which neighborhoods matter.",
    className: "left-0 top-[58%] flex h-[42%] w-[18%] items-end justify-start border-r-4 border-[#172554]",
  },
  {
    id: "lead-form",
    label: "Lead form",
    title: "A short form sorts the serious ones",
    text: "People answer a few questions about timing, location and plans. You see who wants to move this season and who is only curious.",
    yourPart: "Decide what makes a lead worth your time.",
    className: "left-0 top-0 flex h-[58%] w-[35%] items-start border-b-4 border-r-4 border-[#172554]",
  },
  {
    id: "follow-up",
    label: "Follow-up",
    title: "Follow-up starts right away",
    text: "New leads get an AI confirmation and an email while they still remember asking. If they go quiet, follow-up continues so nobody is forgotten on a busy week.",
    yourPart: "Check that the messages sound like you.",
    className: "left-[35%] top-0 flex h-[40%] w-[33%] items-start border-b-4 border-r-4 border-[#172554]",
  },
  {
    id: "calendar",
    label: "Calendar",
    title: "Ready leads book a time",
    text: "Qualified leads choose a slot from your real availability, then get reminders. You start the call with their answers in front of you.",
    yourPart: "Keep your calendar up to date.",
    className: "right-0 top-0 flex h-[40%] w-[32%] items-start border-b-4 border-[#172554]",
  },
  {
    id: "signed-client",
    label: "Signed client",
    title: "You win the client",
    text: "The appointment is yours to run. We track which ads led to signed clients, then move the budget toward those.",
    yourPart: "Show up, and tell us how each appointment went.",
    className: "left-[18%] top-[58%] flex h-[42%] w-[82%] items-end justify-start border-t-4 border-[#172554]",
  },
];

// Journey path per room: enters from Facebook/Instagram, ends with a dot in the selected room.
const paths = [
  { d: "M64 370 V268 H84", cx: 84, cy: 268 },
  { d: "M64 370 V268 H100 V150", cx: 100, cy: 150 },
  { d: "M64 370 V268 H100 V214 H196 V120 H270", cx: 270, cy: 120 },
  { d: "M64 370 V268 H100 V214 H196 V148 H470 V100", cx: 470, cy: 100 },
  { d: "M64 370 V268 H100 V214 H196 V148 H378 V214 H428 V280", cx: 428, cy: 280 },
];

export default function WalkLead() {
  const [selected, setSelected] = useState(0);
  const path = paths[selected];

  return (
    <section id="walk" className="scroll-mt-24 bg-[#eff6ff] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1344px]">
        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">
          {/* Left: heading + floorplan */}
          <div>
            <p className="section-label">
              <span /> The journey
            </p>
            <h2 className="mt-6 max-w-[520px] font-sans text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[#172554] sm:text-5xl lg:text-6xl">
              Walk a lead through the house
            </h2>
            <p className="mt-4 max-w-[520px] text-base leading-relaxed text-black/60 sm:text-lg">
              The system has five rooms. Pick one to turn its light on and see what we build there and what we need from you.
            </p>

            <div className="relative mt-10 aspect-[560/370] w-full overflow-hidden border-[5px] border-[#172554] bg-[#fdeed3]">
              {rooms.map((room, i) => (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setSelected(i)}
                  aria-pressed={selected === i}
                  className={`absolute p-3 text-left font-bold text-[#172554] transition-colors duration-500 sm:p-4 text-sm sm:text-base lg:text-xl ${room.className} ${
                    selected === i ? "bg-[linear-gradient(135deg,#f9d976,#f0b84a)]" : "bg-[#fdeed3] hover:bg-[#fbe3b8]"
                  }`}
                >
                  {room.label}
                </button>
              ))}

              {/* Journey path to the selected room */}
              <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 560 370" preserveAspectRatio="none" aria-hidden="true">
                <path d={path.d} fill="none" stroke="#172554" strokeWidth="3" />
                <circle cx={path.cx} cy={path.cy} r="8" fill="#172554" stroke="#fff" strokeWidth="3" />
                {/* Door swings */}
                <path d="M100 214 A40 40 0 0 1 140 174" fill="none" stroke="#94a3b8" strokeWidth="2" />
                <path d="M196 214 A40 40 0 0 1 236 174" fill="none" stroke="#94a3b8" strokeWidth="2" />
                <path d="M378 148 A38 38 0 0 0 340 110" fill="none" stroke="#94a3b8" strokeWidth="2" />
                <path d="M390 214 A38 38 0 0 1 428 176" fill="none" stroke="#94a3b8" strokeWidth="2" />
              </svg>
            </div>

            {/* Facebook & Instagram entrance */}
            <div className="flex h-11 w-[56%] items-center gap-4 bg-[#b9cbe9] px-4">
              <span className="ml-3 whitespace-nowrap text-[13px] font-bold text-[#172554] sm:text-sm lg:ml-[15%] lg:text-base">Facebook and Instagram</span>
              <span className="flex-1 border-t-2 border-dashed border-white/90" aria-hidden />
            </div>

            <p className="mt-4 text-sm text-black/50">Tap a room — or use the list — to walk the same path every lead takes.</p>
          </div>

          {/* Right: rooms accordion, aligned with the floorplan */}
          <div className="md:pt-[290px] lg:pt-[255px]">
            {rooms.map((room, i) => {
              const open = selected === i;
              return (
                <div key={room.id} className="border-t border-[#172554]/20 last:border-b">
                  <button
                    type="button"
                    onClick={() => setSelected(i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className={`text-lg font-bold tracking-[-0.02em] sm:text-xl ${open ? "text-[#172554]" : "text-[#172554]/80"}`}>
                      {room.title}
                    </span>
                    <span className="shrink-0 text-[#172554]/70">{open ? <Minus size={18} /> : <Plus size={18} />}</span>
                  </button>
                  <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="max-w-lg text-[15px] leading-relaxed text-black/60">{room.text}</p>
                      <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-black/75">
                        <strong className="font-bold text-[#172554]">Your part:</strong> {room.yourPart}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
