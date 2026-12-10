import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `${SITE_CONFIG.name} Privacy Policy covering browser localStorage, cookies, Google Analytics 4, Cloudflare Web Analytics, Google AdSense disclosures, and GDPR/CCPA user rights.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Effective Date: December 2026 · {SITE_CONFIG.name}
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">
            1. Browser-Local Financial Data
          </h2>
          <p className="mt-2">
            All calculators, invoice generators, and expense trackers on{" "}
            {SITE_CONFIG.name} execute directly in your web browser. We do not
            require account registration, and we do not transmit your income,
            tax inputs, invoice details, or expense logs to remote databases.
            When you click &ldquo;Save Draft&rdquo; or add an expense entry,
            that data is stored solely in your device&apos;s browser{" "}
            <code>localStorage</code> and can be cleared at any time.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">
            2. Cookies & Google AdSense Advertising
          </h2>
          <p className="mt-2">
            {SITE_CONFIG.name} uses cookies and similar technologies to remember
            cookie consent preferences, measure aggregate traffic, and serve
            relevant advertisements through Google AdSense.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              Third-party vendors, including Google, use cookies to serve ads
              based on a user&apos;s prior visits to this website or other
              websites on the internet.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its
              partners to serve ads to users based on their visit to{" "}
              {SITE_CONFIG.name} and/or other sites on the internet.
            </li>
            <li>
              Users may opt out of personalized advertising by visiting{" "}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-700 underline"
              >
                Google Ads Settings
              </a>{" "}
              or{" "}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-700 underline"
              >
                aboutads.info
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">
            3. Analytics, Hosting Logs &amp; Contact Submissions
          </h2>
          <p className="mt-2">
            We may use privacy-conscious aggregate analytics (such as Google
            Analytics 4 with IP anonymization and/or cookieless Cloudflare Web
            Analytics) to understand which daily tools are most helpful. Standard
            edge hosting infrastructure may log anonymized IP addresses, browser
            user-agent strings, and requested URLs for security and rate
            limiting. If you email us at {SITE_CONFIG.email}, we use your email
            address solely to respond to your inquiry.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">
            4. Your Privacy Rights (GDPR / CCPA)
          </h2>
          <p className="mt-2">
            Depending on your jurisdiction, you have the right to opt out of
            personalized advertising cookies, request deletion of direct email
            correspondence, and control browser storage via your browser
            settings. Contact us at{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold text-indigo-700 underline"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            with any privacy request.
          </p>
        </section>
      </div>
    </div>
  );
}
