"use client";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(new Event("dailyledger-open-cookie-consent"))
      }
      className="text-xs text-slate-400 underline-offset-2 transition hover:text-white hover:underline"
    >
      Cookie Preferences
    </button>
  );
}
