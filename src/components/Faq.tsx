import { Section, SectionHead } from "./ui";

export default function Faq({
  faqs,
  heading = "Frequently asked questions",
}: {
  faqs: [string, string][];
  heading?: string;
}) {
  if (!faqs.length) return null;

  return (
    <Section tone="alt">
      <SectionHead eyebrow="Questions" title={heading} />
      <div className="grid max-w-[820px] gap-3">
        {faqs.map(([q, a], n) => (
          <details
            key={q}
            open={n === 0}
            className="faq-item rounded-brand overflow-hidden border border-line bg-white open:border-orange open:shadow-soft"
          >
            <summary className="font-head relative py-4.5 pr-14 pl-5.5 font-semibold text-ink">
              {q}
            </summary>
            <div className="px-5.5 pb-5">
              <p className="m-0 text-[0.97rem]">{a}</p>
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
