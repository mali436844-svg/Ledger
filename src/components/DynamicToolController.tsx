"use client";

import { useState } from "react";
import {
  BookmarkPlus,
  Check,
  Eraser,
  RotateCcw,
  Share2,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import type { SavedScenario, ToolPreset } from "@/lib/use-tool-controller";

interface DynamicToolControllerProps<T extends object> {
  presets?: ToolPreset<T>[];
  onApplyPreset?: (id: string) => void;
  onResetEntities: () => void;
  onClearEntities?: () => void;
  hasBlankState?: boolean;
  onCopyShareUrl?: () => void;
  scenarios?: SavedScenario<T>[];
  onSaveScenario?: (name: string) => void;
  onLoadScenario?: (id: string) => void;
  onDeleteScenario?: (id: string) => void;
  statusNotice?: string | null;
  hydratedFromUrl?: boolean;
}

export function DynamicToolController<T extends object>({
  presets = [],
  onApplyPreset,
  onResetEntities,
  onClearEntities,
  hasBlankState = false,
  onCopyShareUrl,
  scenarios = [],
  onSaveScenario,
  onLoadScenario,
  onDeleteScenario,
  statusNotice,
  hydratedFromUrl = false,
}: DynamicToolControllerProps<T>) {
  const [savingOpen, setSavingOpen] = useState(false);
  const [scenarioName, setScenarioName] = useState("");

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSaveScenario) return;
    onSaveScenario(scenarioName);
    setScenarioName("");
    setSavingOpen(false);
  };

  return (
    <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:p-4 print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left: Live Dynamic Status + Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700">
            <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-600" />
            <span>Dynamic Controller</span>
          </span>

          {hydratedFromUrl && (
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
              Shared Scenario Loaded
            </span>
          )}

          {presets.length > 0 && onApplyPreset && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="hidden items-center gap-1 text-[11px] font-semibold text-slate-500 sm:inline-flex">
                <SlidersHorizontal className="h-3 w-3" />
                Presets:
              </span>
              {presets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onApplyPreset(p.id)}
                  className="rounded-lg border border-indigo-100 bg-indigo-50/70 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 transition hover:bg-indigo-100"
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Save Scenario + Share Link + Clear + Reset Entities */}
        <div className="flex flex-wrap items-center gap-2">
          {statusNotice && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
              <Check className="h-3.5 w-3.5" />
              {statusNotice}
            </span>
          )}

          {onSaveScenario && (
            <button
              type="button"
              onClick={() => setSavingOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <BookmarkPlus className="h-3.5 w-3.5 text-indigo-600" />
              <span>Save Scenario</span>
            </button>
          )}

          {onCopyShareUrl && (
            <button
              type="button"
              onClick={onCopyShareUrl}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Share2 className="h-3.5 w-3.5 text-indigo-600" />
              <span>Share</span>
            </button>
          )}

          {hasBlankState && onClearEntities && (
            <button
              type="button"
              onClick={onClearEntities}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <Eraser className="h-3.5 w-3.5 text-slate-500" />
              <span>Clear</span>
            </button>
          )}

          <button
            type="button"
            onClick={onResetEntities}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Entities</span>
          </button>
        </div>
      </div>

      {/* Save Scenario Form (Expandable with smooth transition) */}
      <div
        className={`grid transition-all duration-300 ease-out ${
          savingOpen ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <form
            onSubmit={handleSaveSubmit}
            className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3"
          >
            <input
              type="text"
              placeholder="Scenario name (e.g., Q4 High Growth)"
              value={scenarioName}
              onChange={(e) => setScenarioName(e.target.value)}
              className="min-w-[200px] flex-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs focus:border-indigo-600 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
            >
              Save to Browser
            </button>
          </form>
        </div>
      </div>

      {/* Saved Scenarios Bar */}
      {scenarios.length > 0 && onLoadScenario && (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          <span className="text-[11px] font-bold text-slate-500 uppercase">
            Saved:
          </span>
          {scenarios.map((sc) => (
            <div
              key={sc.id}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs"
            >
              <button
                type="button"
                onClick={() => onLoadScenario(sc.id)}
                className="font-semibold text-slate-800 hover:text-indigo-700"
              >
                {sc.name}
              </button>
              {onDeleteScenario && (
                <button
                  type="button"
                  aria-label={`Delete ${sc.name}`}
                  onClick={() => onDeleteScenario(sc.id)}
                  className="ml-1 text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
