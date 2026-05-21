import Link from "next/link";
import type { Subject } from "@/types";
import { gradeFromPct, cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

type Props = { subject: Subject };

export function SubjectGridCard({ subject }: Props) {
  const pct = subject.marksObtained / subject.maxMarks;
  const grade = gradeFromPct(pct);
  const vsClass = subject.marksObtained - subject.classAverage;

  return (
    <Link
      href={`/result/subject/${subject.id}`}
      className="group surface overflow-hidden p-5 transition hover:border-synth/40 hover:shadow-card"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-foreground/[0.04] text-2xl">
            {subject.icon}
          </span>
          <div>
            <div className="text-sm font-semibold tracking-tight">
              {subject.name}
            </div>
            <div className="text-[11px] text-muted-foreground">
              Grade {grade} · {Math.round(pct * 100)}%
            </div>
          </div>
        </div>
        <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-synth" />
      </div>

      <div className="mt-4 flex items-baseline gap-1.5">
        <span className="font-mono text-3xl font-semibold tabular-nums text-foreground">
          {subject.marksObtained}
        </span>
        <span className="font-mono text-lg tabular-nums text-muted-foreground">
          / {subject.maxMarks}
        </span>
      </div>

      <Sparkline series={subject.growthSeries} />

      <div className="mt-3 flex items-center justify-between text-[11px]">
        <span className="text-muted-foreground">
          Class avg{" "}
          <span className="font-mono tabular-nums text-foreground">
            {subject.classAverage}
          </span>
        </span>
        <span
          className={cn(
            "font-mono tabular-nums font-medium",
            vsClass >= 0 ? "text-emerald-600" : "text-amber-600",
          )}
        >
          {vsClass >= 0 ? "+" : ""}
          {vsClass} vs class
        </span>
      </div>

      <div className="mt-4 border-t border-black/[0.04] pt-3">
        <div className="text-[10px] uppercase tracking-[0.14em] text-synth">
          Synth verdict
        </div>
        <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-muted-foreground">
          {subject.oneLineVerdict}
        </p>
      </div>
    </Link>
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
    <svg
      viewBox="0 0 100 30"
      preserveAspectRatio="none"
      className="mt-3 h-6 w-full"
    >
      <polyline
        fill="none"
        stroke="hsl(159, 84%, 39%)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
