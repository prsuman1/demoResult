import type { OverallNarrative } from "@/types";
import { Compass } from "lucide-react";

type Props = { trajectory: OverallNarrative["futureTrajectory"] };

export function FutureTrajectoryCard({ trajectory }: Props) {
  const [lo, hi] = trajectory.projectedRangePct;

  return (
    <section className="surface overflow-hidden border-l-[3px] border-l-indigo-500">
      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-indigo-600" />
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-indigo-700">
            Future trajectory · Atlas
          </span>
        </div>
        <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground">
          {trajectory.headline}
        </h3>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
          {trajectory.body}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Box label="Target">
            <div className="font-medium text-foreground">
              {trajectory.targetClass}
            </div>
          </Box>
          <Box label="Projected range">
            <div className="font-mono text-lg font-semibold tabular-nums text-foreground">
              {lo}–{hi}%
            </div>
          </Box>
          <Box label="Limiting factor">
            <div className="font-medium text-foreground">
              {trajectory.limitingFactor}
            </div>
          </Box>
        </div>

        <div className="mt-4">
          <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Projection band
          </div>
          <div className="relative mt-1.5 h-2 w-full overflow-hidden rounded-full bg-black/[0.05]">
            <div
              className="absolute h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-300"
              style={{ left: `${lo}%`, width: `${hi - lo}%` }}
            />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[10px] tabular-nums text-muted-foreground">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Box({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-md border border-black/[0.06] bg-muted/30 p-3">
      <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 text-sm">{children}</div>
    </div>
  );
}
