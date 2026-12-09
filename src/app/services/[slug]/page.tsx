import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import Faq from "@/components/Faq";
import Sidebar from "@/components/Sidebar";
import { ServiceCard } from "@/components/Cards";
import { CheckGrid, CtaBand, PageHero, Section, SectionHead, SpecTable } from "@/components/ui";
import { JsonLd, breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { site } from "@/content/site";
import { getService, services } from "@/content/services";
import { getIndustry } from "@/content/industries";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.title} in India`,
    description: `${service.teaser} ${service.heroSub.slice(0, 110)}`,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.title, href: `/services/${service.slug}` },
  ];

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const linkedIndustries = service.industries
    .map((x) => getIndustry(x))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          faqSchema(service.faqs),
          serviceSchema({
            name: service.title,
            description: service.teaser,
            path: `/services/${service.slug}`,
          }),
        ]}
      />

      <PageHero title={service.title} sub={service.heroSub} crumbs={crumbs} />

      <Section>
        <div className="grid items-start gap-11 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-14">
          <div>
            {service.intro.map((p, n) => (
              <p key={n} className={n === 0 ? "text-[1.12rem] text-ink" : ""}>
                {p}
              </p>
            ))}

            <h2 className="mt-8 mb-5">What this service covers</h2>
            <CheckGrid items={service.capabilities} />

            {service.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="mt-10 mb-4">{sec.heading}</h2>
                {sec.paras.map((p, n) => (
                  <p key={n}>{p}</p>
                ))}
              </div>
            ))}

            <h2 className="mt-10 mb-5">Service at a glance</h2>
            <SpecTable rows={service.specs} />

            <h2 className="mt-10 mb-4">Industries we run this for</h2>
            <ul className="mb-6 list-disc pl-5">
              {linkedIndustries.map((i) => (
                <li key={i.slug} className="mb-1.5">
                  <Link href={`/industries/${i.slug}`} className="text-orange hover:text-orange-600">
                    {i.title}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link href="/contact" className="btn btn-primary">
                Request a quote <Icon name="arrowRight" />
              </Link>
              <a href={`tel:${site.phoneHref}`} className="btn btn-outline">
                Call {site.phone}
              </a>
            </div>
          </div>

          <Sidebar currentService={service.slug} />
        </div>
      </Section>

      <Faq faqs={service.faqs} heading={`${service.title} — your questions answered`} />

      <Section>
        <SectionHead center eyebrow="Related" title="Services that pair with this one" />
        <div className="grid gap-6.5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((s, n) => (
            <ServiceCard key={s.slug} service={s} delay={n * 70} />
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
