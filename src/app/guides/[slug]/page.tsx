import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EDITORIAL_GUIDES } from "@/lib/data/guides";
import { SITE_CONFIG } from "@/lib/site-config";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/components/JsonLd";

export function generateStaticParams() {
  return EDITORIAL_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = EDITORIAL_GUIDES.find((g) => g.slug === slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.targetKeywords,
    alternates: { canonical: `/guides/${guide.slug}` },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = EDITORIAL_GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  const pageUrl = `${SITE_CONFIG.url}/guides/${guide.slug}`;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Guides", url: `${SITE_CONFIG.url}/guides` },
            { name: guide.title, url: pageUrl },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.description,
            author: {
              "@type": "Organization",
              name: SITE_CONFIG.name,
            },
            publisher: {
              "@type": "Organization",
              name: SITE_CONFIG.name,
            },
            mainEntityOfPage: pageUrl,
          },
          buildFaqSchema(guide.faqs),
        ]}
      />

      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-800">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/guides" className="hover:text-slate-800">
          Guides
        </Link>{" "}
        / <span className="font-semibold text-slate-800">{guide.category}</span>
      </nav>

      <header className="border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700">
            {guide.category}
          </span>
          <span className="text-slate-500">{guide.readTime}</span>
          <span className="text-slate-400">·</span>
          <span className="text-slate-500">Updated {guide.updatedAt}</span>
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          {guide.description}
        </p>

        <div className="mt-5">
          <Link
            href={guide.relatedToolHref}
            className="inline-flex items-center rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            {guide.relatedToolLabel} →
          </Link>
        </div>
      </header>

      <AdSlot slotId="guide-top" format="horizontal" />

      <div className="mt-8 space-y-8">
        {guide.sections.map((sec) => (
          <section key={sec.heading} className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {sec.heading}
            </h2>
            {sec.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-slate-700">
                {p}
              </p>
            ))}
            {sec.bullets && (
              <ul className="space-y-2 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700 shadow-xs">
                {sec.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-slate-100">
          {guide.faqs.map((f) => (
            <div key={f.q} className="py-3 first:pt-0 last:pb-0">
              <h3 className="text-sm font-bold text-slate-900">{f.q}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
        <p className="text-sm font-bold text-slate-900">
          Put this guide into practice
        </p>
        <p className="mt-1 text-sm text-slate-600">
          Run your own numbers with our free browser-private tool.
        </p>
        <Link
          href={guide.relatedToolHref}
          className="mt-3 inline-flex items-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
        >
          {guide.relatedToolLabel} →
        </Link>
      </div>
    </article>
  );
}
