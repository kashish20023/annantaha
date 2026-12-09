import type { Metadata } from "next";
import { PostCard } from "@/components/Cards";
import { CtaBand, PageHero, Section } from "@/components/ui";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/content/site";
import { posts } from "@/content/posts";

const crumbs = [{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }];

export const metadata: Metadata = {
  title: "Logistics & Supply Chain Insights",
  description:
    `Practical articles on end-to-end logistics, supply chain efficiency, warehousing, ` +
    `inventory accuracy, cold chain and courier selection from ${site.name}.`,
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <PageHero
        title="Insights"
        sub="Practical writing on supply chain efficiency, warehousing discipline, cold chain integrity and choosing logistics partners."
        crumbs={crumbs}
      />

      <Section>
        <div className="grid gap-6.5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, n) => (
            <PostCard key={p.slug} post={p} delay={(n % 3) * 70} />
          ))}
        </div>
      </Section>

      <CtaBand
        title="Have a supply chain problem worth writing about?"
        text="We would rather solve it than publish about it. Send us the details and we will come back with a written assessment."
      />
    </>
  );
}
