import Image from "next/image";

export type ToolVisualId =
  | "tax-planning"
  | "invoice-docs"
  | "expense-cashflow"
  | "startup-runway"
  | "llc-formation"
  | "ai-pricing";

const VISUAL_ASSETS: Record<
  ToolVisualId,
  { src: string; alt: string; caption: string; isSvg?: boolean }
> = {
  "tax-planning": {
    src: "/images/tools/tax-planning.jpg",
    alt: "1099 self-employment tax estimator and quarterly IRS Form 1040-ES planning dashboard",
    caption: "2026 IRS Schedule SE & 1040-ES Engine",
  },
  "invoice-docs": {
    src: "/images/tools/invoice-docs.svg",
    alt: "Free PDF invoice and client quote document builder preview",
    caption: "Print-to-PDF & Local Browser Drafts",
    isSvg: true,
  },
  "expense-cashflow": {
    src: "/images/tools/expense-cashflow.jpg",
    alt: "Daily Schedule C expense ledger, mileage tracker, and loan cashflow overview",
    caption: "Schedule C Ledger & Cashflow Math",
  },
  "startup-runway": {
    src: "/images/tools/startup-runway.svg",
    alt: "Startup cash runway projection, burn rate chart, and side-hustle profit trajectory",
    caption: "60-Month Cash & Break-Even Trajectory",
    isSvg: true,
  },
  "llc-formation": {
    src: "/images/tools/llc-formation.jpg",
    alt: "20-state LLC formation fee schedule and S-Corp election savings guide",
    caption: "20-State Filing Fees & S-Corp Simulator",
  },
  "ai-pricing": {
    src: "/images/tools/ai-pricing.jpg",
    alt: "Startup AI software stack optimizer and unit profit margin pricing calculator",
    caption: "Unit Economics & Lean AI Stack Optimization",
  },
};

export function ToolHeroVisual({
  visualId,
  priority = false,
}: {
  visualId: ToolVisualId;
  priority?: boolean;
}) {
  const asset = VISUAL_ASSETS[visualId];
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xs">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-50">
        <Image
          src={asset.src}
          alt={asset.alt}
          width={640}
          height={360}
          priority={priority}
          unoptimized={asset.isSvg}
          sizes="(max-width: 768px) 100vw, 380px"
          className="h-full w-full object-cover"
        />
      </div>
      <p className="mt-2 px-1 text-[11px] font-semibold text-slate-500">
        {asset.caption}
      </p>
    </div>
  );
}
