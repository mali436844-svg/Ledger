import Link from "next/link";

export interface EditorialSectionBlock {
  heading: string;
  body: string[];
  bullets?: string[];
}

interface ToolEditorialSectionProps {
  methodologyTitle: string;
  sections: EditorialSectionBlock[];
  faqs: Array<{ q: string; a: string }>;
  relatedLinks: Array<{ title: string; href: string; tag: string }>;
}

export function ToolEditorialSection({
  methodologyTitle,
  sections,
  faqs,
  relatedLinks,
}: ToolEditorialSectionProps) {
  return (
    <div className="mt-14 space-y-12 border-t border-slate-200 pt-10 print:hidden">
      <section aria-labelledby="methodology-heading" className="space-y-8">
        <h2
          id="methodology-heading"
          className="text-2xl font-bold tracking-tight text-slate-900"
        >
          {methodologyTitle}
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {sections.map((sec) => (
            <article
              key={sec.heading}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {sec.heading}
              </h3>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
                {sec.body.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  {sec.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="space-y-5">
        <h2
          id="faq-heading"
          className="text-2xl font-bold tracking-tight text-slate-900"
        >
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((faq) => (
            <details key={faq.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                <span>{faq.q}</span>
                <span className="text-indigo-600 transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="related-heading" className="space-y-4">
        <h2
          id="related-heading"
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          Related Calculators & Guides
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {relatedLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-indigo-500 hover:shadow-sm"
            >
              <span className="inline-block rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                {item.tag}
              </span>
              <p className="mt-2 font-semibold text-slate-900 group-hover:text-indigo-700">
                {item.title}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
