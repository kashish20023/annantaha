import Link from "next/link";
import Icon from "./Icon";
import { site } from "@/content/site";
import { services } from "@/content/services";

function Card({ children, cta = false }: { children: React.ReactNode; cta?: boolean }) {
  return (
    <div
      className={`rounded-brand border p-6 ${
        cta ? "border-navy bg-navy text-[#B6BCD4]" : "border-line bg-white"
      }`}
    >
      {children}
    </div>
  );
}

function LinkList({ items }: { items: { label: string; href: string }[] }) {
  return (
    <ul className="m-0 list-none p-0">
      {items.map((i) => (
        <li key={i.href} className="m-0 border-b border-line last:border-b-0">
          <Link
            href={i.href}
            className="block py-2.5 text-[0.92rem] font-medium text-navy hover:text-orange"
          >
            {i.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Sidebar({
  currentService,
  extra,
}: {
  currentService?: string;
  extra?: { heading: string; items: { label: string; href: string }[] };
}) {
  const serviceLinks = services
    .filter((s) => s.slug !== currentService)
    .map((s) => ({ label: s.title, href: `/services/${s.slug}` }));

  return (
    <aside className="grid gap-5.5 self-start max-lg:grid-cols-2 max-sm:grid-cols-1 lg:sticky lg:top-28">
      {extra ? (
        <Card>
          <h4 className="mb-3.5 text-base">{extra.heading}</h4>
          <LinkList items={extra.items} />
        </Card>
      ) : null}

      <Card cta>
        <h4 className="mb-3.5 text-base text-white">Need this costed?</h4>
        <p className="text-[0.92rem]">
          Send us your lanes, volumes and delivery windows. You get a written solution with a
          transparent rate card — not a phone estimate.
        </p>
        <Link href="/contact" className="btn btn-primary">
          Request a quote <Icon name="arrowRight" />
        </Link>
      </Card>

      <Card>
        <h4 className="mb-3.5 text-base">Our services</h4>
        <LinkList items={serviceLinks} />
      </Card>

      <Card>
        <h4 className="mb-3.5 text-base">Talk to us</h4>
        <ul className="m-0 list-none p-0">
          <li className="m-0 border-b border-line">
            <a href={`tel:${site.phoneHref}`} className="block py-2.5 text-[0.92rem] font-medium text-navy hover:text-orange">
              {site.phone}
            </a>
          </li>
          <li className="m-0 border-b border-line">
            <a href={`mailto:${site.email}`} className="block py-2.5 text-[0.92rem] font-medium text-navy hover:text-orange">
              {site.email}
            </a>
          </li>
          <li className="m-0">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              rel="noopener noreferrer"
              target="_blank"
              className="block py-2.5 text-[0.92rem] font-medium text-navy hover:text-orange"
            >
              WhatsApp us
            </a>
          </li>
        </ul>
      </Card>
    </aside>
  );
}
