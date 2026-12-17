import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { ServiceCard } from "@/components/Cards";
import { CtaBand, PageHero, Section, SectionHead, Steps, Visual } from "@/components/ui";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { extendedCapabilities, process, site } from "@/content/site";
import { services } from "@/content/services";

const crumbs = [{ label: "Home", href: "/" }, { label: "Services", href: "/services" }];

export const metadata: Metadata = {
  title: "Logistics Services: Freight, Warehousing, Cold Chain & More",
  description:
    `Explore ${site.name}'s eleven logistics services: freight forwarding, warehousing, ` +
    `transportation & distribution, cold chain, specialised cargo handling, courier & express, ` +
    `reverse logistics, procurement, vendor management, lubricant logistics and ATM movement.`,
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
        sub="Eleven logistics and supply chain services: freight forwarding, warehousing, transportation, cold chain, specialised cargo handling, courier, reverse logistics, procurement, vendor management, lubricant logistics and ATM movement."
        crumbs={crumbs}
      />

      <Section>
        <SectionHead
          center
          eyebrow="The brand & its capabilities"
          tone="orange"
          title="Logistics is more than getting from A to B"
          text="It is about what happens before the journey begins, what happens along the way and what becomes possible when everything comes together. Each service stands on its own; together they remove the handoffs where most supply chains quietly lose time and money."
        />
        <div className="grid gap-6.5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, n) => (
            <ServiceCard key={s.slug} service={s} delay={(n % 3) * 70} />
          ))}
        </div>
      </Section>

      <Section tone="alt">
        <SectionHead
          eyebrow="Beyond the movement"
          tone="orange"
          title="Our extended capabilities can include"
          text="The journey does not end with transportation. It extends into the decisions, coordination and processes that keep a supply chain functioning. These sit around the services above, and are scoped per account rather than sold as a package."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {extendedCapabilities.map((c, n) => {
            const inner = (
              <>
                <div className="mb-4 grid h-11 w-11 place-items-center bg-navy text-white">
                  <Icon name={c.icon} className="h-5.5 w-5.5" />
                </div>
                <h3 className="display mb-2 text-[0.98rem]">{c.title}</h3>
                <p className="mb-0 text-[0.92rem]">{c.text}</p>
                {c.href ? (
                  <span className="font-head mt-3.5 inline-flex items-center gap-2 text-[0.78rem] font-bold tracking-[0.08em] text-navy uppercase group-hover:text-orange">
                    See the service <Icon name="arrowRight" className="h-4 w-4" />
                  </span>
                ) : null}
              </>
            );
            return (
              <Reveal
                key={c.title}
                delay={(n % 3) * 70}
                className="rounded-brand group h-full border border-line bg-white transition-colors hover:border-orange"
              >
                {c.href ? (
                  <Link href={c.href} className="block h-full px-6 py-6.5">
                    {inner}
                  </Link>
                ) : (
                  <div className="h-full px-6 py-6.5">{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section tone="tint">
        <SectionHead eyebrow="How an engagement runs" title="Plan, connect, move, deliver" />
        <Steps items={process} />
      </Section>

      <Section tone="navy">
        <div className="grid items-center gap-8 lg:grid-cols-2 md:gap-16">
          <div>
            <span className="eyebrow">How clients start</span>
            <h2 className="display display-rule text-white">Take one, or take the chain</h2>
            <p className="mt-6">
              There is no requirement to hand over everything on day one. A common path is to start
              with the leg that hurts most, usually warehousing or distribution, prove the service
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
