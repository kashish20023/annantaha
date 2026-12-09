import type { Metadata } from "next";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { CtaBand, PageHero, Section, SectionHead, Visual } from "@/components/ui";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/content/site";

const crumbs = [{ label: "Home", href: "/" }, { label: "Careers", href: "/careers" }];

export const metadata: Metadata = {
  title: "Careers — Logistics Jobs in Jaipur",
  description:
    `Join ${site.name}. Open roles in operations, warehousing, cold chain, business ` +
    `development, vendor management and accounts in Jaipur, Rajasthan.`,
  alternates: { canonical: "/careers" },
};

const roles: [string, string, string][] = [
  ["Operations Coordinator", "Jaipur", "Own a set of accounts end to end — bookings, vehicle planning, exception handling and the daily call with clients."],
  ["Warehouse Supervisor", "Jaipur / Client sites", "Run inbound verification, binning discipline, cycle counts and dispatch accuracy on the floor."],
  ["Business Development Manager", "Jaipur / Remote", "Build relationships with shippers in FMCG, pharma and manufacturing. Consultative, not transactional."],
  ["Cold Chain Executive", "Jaipur", "Own temperature-controlled movements: pre-cooling protocol, monitoring, excursion response and audit documentation."],
  ["Fleet & Vendor Executive", "Jaipur", "Onboard and measure transport partners, verify compliance documents and run the performance scorecard."],
  ["Accounts & Billing Executive", "Jaipur", "Invoice verification, COD reconciliation and client billing with a reputation for getting it right first time."],
];

export default function CareersPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <PageHero
        title={`Careers at ${site.name}`}
        sub="We are hiring people who follow up before being chased and deliver bad news early. If that is you, we should talk."
        crumbs={crumbs}
      />

      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr] md:gap-16">
          <div>
            <span className="eyebrow">Working here</span>
            <h2>Logistics is a people business wearing a truck&apos;s clothes</h2>
            <p className="text-[1.1rem]">
              The difference between a good logistics company and an average one is almost never
              the assets. It is whether the person handling your consignment notices that something
              is about to go wrong and says so.
            </p>
            <p>
              We hire for that. If you are the kind of person who follows up before being chased,
              writes things down, and would rather deliver bad news early than explain it late —
              you will do well here.
            </p>
            <p>
              We are a growing team, which means scope expands quickly for people who take
              responsibility. There is no long queue above you.
            </p>
          </div>
          <Visual kind="stack" note="Jaipur, Rajasthan" />
        </div>
      </Section>

      <Section tone="alt">
        <SectionHead
          center
          eyebrow="Open roles"
          title="Where we are hiring"
          text={`Send your CV to ${site.email} with the role in the subject line. We read every application and reply either way.`}
        />
        <div className="grid gap-6.5 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map(([title, location, text], n) => (
            <Reveal
              key={title}
              delay={(n % 3) * 70}
              as="article"
              className="rounded-brand group flex flex-col border border-line bg-white px-6.5 py-7.5 transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-card"
            >
              <div className="mb-5 grid h-14 w-14 place-items-center rounded-[14px] bg-orange-100 text-orange transition-all duration-300 group-hover:bg-orange group-hover:text-white">
                <Icon name="briefcase" className="h-6.5 w-6.5" />
              </div>
              <h3 className="mb-1.5 text-[1.18rem]">{title}</h3>
              <p className="mb-2.5 text-[0.86rem] font-semibold text-orange">{location}</p>
              <p className="mb-4 text-[0.95rem]">{text}</p>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Application — ${title}`)}`}
                className="font-head mt-auto inline-flex items-center gap-2 text-[0.88rem] font-semibold text-navy group-hover:text-orange"
              >
                Apply for this role
                <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="text-center">
        <SectionHead
          center
          eyebrow="Nothing matching?"
          title="Write to us anyway"
          text="If you are good at this work, we would rather know about you now than advertise for you in six months."
        />
        <a
          href={`mailto:${site.email}?subject=${encodeURIComponent("General application")}`}
          className="btn btn-primary"
        >
          Send your CV <Icon name="arrowRight" />
        </a>
      </Section>

      <CtaBand
        title="Not looking for a job — looking for a logistics partner?"
        text="That is the other half of what we do. Send us your requirement and we will come back with a written solution."
      />
    </>
  );
}
