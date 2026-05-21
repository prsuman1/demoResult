import type { Subject } from "@/types";
import { cn } from "@/lib/utils";
import { AlertTriangle, Info, ShieldAlert } from "lucide-react";

type Props = { risk: Subject["crossClassRisk"] };

export function CrossClassRiskAlert({ risk }: Props) {
  const tone =
    risk.severity === "critical"
      ? {
          accent: "border-l-rose-500",
          chip: "bg-rose-50 text-rose-700 border-rose-200",
          icon: <ShieldAlert className="h-4 w-4 text-rose-600" />,
          label: "Critical · Class 11 risk",
        }
      : risk.severity === "watch"
        ? {
            accent: "border-l-amber-500",
            chip: "bg-amber-50 text-amber-700 border-amber-200",
            icon: <AlertTriangle className="h-4 w-4 text-amber-600" />,
            label: "Watch · Class 11 risk",
          }
        : {
            accent: "border-l-sky-500",
            chip: "bg-sky-50 text-sky-700 border-sky-200",
            icon: <Info className="h-4 w-4 text-sky-600" />,
            label: "Note · Class 11 horizon",
          };

  return (
    <section className={cn("surface overflow-hidden")}>
      <div className={cn("border-l-[3px] p-5 sm:p-6", tone.accent)}>
        <div className="flex items-center gap-2">
          {tone.icon}
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em]",
              tone.chip,
            )}
          >
            {tone.label}
          </span>
        </div>
        <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground">
          {risk.headline}
        </h3>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
          {risk.detail}
        </p>
      </div>
    </section>
  );
}
