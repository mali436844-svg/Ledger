"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { updateGoogleConsent } from "@/lib/analytics";

const STORAGE_KEY = "dailyledger_cookie_consent_v1";
const LEGACY_STORAGE_KEY = "founderkit_cookie_consent_v1";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getClientSnapshot(): boolean {
  try {
    return (
      !window.localStorage.getItem(STORAGE_KEY) &&
      !window.localStorage.getItem(LEGACY_STORAGE_KEY)
    );
  } catch {
    return false;
  }
}

function getServerSnapshot(): boolean {
  return false;
}

export function CookieConsent() {
  const shouldShowFromStorage = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const [dismissed, setDismissed] = useState(false);
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    try {
      const saved =
        window.localStorage.getItem(STORAGE_KEY) ??
        window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (saved === "accepted") {
        updateGoogleConsent(true);
      } else if (saved === "essential") {
        updateGoogleConsent(false);
      }
    } catch {
      // Ignore storage errors
    }

    const onReopen = () => {
      setDismissed(false);
      setReopened(true);
    };
    window.addEventListener("dailyledger-open-cookie-consent", onReopen);
    return () => {
      window.removeEventListener("dailyledger-open-cookie-consent", onReopen);
    };
  }, []);

  const handleChoice = (choice: "accepted" | "essential") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore
    }
    updateGoogleConsent(choice === "accepted");
    setDismissed(true);
    setReopened(false);
  };

  if ((!shouldShowFromStorage && !reopened) || dismissed) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:p-5 print:hidden"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
          {`We use local browser storage to save your drafts and cookies for aggregate analytics and Google AdSense personalization. Read our `}
          <Link
            href="/privacy-policy"
            className="font-semibold text-indigo-700 underline"
          >
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleChoice("essential")}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice("accepted")}
            className="rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
