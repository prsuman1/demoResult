import { cn } from "@/lib/utils";
import { TrendingUp, AlertCircle, ShieldAlert } from "lucide-react";
import type { OverallNarrative } from "@/types";

type Props = { insight: OverallNarrative["keyInsights"][number] };

export function KeyInsightCard({ insight }: Props) {
  const cfg =
    insight.kind === "strength"
      ? {
          icon: <TrendingUp className="h-4 w-4" />,
          tag: "Strength",
          accent: "border-l-emerald-500",
          chip: "bg-emerald-50 text-emerald-700 border-emerald-200",
          gradient: "from-emerald-50/60",
        }
      : insight.kind === "gap"
        ? {
            icon: <AlertCircle className="h-4 w-4" />,
            tag: "Hidden gap",
            accent: "border-l-amber-500",
            chip: "bg-amber-50 text-amber-700 border-amber-200",
            gradient: "from-amber-50/60",
          }
        : {
            icon: <ShieldAlert className="h-4 w-4" />,
            tag: "Future risk",
            accent: "border-l-rose-500",
            chip: "bg-rose-50 text-rose-700 border-rose-200",
            gradient: "from-rose-50/60",
          };
  return (
    <div
      className={cn(
        "surface overflow-hidden border-l-[3px]",
        cfg.accent,
      )}
    >
      <div
        className={cn(
          "p-4 sm:p-5 bg-gradient-to-r to-transparent",
          cfg.gradient,
        )}
      >
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em]",
              cfg.chip,
            )}
          >
            <span className="inline-flex items-center gap-1">
              {cfg.icon}
              {cfg.tag}
            </span>
          </span>
        </div>
        <h3 className="mt-2 text-sm font-semibold text-foreground">
          {insight.title}
        </h3>
        <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
          {insight.body}
        </p>
      </div>
    </div>
  );
}
