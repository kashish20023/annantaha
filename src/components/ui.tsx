import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { site } from "@/content/site";

/* ------------------------------------------------------------------ Section */
export function Section({
  children,
  tone = "default",
  tight = false,
  className = "",
}: {
  children: ReactNode;
  tone?: "default" | "alt" | "tint" | "navy";
  tight?: boolean;
  className?: string;
}) {
  const tones = {
    default: "bg-white",
    alt: "bg-surface-alt",
    tint: "bg-tint",
    navy: "on-navy dusk text-[#AEB4D0]",
  };
  return (
    <section
      className={`${tones[tone]} ${
        tight ? "py-10 md:py-18" : "py-14 md:py-26"
      } ${className}`}
    >
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  text,
  center = false,
  onNavy = false,
  tone = "navy",
}: {
  eyebrow: string;
  /** A ReactNode so brochure headlines can keep their own line breaks. */
  title: ReactNode;
  text?: string;
  center?: boolean;
  onNavy?: boolean;
  /** The brochure sets major headings in navy and sub-headings in orange. */
  tone?: "navy" | "orange";
}) {
  const colour = tone === "orange" ? "text-orange" : onNavy ? "text-white" : "text-ink";
  return (
    <div className={`mb-9 max-w-[760px] md:mb-13 ${center ? "mx-auto text-center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className={`display display-rule ${center ? "mx-auto" : ""} ${colour}`}>{title}</h2>
      {text ? <p className="mt-6 mb-0 text-[1.05rem]">{text}</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------ ChevronMotif
   The brochure's signature ">" mark, used as a quiet background element.
   Position and size come from the caller via className. */
export function ChevronMotif({
  className = "",
  tone = "orange",
  flip = false,
}: {
  className?: string;
  tone?: "orange" | "light";
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={`chevron-motif pointer-events-none absolute ${
        tone === "light" ? "chevron-motif-light" : ""
      } ${flip ? "chevron-motif-flip" : ""} ${className}`}
    />
  );
}

/* ----------------------------------------------------------------- PageHero */
export function PageHero({
  title,
  sub,
  crumbs,
  meta,
}: {
  title: string;
  sub: string;
  crumbs: { label: string; href?: string }[];
  meta?: ReactNode;
}) {
  return (
    <section className="dusk cut-br relative overflow-hidden text-[#AEB4D0]">
      <ChevronMotif className="top-0 -right-28 h-full w-80 max-md:hidden" />
      <div className="wrap relative z-2 py-12 md:py-22">
        <nav aria-label="Breadcrumb" className="mb-4.5 flex flex-wrap gap-2.5 text-[0.84rem] text-[#8F97B8]">
          {crumbs.map((c, n) => (
            <span key={c.label} className="flex gap-2.5">
              {c.href && n < crumbs.length - 1 ? (
                <Link href={c.href} className="text-amber hover:text-white">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-white">
                  {c.label}
                </span>
              )}
              {n < crumbs.length - 1 ? <span>/</span> : null}
            </span>
          ))}
        </nav>
        <h1 className="display display-rule text-white">{title}</h1>
        <p className="mt-6 mb-0 max-w-[62ch] text-[1.06rem]">{sub}</p>
        {meta}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- Visual
   Brand-coloured artwork standing in for photography. Replace these blocks
   with real images of your fleet, warehouse and team when you have them. */
const scenes = {
  network: (
    <svg viewBox="0 0 420 280" role="img" aria-label="Connected supply chain network" className="relative z-1 w-full max-w-[420px]">
      <g fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="2" strokeDasharray="6 7">
        <path d="M70 90 L200 60 L340 110" />
        <path d="M70 90 L140 200 L300 215" />
        <path d="M200 60 L210 150 L300 215" />
        <path d="M140 200 L210 150 L340 110" />
      </g>
      <circle cx="70" cy="90" r="24" fill="#E85308" />
      <circle cx="200" cy="60" r="19" fill="#F7A42E" />
      <circle cx="340" cy="110" r="22" fill="#FFFFFF" opacity=".92" />
      <circle cx="140" cy="200" r="19" fill="#F7A42E" opacity=".85" />
      <circle cx="210" cy="150" r="26" fill="#E85308" opacity=".9" />
      <circle cx="300" cy="215" r="20" fill="#FFFFFF" opacity=".8" />
      <g fill="none" stroke="#0B0F34" strokeWidth="2" strokeLinecap="round">
        <path d="M62 92h16M62 86h11" />
        <path d="M202 152h16M202 146h11" />
      </g>
    </svg>
  ),
  route: (
    <svg viewBox="0 0 420 280" role="img" aria-label="Route from origin to destination" className="relative z-1 w-full max-w-[420px]">
      <path d="M40 220 C 130 220 110 90 200 90 S 300 190 390 60" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="3" strokeDasharray="9 9" />
      <circle cx="40" cy="220" r="14" fill="#F7A42E" />
      <circle cx="200" cy="90" r="17" fill="#E85308" />
      <circle cx="390" cy="60" r="14" fill="#FFFFFF" />
      <g fill="rgba(255,255,255,.14)">
        <rect x="248" y="140" width="112" height="60" rx="8" />
        <rect x="60" y="120" width="86" height="48" rx="8" />
      </g>
      <g fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity=".75">
        <path d="M272 176h64" />
        <path d="M272 164h40" />
        <path d="M78 148h50" />
        <path d="M78 138h30" />
      </g>
    </svg>
  ),
  stack: (
    <svg viewBox="0 0 420 280" role="img" aria-label="Warehouse stock positions" className="relative z-1 w-full max-w-[420px]">
      <g fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.3)" strokeWidth="2">
        <rect x="54" y="168" width="92" height="64" rx="6" />
        <rect x="164" y="128" width="92" height="104" rx="6" />
        <rect x="274" y="92" width="92" height="140" rx="6" />
      </g>
      <g fill="#E85308">
        <rect x="54" y="152" width="92" height="14" rx="4" />
        <rect x="164" y="112" width="92" height="14" rx="4" opacity=".85" />
        <rect x="274" y="76" width="92" height="14" rx="4" opacity=".7" />
      </g>
      <g fill="#F7A42E" opacity=".8">
        <rect x="70" y="186" width="26" height="26" rx="3" />
        <rect x="180" y="146" width="26" height="26" rx="3" />
        <rect x="290" y="110" width="26" height="26" rx="3" />
      </g>
      <path d="M40 240h340" stroke="rgba(255,255,255,.35)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  ),
};

export function Visual({
  kind = "network",
  note,
  badge,
}: {
  kind?: keyof typeof scenes;
  note?: string;
  badge?: [string, string];
}) {
  return (
    <div className="dusk cut-tl relative grid min-h-[300px] place-items-center overflow-hidden p-8 md:min-h-[380px]">
      <ChevronMotif className="top-0 -right-14 h-full w-44 opacity-95" />
      {scenes[kind]}
      {note ? (
        <span className="font-head absolute bottom-5.5 left-5.5 z-2 border-l-2 border-orange bg-white/10 px-3 py-1.5 text-[0.72rem] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-sm">
          {note}
        </span>
      ) : null}
      {badge ? (
        <div className="shadow-lift absolute right-0 bottom-7 z-3 min-w-40 border-l-4 border-orange bg-white px-5.5 py-4.5 md:-right-3.5">
          <div className="font-head text-[1.9rem] leading-none font-extrabold text-navy">{badge[0]}</div>
          <div className="mt-1.5 text-[0.8rem] text-muted">{badge[1]}</div>
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ CtaBand */
export function CtaBand({
  title = "Let's map your supply chain.",
  text = "Tell us what you move and where it hurts. We will come back with a written solution: modes, network, SLAs and a transparent rate card.",
  primary = { label: "Request a quote", href: "/contact" },
}: {
  title?: string;
  text?: string;
  primary?: { label: string; href: string };
}) {
  return (
    <section className="cut-tl relative overflow-hidden bg-orange text-white">
      <ChevronMotif tone="light" className="top-0 -right-16 h-full w-60 opacity-30 max-md:hidden" />
      <ChevronMotif tone="light" flip className="top-0 -left-20 h-full w-48 opacity-18 max-lg:hidden" />
      <div className="wrap relative z-2 flex flex-wrap items-center justify-between gap-8 py-10 max-sm:flex-col max-sm:items-start md:py-16">
        <div>
          <h2 className="display mb-3 text-white">{title}</h2>
          <p className="m-0 max-w-[56ch] text-white/92">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3.5">
          <Link href={primary.href} className="btn btn-navy">
            {primary.label} <Icon name="arrowRight" />
          </Link>
          <a href={`tel:${site.phoneHref}`} className="btn btn-ghost border-white/75">
            <Icon name="phone" /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- Steps */
export function Steps({ items }: { items: [string, string][] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([title, text], n) => (
        <Reveal key={title} delay={n * 70} className="step-connector relative pt-3.5">
          <span className="font-head mb-2.5 block text-[2.6rem] leading-none font-extrabold text-orange opacity-30">
            {String(n + 1).padStart(2, "0")}
          </span>
          <h3 className="display mb-2.5 text-[1.05rem]">{title}</h3>
          <p className="m-0 text-[0.92rem]">{text}</p>
        </Reveal>
      ))}
    </div>
  );
}

/* --------------------------------------------------------------- CheckGrid */
export function CheckGrid({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`m-0 grid list-none gap-3.5 p-0 sm:grid-cols-2 ${className}`}>
      {items.map((c) => (
        <li key={c} className="flex items-start gap-3 border-l-2 border-line bg-surface-alt px-4 py-3.5 text-[0.94rem]">
          <Icon name="check" className="mt-1 h-4.5 w-4.5 shrink-0 text-orange" />
          <span>{c}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------- FeatureList */
export function FeatureList({ items, onNavy = false }: { items: [string, string][]; onNavy?: boolean }) {
  return (
    <ul className="m-0 grid list-none gap-4 p-0">
      {items.map(([title, text]) => (
        <li key={title} className="flex gap-3.5">
          <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center bg-orange text-white">
            <Icon name="check" className="h-3.5 w-3.5" />
          </span>
          <span>
            <strong className={`font-head mb-1 block text-[0.97rem] font-bold tracking-[0.01em] uppercase ${onNavy ? "text-white" : "text-ink"}`}>
              {title}
            </strong>
            <span className="text-[0.93rem]">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/* --------------------------------------------------------------- SpecTable */
export function SpecTable({ rows }: { rows: [string, string][] }) {
  return (
    <table className="mb-6 w-full border-collapse text-[0.94rem]">
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k}>
            <th className="font-head w-[38%] border-b border-line bg-surface-alt px-4 py-3 text-left font-semibold text-ink">
              {k}
            </th>
            <td className="border-b border-line px-4 py-3 text-left">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
