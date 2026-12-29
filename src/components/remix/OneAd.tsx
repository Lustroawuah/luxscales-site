interface AdCard {
  purpose: string;
  blurb: string;
  copy: string;
  image: string;
  imageAlt: string;
  headline: string;
  cta: string;
}

const ads: AdCard[] = [
  {
    purpose: "To find sellers",
    blurb: "Homeowners wonder about price long before they call an agent. This ad starts that conversation early.",
    copy: "Thinking about selling next year? Find out what homes like yours are going for, with a price review from a local agent.",
    image: "/images/ref/seller-ad.webp",
    imageAlt: "A single-family house with a stone porch and a two-car garage",
    headline: "What would your home sell for?",
    cta: "Get quote",
  },
  {
    purpose: "To find buyers",
    blurb: "A list of homes is useful today, so people are willing to say what they are looking for.",
    copy: "Tired of finding the good ones after they're gone? Tell us what you need and we'll send matching homes each week.",
    image: "/images/ref/buyer-ad.webp",
    imageAlt: "A bright white kitchen with a window over the sink",
    headline: "Homes that match your list",
    cta: "Sign up",
  },
  {
    purpose: "To fill an open house",
    blurb: "One listing brings in visitors, and every sign-up is someone you can help with the next home too.",
    copy: "Open house this Saturday, 11 to 2. Wood floors, big windows and afternoon light. Save your spot and we'll send the address.",
    image: "/images/ref/open-ad.webp",
    imageAlt: "An empty living room with wood floors and tall windows",
    headline: "See it in person on Saturday",
    cta: "Book now",
  },
];

// Staircase: sellers highest, buyers a step down, open house lowest (whole column shifts).
const drops = ["", "translate-y-5 sm:translate-y-12 lg:translate-y-14", "translate-y-10 sm:translate-y-20 lg:translate-y-28"];

export default function OneAd() {
  return (
    <section className="px-5 py-24 pb-32 sm:px-8 sm:py-28 sm:pb-36 lg:px-12 lg:py-32 lg:pb-40">
      <div className="mx-auto max-w-[1344px]">
        <p className="section-label">
          <span /> Sample ads
        </p>
        <h2 className="mt-6 max-w-[760px] font-sans text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] text-[#172554] sm:text-6xl lg:text-7xl">
          One ad, one offer, one kind of client
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-black/60">
          These are sample ads that show the approach. Yours would use your listings, your market and your name.
        </p>

        <div className="mt-14 grid grid-cols-3 gap-3 [grid-template-rows:auto_auto_1fr] sm:gap-5">
          {ads.map((ad, i) => (
            <article key={ad.purpose} className={`grid [grid-template-rows:subgrid] [grid-row:span_3] ${drops[i]}`}>
              <h3 className="font-sans text-base font-bold leading-tight tracking-tight text-[#172554] sm:text-xl lg:text-[22px]">
                {ad.purpose}
              </h3>
              <p className="mt-2 h-0 overflow-hidden text-[15px] leading-relaxed text-black/60 sm:h-auto">{ad.blurb}</p>

              <div className="mt-4 flex flex-col overflow-hidden rounded-[14px] border border-black/10 bg-white shadow-[0_18px_45px_rgba(23,37,84,0.12)] transition-transform duration-300 hover:-translate-y-1 sm:mt-5 sm:rounded-[20px]">
                <div className="flex items-center gap-2 px-2.5 pb-1.5 pt-2.5 sm:gap-3 sm:px-4 sm:pb-2.5 sm:pt-4">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#172554] text-[8px] font-extrabold tracking-wide text-[#d4a853] sm:h-9 sm:w-9 sm:text-[10px]">
                    YN
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[10px] font-bold leading-tight text-[#172554] sm:text-sm">Your Name Realty</span>
                    <span className="block text-[8px] text-black/45 sm:text-[11px]">Sample ad</span>
                  </span>
                </div>
                <p className="px-2.5 pb-2 text-[10px] leading-snug text-black/70 sm:px-4 sm:pb-3 sm:text-sm sm:leading-relaxed">
                  {ad.copy}
                </p>
                <img src={ad.image} alt={ad.imageAlt} className="aspect-[3/2] w-full object-cover" loading="lazy" />
                <div className="mt-auto flex flex-col items-start gap-1.5 bg-[#dbe7fa] px-2.5 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-4 sm:py-3.5">
                  <span className="text-[10px] font-bold leading-tight text-[#172554] sm:text-sm">{ad.headline}</span>
                  <span className="flex-shrink-0 rounded-md bg-[#e9eef6] px-2 py-1 text-[10px] font-bold text-[#172554] shadow-sm sm:px-3.5 sm:py-2 sm:text-sm">
                    {ad.cta}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
