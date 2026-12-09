import type { Metadata } from "next";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import TrackingWidget from "@/components/TrackingWidget";
import { CtaBand, PageHero, Section } from "@/components/ui";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/content/site";
import type { IconName } from "@/content/types";

const crumbs = [{ label: "Home", href: "/" }, { label: "Track shipment", href: "/tracking" }];

export const metadata: Metadata = {
  title: "Track Your Shipment",
  description:
    `Track an ${site.name} consignment by AWB or docket number, or reach your named ` +
    `coordinator directly for live shipment status.`,
  alternates: { canonical: "/tracking" },
};

const points: [IconName, string, string][] = [
  [
    "headset",
    "Proactive, not reactive",
    "Account customers do not need to check a tracking page. Exceptions are pushed to you with a reason and a revised ETA as soon as we know.",
  ],
  [
    "route",
    "Milestone visibility",
    "Booking, pickup, transit, out-for-delivery and POD — with timestamps and digital proof of delivery on completion.",
  ],
  [
    "phone",
    "A person to call",
    "Every account has a named coordinator. For anything that needs a decision, you reach someone with the authority to make it.",
  ],
];

export default function TrackingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <PageHero
        title="Track a Shipment"
        sub="Check the status of a consignment, or reach your coordinator directly for anything that needs a decision."
        crumbs={crumbs}
      />

      <Section>
        <TrackingWidget />
      </Section>

      <Section tone="alt">
        <div className="grid gap-6.5 md:grid-cols-3">
          {points.map(([icon, title, text], n) => (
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

      <CtaBand />
    </>
  );
}
