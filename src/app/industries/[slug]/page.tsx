import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { ServiceCard } from "@/components/Cards";
import { CheckGrid, CtaBand, PageHero, Section, SectionHead, Visual } from "@/components/ui";
import { JsonLd, breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { getIndustry, industries } from "@/content/industries";
import { getService } from "@/content/services";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return {
    title: `${industry.fullTitle} Logistics Solutions in India`,
    description: `${industry.teaser} ${industry.heroSub.slice(0, 110)}`,
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

export default async function IndustryPage({ params }: Params) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Industries", href: "/industries" },
    { label: industry.title, href: `/industries/${industry.slug}` },
  ];

  const linkedServices = industry.services
    .map((x) => getService(x))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema({
            name: `${industry.title} logistics`,
            description: industry.teaser,
            path: `/industries/${industry.slug}`,
          }),
        ]}
      />

      <PageHero title={industry.fullTitle} sub={industry.heroSub} crumbs={crumbs} />

      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr] md:gap-16">
          <div>
            <span className="eyebrow">{industry.title}</span>
            <h2>Logistics for {industry.fullTitle}</h2>
            {industry.intro.map((p, n) => (
              <p key={n} className={n === 0 ? "text-[1.1rem]" : ""}>
                {p}
              </p>
            ))}
          </div>
          <Visual kind="network" note={industry.title} />
        </div>
      </Section>

      <Section tone="alt">
        <SectionHead eyebrow="The hard parts" title="What makes logistics difficult in this sector" />
        <CheckGrid items={industry.challenges} className="max-w-[900px]" />
      </Section>

      <Section>
        <SectionHead center eyebrow="How we help" title="What we put in place" />
        <div className="grid gap-6.5 sm:grid-cols-2">
          {industry.how.map(([title, text], n) => (
            <Reveal
              key={title}
              delay={(n % 2) * 70}
              className="rounded-brand border border-line bg-white px-6.5 py-7.5"
            >
              <div className="mb-5 grid h-14 w-14 place-items-center rounded-[14px] bg-orange-100 text-orange">
                <Icon name="check" className="h-6.5 w-6.5" />
              </div>
              <h3 className="mb-2.5 text-[1.18rem]">{title}</h3>
              <p className="mb-0 text-[0.95rem]">{text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="ivory">
        <SectionHead center eyebrow="Services used" title="The services behind this sector" />
        <div className="grid gap-6.5 sm:grid-cols-2 lg:grid-cols-4">
          {linkedServices.map((s, n) => (
            <ServiceCard key={s.slug} service={s} delay={(n % 4) * 70} />
          ))}
        </div>
      </Section>

      <CtaBand
        title={`Running a ${industry.title} supply chain?`}
        text="Tell us what you move and where it currently breaks. We will come back with a written plan and a transparent rate card."
      />
    </>
  );
}
