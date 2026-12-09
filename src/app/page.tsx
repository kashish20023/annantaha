import Link from "next/link";
import Icon from "@/components/Icon";
import Counter from "@/components/Counter";
import Reveal from "@/components/Reveal";
import { ServiceCard, IndustryCard, PostCard } from "@/components/Cards";
import {
  CtaBand,
  FeatureList,
  Section,
  SectionHead,
  Steps,
  Visual,
} from "@/components/ui";
import { hero, process, site, stats, trust, why } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { posts } from "@/content/posts";

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden bg-navy text-[#C9CEE2]">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(900px_480px_at_78%_22%,rgba(245,79,27,.30),transparent_62%),radial-gradient(700px_420px_at_8%_92%,rgba(51,100,104,.40),transparent_60%)]"
        />

        <div className="wrap relative z-2">
          <div className="grid items-center gap-14 py-15 lg:grid-cols-[1.05fr_.95fr] md:py-28">
            <div>
              <div className="mb-5.5 flex flex-wrap gap-2.5">
                {[
                  ["headset", "24/7 control tower"],
                  ["globe", "Pan-India network"],
                  ["shield", "Insured cargo"],
                ].map(([icon, label]) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-[0.8rem] font-medium text-[#DDE1F0]"
                  >
                    <Icon name={icon as "headset"} className="h-3.5 w-3.5 text-orange" />
                    {label}
                  </span>
                ))}
              </div>

              <h1 className="mb-5 text-white">
                {hero.h1Top}
                <br />
                {hero.h1Mid} <span className="block text-orange">{hero.h1Accent}</span>
              </h1>

              <p className="font-head mb-3.5 text-[1.12rem] font-semibold text-sand italic">
                {hero.kicker}
              </p>
              <p className="max-w-[50ch] text-[1.1rem] text-[#B6BCD4]">{hero.body}</p>

              <div className="mt-7.5 flex flex-wrap gap-3.5">
                <Link href="/contact" className="btn btn-primary">
                  Get a free quote <Icon name="arrowRight" />
                </Link>
                <Link href="/services" className="btn btn-ghost">
                  Explore services
                </Link>
              </div>
            </div>

            {/* Service panel */}
            <div className="rounded-brand-lg border border-white/15 bg-white/6 p-7 backdrop-blur-sm">
              <h3 className="mb-4.5 flex items-center gap-2.5 text-[1.05rem] text-white">
                <Icon name="layers" className="h-5 w-5 text-orange" />
                What we handle
              </h3>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {services.slice(0, 8).map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="flex items-center gap-2.5 rounded-[10px] border border-white/10 bg-white/5 px-3.5 py-3 text-[0.85rem] leading-tight font-medium text-[#DDE1F0] transition-colors hover:border-orange/50 hover:bg-orange/16 hover:text-white"
                  >
                    <Icon name={s.icon} className="h-4.5 w-4.5 shrink-0 text-orange" />
                    {s.title}
                  </Link>
                ))}
              </div>
              <p className="mt-4.5 mb-0">
                <Link href="/services" className="text-[0.9rem] text-sand hover:text-white">
                  + Lubricant logistics and ATM movement &rarr;
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="wrap relative z-2">
          <div className="grid grid-cols-2 border-t border-white/12 lg:grid-cols-4">
            {stats.map((s, n) => (
              <div
                key={s.label}
                className={`px-5 py-6.5 text-center ${
                  n < 3 ? "lg:border-r lg:border-white/10" : ""
                } ${n % 2 === 0 ? "max-lg:border-r max-lg:border-white/10" : ""} ${
                  n < 2 ? "max-lg:border-b max-lg:border-white/10" : ""
                }`}
              >
                <div className="font-head text-[clamp(1.7rem,1.2rem+1.5vw,2.4rem)] leading-none font-bold text-white">
                  <Counter value={s.num} />
                  <span className="text-orange">{s.suffix}</span>
                </div>
                <div className="mt-2 text-[0.82rem] text-[#9FA7C6]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Trust strip */}
      <section className="bg-surface-alt py-7">
        <div className="wrap flex flex-wrap justify-center gap-3.5">
          {trust.map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-5 py-2.5 text-[0.88rem] font-medium text-navy"
            >
              <Icon name="check" className="h-4 w-4 text-teal" />
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------ About */}
      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr] md:gap-16">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2>One partner across the whole chain — not four vendors and a spreadsheet</h2>
            <p className="text-[1.1rem]">
              {site.name} is a logistics and supply chain company built on a simple observation:
              most supply chains do not fail at any single step. They fail in the gaps between
              steps, where no one is accountable.
            </p>
            <p>
              So we took responsibility for the whole flow — sourcing the material, moving it,
              storing it, distributing it and handling what comes back. One coordinator, one
              reporting format, one invoice. When something goes wrong, there is no one else for
              us to point at.
            </p>
            <p>
              We work with businesses across BFSI, pharmaceuticals, FMCG, alcobev, oil and gas,
              e-commerce, automotive and agriculture — from Jaipur to every major corridor in the
              country.
            </p>
            <div className="mt-6 flex flex-wrap gap-3.5">
              <Link href="/about" className="btn btn-navy">
                About {site.name} <Icon name="arrowRight" />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Talk to our team
              </Link>
            </div>
          </div>
          <Visual kind="network" note="Pan-India network" badge={["10+", "Services under one roof"]} />
        </div>
      </Section>

      {/* --------------------------------------------------------- Services */}
      <Section tone="alt">
        <SectionHead
          center
          eyebrow="Our services"
          title="Ten logistics services, run as one supply chain"
          text="Take one service or the whole chain. Either way you get the same coordinator, the same reporting and the same accountability."
        />
        <div className="grid gap-6.5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, n) => (
            <ServiceCard key={s.slug} service={s} delay={(n % 3) * 70} />
          ))}
        </div>
      </Section>

      {/* -------------------------------------------------------------- Why */}
      <Section tone="navy">
        <div className="grid items-center gap-8 lg:grid-cols-2 md:gap-16">
          <div>
            <span className="eyebrow">Why {site.name}</span>
            <h2 className="text-white">Built around how your business actually runs</h2>
            <p>
              Logistics proposals tend to describe capability. What matters is what happens on a
              bad Tuesday — when a vehicle fails, a port holds a container or a customer moves a
              delivery window. These are the commitments we hold ourselves to.
            </p>
            <FeatureList items={why} onNavy />
          </div>
          <Visual kind="route" note="Origin to destination, one owner" badge={["24/7", "Control tower & support"]} />
        </div>
      </Section>

      {/* ------------------------------------------------------- Industries */}
      <Section>
        <SectionHead
          center
          eyebrow="Industries"
          title="Sectors we know well enough to anticipate"
          text="Every industry breaks in its own way. We plan for the specific failure modes of yours rather than applying a generic playbook."
        />
        <div className="grid gap-6.5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((i, n) => (
            <IndustryCard key={i.slug} industry={i} delay={(n % 4) * 70} />
          ))}
        </div>
      </Section>

      {/* ---------------------------------------------------------- Process */}
      <Section tone="ivory">
        <SectionHead
          eyebrow="How we work"
          title="A four-step engagement, with nothing hidden in the middle"
        />
        <Steps items={process} />
      </Section>

      {/* --------------------------------------------------------- Insights */}
      <Section>
        <SectionHead
          center
          eyebrow="Insights"
          title="Notes from the operation"
          text="Practical writing on supply chain efficiency, warehousing discipline and cold chain integrity — no filler."
        />
        <div className="grid gap-6.5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p, n) => (
            <PostCard key={p.slug} post={p} delay={(n % 3) * 70} />
          ))}
        </div>
        <Reveal className="mt-9 text-center">
          <Link href="/insights" className="btn btn-outline">
            Read all insights <Icon name="arrowRight" />
          </Link>
        </Reveal>
      </Section>

      <CtaBand />
    </>
  );
}
