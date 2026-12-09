import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import { IndustryCard } from "@/components/Cards";
import { CtaBand, PageHero, Section, SectionHead, Visual } from "@/components/ui";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/content/site";
import { industries } from "@/content/industries";

const crumbs = [{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }];

export const metadata: Metadata = {
  title: "Industries We Serve — BFSI, Pharma, FMCG, Alcobev & More",
  description:
    `${site.name} provides industry-specific logistics for BFSI, pharmaceuticals & healthcare, ` +
    `alcobev, FMCG, oil & gas, e-commerce & retail, automotive and agriculture across India.`,
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Industries served",
            itemListElement: industries.map((i, n) => ({
              "@type": "ListItem",
              position: n + 1,
              name: i.fullTitle,
              url: `${site.baseUrl}/industries/${i.slug}`,
            })),
          },
        ]}
      />

      <PageHero
        title="Industries We Serve"
        sub="BFSI, pharmaceuticals, alcobev, FMCG, oil & gas, e-commerce, automotive and agriculture — each with a logistics plan built around how that sector actually fails."
        crumbs={crumbs}
      />

      <Section>
        <SectionHead
          center
          eyebrow="Sector expertise"
          title="Eight industries, each with its own failure modes"
          text="A generic logistics plan works until the first exception. We plan for the specific ways your sector breaks — permits, temperature, custody, seasonality — before they become your problem."
        />
        <div className="grid gap-6.5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((i, n) => (
            <IndustryCard key={i.slug} industry={i} delay={(n % 4) * 70} />
          ))}
        </div>
      </Section>

      <Section tone="navy">
        <div className="grid items-center gap-8 lg:grid-cols-2 md:gap-16">
          <div>
            <span className="eyebrow">Why sector knowledge matters</span>
            <h2 className="text-white">The difference shows up on the bad days, not the good ones</h2>
            <p>
              Any carrier can move a pallet from A to B when nothing goes wrong. Sector knowledge is
              what tells you that an alcobev consignment needs its permits verified before dispatch
              rather than at the check post, that a pharma reefer must be pre-cooled before loading,
              or that an ATM move fails on lift dimensions nobody measured.
            </p>
            <p>
              These are not exotic insights. They are simply the things you learn by running the
              category — and the things a generic provider discovers at your expense.
            </p>
            <div className="mt-6 flex flex-wrap gap-3.5">
              <Link href="/contact" className="btn btn-primary">
                Discuss your sector <Icon name="arrowRight" />
              </Link>
              <Link href="/services" className="btn btn-ghost">
                See our services
              </Link>
            </div>
          </div>
          <Visual kind="stack" note="Sector-specific planning" badge={["8+", "Industries served"]} />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
