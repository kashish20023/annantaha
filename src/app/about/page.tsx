import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import {
  CtaBand,
  FeatureList,
  PageHero,
  Section,
  SectionHead,
  Steps,
  Visual,
} from "@/components/ui";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { process, site, why } from "@/content/site";

const crumbs = [{ label: "Home", href: "/" }, { label: "About", href: "/about" }];

export const metadata: Metadata = {
  title: "About — End-to-End Logistics Company in Jaipur, India",
  description:
    `${site.name} is an end-to-end logistics and supply chain company based in Jaipur, ` +
    `serving BFSI, pharma, FMCG, alcobev, oil & gas, e-commerce, automotive and agriculture ` +
    `across India.`,
  alternates: { canonical: "/about" },
};

const values: [string, string, "target" | "award" | "shield"][] = [
  [
    "Our mission",
    "To simplify our clients' supply chains by taking end-to-end responsibility — so their teams can spend their attention on their business rather than on coordinating ours.",
    "target",
  ],
  [
    "Our promise",
    "Excellence in every delivery. Not a slogan on a truck — a commitment that every consignment is handled, documented and delivered the way we said it would be.",
    "award",
  ],
  [
    "How we behave",
    "We tell you early when something is going wrong, we quote on landed cost rather than headline rates, and we recommend the mode that suits you rather than the one that suits us.",
    "shield",
  ],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <PageHero
        title={`About ${site.name}`}
        sub="A logistics company built to take responsibility for the whole supply chain — procurement to delivery, and everything that comes back."
        crumbs={crumbs}
      />

      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr] md:gap-16">
          <div>
            <span className="eyebrow">Our story</span>
            <h2>Founded to close the gaps nobody owns</h2>
            <p className="text-[1.1rem]">
              {site.name} was started by {site.founder} after years of watching the same pattern
              repeat: competent vendors, each doing their part correctly, and a supply chain that
              still lost time and money in the handoffs between them.
            </p>
            <p>
              The response was to stop selling individual services and start taking responsibility
              for the whole flow — procurement through delivery, and the reverse journey when goods
              come back. One accountable partner, with the authority to make trade-offs across the
              chain rather than optimising one leg at the expense of another.
            </p>
            <p>
              From our base in Jaipur we work across India&apos;s major corridors, serving regulated
              and sensitive categories — pharmaceuticals, alcobev, banking assets, lubricants —
              alongside high-velocity FMCG and e-commerce distribution.
            </p>
          </div>
          <Visual kind="stack" note="Jaipur, Rajasthan" badge={["8+", "Industries served"]} />
        </div>
      </Section>

      <Section tone="alt">
        <div className="grid gap-6.5 md:grid-cols-3">
          {values.map(([title, text, icon], n) => (
            <Reveal
              key={title}
              delay={n * 70}
              className="rounded-brand border border-line bg-white px-6.5 py-7.5"
            >
              <div className="mb-5 grid h-14 w-14 place-items-center rounded-[14px] bg-orange-100 text-orange">
                <Icon name={icon} className="h-6.5 w-6.5" />
              </div>
              <h3 className="mb-2.5 text-[1.18rem]">{title}</h3>
              <p className="mb-0 text-[0.95rem]">{text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="navy">
        <div className="grid items-center gap-8 lg:grid-cols-2 md:gap-16">
          <div>
            <span className="eyebrow">What we commit to</span>
            <h2 className="text-white">Six commitments, measured rather than asserted</h2>
            <FeatureList items={why} onNavy />
          </div>
          <Visual kind="network" note="One accountable partner" />
        </div>
      </Section>

      <Section tone="ivory">
        <SectionHead eyebrow="How we work" title="From first conversation to quarterly review" />
        <Steps items={process} />
      </Section>

      <Section>
        <SectionHead center eyebrow="Leadership" title="Who you will be dealing with" />
        <div className="grid gap-6.5 md:grid-cols-3">
          <Reveal className="rounded-brand border border-line bg-white px-6.5 py-7.5">
            <div className="mb-5 grid h-14 w-14 place-items-center rounded-[14px] bg-orange-100 text-orange">
              <Icon name="briefcase" className="h-6.5 w-6.5" />
            </div>
            <h3 className="mb-1.5 text-[1.18rem]">{site.founder}</h3>
            <p className="mb-2.5 font-semibold text-orange">{site.founderRole}</p>
            <p className="text-[0.95rem]">
              Leads the business and stays close to operations. For accounts of any size, escalation
              reaches the founder rather than stopping at a service desk.
            </p>
            <Link
              href="/contact"
              className="font-head inline-flex items-center gap-2 text-[0.88rem] font-semibold text-navy hover:text-orange"
            >
              Get in touch <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={70} className="rounded-brand border border-line bg-white px-6.5 py-7.5">
            <div className="mb-5 grid h-14 w-14 place-items-center rounded-[14px] bg-orange-100 text-orange">
              <Icon name="headset" className="h-6.5 w-6.5" />
            </div>
            <h3 className="mb-2.5 text-[1.18rem]">Operations &amp; control tower</h3>
            <p className="mb-0 text-[0.95rem]">
              A named coordinator per account, backed by a 24/7 desk that tracks milestones and
              raises exceptions before they reach your customer.
            </p>
          </Reveal>

          <Reveal delay={140} className="rounded-brand border border-line bg-white px-6.5 py-7.5">
            <div className="mb-5 grid h-14 w-14 place-items-center rounded-[14px] bg-orange-100 text-orange">
              <Icon name="shield" className="h-6.5 w-6.5" />
            </div>
            <h3 className="mb-2.5 text-[1.18rem]">Compliance &amp; documentation</h3>
            <p className="mb-0 text-[0.95rem]">
              Permits, customs paperwork, e-way bills, temperature records and chain-of-custody
              documents — prepared and checked before cargo moves.
            </p>
          </Reveal>
        </div>
      </Section>

      <CtaBand
        title="Want to see what this looks like for your business?"
        text="We will review your current flow and come back with a written assessment — where the cost is, what we would change and what it would save."
      />
    </>
  );
}
