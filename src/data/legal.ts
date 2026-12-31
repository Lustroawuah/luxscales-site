/** Each entry in `body` is a paragraph, or a list of bullet points. */
export interface LegalDocument {
  title: string;
  description: string;
  path: "/privacy" | "/terms";
  updated: string;
  intro: string;
  sections: { heading: string; body: (string | string[])[] }[];
}

const UPDATED = "December 23, 2026";

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  description: "How LuxScales collects, uses, shares and protects your information, your rights, and how to contact us about privacy.",
  path: "/privacy",
  updated: UPDATED,
  intro:
    'This policy explains what information LuxScales ("we", "us") collects when you use luxscalesmarketing.com or book a call with us, why we collect it, and the choices you have.',
  sections: [
    {
      heading: "Information we collect",
      body: [
        "We collect the information you choose to give us:",
        [
          "When you book a call: your name, email address, chosen time, time zone, and any notes or guest email addresses you add.",
          "When you fill in our questionnaire: your name, email address, phone number, time zone, and your answers about your license, market, current clients, goals, budget and timeline.",
          "When you ask us to stay in touch because you aren't licensed yet: your name, email address, time zone and, if you add it, your phone number.",
          "When you email or call us: your contact details and what you tell us.",
        ],
        "Like most websites, our hosting and service providers also receive basic technical information when you visit, such as your IP address and browser type.",
      ],
    },
    {
      heading: "How we use it",
      body: [
        [
          "To schedule, prepare for and hold your strategy call.",
          "To contact you by email, phone or text message about your inquiry.",
          "To decide whether our services suit your business and to prepare a plan for you.",
          "To keep our website and booking system secure and working.",
          "To meet our legal obligations.",
        ],
        "We use your information because you asked us to contact you or book a call, because we have a legitimate interest in running our business, or because the law requires it. You can ask us to stop contacting you at any time.",
      ],
    },
    {
      heading: "Who we share it with",
      body: [
        "We do not sell your personal information. We share it only with the service providers that help us run this website and our calls:",
        [
          "Cal.com, which provides our booking calendar and video calls.",
          "Make.com, which passes questionnaire answers and contact details to our internal tools.",
          "Netlify, which hosts this website.",
          "Google Fonts, which supplies the fonts and receives your IP address when they load.",
        ],
        "These providers handle information under their own privacy terms. We may also share information if the law requires it, or to protect our legal rights.",
      ],
    },
    {
      heading: "Cookies and tracking",
      body: [
        "We do not currently run advertising or analytics trackers on this website. The Cal.com calendar may use cookies or similar technology that it needs to work. If we add advertising or analytics tools, we will update this policy first.",
      ],
    },
    {
      heading: "Where your information is stored",
      body: [
        "LuxScales is based in Ghana, and our service providers may process information in other countries, including the United States and countries in Europe. Privacy laws in those places may differ from the laws where you live.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        "We keep your information for as long as we need it to respond to you, provide our services and meet our legal and accounting obligations. After that, we delete it. You can ask us to delete it sooner.",
      ],
    },
    {
      heading: "Your choices and rights",
      body: [
        "You can ask us to show you the personal information we hold about you, correct it, delete it, or stop using it for marketing. Depending on where you live, you may have further rights under laws such as Ghana's Data Protection Act, 2012 (Act 843), the GDPR, or US state privacy laws.",
        "To make a request, email lustro@luxscalesmarketing.com. We may need to confirm your identity first. You can also complain to your local data protection authority.",
      ],
    },
    {
      heading: "Security",
      body: [
        "We take reasonable steps to protect your information, but no website or online service can be completely secure.",
      ],
    },
    {
      heading: "Children",
      body: [
        "Our services are for real estate professionals. We do not knowingly collect information from anyone under 18.",
      ],
    },
    {
      heading: "Changes to this policy",
      body: ["If we change this policy, we will post the new version here and update the date at the top."],
    },
  ],
};

export const termsOfService: LegalDocument = {
  title: "Terms of Service",
  description: "The terms governing use of the LuxScales website, booking a strategy call, and our lead-generation services.",
  path: "/terms",
  updated: UPDATED,
  intro:
    'These terms apply when you use luxscalesmarketing.com or book a free strategy call with LuxScales ("we", "us"). By using the website or booking a call, you agree to them.',
  sections: [
    {
      heading: "What we do",
      body: [
        "LuxScales provides client acquisition services for real estate professionals, including Meta ads management, funnels, CRM setup and follow-up automation. This website describes those services and lets you book a call.",
      ],
    },
    {
      heading: "Strategy calls",
      body: [
        "Strategy calls are free and do not commit you to buying anything. Please give accurate details when you book, and cancel or reschedule using the link in your confirmation email if you can't attend. We may also need to reschedule or cancel a call.",
      ],
    },
    {
      heading: "Becoming a client",
      body: [
        "Paid services are covered by a separate service agreement, which sets out the scope, fees, ad budget, billing and cancellation terms. If that agreement differs from these terms or from anything on this website, the signed agreement applies.",
        "Our plans run month to month, and we do not charge a setup fee. Advertising costs paid to Meta are separate from our fees.",
      ],
    },
    {
      heading: "Results and the Qualified-Lead Guarantee",
      body: [
        "Results depend on things we don't control, including your market, your budget, how quickly you follow up, and changes made by advertising platforms. Timeframes and outcomes described on this website are goals, not promises of a particular number of leads, sales or income.",
        "The Qualified-Lead Guarantee shown on our website is for paying clients. If we don't deliver qualified, pre-screened buyer or seller leads within your first 30 days, we keep working on your campaign without charging our fees until we do.",
      ],
    },
    {
      heading: "Other companies' services",
      body: [
        "Our work and this website rely on services run by other companies, such as Meta, Cal.com and CRM providers. Their own terms apply when you use them, and we are not responsible for their outages, decisions or policy changes. LuxScales is not affiliated with or endorsed by Meta.",
      ],
    },
    {
      heading: "Using this website",
      body: [
        "Please don't misuse the website. That includes submitting false details, trying to break or overload it, or accessing parts of it without permission. The text, design and logo belong to LuxScales or its licensors and may not be copied for commercial use without our written permission.",
      ],
    },
    {
      heading: "Our responsibility to you",
      body: [
        "We provide this website as it is and can't promise it will always be available or free of errors. To the extent the law allows, we are not liable for indirect losses, or for lost profit or business, that come from using the website or a free strategy call. Nothing in these terms limits liability that cannot legally be limited.",
      ],
    },
    {
      heading: "Governing law",
      body: [
        "These terms are governed by the laws of Ghana. This does not take away any protection you have under mandatory laws where you live.",
      ],
    },
    {
      heading: "Changes to these terms",
      body: [
        "We may update these terms. The version posted here, with the date at the top, is the one that applies.",
      ],
    },
  ],
};
