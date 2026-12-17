import Link from "next/link";
import Icon from "./Icon";
import { site } from "@/content/site";

export default function TopBar() {
  return (
    <div className="border-b border-white/10 bg-navy py-2.5 text-[0.82rem] text-[#AFB6D0]">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 max-sm:justify-center">
        <div className="flex flex-wrap gap-x-5 gap-y-1 max-sm:justify-center">
          <a href={`tel:${site.phoneHref}`} className="inline-flex items-center gap-2 hover:text-white">
            <Icon name="phone" className="h-3.5 w-3.5 text-orange" />
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-white">
            <Icon name="mail" className="h-3.5 w-3.5 text-orange" />
            {site.email}
          </a>
          <span className="font-head text-[0.72rem] font-semibold tracking-[0.14em] text-amber uppercase max-sm:hidden">
            {site.tagline}
          </span>
        </div>
        <Link href="/tracking" className="inline-flex items-center gap-2 hover:text-white">
          <Icon name="search" className="h-3.5 w-3.5 text-orange" />
          Track shipment
        </Link>
      </div>
    </div>
  );
}
