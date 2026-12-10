import { ToolBadgeIcon } from "@/components/ToolBadgeIcon";
import {
  ToolHeroVisual,
  type ToolVisualId,
} from "@/components/ToolHeroVisual";
import type { ToolAccentColor, ToolIconKind } from "@/lib/site-config";

interface ToolPageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  icon: ToolIconKind;
  color: ToolAccentColor;
  visualId: ToolVisualId;
  hideOnPrint?: boolean;
}

export function ToolPageHero({
  eyebrow,
  title,
  description,
  icon,
  color,
  visualId,
  hideOnPrint = false,
}: ToolPageHeroProps) {
  return (
    <header
      className={`mb-6 grid items-center gap-6 lg:grid-cols-12 ${
        hideOnPrint ? "print:hidden" : ""
      }`}
    >
      <div className="flex items-start gap-4 lg:col-span-8">
        <ToolBadgeIcon kind={icon} color={color} size="lg" />
        <div>
          <p className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {description}
          </p>
        </div>
      </div>

      <div className="lg:col-span-4">
        <ToolHeroVisual visualId={visualId} priority />
      </div>
    </header>
  );
}
