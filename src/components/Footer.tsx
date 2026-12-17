import Link from "next/link";
import Icon from "./Icon";
import Logo from "./Logo";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="relative mb-5 pb-3 font-head text-[0.82rem] tracking-[0.14em] text-white uppercase after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-7 after:bg-orange after:content-['']">
      {children}
    </h4>
  );
}

export default function Footer() {
  const socials = [
    { href: site.linkedin, label: "LinkedIn", icon: "linkedin" as const },
    { href: site.facebook, label: "Facebook", icon: "facebook" as const },
    { href: site.instagram, label: "Instagram", icon: "instagram" as const },
    { href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp", icon: "whatsapp" as const },
  ];

  return (
    <footer className="bg-navy pt-14 text-[0.93rem] text-[#99A1C0] md:pt-20">
      <div className="wrap">
        <div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="my-5 max-w-[38ch]">
              End-to-end logistics and supply chain solutions: procurement, freight,
              warehousing, distribution and returns, delivered by one accountable partner.
              A more considered approach to every link in the supply chain.
            </p>
            <a
              href={site.brochure}
              download
              className="font-head mb-5 inline-flex items-center gap-2.5 border-l-2 border-orange bg-white/6 px-4.5 py-2.5 text-[0.78rem] font-bold tracking-[0.08em] text-[#C9CEE2] uppercase transition-colors hover:bg-orange hover:text-white"
            >
              <Icon name="package" className="h-4 w-4" />
              Download company profile
            </a>
            <div className="flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="grid h-9.5 w-9.5 place-items-center border border-white/10 bg-white/5 text-[#C9CEE2] transition-colors hover:border-orange hover:bg-orange hover:text-white"
                >
                  <Icon name={s.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <ColumnHeading>Services</ColumnHeading>
            <ul className="space-y-2.5">
              {services.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-orange">
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="hover:text-orange">
                  All services &rarr;
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <ColumnHeading>Industries</ColumnHeading>
            <ul className="space-y-2.5">
              {industries.slice(0, 7).map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`} className="hover:text-orange">
                    {i.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/industries" className="hover:text-orange">
                  All industries &rarr;
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <ColumnHeading>Reach us</ColumnHeading>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-3">
                <Icon name="pin" className="mt-1 h-4 w-4 shrink-0 text-orange" />
                <span>
                  {site.addressLine}
                  <br />
                  {site.addressCity}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="phone" className="mt-1 h-4 w-4 shrink-0 text-orange" />
                <a href={`tel:${site.phoneHref}`} className="hover:text-orange">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="mail" className="mt-1 h-4 w-4 shrink-0 text-orange" />
                <a href={`mailto:${site.email}`} className="hover:text-orange">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="clock" className="mt-1 h-4 w-4 shrink-0 text-orange" />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-4 border-t border-white/10 py-5 text-[0.86rem]">
          <span>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span className="flex flex-wrap gap-5">
            <Link href="/about" className="hover:text-orange">About</Link>
            <Link href="/contact" className="hover:text-orange">Contact</Link>
            <Link href="/tracking" className="hover:text-orange">Track</Link>
            <Link href="/careers" className="hover:text-orange">Careers</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
