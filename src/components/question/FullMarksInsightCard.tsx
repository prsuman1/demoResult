import type { QuestionAnalysis } from "@/types";
import { cn } from "@/lib/utils";
import { Sparkles, Zap, Eye } from "lucide-react";

type Props = {
  insight: NonNullable<QuestionAnalysis["fullMarksInsight"]>;
};

export function FullMarksInsightCard({ insight }: Props) {
  return (
    <section className="surface-elevated overflow-hidden">
      <div className="border-b border-black/[0.04] bg-gradient-to-r from-maven-soft/60 via-maven-soft/30 to-transparent p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-maven/10 text-maven">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-base font-semibold tracking-tight text-foreground">
              Full marks &mdash; and here&rsquo;s the deeper insight
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Even when the score is full, Maven looks for efficiency, elegance,
              and hidden habit risks.
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 divide-y divide-black/[0.04] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <InsightCell
          icon={<Zap className="h-4 w-4 text-emerald-600" />}
          label="Efficiency"
          title={insight.efficiency.label}
          body={insight.efficiency.body}
          accent="emerald"
        />
        <InsightCell
          icon={<Sparkles className="h-4 w-4 text-indigo-600" />}
          label="Elegance"
          title={insight.elegance.label}
          body={insight.elegance.body}
          accent="indigo"
        />
        <InsightCell
          icon={<Eye className="h-4 w-4 text-amber-600" />}
          label="Hidden habit risk"
          title={insight.hiddenRisk.label}
          body={insight.hiddenRisk.body}
          accent="amber"
        />
      </div>
    </section>
  );
}

function InsightCell({
  icon,
  label,
  title,
  body,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  title: string;
  body: string;
  accent: "emerald" | "indigo" | "amber";
}) {
  const labelColor =
    accent === "emerald"
      ? "text-emerald-700"
      : accent === "indigo"
        ? "text-indigo-700"
        : "text-amber-700";
  return (
    <div className="space-y-2 p-5 sm:p-6">
      <div className="flex items-center gap-2">
        {icon}
        <span
          className={cn(
            "text-[10px] font-medium uppercase tracking-[0.14em]",
            labelColor,
          )}
        >
          {label}
        </span>
      </div>
      <div className="text-sm font-semibold leading-snug text-foreground">
        {title}
      </div>
      <div className="text-[13px] leading-relaxed text-muted-foreground">
        {body}
      </div>
    </div>
  );
}
