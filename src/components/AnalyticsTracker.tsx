"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackEvent, trackPageView } from "@/lib/analytics";

export function AnalyticsTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastTrackedRef.current === pathname) return;
    lastTrackedRef.current = pathname;
    trackPageView(pathname);
    if (pathname.startsWith("/tools/")) {
      trackEvent("tool_run", pathname, pathname.replace("/tools/", ""));
    }
  }, [pathname]);

  return null;
}
