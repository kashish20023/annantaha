import Link from "next/link";
import Icon from "./Icon";
import Reveal from "./Reveal";
import type { Industry, Post, Service } from "@/content/types";

const cardBase =
  "group relative flex flex-col overflow-hidden rounded-brand border border-line bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-card";

const accentBar =
  "absolute top-0 left-0 h-[3px] w-0 transition-[width] duration-300 group-hover:w-full";

export function ServiceCard({ service, delay = 0 }: { service: Service; delay?: number }) {
  return (
    <Reveal delay={delay} as="article" className={`${cardBase} px-6.5 py-7.5`}>
      <span aria-hidden className={`${accentBar} bg-orange`} />
      <div className="mb-5 grid h-14 w-14 shrink-0 place-items-center rounded-[14px] bg-orange-100 text-orange transition-all duration-300 group-hover:-rotate-6 group-hover:bg-orange group-hover:text-white">
        <Icon name={service.icon} className="h-6.5 w-6.5" />
      </div>
      <h3 className="mb-2.5 text-[1.18rem]">{service.title}</h3>
      <p className="mb-4 text-[0.95rem]">{service.teaser}</p>
      <Link
        href={`/services/${service.slug}`}
        className="font-head mt-auto inline-flex items-center gap-2 text-[0.88rem] font-semibold text-navy group-hover:text-orange"
      >
        Explore service
        <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </Reveal>
  );
}

export function IndustryCard({ industry, delay = 0 }: { industry: Industry; delay?: number }) {
  return (
    <Reveal delay={delay} as="article" className={`${cardBase} px-6 py-6.5`}>
      <span aria-hidden className={`${accentBar} bg-teal`} />
      <div className="mb-5 grid h-12.5 w-12.5 shrink-0 place-items-center rounded-xl bg-teal-100 text-teal transition-all duration-300 group-hover:-rotate-6 group-hover:bg-teal group-hover:text-white">
        <Icon name={industry.icon} className="h-6 w-6" />
      </div>
      <h3 className="mb-2.5 text-[1.18rem]">{industry.title}</h3>
      <p className="mb-4 text-[0.95rem]">{industry.teaser}</p>
      <Link
        href={`/industries/${industry.slug}`}
        className="font-head mt-auto inline-flex items-center gap-2 text-[0.88rem] font-semibold text-navy group-hover:text-orange"
      >
        See how we help
        <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </Reveal>
  );
}

export function PostCard({ post, delay = 0 }: { post: Post; delay?: number }) {
  return (
    <Reveal delay={delay} as="article" className={cardBase}>
      <span aria-hidden className={`${accentBar} z-2 bg-orange`} />
      <div className="relative grid h-45 place-items-center overflow-hidden bg-[linear-gradient(135deg,#1E223D,#343A68)]">
        <div aria-hidden className="absolute -top-17 -right-17 h-50 w-50 rotate-45 bg-orange opacity-30" />
        <Icon name={post.icon} className="relative z-1 h-16 w-16 text-white/90" />
      </div>
      <div className="flex flex-1 flex-col px-6.5 pt-6 pb-7">
        <div className="mb-3 flex flex-wrap gap-3.5 text-[0.78rem] text-muted">
          <span className="font-semibold tracking-[0.08em] text-orange uppercase">{post.tag}</span>
          <span>{post.dateLabel}</span>
          <span>{post.read}</span>
        </div>
        <h3 className="mb-2.5 text-[1.1rem] leading-snug">
          <Link href={`/insights/${post.slug}`} className="text-ink group-hover:text-orange">
            {post.title}
          </Link>
        </h3>
        <p className="mb-4 text-[0.95rem]">{post.excerpt}</p>
        <Link
          href={`/insights/${post.slug}`}
          className="font-head mt-auto inline-flex items-center gap-2 text-[0.88rem] font-semibold text-navy group-hover:text-orange"
        >
          Read article
          <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </Reveal>
  );
}
