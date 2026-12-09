import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import { CtaBand, PageHero, Section } from "@/components/ui";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/content/site";
import { getPost, posts } from "@/content/posts";
import { services } from "@/content/services";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: { type: "article", publishedTime: post.date },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Insights", href: "/insights" },
    { label: post.title, href: `/insights/${post.slug}` },
  ];

  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          articleSchema({
            title: post.title,
            description: post.excerpt,
            date: post.date,
            path: `/insights/${post.slug}`,
          }),
        ]}
      />

      <PageHero
        title={post.title}
        sub={post.excerpt}
        crumbs={crumbs}
        meta={
          <div className="mt-4.5 flex flex-wrap gap-3.5 text-[0.78rem] text-[#8F97B8]">
            <span className="font-semibold tracking-[0.08em] text-orange uppercase">{post.tag}</span>
            <span>{post.dateLabel}</span>
            <span>{post.read}</span>
          </div>
        }
      />

      <Section>
        <div className="grid items-start gap-11 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <article className="article max-w-[760px]">
            <nav className="rounded-brand mb-9 border border-line bg-surface-alt px-6.5 py-5.5">
              <h4 className="mb-2.5 text-[0.9rem] tracking-[0.06em] text-muted uppercase">
                In this article
              </h4>
              <ol className="m-0 list-decimal pl-4.5">
                {post.toc.map(([anchor, label]) => (
                  <li key={anchor} className="text-[0.95rem]">
                    <a href={`#${anchor}`} className="text-navy hover:text-orange">
                      {label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div dangerouslySetInnerHTML={{ __html: post.body }} />

            <hr className="mt-11 mb-7 border-0 border-t border-line" />
            <p className="text-[0.95rem] text-muted">
              Published by <strong className="text-ink">{site.name}</strong> — {site.tagline}. If
              this is a problem you are living with,{" "}
              <Link href="/contact">tell us about it</Link>.
            </p>
          </article>

          <aside className="grid gap-5.5 self-start max-lg:grid-cols-2 max-sm:grid-cols-1 lg:sticky lg:top-28">
            <div className="rounded-brand border border-line bg-white p-6">
              <h4 className="mb-3.5 text-base">More insights</h4>
              <ul className="m-0 list-none p-0">
                {others.map((o) => (
                  <li key={o.slug} className="m-0 border-b border-line last:border-b-0">
                    <Link
                      href={`/insights/${o.slug}`}
                      className="block py-2.5 text-[0.92rem] font-medium text-navy hover:text-orange"
                    >
                      {o.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-brand border border-navy bg-navy p-6 text-[#B6BCD4]">
              <h4 className="mb-3.5 text-base text-white">Get this reviewed properly</h4>
              <p className="text-[0.92rem]">
                Send us your current flow — volumes, lanes and pain points. You get a written
                assessment of where the cost is and what we would change.
              </p>
              <Link href="/contact" className="btn btn-primary">
                Request a review <Icon name="arrowRight" />
              </Link>
            </div>

            <div className="rounded-brand border border-line bg-white p-6">
              <h4 className="mb-3.5 text-base">Our services</h4>
              <ul className="m-0 list-none p-0">
                {services.slice(0, 6).map((s) => (
                  <li key={s.slug} className="m-0 border-b border-line last:border-b-0">
                    <Link
                      href={`/services/${s.slug}`}
                      className="block py-2.5 text-[0.92rem] font-medium text-navy hover:text-orange"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
