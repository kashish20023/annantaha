import type { Metadata } from "next";
import Icon from "@/components/Icon";
import ContactForm from "@/components/ContactForm";
import { CtaBand, PageHero, Section, SectionHead, Steps } from "@/components/ui";
import { JsonLd, breadcrumbSchema, organisationSchema } from "@/lib/schema";
import { site } from "@/content/site";
import type { IconName } from "@/content/types";

const crumbs = [{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }];

export const metadata: Metadata = {
  title: "Contact — Logistics Company in Jaipur, India",
  description:
    `Contact ${site.name} for logistics and supply chain solutions. Call ${site.phone}, ` +
    `email ${site.email}, or send an enquiry for a written quote within one working day.`,
  alternates: { canonical: "/contact" },
};

const nextSteps: [string, string][] = [
  ["You send the brief", "Commodity, lanes, volumes, frequency and any compliance requirements."],
  ["We come back in writing", "Mode options, network plan, SLAs and a transparent rate card — usually within one working day."],
  ["We agree the detail", "Scope, KPIs, escalation path and reporting format, documented before anything moves."],
  ["We mobilise", "A named coordinator takes over, with a documented handover and the first review date set."],
];

function InfoTile({
  icon,
  title,
  children,
}: {
  icon: IconName;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-brand flex items-start gap-4 border border-line bg-white p-5.5">
      <div className="grid h-11.5 w-11.5 shrink-0 place-items-center rounded-xl bg-orange-100 text-orange">
        <Icon name={icon} className="h-5 w-5" />
      </div>
      <div>
        <h4 className="mb-1 text-[0.96rem]">{title}</h4>
        <div className="text-[0.93rem]">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          organisationSchema,
          breadcrumbSchema(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: `Contact ${site.name}`,
            url: `${site.baseUrl}/contact`,
          },
        ]}
      />

      <PageHero
        title={`Contact ${site.name}`}
        sub="Tell us what you move and where it hurts. One working day for a written response — no call-centre loop."
        crumbs={crumbs}
      />

      <Section>
        <div className="grid items-start gap-9 lg:grid-cols-[1.15fr_.85fr]">
          <ContactForm />

          <div className="grid gap-4">
            <InfoTile icon="phone" title="Call us">
              <a href={`tel:${site.phoneHref}`} className="hover:text-orange">
                {site.phone}
              </a>
              <p className="mt-1 mb-0 text-[0.86rem] text-muted">Alternate: {site.phoneAlt}</p>
            </InfoTile>

            <InfoTile icon="mail" title="Email">
              <a href={`mailto:${site.email}`} className="hover:text-orange">
                {site.email}
              </a>
            </InfoTile>

            <InfoTile icon="pin" title="Office">
              {site.addressLine},
              <br />
              {site.addressCity}
            </InfoTile>

            <InfoTile icon="clock" title="Hours">
              {site.hours}
            </InfoTile>

            <InfoTile icon="whatsapp" title="WhatsApp">
              <a
                href={`https://wa.me/${site.whatsapp}`}
                rel="noopener noreferrer"
                target="_blank"
                className="hover:text-orange"
              >
                Message us on WhatsApp
              </a>
            </InfoTile>
          </div>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHead center eyebrow="What happens next" title="From enquiry to first shipment" />
        <Steps items={nextSteps} />
      </Section>

      <CtaBand
        title="Prefer to talk it through?"
        text="Call the number above and ask for operations. For anything urgent, WhatsApp is usually the fastest route to a human."
        primary={{ label: "Track a shipment", href: "/tracking" }}
      />
    </>
  );
}
