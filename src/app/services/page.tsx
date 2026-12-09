import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import { ServiceCard } from "@/components/Cards";
import { CtaBand, PageHero, Section, SectionHead, Steps, Visual } from "@/components/ui";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { process, site } from "@/content/site";
import { services } from "@/content/services";

const crumbs = [{ label: "Home", href: "/" }, { label: "Services", href: "/services" }];

export const metadata: Metadata = {
  title: "Logistics Services — Freight, Warehousing, Cold Chain & More",
  description:
    `Explore ${site.name}'s ten logistics services: freight forwarding, warehousing, ` +
    `transportation & distribution, cold chain, courier & express, reverse logistics, ` +
    `procurement, vendor management, lubricant logistics and ATM movement.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Logistics services",
            itemListElement: services.map((s, n) => ({
              "@type": "ListItem",
              position: n + 1,
              name: s.title,
              url: `${site.baseUrl}/services/${s.slug}`,
            })),
          },
        ]}
      />

      <PageHero
        title="Our Services"
        sub="Ten logistics and supply chain services — freight forwarding, warehousing, transportation, cold chain, courier, reverse logistics, procurement, vendor management, lubricant logistics and ATM movement."
        crumbs={crumbs}
      />

      <Section>
        <SectionHead
          center
          eyebrow="Complete service range"
          title="Everything your supply chain needs, under one accountability"
          text="Each service stands on its own. Together they remove the handoffs where most supply chains quietly lose time and money."
        />
        <div className="grid gap-6.5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, n) => (
            <ServiceCard key={s.slug} service={s} delay={(n % 3) * 70} />
          ))}
        </div>
      </Section>

      <Section tone="ivory">
        <SectionHead eyebrow="How an engagement runs" title="Understand, design, execute, improve" />
        <Steps items={process} />
      </Section>

      <Section tone="navy">
        <div className="grid items-center gap-8 lg:grid-cols-2 md:gap-16">
          <div>
            <span className="eyebrow">Take one, or take the chain</span>
            <h2 className="text-white">Most clients start with one service and consolidate from there</h2>
            <p>
              There is no requirement to hand over everything on day one. A common path is to start
              with the leg that hurts most — usually warehousing or distribution — prove the service
              against agreed KPIs for a quarter, then bring adjacent services across once the gain
              is visible.
            </p>
            <p>
              What changes when you consolidate is not the rate card. It is that decisions start
              carrying their full cost, and exceptions stop being argued between vendors.
            </p>
            <div className="mt-6 flex flex-wrap gap-3.5">
              <Link href="/contact" className="btn btn-primary">
                Discuss your requirement <Icon name="arrowRight" />
              </Link>
              <Link href="/industries" className="btn btn-ghost">
                Industries we serve
              </Link>
            </div>
          </div>
          <Visual kind="route" note="Procurement to delivery" badge={["1", "Coordinator per account"]} />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
