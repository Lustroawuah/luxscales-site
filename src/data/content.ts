import {
  ChartLine,
  Compass,
  Database,
  Eye,
  Funnel,
  Gem,
  Handshake,
  Heart,
  Repeat,
  Rocket,
  ShieldCheck,
  Sparkle,
  Target,
  Zap,
} from "lucide-react";

export const navLinks = [
  {
    label: "About",
    href: "#about",
  },
  {
    label: "How It Works",
    href: "#how-it-works",
  },
  {
    label: "Services",
    href: "#services",
  },
  {
    label: "Why Us",
    href: "#why-us",
  },
  {
    label: "FAQ",
    href: "#faq",
  },
];

export const story = {
  badge: "Our Story",
  heading: "We started LuxScales because we believed realtors deserved better.",
  paragraphs: [
    "Every day, talented realtors lose deals — not because they aren't good at what they do, but because the leads they chase are cold, slow, and unqualified. They spend their evenings chasing dead-end inquiries instead of sitting across from people who are actually ready to move. We watched it happen, again and again, and we decided it was time to build something different.",
    "LuxScales was born from a simple conviction: that the right system — Meta ads that reach the right people, funnels that qualify them, and automation that follows up instantly — can give any committed realtor a predictable, steady flow of qualified clients every single month. No more guessing. No more hoping. Just a machine that works while you focus on what you do best: closing deals and serving clients.",
    "We treat every realtor we work with as a long-term partner. We don't hide behind long contracts or empty promises — we earn our place in your business, one qualified client at a time. When your pipeline grows, you never need to look anywhere else.",
  ],
  pillars: [
    {
      title: "Conviction Over Comfort",
      description:
        "We chose to serve realtors exclusively because we believe in the people behind the profession. Every system we build is rooted in the conviction that you deserve a pipeline that works as hard as you do.",
      icon: Eye,
    },
    {
      title: "Partnership Over Transactions",
      description:
        "We're not here to sell you a service and vanish. We're here to build a relationship where your growth is our shared mission — and where your wins become the proof of everything we stand for.",
      icon: Heart,
    },
    {
      title: "Excellence as the Standard",
      description:
        "We obsess over every detail of your system until it performs — sharper creative, faster follow-up, cleaner data — because your results are the only reputation we need.",
      icon: Sparkle,
    },
  ],
};

export const stats = [
  {
    value: "100%",
    label: "Done-for-you system",
    icon: Rocket,
  },
  {
    value: "24/7",
    label: "Follow-up automation",
    icon: Repeat,
  },
  {
    value: "<60s",
    label: "First response to leads",
    icon: Zap,
  },
  {
    value: "0",
    label: "Long-term contracts",
    icon: Handshake,
  },
];

export const steps = [
  {
    number: "01",
    title: "Meta Ads That Capture Attention",
    description:
      "We launch data-driven Meta ad campaigns targeting qualified buyers and sellers in your market. Every dollar is tracked, every lead is attributed.",
    icon: Target,
    points: ["Hyper-local audience targeting", "Creative tested weekly", "Full spend transparency"],
  },
  {
    number: "02",
    title: "High-Converting Funnels",
    description:
      "Leads land on a conversion-optimized funnel built to qualify, not just collect. We capture intent and filter out tire-kickers before they ever reach you.",
    icon: Funnel,
    points: ["Custom landing pages", "Instant lead qualification", "Mobile-first design"],
  },
  {
    number: "03",
    title: "CRM + Follow-Up Automation",
    description:
      "Every qualified lead gets an instant AI confirmation message to book your offer or receive your lead magnet — while all their information is stored in your CRM and moved through a clear pipeline.",
    icon: Repeat,
    points: ["Multi-channel follow-up", "Auto appointment booking", "Pipeline visibility"],
  },
];

export const services = [
  {
    title: "Meta Ads Management",
    description:
      "Done-for-you Facebook & Instagram campaigns engineered to generate qualified buyer and seller leads at a predictable cost.",
    icon: Zap,
    features: ["Audience research", "Creative production", "Daily optimization", "ROAS reporting"],
  },
  {
    title: "Conversion Funnels",
    description:
      "Custom-built funnels that turn cold traffic into booked appointments — with qualification built in from the first click.",
    icon: Funnel,
    features: ["Landing pages", "Lead magnets", "A/B testing", "Speed optimized"],
  },
  {
    title: "CRM Setup & Automation",
    description:
      "A clean, organized CRM where every lead is tracked, tagged and moved through your pipeline on autopilot.",
    icon: Database,
    features: ["Pipeline stages", "Lead scoring", "Tagging & segments", "Reporting dashboards"],
  },
  {
    title: "Follow-Up Automation",
    description:
      "An instant AI confirmation message engages every lead within seconds to book your offer or send them your lead magnet — with everything tracked in your CRM pipeline.",
    icon: Repeat,
    features: ["Instant AI reply", "Booking confirmation", "Lead magnet delivery", "Pipeline tracking"],
  },
  {
    title: "Lead Qualification",
    description:
      "We filter out the noise so you only speak with motivated, ready-to-move clients who match your criteria.",
    icon: ShieldCheck,
    features: ["Budget & timeline", "Pre-qualification forms", "Intent scoring", "Junk lead filtering"],
  },
  {
    title: "Performance Analytics",
    description:
      "Full transparency into cost per lead, appointments booked and clients closed — all in one live dashboard.",
    icon: ChartLine,
    features: ["Live dashboard", "Cost per lead", "Appointment tracking", "Monthly reviews"],
  },
];

