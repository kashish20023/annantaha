import type { IconName } from "./types";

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
  addressCity: "Jaipur, Rajasthan 302019",
  locality: "Jaipur",
  region: "Rajasthan",
  postalCode: "302019",
  country: "IN",

  founder: "Vijay Kumar",
  founderRole: "Founder",
  hours: "24/7 operations · Office: Mon to Sat, 9:30 AM to 7:00 PM",

  /** Company profile PDF, served from /public. */
  brochure: "/annantha-company-profile.pdf",

  linkedin: "https://www.linkedin.com/company/annantha",
  facebook: "https://www.facebook.com/annantha",
  instagram: "https://www.instagram.com/annantha",
} as const;

/** Cover copy, taken from the brochure. */
export const hero = {
  h1Top: "The future moves.",
  h1Accent: "We help move it.",
  kicker: "Moving goods. Connecting possibilities.",
  body:
    "Businesses are constantly evolving. Their supply chains should be ready to " +
    "move with them. Whether it is cargo transportation, warehousing or a more " +
    "complex logistics requirement, Annantha is here to help create a more " +
    "connected way forward.",
  /** Keeps the search-visible keywords in the panel under the headline. */
  sub: "End-to-end logistics and supply chain solutions, from Jaipur across India.",
};

export const stats: { num: number; suffix: string; label: string }[] = [
  { num: 11, suffix: "+", label: "Logistics services under one roof" },
  { num: 10, suffix: "+", label: "Industries served across India" },
  { num: 24, suffix: "/7", label: "Control tower & support" },
  { num: 99, suffix: "%", label: "On-time delivery commitment" },
];

/** The six "Why choose Annantha" points from the brand flyer. */
export const why: [string, string][] = [
  [
    "End-to-End Supply Chain Management",
    "Procurement, storage, movement and returns handled by one accountable partner. No gaps between vendors, no finger-pointing.",
  ],
  [
    "Customised Logistics Solutions",
    "Networks, routes and SLAs designed around your product, your seasonality and your customers, not forced into a standard template.",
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
  ["Understand", "We map your current flow (volumes, lanes, pain points and cost per shipment) before proposing anything."],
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

/**
 * The brochure's "Beyond the movement" panel: coordination work that sits
 * around the core services rather than replacing them. Items that already
 * have a full service page link to it.
 */
export const extendedCapabilities: {
  icon: IconName;
  title: string;
  text: string;
  href?: string;
}[] = [
  {
    icon: "cart",
    title: "Procurement Support",
    text: "Sourcing, vendor negotiation and purchase coordination, so material arrives on the schedule your production or sales plan assumes.",
    href: "/services/procurement",
  },
  {
    icon: "users",
    title: "Vendor Management",
    text: "Onboarding, compliance tracking and performance measurement across your logistics vendors, with one scorecard instead of eight relationships.",
    href: "/services/vendor-management",
  },
  {
    icon: "layers",
    title: "Inventory Management",
    text: "Stock accuracy, ageing visibility, reorder triggers and FEFO or FIFO discipline, so you hold what sells and stop funding what does not.",
  },
  {
    icon: "route",
    title: "Distribution Management",
    text: "Network design, stocking-point placement and replenishment planning across regions, built around delivery windows rather than vehicle availability.",
  },
  {
    icon: "headset",
    title: "Shipment Coordination",
    text: "A named coordinator running bookings, handovers, documentation and exception calls across every leg, so chasing stops being your team's job.",
  },
  {
    icon: "atm",
    title: "Equipment & ATM Movement",
    text: "Site-surveyed movement, installation support and escorted handling for ATMs, machinery and other equipment that will not fit in a standard load.",
    href: "/services/atm-movement",
  },
];
