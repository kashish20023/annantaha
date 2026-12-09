import Link from "next/link";
import Icon from "@/components/Icon";
import { ServiceCard } from "@/components/Cards";
import { Section, SectionHead } from "@/components/ui";
import { services } from "@/content/services";

export default function NotFound() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-[#B6BCD4]">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(760px_400px_at_85%_15%,rgba(245,79,27,.26),transparent_62%)]"
        />
        <div className="wrap relative z-2 py-16 text-center md:py-24">
          <h1 className="mb-3.5 text-white">This page took a wrong turn</h1>
          <p className="mx-auto max-w-[55ch] text-[1.06rem]">
            The page you were looking for is not here. It may have moved, or the link may be out
            of date.
          </p>
          <div className="mt-6.5 flex flex-wrap justify-center gap-3.5">
            <Link href="/" className="btn btn-primary">
              Back to home <Icon name="arrowRight" />
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Contact us
            </Link>
          </div>
        </div>
      </section>

      <Section>
        <SectionHead center eyebrow="Try these instead" title="Popular pages" />
        <div className="grid gap-6.5 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 3).map((s, n) => (
            <ServiceCard key={s.slug} service={s} delay={n * 70} />
          ))}
        </div>
      </Section>
    </>
  );
}