export const reasons = [
  {
    title: "A Complete System, Not Just Ads",
    description:
      "Most agencies run ads and disappear. We build the entire machine — ads, funnel, CRM and follow-up — so leads actually convert into booked appointments.",
    icon: Compass,
  },
  {
    title: "Built Exclusively for Realtors",
    description:
      "We don't spread ourselves thin across industries. Every funnel, script and automation is engineered specifically for real estate client acquisition.",
    icon: Gem,
  },
  {
    title: "Direct Attention, Not a Number",
    description:
      "You get hands-on strategy, white-glove onboarding, and fast communication. We treat your pipeline like our own — because your results come first.",
    icon: Handshake,
  },
  {
    title: "No Lock-In, Pure Performance",
    description:
      "Month-to-month, no long contracts. We earn your business with results every single month — if we're not delivering, you're free to leave anytime.",
    icon: ShieldCheck,
  },
];

export const offer = {
  bonus: {
    title: "Included in Every Plan",
    value: "No setup fee",
    headline: "CRM + Follow-Up Automation Setup",
    description:
      "We build your full CRM pipeline, AI confirmation message, and lead magnet delivery as part of your plan — so your system is ready to convert from day one.",
  },
  guarantee: {
    title: "The Qualified-Lead Guarantee",
    description:
      "If we don't deliver at least 15 qualified leads — completed qualification with confirmed timeline, budget and verified contact details — within your first 30 days of launch, we keep optimizing and working your campaign for free until we do. No extra cost. No fine print. You keep the ad account, CRM and every lead either way.",
  },
};

export const faqs = [
  {
    question: "How quickly will I start seeing qualified leads?",
    answer:
      "Most campaigns see their first qualified leads within 7–10 days of launching. We optimize aggressively in the first two weeks, and pipelines typically reach a steady, predictable flow within 30 days.",
  },
  {
    question: "Do I need to already have a CRM?",
    answer:
      "No. We set up and configure your CRM as part of every plan. If you already use one (Follow Up Boss, kvCORE, etc.), we integrate directly with it so nothing changes for your team.",
  },
  {
    question: "Who manages the ad spend — me or you?",
    answer:
      "You keep full ownership and control of your ad account and budget. We manage the campaigns inside it. You can see every dollar spent and every lead generated in real time.",
  },
  {
    question: "What makes a lead 'qualified'?",
    answer:
      "A qualified lead has been pre-screened for intent, budget and timeline through our funnel and follow-up automation. They've confirmed they're ready to buy or sell within a defined window — so you only speak with people who are ready to move.",
  },
  {
    question: "Is there a long-term contract?",
    answer:
      "No long lock-ins. Our plans are month-to-month. We earn your business with results every month — if we're not delivering, you're free to leave anytime.",
  },
  {
    question: "How is LuxScales different from other marketing agencies?",
    answer:
      "Most agencies run ads and hand you raw phone numbers. We build the complete acquisition system — ads, qualification funnel, AI confirmation, and CRM pipeline — and run on month-to-month terms backed by our 30-day Qualified-Lead Guarantee.",
  },
  {
    question: "What budget do I need to start?",
    answer:
      "Our system is built for licensed realtors investing from $1,500/mo in ad spend, inside an ad account you fully own and control. Management is a flat $1,000/mo — so all-in you are looking at from $2,500/mo. There is no setup fee, terms are month-to-month, and every dollar of spend stays visible to you in real time.",
  },
  {
    question: "What exactly does the 30-Day Qualified Pipeline Guarantee cover?",
    answer:
      "On the $1,500/mo starter ad investment, we guarantee at least 15 qualified leads in your first 30 days of launch. Qualified means the prospect completed our funnel screening — confirmed timeline, budget range and verified contact details — not a raw form fill. If we miss that number, we keep optimizing and working your campaign for free until we hit it. You keep the ad account, CRM and every lead either way.",
  },
];
