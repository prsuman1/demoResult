import type { TopicMastery } from "@/types";
import { cn, masteryLabel } from "@/lib/utils";

type Props = { topic: TopicMastery };

export function TopicMasteryRow({ topic }: Props) {
  const pct = Math.round(topic.mastery * 100);
  const { label, tone } = masteryLabel(topic.mastery);
  const barColor =
    tone === "success"
      ? "bg-emerald-500"
      : tone === "warning"
        ? "bg-amber-500"
        : tone === "danger"
          ? "bg-rose-500"
          : "bg-slate-400";
  const labelTone =
    tone === "success"
      ? "text-emerald-700 bg-emerald-50 border-emerald-200"
      : tone === "warning"
        ? "text-amber-700 bg-amber-50 border-amber-200"
        : tone === "danger"
          ? "text-rose-700 bg-rose-50 border-rose-200"
          : "text-slate-600 bg-muted border-black/[0.06]";

  return (
    <div className="rounded-lg border border-black/[0.06] bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-foreground">
            {topic.name}
          </span>
          <span
            className={cn(
              "rounded-full border px-2 py-0.5 text-[10px] font-medium",
              labelTone,
            )}
          >
            {label}
          </span>
        </div>
        <span className="font-mono text-[12px] tabular-nums text-muted-foreground">
          {pct}%
        </span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-black/[0.05]">
        <div
          className={cn("h-full rounded-full transition-all", barColor)}
          style={{ width: `${Math.max(2, pct)}%` }}
        />
      </div>
      <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
        {topic.note}
      </p>
    </div>
  );
}
