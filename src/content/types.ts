export type IconName =
  | "plane" | "warehouse" | "truck" | "snowflake" | "package" | "refresh"
  | "cart" | "users" | "droplet" | "atm" | "bank" | "pill" | "bottle"
  | "box" | "flame" | "gear" | "leaf" | "chain" | "phone" | "mail"
  | "factory" | "chip" | "crane"
  | "pin" | "clock" | "check" | "arrowRight" | "arrowUp" | "chevronDown"
  | "shield" | "globe" | "target" | "layers" | "route" | "headset"
  | "award" | "search" | "briefcase" | "whatsapp" | "linkedin"
  | "facebook" | "instagram";

export interface Service {
  slug: string;
  title: string;
  icon: IconName;
  teaser: string;
  heroSub: string;
  intro: string[];
  capabilities: string[];
  sections: { heading: string; paras: string[] }[];
  specs: [string, string][];
  faqs: [string, string][];
  industries: string[];
}

export interface Industry {
  slug: string;
  title: string;
  fullTitle: string;
  icon: IconName;
  teaser: string;
  heroSub: string;
  intro: string[];
  challenges: string[];
  how: [string, string][];
  services: string[];
}

export interface Post {
  slug: string;
  title: string;
  tag: string;
  date: string;
  dateLabel: string;
  read: string;
  icon: IconName;
  excerpt: string;
  toc: [string, string][];
  /** Trusted, hand-authored HTML, rendered with dangerouslySetInnerHTML. */
  body: string;
}
