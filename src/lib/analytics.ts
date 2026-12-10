export interface LocalAnalyticsEvent {
  type: "pageview" | "tool_run" | "export" | "search";
  path: string;
  label?: string;
  timestamp: string;
}

export interface LocalAnalyticsStore {
  totalPageViews: number;
  totalToolRuns: number;
  totalExports: number;
  totalSearches: number;
  pageCounts: Record<string, number>;
  recentEvents: LocalAnalyticsEvent[];
}

const STORAGE_KEY = "dailyledger_analytics_v1";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
  }
}

function emptyStore(): LocalAnalyticsStore {
  return {
    totalPageViews: 0,
    totalToolRuns: 0,
    totalExports: 0,
    totalSearches: 0,
    pageCounts: {},
    recentEvents: [],
  };
}

function readStore(): LocalAnalyticsStore {
  if (typeof window === "undefined") {
    return emptyStore();
  }
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem("founderkit_analytics_v1");
    if (!raw) {
      return emptyStore();
    }
    const parsed = JSON.parse(raw) as Partial<LocalAnalyticsStore>;
    return {
      totalPageViews: parsed.totalPageViews ?? 0,
      totalToolRuns: parsed.totalToolRuns ?? 0,
      totalExports: parsed.totalExports ?? 0,
      totalSearches: parsed.totalSearches ?? 0,
      pageCounts: parsed.pageCounts ?? {},
      recentEvents: Array.isArray(parsed.recentEvents)
        ? parsed.recentEvents
        : [],
    };
  } catch {
    return emptyStore();
  }
}

function writeStore(store: LocalAnalyticsStore): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    window.dispatchEvent(new Event("dailyledger-analytics-updated"));
  } catch {
    // Ignore storage quota errors
  }
}

export function trackPageView(path: string): void {
  if (typeof window === "undefined") return;
  const store = readStore();
  store.totalPageViews += 1;
  store.pageCounts[path] = (store.pageCounts[path] ?? 0) + 1;
  const ev: LocalAnalyticsEvent = {
    type: "pageview",
    path,
    timestamp: new Date().toISOString(),
  };
  store.recentEvents = [ev, ...store.recentEvents].slice(0, 40);
  writeStore(store);

  if (typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_path: path,
      page_title: document.title,
    });
  }
}

export function trackEvent(
  type: "tool_run" | "export" | "search",
  path: string,
  label?: string
): void {
  if (typeof window === "undefined") return;
  const store = readStore();
  if (type === "tool_run") store.totalToolRuns += 1;
  if (type === "export") store.totalExports += 1;
  if (type === "search") store.totalSearches += 1;
  const ev: LocalAnalyticsEvent = {
    type,
    path,
    label,
    timestamp: new Date().toISOString(),
  };
  store.recentEvents = [ev, ...store.recentEvents].slice(0, 40);
  writeStore(store);

  if (typeof window.gtag === "function") {
    window.gtag("event", type, {
      event_category: "engagement",
      event_label: label || path,
      page_path: path,
    });
  }
}

export function updateGoogleConsent(grantedAds: boolean): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("consent", "update", {
    ad_storage: grantedAds ? "granted" : "denied",
    ad_user_data: grantedAds ? "granted" : "denied",
    ad_personalization: grantedAds ? "granted" : "denied",
    analytics_storage: "granted",
  });
}

export function getLocalAnalyticsSummary(): LocalAnalyticsStore {
  return readStore();
}

export function resetLocalAnalytics(): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem("founderkit_analytics_v1");
    } catch {
      // Ignore
    }
  }
  writeStore(emptyStore());
}
