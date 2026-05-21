import type { QuestionAnalysis, Question } from "@/types";
import { Users } from "lucide-react";

type Props = {
  comparison: QuestionAnalysis["classComparison"];
  question: Question;
};

export function ClassComparisonCard({ comparison, question }: Props) {
  const youPct = Math.round((question.marksObtained / question.marksMax) * 100);
  const classPct = Math.round(
    (comparison.classAverage / question.marksMax) * 100,
  );
  const mistakePct = Math.round(
    (comparison.sameMistakeCount / comparison.classSize) * 100,
  );

  return (
    <section className="surface p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Users className="h-4 w-4 text-muted-foreground" />
        <h2 className="text-base font-semibold tracking-tight">
          Compared with the class
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatBlock
          label="You"
          value={`${question.marksObtained} / ${question.marksMax}`}
          sub={`${youPct}%`}
          tone="indigo"
        />
        <StatBlock
          label="Class average"
          value={comparison.classAverage.toFixed(1)}
          sub={`${classPct}%`}
          tone="slate"
        />
        <StatBlock
          label="Same mistake"
          value={`${comparison.sameMistakeCount} / ${comparison.classSize}`}
          sub={`${mistakePct}% of class`}
          tone={mistakePct > 40 ? "rose" : "amber"}
        />
      </div>
      <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
        {comparison.note}
      </p>
    </section>
  );
}

function StatBlock({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone: "indigo" | "slate" | "amber" | "rose";
}) {
  const accent =
    tone === "indigo"
      ? "text-indigo-600"
      : tone === "slate"
        ? "text-slate-600"
        : tone === "amber"
          ? "text-amber-600"
          : "text-rose-600";
  return (
    <div className="rounded-lg border border-black/[0.06] bg-muted/30 p-4">
      <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-foreground">
        {value}
      </div>
      <div className={`mt-0.5 text-xs font-medium ${accent}`}>{sub}</div>
    </div>
  );
}
