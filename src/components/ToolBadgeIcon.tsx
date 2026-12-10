import type { ToolAccentColor, ToolIconKind } from "@/lib/site-config";

interface ToolBadgeIconProps {
  kind: ToolIconKind;
  color: ToolAccentColor;
  size?: "sm" | "md" | "lg";
}

const PALETTE: Record<
  ToolAccentColor,
  { bg: string; soft: string; stroke: string; fill: string }
> = {
  indigo: {
    bg: "bg-indigo-50 border-indigo-100",
    soft: "#C7D2FE",
    stroke: "#4F46E5",
    fill: "#4F46E5",
  },
  violet: {
    bg: "bg-violet-50 border-violet-100",
    soft: "#DDD6FE",
    stroke: "#7C3AED",
    fill: "#7C3AED",
  },
  teal: {
    bg: "bg-teal-50 border-teal-100",
    soft: "#99F6E4",
    stroke: "#0D9488",
    fill: "#0D9488",
  },
  cyan: {
    bg: "bg-cyan-50 border-cyan-100",
    soft: "#A5F3FC",
    stroke: "#0891B2",
    fill: "#0891B2",
  },
  emerald: {
    bg: "bg-emerald-50 border-emerald-100",
    soft: "#A7F3D0",
    stroke: "#059669",
    fill: "#059669",
  },
  amber: {
    bg: "bg-amber-50 border-amber-100",
    soft: "#FDE68A",
    stroke: "#D97706",
    fill: "#D97706",
  },
  rose: {
    bg: "bg-rose-50 border-rose-100",
    soft: "#FECDD3",
    stroke: "#E11D48",
    fill: "#E11D48",
  },
  sky: {
    bg: "bg-sky-50 border-sky-100",
    soft: "#BAE6FD",
    stroke: "#0284C7",
    fill: "#0284C7",
  },
};

export function ToolBadgeIcon({
  kind,
  color,
  size = "md",
}: ToolBadgeIconProps) {
  const p = PALETTE[color];
  const boxCls =
    size === "sm"
      ? "h-7 w-7 rounded-lg"
      : size === "lg"
        ? "h-12 w-12 rounded-2xl"
        : "h-11 w-11 rounded-xl";
  const svgCls =
    size === "sm" ? "h-4 w-4" : size === "lg" ? "h-7 w-7" : "h-6 w-6";

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border ${p.bg} ${boxCls}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" fill="none" className={svgCls}>
        {kind === "tax" && (
          <>
            <rect x="4" y="4" width="14" height="14" rx="3.5" fill={p.soft} />
            <rect x="14" y="14" width="14" height="14" rx="3.5" fill={p.fill} />
            <path
              d="M18 24l6-6M18.5 18.5h.01M23.5 23.5h.01"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </>
        )}
        {kind === "invoice" && (
          <>
            <rect x="5" y="4" width="15" height="19" rx="3" fill={p.soft} />
            <rect x="12" y="9" width="15" height="19" rx="3" fill={p.fill} />
            <path
              d="M16 15h7M16 19h7M16 23h4"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        )}
        {kind === "quote" && (
          <>
            <rect x="4" y="6" width="15" height="17" rx="3" fill={p.soft} />
            <rect x="13" y="9" width="15" height="17" rx="3" fill={p.fill} />
            <path
              d="M17.5 17.5l2.2 2.2 4.3-4.4"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        {kind === "expense" && (
          <>
            <rect x="4" y="5" width="16" height="14" rx="3" fill={p.soft} />
            <rect x="12" y="13" width="16" height="14" rx="3" fill={p.fill} />
            <path
              d="M16 20h8M20 16v8"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </>
        )}
        {kind === "rate" && (
          <>
            <rect x="4" y="12" width="13" height="15" rx="3" fill={p.soft} />
            <rect x="15" y="5" width="13" height="22" rx="3" fill={p.fill} />
            <path
              d="M19 14l2.5-2.5L24 14M21.5 11.5V21"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        {kind === "llc" && (
          <>
            <rect x="4" y="8" width="14" height="19" rx="3" fill={p.soft} />
            <rect x="14" y="5" width="14" height="22" rx="3" fill={p.fill} />
            <path
              d="M18.5 11h2M21.5 11h2M18.5 15h2M21.5 15h2M20 27v-6h2v6"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        )}
        {kind === "hustle" && (
          <>
            <rect x="5" y="14" width="12" height="13" rx="3" fill={p.soft} />
            <rect x="15" y="6" width="12" height="21" rx="3" fill={p.fill} />
            <path
              d="M8 10l6-4 5 3 6-4"
              stroke={p.stroke}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        {kind === "loan" && (
          <>
            <rect x="4" y="5" width="14" height="14" rx="3" fill={p.soft} />
            <rect x="14" y="13" width="14" height="14" rx="3" fill={p.fill} />
            <path
              d="M17.5 20h7M21 16.5l3.5 3.5-3.5 3.5"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        {kind === "runway" && (
          <>
            <rect x="4" y="13" width="15" height="14" rx="3" fill={p.soft} />
            <rect x="13" y="5" width="15" height="15" rx="3" fill={p.fill} />
            <path
              d="M17 15l3-3 2 2 3-4"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        {kind === "margin" && (
          <>
            <rect x="4" y="4" width="14" height="14" rx="3" fill={p.soft} />
            <rect x="14" y="14" width="14" height="14" rx="3" fill={p.fill} />
            <path
              d="M18 21h6M18 17.5h4M18 24.5h3"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        )}
        {kind === "ai-stack" && (
          <>
            <rect x="4" y="5" width="14" height="14" rx="3.5" fill={p.soft} />
            <rect x="14" y="13" width="14" height="14" rx="3.5" fill={p.fill} />
            <path
              d="M21 16.5v7M17.5 20h7"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </>
        )}
        {kind === "quarterly" && (
          <>
            <rect x="4" y="6" width="15" height="15" rx="3" fill={p.soft} />
            <rect x="13" y="11" width="15" height="15" rx="3" fill={p.fill} />
            <path
              d="M17 16h7M17 20h4M23 20h1"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </span>
  );
}
