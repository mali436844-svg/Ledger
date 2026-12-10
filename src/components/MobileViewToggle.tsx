"use client";

export type MobileViewMode = "both" | "inputs" | "results";

interface MobileViewToggleProps {
  mode: MobileViewMode;
  onChange: (mode: MobileViewMode) => void;
}

const OPTIONS: Array<{ id: MobileViewMode; label: string }> = [
  { id: "both", label: "All" },
  { id: "inputs", label: "Edit Inputs" },
  { id: "results", label: "Live Results" },
];

export function MobileViewToggle({ mode, onChange }: MobileViewToggleProps) {
  const activeIdx = OPTIONS.findIndex((o) => o.id === mode);

  return (
    <div className="sticky top-[61px] z-30 mb-4 lg:hidden print:hidden">
      <div
        role="tablist"
        aria-label="Mobile calculator view mode"
        className="relative grid grid-cols-3 rounded-2xl border border-slate-200 bg-white/95 p-1 shadow-sm backdrop-blur"
      >
        {/* Sliding active pill */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/3)] rounded-xl bg-indigo-600 shadow-xs transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${activeIdx * 100}%)` }}
        />

        {OPTIONS.map((opt) => {
          const active = mode === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(opt.id)}
              className={`relative z-10 rounded-xl py-2 text-xs font-bold transition-colors duration-200 ${
                active ? "text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
