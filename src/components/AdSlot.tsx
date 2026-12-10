"use client";

import { useEffect, useRef } from "react";
import { SITE_CONFIG } from "@/lib/site-config";

interface AdSlotProps {
  slotId?: string;
  format?: "auto" | "horizontal" | "rectangle";
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

function resolveNumericSlotId(
  explicitSlotId: string | undefined,
  format: "auto" | "horizontal" | "rectangle"
): string {
  if (explicitSlotId && /^\d{6,16}$/.test(explicitSlotId.trim())) {
    return explicitSlotId.trim();
  }
  const envSlot =
    format === "rectangle"
      ? SITE_CONFIG.adsenseSlotRectangle || SITE_CONFIG.adsenseSlotHorizontal
      : SITE_CONFIG.adsenseSlotHorizontal || SITE_CONFIG.adsenseSlotRectangle;

  return /^\d{6,16}$/.test(envSlot.trim()) ? envSlot.trim() : "";
}

/**
 * Policy-compliant, zero-CLS Google AdSense container.
 * Renders manual display <ins> units only when both NEXT_PUBLIC_ADSENSE_CLIENT_ID
 * and a valid numeric AdSense data-ad-slot ID are configured.
 * During AdSense review (or when only Auto Ads are enabled via client ID),
 * this returns null so no invalid slot errors occur in browser console.
 */
export function AdSlot({
  slotId,
  format = "auto",
  className = "",
}: AdSlotProps) {
  const pushedRef = useRef(false);
  const clientId = SITE_CONFIG.adsenseClientId;
  const numericSlotId = resolveNumericSlotId(slotId, format);

  useEffect(() => {
    if (!clientId || !numericSlotId || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // Ignore AdSense push errors during ad-blocker or local preview
    }
  }, [clientId, numericSlotId]);

  if (!clientId || !numericSlotId) {
    return null;
  }

  const minHeightClass =
    format === "horizontal"
      ? "min-h-[90px]"
      : format === "rectangle"
        ? "min-h-[250px]"
        : "min-h-[100px]";

  return (
    <aside
      aria-label="Advertisement"
      className={`my-6 w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/70 p-2 text-center print:hidden ${minHeightClass} ${className}`}
    >
      <p className="mb-1 text-[10px] font-medium tracking-wider text-slate-400 uppercase">
        Advertisement
      </p>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={numericSlotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
