"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import { site } from "@/content/site";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="no-print fixed right-4.5 bottom-4.5 z-40 grid gap-2.5">
      <a
        href={`https://wa.me/${site.whatsapp}`}
        aria-label="Chat on WhatsApp"
        rel="noopener noreferrer"
        target="_blank"
        className="grid h-12.5 w-12.5 place-items-center rounded-full bg-[#25D366] text-white shadow-card transition-transform hover:-translate-y-0.5"
      >
        <Icon name="whatsapp" className="h-6 w-6" />
      </a>
      <a
        href={`tel:${site.phoneHref}`}
        aria-label="Call us"
        className="grid h-12.5 w-12.5 place-items-center rounded-full bg-orange text-white shadow-card transition-transform hover:-translate-y-0.5"
      >
        <Icon name="phone" className="h-6 w-6" />
      </a>
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`grid h-11 w-11 place-items-center rounded-xl border border-line bg-white text-navy transition-all ${
          showTop ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <Icon name="arrowUp" className="h-5 w-5" />
      </button>
    </div>
  );
}
