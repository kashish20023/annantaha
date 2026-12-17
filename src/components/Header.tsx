"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import Logo from "./Logo";
import { services } from "@/content/services";
import { industries } from "@/content/industries";

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
  wide?: boolean;
};

const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    wide: true,
    children: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  },
  {
    label: "Industries",
    href: "/industries",
    children: industries.map((i) => ({ label: i.title, href: `/industries/${i.slug}` })),
  },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [stuck, setStuck] = useState(false);

  // Close the mobile menu on navigation.
  useEffect(() => {
    setOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-line bg-white/96 backdrop-blur-md backdrop-saturate-150 transition-shadow ${
        stuck ? "shadow-soft" : ""
      }`}
    >
      <div className="wrap flex h-21 items-center justify-between gap-5">
        <Logo />

        <nav aria-label="Primary">
          <ul
            id="primary-menu"
            className={`flex items-center gap-1 max-lg:fixed max-lg:inset-x-0 max-lg:top-21 max-lg:max-h-[calc(100vh-5.25rem)] max-lg:flex-col max-lg:items-stretch max-lg:gap-0 max-lg:overflow-y-auto max-lg:border-b max-lg:border-line max-lg:bg-white max-lg:px-5 max-lg:pt-3 max-lg:pb-6 max-lg:shadow-lift max-lg:transition-all ${
              open
                ? "max-lg:visible max-lg:translate-y-0 max-lg:opacity-100"
                : "max-lg:invisible max-lg:-translate-y-[110%] max-lg:opacity-0"
            }`}
          >
            {nav.map((item) => (
              <li key={item.href} className="group relative max-lg:m-0">
                {item.children ? (
                  <>
                    <Link
                      href={item.href}
                      onClick={(e) => {
                        // On narrow screens the first tap opens the submenu.
                        if (window.matchMedia("(max-width: 1023px)").matches) {
                          e.preventDefault();
                          setOpenGroup((g) => (g === item.label ? null : item.label));
                        }
                      }}
                      className={`font-head flex items-center gap-1.5 border-b-2 px-3.5 py-2.5 text-[0.94rem] font-semibold transition-colors max-lg:justify-between max-lg:border-b max-lg:border-line max-lg:px-2.5 max-lg:py-3.5 ${
                        isActive(item.href)
                          ? "border-orange text-orange max-lg:border-line"
                          : "border-transparent text-navy hover:border-orange hover:text-orange max-lg:border-line"
                      }`}
                    >
                      {item.label}
                      <Icon
                        name="chevronDown"
                        className="h-3 w-3 transition-transform lg:group-hover:rotate-180"
                      />
                    </Link>
                    <ul
                      className={`rounded-brand border border-line bg-white p-2.5 lg:invisible lg:absolute lg:top-[calc(100%+10px)] lg:left-0 lg:translate-y-2 lg:opacity-0 lg:shadow-lift lg:transition-all lg:group-hover:visible lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:focus-within:visible lg:focus-within:translate-y-0 lg:focus-within:opacity-100 ${
                        item.wide ? "lg:w-[540px] lg:columns-2 lg:gap-2" : "lg:w-[280px]"
                      } ${
                        openGroup === item.label ? "max-lg:block" : "max-lg:hidden"
                      } max-lg:rounded-none max-lg:border-0 max-lg:border-b max-lg:border-line max-lg:py-1 max-lg:pr-0 max-lg:pl-3.5 max-lg:shadow-none`}
                    >
                      {item.children.map((c) => (
                        <li key={c.href} className="break-inside-avoid">
                          <Link
                            href={c.href}
                            className="block rounded-lg px-3 py-2 text-[0.9rem] font-medium text-navy transition-colors hover:bg-surface-alt hover:text-orange"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                      <li className="break-inside-avoid">
                        <Link
                          href={item.href}
                          className="block rounded-lg px-3 py-2 text-[0.9rem] font-semibold text-orange hover:bg-surface-alt"
                        >
                          View all {item.label.toLowerCase()} &rarr;
                        </Link>
                      </li>
                    </ul>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`font-head flex items-center border-b-2 px-3.5 py-2.5 text-[0.94rem] font-semibold transition-colors max-lg:border-b max-lg:border-line max-lg:px-2.5 max-lg:py-3.5 ${
                      isActive(item.href)
                        ? "border-orange text-orange max-lg:border-line"
                        : "border-transparent text-navy hover:border-orange hover:text-orange max-lg:border-line"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link href="/contact" className="btn btn-primary max-lg:hidden">
            Get a Quote <Icon name="arrowRight" />
          </Link>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="primary-menu"
            onClick={() => setOpen((v) => !v)}
            className="hidden h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-[10px] border border-line bg-white max-lg:flex"
          >
            <span
              className={`block h-0.5 w-5 bg-navy transition-transform duration-200 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-navy transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-navy transition-transform duration-200 ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
