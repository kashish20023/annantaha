import Link from "next/link";
import { site } from "@/content/site";

/** The Annantha "A" mark — a peak with an inset triangle, redrawn as SVG. */
export function LogoMark({
  className = "h-9 w-9",
  innerFill = "#1E223D",
}: {
  className?: string;
  innerFill?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M50 4 L98 96 L74 96 L50 48 L26 96 L2 96 Z" fill="#F54F1B" />
      <path d="M50 62 L64 96 L36 96 Z" fill={innerFill} />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2.5"
      aria-label={`${site.name} — ${site.tagline}`}
    >
      <LogoMark innerFill={light ? "#F7F6E4" : "#1E223D"} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-head text-[1.42rem] font-bold tracking-tight ${
            light ? "text-white" : "text-navy"
          }`}
        >
          {site.name}
        </span>
        <span
          className={`mt-1 font-head text-[0.53rem] font-semibold tracking-[0.145em] uppercase ${
            light ? "text-sand" : "text-muted"
          }`}
        >
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
