import Link from "next/link";
import Icon from "@/components/Icon";
import Counter from "@/components/Counter";
import Reveal from "@/components/Reveal";
import { ServiceCard, IndustryCard, PostCard } from "@/components/Cards";
import {
  ChevronMotif,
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
      <section className="dusk relative overflow-hidden text-[#AEB4D0]">
        <ChevronMotif className="top-0 -right-32 bottom-[108px] w-[26rem] max-lg:hidden" />

        <div className="wrap relative z-2">
          <div className="grid items-center gap-14 py-15 lg:grid-cols-[1.05fr_.95fr] md:py-28">
            <div>
              <h1 className="display mb-6 text-orange">
                {hero.h1Top}
                <span className="block text-white">{hero.h1Accent}</span>
              </h1>

              <p className="max-w-[48ch] border-l-4 border-orange pl-5 text-[1.05rem] text-[#B6BCD4]">
                {hero.body}
              </p>

              <p className="font-head mt-6 text-[1.02rem] font-bold text-white uppercase">
                {hero.kicker}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link href="/contact" className="btn btn-primary">
                  Get a free quote <Icon name="arrowRight" />
                </Link>
                <Link href="/services" className="btn btn-ghost">
                  Explore services
                </Link>
              </div>
            </div>

            {/* Service panel */}
            <div className="relative border-t-4 border-orange bg-navy/85 p-7 backdrop-blur-md">
              <h2 className="display mb-1.5 text-[1.15rem] text-white">
                What we bring together
              </h2>
              <p className="mb-5 text-[0.86rem] text-[#9FA7C6]">{hero.sub}</p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {services.slice(0, 8).map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="flex items-center gap-2.5 border-l-2 border-white/20 bg-white/6 px-3.5 py-3 text-[0.84rem] leading-tight font-medium text-[#DDE1F0] transition-colors hover:border-orange hover:bg-orange/20 hover:text-white"
                  >
                    <Icon name={s.icon} className="h-4.5 w-4.5 shrink-0 text-orange" />
                    {s.title}
                  </Link>
                ))}
              </div>
              <p className="mt-4.5 mb-0">
                <Link
                  href="/services"
                  className="font-head text-[0.8rem] font-bold tracking-[0.08em] text-amber uppercase hover:text-white"
                >
                  + Vendor management, lubricant logistics and ATM movement &rarr;
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="wrap relative z-2">
          <div className="relative z-3 grid grid-cols-2 border-t border-white/12 bg-navy/80 backdrop-blur-sm lg:grid-cols-4">
            {stats.map((s, n) => (
              <div
                key={s.label}
                className={`px-5 py-6.5 text-center ${
                  n < 3 ? "lg:border-r lg:border-white/10" : ""
                } ${n % 2 === 0 ? "max-lg:border-r max-lg:border-white/10" : ""} ${
                  n < 2 ? "max-lg:border-b max-lg:border-white/10" : ""
                }`}
              >
                <div className="font-head text-[clamp(1.7rem,1.2rem+1.5vw,2.4rem)] leading-none font-extrabold text-white">
                  <Counter value={s.num} />
                  <span className="text-orange">{s.suffix}</span>
                </div>
                <div className="mt-2 text-[0.8rem] text-[#9FA7C6]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Trust strip */}
      <section className="border-b border-line bg-white">
        <div className="wrap grid sm:grid-cols-2 lg:grid-cols-3">
          {trust.map((t, n) => (
            <span
              key={t}
              className={`flex items-center gap-3 py-4.5 text-[0.86rem] font-medium text-navy lg:px-6 ${
                n % 3 !== 2 ? "lg:border-r lg:border-line" : ""
              } ${n < trust.length - (trust.length % 3 || 3) ? "lg:border-b lg:border-line" : ""}`}
            >
              <Icon name="check" className="h-4 w-4 shrink-0 text-orange" />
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
            <h2 className="display display-rule">Moving business forward</h2>
            <p className="font-head mt-6 mb-4 text-[1.1rem] font-bold text-orange">
              Moving goods. Connecting possibilities.
            </p>
            <p className="text-[1.08rem]">
              Every shipment carries more than cargo. It carries commitments, opportunities and
              the momentum of a business. At {site.name}, we bring movement, storage and logistics
              coordination together to help businesses move ahead.
            </p>
            <p>
              We were built on a simple observation: most supply chains do not fail at any single
              step. They fail in the gaps between steps, where no one is accountable.
            </p>
            <p>
              So we took responsibility for the whole flow: sourcing the material, moving it,
              storing it, distributing it and handling what comes back. One coordinator, one
              reporting format, one invoice. When something goes wrong, there is no one else for
              us to point at.
            </p>
            <p>
              We work with businesses across BFSI, pharmaceuticals, FMCG, alcobev, oil and gas,
              e-commerce, automotive, manufacturing, electronics and agriculture, from Jaipur to
              every major corridor in the country.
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
          <Visual kind="network" note="Pan-India network" badge={["11+", "Services under one roof"]} />
        </div>
      </Section>

      {/* --------------------------------------------------------- Services */}
      <Section tone="alt">
        <SectionHead
          center
          eyebrow="What we bring together"
          tone="orange"
          title="Logistics is more than getting from A to B"
          text="It is about what happens before the journey begins, what happens along the way and what becomes possible when everything comes together. Annantha is built around a more connected approach to cargo and warehousing, bringing together the essential elements of logistics to support the way businesses operate, distribute and grow."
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
            <h2 className="display display-rule text-white">Beyond moving goods</h2>
            <p className="mt-6">
              Logistics proposals tend to describe capability. What matters is what happens on a
              bad Tuesday, when a vehicle fails, a port holds a container or a customer moves a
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
          eyebrow="The bigger picture"
          tone="orange"
          title={
            <>
              Different industries.
              <br />
              Different demands.
              <br />
              One connected approach.
            </>
          }
          text="No two supply chains work alike. Every industry has its own pace, priorities and logistical complexities, so we plan for the specific failure modes of yours rather than applying a generic playbook."
        />
        <div className="grid gap-6.5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((i, n) => (
            <IndustryCard key={i.slug} industry={i} delay={(n % 4) * 70} />
          ))}
        </div>
      </Section>

      {/* ---------------------------------------------------------- Process */}
      <Section tone="tint">
        <SectionHead
          eyebrow="How we work"
          title="Plan, connect, move, deliver"
          text="A more considered approach to every link in the supply chain, with nothing hidden in the middle."
        />
        <Steps items={process} />
      </Section>

      {/* --------------------------------------------------------- Insights */}
      <Section>
        <SectionHead
          center
          eyebrow="Insights"
          title="Notes from the operation"
          text="Practical writing on supply chain efficiency, warehousing discipline and cold chain integrity. No filler."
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
