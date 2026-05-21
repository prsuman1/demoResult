import type { QuestionAnalysis } from "@/types";
import { cn } from "@/lib/utils";

type Props = { conceptScores: QuestionAnalysis["conceptScores"] };

export function ConceptScoreBars({ conceptScores }: Props) {
  if (!conceptScores.length) return null;

  return (
    <section className="surface p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold tracking-tight">
            Concept mastery — this question
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Each tagged concept scored independently. Strong setup can coexist
            with a weak procedural concept.
          </p>
        </div>
      </div>
      <div className="space-y-3">
        {conceptScores.map((c) => {
          const pct = Math.round(c.score * 100);
          const tone =
            c.score >= 0.8
              ? "bg-emerald-500"
              : c.score >= 0.4
                ? "bg-amber-500"
                : "bg-rose-500";
          return (
            <div key={c.concept}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-[12px] font-medium text-foreground">
                  {c.concept}
                </span>
                <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                  {pct}%
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-black/[0.05]">
                <div
                  className={cn("h-full rounded-full transition-all", tone)}
                  style={{ width: `${Math.max(2, pct)}%` }}
                />
              </div>
              <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                {c.evidence}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
