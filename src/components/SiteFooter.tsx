import Link from "next/link";
import { CORE_TOOLS, SITE_CONFIG } from "@/lib/site-config";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-950 text-slate-300 print:hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="space-y-3">
          <p className="text-lg font-extrabold text-white">
            {SITE_CONFIG.name}
          </p>
          <p className="text-sm leading-relaxed text-slate-400">
            Free, browser-private daily calculators, PDF invoice &amp; quote
            builders, startup runway planners, and 20-state LLC guides built for
            freelancers, small businesses, and 1099 operators.
          </p>
          <p className="text-xs text-slate-500">
            Contact:{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-indigo-400 hover:underline"
            >
              {SITE_CONFIG.email}
            </a>
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-semibold tracking-wider text-white uppercase">
            Daily &amp; Startup Tools
          </h3>
          <ul className="space-y-2 text-sm">
            {CORE_TOOLS.slice(0, 6).map((tool) => (
              <li key={tool.href}>
                <Link
                  href={tool.href}
                  className="text-slate-400 transition hover:text-white"
                >
                  {tool.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-semibold tracking-wider text-white uppercase">
            Pricing, LLCs &amp; Guides
          </h3>
          <ul className="space-y-2 text-sm">
            {CORE_TOOLS.slice(6).map((tool) => (
              <li key={tool.href}>
                <Link
                  href={tool.href}
                  className="text-slate-400 transition hover:text-white"
                >
                  {tool.shortTitle}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/llc-costs"
                className="text-slate-400 transition hover:text-white"
              >
                20-State LLC Fee Directory
              </Link>
            </li>
            <li>
              <Link
                href="/side-hustles"
                className="text-slate-400 transition hover:text-white"
              >
                24 Side-Hustle Startup Costs
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-semibold tracking-wider text-white uppercase">
            Trust, SEO &amp; Policies
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/analytics"
                className="text-indigo-400 transition hover:text-indigo-300"
              >
                SEO &amp; Traffic Analytics Hub
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="text-slate-400 transition hover:text-white"
              >
                About &amp; Methodology
              </Link>
            </li>
            <li>
              <Link
                href="/editorial-policy"
                className="text-slate-400 transition hover:text-white"
              >
                Editorial Policy
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-slate-400 transition hover:text-white"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                href="/privacy-policy"
                className="text-slate-400 transition hover:text-white"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="text-slate-400 transition hover:text-white"
              >
                Terms of Use
              </Link>
            </li>
            <li>
              <Link
                href="/disclaimer"
                className="text-slate-400 transition hover:text-white"
              >
                Financial Disclaimer
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6">
          <p>
            © {SITE_CONFIG.foundedYear} {SITE_CONFIG.name}. Educational tools
            only — not licensed tax, legal, or investment advice.
          </p>
          <div className="flex items-center gap-4">
            <CookieSettingsButton />
            <span>All calculations run locally in your browser.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
