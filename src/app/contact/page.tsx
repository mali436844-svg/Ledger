import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: `Contact ${SITE_CONFIG.name}`,
  description: `Contact the ${SITE_CONFIG.name} editorial and engineering team for calculator feedback, state fee corrections, or advertising inquiries.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Have a question, tax-table update, or new calculator idea? Send a
          message below or email us directly at{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-semibold text-indigo-700 underline"
          >
            {SITE_CONFIG.email}
          </a>
          . We typically reply within 1–2 business days.
        </p>
      </header>

      <div className="mt-8 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-8">
          <ContactForm />
        </div>
        <aside className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs md:col-span-4">
          <h2 className="text-sm font-bold tracking-wide text-slate-900 uppercase">
            Direct Channels
          </h2>
          <div className="text-sm text-slate-600">
            <p className="font-semibold text-slate-900">Editorial & Support</p>
            <p className="mt-1">{SITE_CONFIG.email}</p>
          </div>
          <div className="border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
            Please note we cannot provide personalized tax preparation, legal
            representation, or investment advice over email.
          </div>
        </aside>
      </div>
    </div>
  );
}
