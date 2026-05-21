import { exam } from "@/data/exam";
import { Pill } from "@/components/ui/Pill";
import { gradeFromPct } from "@/lib/utils";
import { TrendingUp, Trophy, Users, Calendar } from "lucide-react";

export function ScoreHero() {
  const pct = exam.marksObtained / exam.totalMarks;
  const grade = gradeFromPct(pct);

  return (
    <section className="surface-elevated overflow-hidden">
      <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Pill tone="atlas" className="uppercase tracking-[0.14em]">
              Pre-Board · Mid-Term
            </Pill>
            <Pill tone="default" className="font-mono">
              {exam.termLabel}
            </Pill>
          </div>
          <h1 className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
            A complete AI-led analysis of every question, every subject and the
            whole exam.
          </h1>
          <p className="max-w-2xl text-balance text-[15px] leading-relaxed text-muted-foreground">
            Three agents collaborated on this report —{" "}
            <span className="font-medium text-foreground">Maven</span> examined
            each question step-by-step,{" "}
            <span className="font-medium text-foreground">Synth</span>{" "}
            synthesised patterns within each subject, and{" "}
            <span className="font-medium text-foreground">Atlas</span> connected
            the whole exam into actionable insight.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <MiniStat
              icon={<Calendar className="h-3.5 w-3.5" />}
              label="Date"
              value={exam.date}
            />
            <MiniStat
              icon={<Users className="h-3.5 w-3.5" />}
              label="Class size"
              value={`${exam.classSize}`}
            />
            <MiniStat
              icon={<Trophy className="h-3.5 w-3.5" />}
              label="Rank"
              value={`${exam.classRank}/${exam.classSize}`}
            />
            <MiniStat
              icon={<TrendingUp className="h-3.5 w-3.5" />}
              label="vs last exam"
              value={`+${exam.trendVsLast}%`}
              tone="success"
            />
          </div>
        </div>

        <div className="relative flex flex-col gap-3 rounded-xl border border-black/[0.06] bg-gradient-to-br from-white to-muted/40 p-6">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Overall score
            </div>
            <span className="font-mono text-[10px] text-muted-foreground">
              {exam.percentile}th percentile
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-5xl font-semibold tabular-nums text-foreground sm:text-6xl">
              {exam.marksObtained}
            </span>
            <span className="font-mono text-3xl tabular-nums text-muted-foreground">
              / {exam.totalMarks}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Pill tone="atlas" className="font-mono">
              Grade {grade}
            </Pill>
            <Pill tone="success" className="font-mono">
              {Math.round(pct * 100)}%
            </Pill>
          </div>
          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.05]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-atlas to-indigo-400"
              style={{ width: `${pct * 100}%` }}
            />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-3 border-t border-black/[0.04] pt-3 text-[12px]">
            <div>
              <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Attendance
              </div>
              <div className="mt-0.5 font-mono font-medium tabular-nums">
                {Math.round(exam.attendanceDuringTerm * 100)}%
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Examined by
              </div>
              <div className="mt-0.5 font-medium">3 AI agents</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MiniStat({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone?: "success" | "warning";
}) {
  const valueTone =
    tone === "success"
      ? "text-emerald-600"
      : tone === "warning"
        ? "text-amber-600"
        : "text-foreground";
  return (
    <span className="inline-flex items-center gap-2 text-[12px]">
      <span className="text-muted-foreground">{icon}</span>
      <span className="text-muted-foreground">{label}</span>
      <span className={`font-mono font-medium tabular-nums ${valueTone}`}>
        {value}
      </span>
    </span>
  );
}
