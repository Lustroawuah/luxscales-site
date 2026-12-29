import { Clock, DollarSign, MapPin, Sparkles, Target, TrendingUp, User, type LucideIcon } from "lucide-react";

export interface Question {
  id: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  type: "choice" | "text" | "contact";
  placeholder?: string;
  /** Picking an option with `notAFit` ends the questions and opens /not-a-fit instead of the calendar. */
  options?: { label: string; value: string; notAFit?: boolean }[];
}

export const QUESTIONS: Question[] = [
  {
    id: "role",
    icon: User,
    title: "Are you a licensed real estate agent or realtor?",
    subtitle: "We work exclusively with licensed real estate professionals.",
    type: "choice",
    options: [
      {
        label: "Yes, I'm a licensed realtor",
        value: "Licensed Realtor",
      },
      {
        label: "Yes, I run a team / brokerage",
        value: "Team Lead / Broker",
      },
      {
        label: "Not yet, but I'm getting licensed",
        value: "Getting Licensed",
        notAFit: true,
      },
    ],
  },
  {
    id: "market",
    icon: MapPin,
    title: "What market do you primarily work in?",
    subtitle: "This helps us understand your local targeting needs.",
    type: "text",
    placeholder: "e.g. Austin, TX or Miami, FL",
  },
  {
    id: "currentClients",
    icon: Target,
    title: "How many qualified clients are you currently getting per month?",
    subtitle: "Be honest — this is our baseline to improve from.",
    type: "choice",
    options: [
      {
        label: "0–5 per month",
        value: "0-5/month",
      },
      {
        label: "5–15 per month",
        value: "5-15/month",
      },
      {
        label: "15–30 per month",
        value: "15-30/month",
      },
      {
        label: "30+ per month",
        value: "30+/month",
      },
    ],
  },
  {
    id: "goal",
    icon: TrendingUp,
    title: "How many qualified clients would you like per month?",
    subtitle: "Set your target — we'll map out how to get you there.",
    type: "choice",
    options: [
      {
        label: "10–25 qualified clients / mo",
        value: "10-25/month",
      },
      {
        label: "25–50 qualified clients / mo",
        value: "25-50/month",
      },
      {
        label: "50+ qualified clients / mo",
        value: "50+/month",
      },
    ],
  },
  {
    id: "budget",
    icon: DollarSign,
    title: "What's your monthly budget for client acquisition?",
    subtitle: "Includes ad spend + our management. No hidden fees.",
    type: "choice",
    options: [
      {
        label: "$0 – $500 / mo",
        value: "$0-500/mo",
      },
      {
        label: "$500 – $2,000 / mo",
        value: "$500-2k/mo",
      },
      {
        label: "$2,000 – $5,000 / mo",
        value: "$2k-5k/mo",
      },
      {
        label: "$5,000 – $10,000 / mo",
        value: "$5k-10k/mo",
      },
      {
        label: "$10,000+ / mo",
        value: "$10k+/mo",
      },
    ],
  },
  {
    id: "timeline",
    icon: Clock,
    title: "How soon are you looking to get started?",
    subtitle: "This helps us plan your onboarding.",
    type: "choice",
    options: [
      {
        label: "Immediately — ready now",
        value: "Immediately",
      },
      {
        label: "Within 2 weeks",
        value: "Within 2 weeks",
      },
      {
        label: "Within the next month",
        value: "Within 1 month",
      },
      {
        label: "Just exploring for now",
        value: "Just exploring",
      },
    ],
  },
  {
    id: "contact",
    icon: Sparkles,
    title: "Where can we reach you?",
    subtitle: "Enter your details and we'll send you to our calendar.",
    type: "contact",
  },
];
