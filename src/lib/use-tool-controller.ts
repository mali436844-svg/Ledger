"use client";

import { useCallback, useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

export interface ToolPreset<T> {
  id: string;
  label: string;
  values: Partial<T>;
}

export interface SavedScenario<T> {
  id: string;
  name: string;
  savedAt: string;
  values: T;
}

interface UseToolEntitiesOptions<T extends object> {
  toolKey: string;
  defaults: T;
  blankState?: Partial<T>;
  presets?: ToolPreset<T>[];
}

function encodeShareState<T>(data: T): string {
  try {
    const json = JSON.stringify(data);
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    bytes.forEach((b) => {
      bin += String.fromCharCode(b);
    });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  } catch {
    return "";
  }
}

function decodeShareState<T extends object>(
  token: string,
  defaults: T
): T | null {
  try {
    const padded = token.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(padded);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<T>;
    if (!parsed || typeof parsed !== "object") return null;
    return { ...defaults, ...parsed };
  } catch {
    return null;
  }
}

export function useToolEntities<T extends object>({
  toolKey,
  defaults,
  blankState,
  presets = [],
}: UseToolEntitiesOptions<T>) {
  const [entities, setEntities] = useState<T>(defaults);
  const [scenarios, setScenarios] = useState<SavedScenario<T>[]>([]);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [hydratedFromUrl, setHydratedFromUrl] = useState(false);

  const storageKey = `dailyledger_scenarios_${toolKey}`;
  const legacyStorageKey = `founderkit_scenarios_${toolKey}`;

  const flashNotice = useCallback((msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => {
      setStatusNotice((curr) => (curr === msg ? null : curr));
    }, 2200);
  }, []);

  // Load saved scenarios & optional ?s= URL state once on mount (async microtask avoids cascading sync effect lint)
  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const raw =
          window.localStorage.getItem(storageKey) ??
          window.localStorage.getItem(legacyStorageKey);
        if (raw) {
          const parsed = JSON.parse(raw) as SavedScenario<T>[];
          if (Array.isArray(parsed)) setScenarios(parsed);
        }
        const params = new URLSearchParams(window.location.search);
        const token = params.get("s");
        if (token) {
          const decoded = decodeShareState(token, defaults);
          if (decoded) {
            setEntities(decoded);
            setHydratedFromUrl(true);
          }
        }
      } catch {
        // Ignore storage or URL parse errors
      }
    });
    return () => {
      active = false;
    };
  }, [storageKey, legacyStorageKey, defaults]);

  const updateEntity = useCallback(<K extends keyof T>(key: K, value: T[K]) => {
    setEntities((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetEntities = useCallback(() => {
    setEntities(defaults);
    setHydratedFromUrl(false);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("s")) {
        url.searchParams.delete("s");
        window.history.replaceState({}, "", url.toString());
      }
    } catch {
      // Ignore history errors
    }
    trackEvent("tool_run", `/tools/${toolKey}`, "reset-entities");
    flashNotice("Entities reset to defaults");
  }, [defaults, flashNotice, toolKey]);

  const clearEntities = useCallback(() => {
    if (!blankState) {
      resetEntities();
      return;
    }
    setEntities({ ...defaults, ...blankState });
    trackEvent("tool_run", `/tools/${toolKey}`, "clear-entities");
    flashNotice("Cleared inputs");
  }, [blankState, defaults, flashNotice, resetEntities, toolKey]);

  const applyPreset = useCallback(
    (presetId: string) => {
      const found = presets.find((p) => p.id === presetId);
      if (!found) return;
      setEntities({ ...defaults, ...found.values });
      trackEvent("tool_run", `/tools/${toolKey}`, `preset:${presetId}`);
      flashNotice(`Loaded "${found.label}"`);
    },
    [defaults, flashNotice, presets, toolKey]
  );

  const saveScenario = useCallback(
    (name: string) => {
      const trimmed = name.trim() || `Scenario ${scenarios.length + 1}`;
      const nextItem: SavedScenario<T> = {
        id: `sc-${Date.now()}`,
        name: trimmed,
        savedAt: new Date().toISOString(),
        values: entities,
      };
      const updated = [nextItem, ...scenarios].slice(0, 6);
      setScenarios(updated);
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      flashNotice(`Saved "${trimmed}"`);
    },
    [entities, flashNotice, scenarios, storageKey]
  );

  const loadScenario = useCallback(
    (id: string) => {
      const found = scenarios.find((s) => s.id === id);
      if (!found) return;
      setEntities({ ...defaults, ...found.values });
      flashNotice(`Loaded "${found.name}"`);
    },
    [defaults, flashNotice, scenarios]
  );

  const deleteScenario = useCallback(
    (id: string) => {
      const updated = scenarios.filter((s) => s.id !== id);
      setScenarios(updated);
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(updated));
      } catch {
        // Ignore
      }
    },
    [scenarios, storageKey]
  );

  const copyShareUrl = useCallback(async () => {
    const token = encodeShareState(entities);
    if (!token) return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("s", token);
      window.history.replaceState({}, "", url.toString());
      await navigator.clipboard.writeText(url.toString());
      trackEvent("export", `/tools/${toolKey}`, "share-link");
      flashNotice("Shareable link copied!");
    } catch {
      flashNotice("Share URL updated in address bar");
    }
  }, [entities, flashNotice, toolKey]);

  return {
    entities,
    setEntities,
    updateEntity,
    resetEntities,
    clearEntities,
    applyPreset,
    scenarios,
    saveScenario,
    loadScenario,
    deleteScenario,
    copyShareUrl,
    statusNotice,
    hydratedFromUrl,
    hasBlankState: Boolean(blankState),
  };
}
