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
  title: "Industries We Serve: BFSI, Pharma, FMCG, Manufacturing & More",
  description:
    `${site.name} provides industry-specific logistics for BFSI, pharmaceuticals & healthcare, ` +
    `alcobev, FMCG, oil & gas, e-commerce & retail, automotive, manufacturing & industrial, ` +
    `electronics & technology and agriculture across India.`,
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
        sub="BFSI, pharmaceuticals, alcobev, FMCG, oil & gas, e-commerce, automotive, manufacturing, electronics and agriculture, each with a logistics plan built around how that sector actually fails."
        crumbs={crumbs}
      />

      <Section>
        <SectionHead
          center
          eyebrow="The bigger picture"
          tone="orange"
          title={
            <>
              Different industries.
              <br />
              Different demands.
              <br />
              One connected approach.
            </>
          }
          text="No two supply chains work alike. Every industry has its own pace, priorities and logistical complexities, and a generic plan works only until the first exception. We shape the solution around the nature of the business and the cargo it moves."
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
            <h2 className="display display-rule text-white">The difference shows up on the bad days</h2>
            <p className="mt-6">
              Any carrier can move a pallet from A to B when nothing goes wrong. Sector knowledge is
              what tells you that an alcobev consignment needs its permits verified before dispatch
              rather than at the check post, that a pharma reefer must be pre-cooled before loading,
              or that an ATM move fails on lift dimensions nobody measured.
            </p>
            <p>
              These are not exotic insights. They are simply the things you learn by running the
              category, and the things a generic provider discovers at your expense.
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
          <Visual kind="stack" note="Sector-specific planning" badge={["10+", "Industries served"]} />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
