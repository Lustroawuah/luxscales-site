const MARQUEE_ITEMS = [
  "Meta Ads",
  "Qualification Funnels",
  "AI Confirmation & Booking",
  "CRM Pipeline",
  "Lead Magnets",
  "Booked Appointments",
  "Month-to-Month",
  "30-Day Guarantee",
];

export default function Marquee() {
  return (
    <section className="marquee-paused relative bg-[#17140f] py-5 overflow-hidden" aria-label="LuxScales system components">
      <div className="flex gap-12 animate-marquee w-max pr-12">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
          <span key={index} className="flex items-center gap-3 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d4a853]" />
            <span className="text-sm font-semibold tracking-wide text-blue-100/90 uppercase">{item}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
