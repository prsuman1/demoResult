import type { Subject } from "@/types";
import { gradeFromPct } from "@/lib/utils";
import { Pill } from "@/components/ui/Pill";
import { Clock, Users, TrendingUp } from "lucide-react";

type Props = { subject: Subject };

export function SubjectHero({ subject }: Props) {
  const pct = subject.marksObtained / subject.maxMarks;
  const grade = gradeFromPct(pct);
  const vsClass = subject.marksObtained - subject.classAverage;

  return (
    <section className="surface-elevated overflow-hidden">
      <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[1fr_auto]">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-foreground/[0.04] text-2xl">
              {subject.icon}
            </span>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">
                {subject.name}
              </h1>
              <div className="text-xs text-muted-foreground">
                Taught by {subject.teacher}
              </div>
            </div>
          </div>
          <p className="max-w-2xl text-balance text-[15px] leading-relaxed text-muted-foreground">
            {subject.oneLineVerdict}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <MiniStat
              icon={<Clock className="h-3.5 w-3.5" />}
              label="Time on subject"
              value={`${subject.timeSpentMinutes}m`}
            />
            <MiniStat
              icon={<Users className="h-3.5 w-3.5" />}
              label="Class average"
              value={`${subject.classAverage}/100`}
            />
            <MiniStat
              icon={<TrendingUp className="h-3.5 w-3.5" />}
              label="vs class"
              value={`${vsClass >= 0 ? "+" : ""}${vsClass}`}
              tone={vsClass >= 0 ? "success" : "warning"}
            />
          </div>
        </div>

        <div className="flex w-full flex-col gap-3 rounded-xl border border-black/[0.06] bg-muted/40 p-4 lg:w-[260px]">
          <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Score
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-5xl font-semibold tabular-nums text-foreground">
              {subject.marksObtained}
            </span>
            <span className="font-mono text-2xl tabular-nums text-muted-foreground">
              / {subject.maxMarks}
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
              className="h-full rounded-full bg-gradient-to-r from-synth via-emerald-500 to-emerald-400"
              style={{ width: `${pct * 100}%` }}
            />
          </div>
          <Sparkline series={subject.growthSeries} />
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

function Sparkline({ series }: { series: number[] }) {
  const max = Math.max(...series);
  const min = Math.min(...series);
  const range = max - min || 1;
  const points = series
    .map((v, i) => {
      const x = (i / (series.length - 1)) * 100;
      const y = 100 - ((v - min) / range) * 100;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <div className="mt-1">
      <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
        Last 4 exams
      </div>
      <svg
        viewBox="0 0 100 30"
        preserveAspectRatio="none"
        className="mt-1 h-8 w-full"
      >
        <polyline
          fill="none"
          stroke="hsl(159, 84%, 39%)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="mt-0.5 flex items-center justify-between text-[10px] font-mono tabular-nums text-muted-foreground">
        {series.map((v, i) => (
          <span key={i}>{v}</span>
        ))}
      </div>
    </div>
  );
}
