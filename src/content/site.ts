/**
 * Company details, sourced from the Annantha brand deck.
 * Change anything here and it updates across every page.
 */
export const site = {
  name: "Annantha",
  legalName: "Annantha Logistics",
  tagline: "Excellence in Every Delivery",
  domain: "www.annantha.com",
  baseUrl: "https://www.annantha.com",

  phone: "+91 7255 782 940",
  phoneHref: "+917255782940",
  phoneAlt: "+91 7885 772 940",
  whatsapp: "917255782940",
  email: "info@annantha.com",

  addressLine: "L-25 Radha Vihar, New Sanganer Road",
  addressCity: "Jaipur, Rajasthan – 302019",
  locality: "Jaipur",
  region: "Rajasthan",
  postalCode: "302019",
  country: "IN",

  founder: "Vijay Kumar",
  founderRole: "Founder",
  hours: "24/7 operations · Office: Mon–Sat, 9:30 AM – 7:00 PM",

  linkedin: "https://www.linkedin.com/company/annantha",
  facebook: "https://www.facebook.com/annantha",
  instagram: "https://www.instagram.com/annantha",
} as const;

export const hero = {
  h1Top: "End-to-End Logistics",
  h1Mid: "& Supply Chain",
  h1Accent: "Solutions",
  kicker: "One Partner. Complete Logistics Solutions.",
  body:
    "From procurement to delivery, we simplify your entire supply chain with " +
    "reliable, efficient and customised logistics solutions — built around " +
    "how your business actually runs.",
};

export const stats: { num: number; suffix: string; label: string }[] = [
  { num: 10, suffix: "+", label: "Logistics services under one roof" },
  { num: 8, suffix: "+", label: "Industries served across India" },
  { num: 24, suffix: "/7", label: "Control tower & support" },
  { num: 99, suffix: "%", label: "On-time delivery commitment" },
];

/** The six "Why choose Annantha" points from the brand flyer. */
export const why: [string, string][] = [
  [
    "End-to-End Supply Chain Management",
    "Procurement, storage, movement and returns handled by one accountable partner — no gaps between vendors, no finger-pointing.",
  ],
  [
    "Customised Logistics Solutions",
    "Networks, routes and SLAs designed around your product, your seasonality and your customers — not forced into a standard template.",
  ],
  [
    "Reliable & Secure Cargo Handling",
    "Trained crews, correct packaging, sealed movement and full insurance cover for sensitive, high-value and regulated cargo.",
  ],
  [
    "Efficient Transportation & Distribution",
    "Optimised routing, multi-modal choices and consolidation that cut both transit time and freight spend.",
  ],
  [
    "Streamlined Operations",
    "One point of contact, one reporting format and one invoice across every service you use.",
  ],
  [
    "Commitment to Timely Deliveries",
    "Proactive milestone tracking and exception alerts, so a delay is flagged before it becomes your problem.",
  ],
];

export const process: [string, string][] = [
  ["Understand", "We map your current flow — volumes, lanes, pain points and cost per shipment — before proposing anything."],
  ["Design", "A written solution: mode mix, network, handling plan, SLAs and a transparent rate card."],
  ["Execute", "Dedicated coordinators mobilise vehicles, space and manpower, with a documented handover."],
  ["Improve", "Monthly performance reviews against agreed KPIs, with cost and service actions for the next quarter."],
];

export const trust: string[] = [
  "GST-registered & fully compliant",
  "Insured cargo movement",
  "Trained & verified handling crews",
  "Pan-India partner network",
  "Documented SOPs per account",
  "Transparent, single-invoice billing",
];
