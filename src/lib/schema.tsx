import { site } from "@/content/site";

export const organisationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.baseUrl}/#organisation`,
  name: site.name,
  legalName: site.legalName,
  slogan: site.tagline,
  url: site.baseUrl,
  telephone: site.phone,
  email: site.email,
  founder: { "@type": "Person", name: site.founder },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.addressLine,
    addressLocality: site.locality,
    addressRegion: site.region,
    postalCode: site.postalCode,
    addressCountry: site.country,
  },
  areaServed: "IN",
  sameAs: [site.linkedin, site.facebook, site.instagram],
  description:
    "End-to-end logistics and supply chain solutions: freight forwarding, warehousing, " +
    "transportation, cold chain, specialised cargo handling, courier, reverse logistics, " +
    "procurement and vendor management.",
};

export function breadcrumbSchema(crumbs: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, n) => ({
      "@type": "ListItem",
      position: n + 1,
      name: c.label,
      item: `${site.baseUrl}${c.href ?? ""}`,
    })),
  };
}

export function faqSchema(faqs: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: opts.name,
    provider: { "@id": `${site.baseUrl}/#organisation` },
    areaServed: { "@type": "Country", name: "India" },
    description: opts.description,
    url: `${site.baseUrl}${opts.path}`,
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  date: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    datePublished: opts.date,
    dateModified: opts.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@id": `${site.baseUrl}/#organisation` },
    mainEntityOfPage: `${site.baseUrl}${opts.path}`,
  };
}

/** Renders one or more JSON-LD blocks. */
export function JsonLd({ data }: { data: object | object[] }) {
  const blocks = Array.isArray(data) ? data : [data];
  return (
    <>
      {blocks.map((b, n) => (
        <script
          key={n}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(b) }}
        />
      ))}
    </>
  );
}
