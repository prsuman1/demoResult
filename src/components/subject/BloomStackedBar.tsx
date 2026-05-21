import type { BloomBucket } from "@/types";
import { cn } from "@/lib/utils";

type Props = {
  buckets: BloomBucket[];
};

const colors: Record<BloomBucket["level"], string> = {
  Remember: "bg-sky-400",
  Understand: "bg-indigo-400",
  Apply: "bg-violet-400",
  Analyze: "bg-fuchsia-400",
  Evaluate: "bg-rose-400",
  Create: "bg-amber-400",
};

export function BloomStackedBar({ buckets }: Props) {
  const totalMax = buckets.reduce((s, b) => s + b.marksMax, 0);

  return (
    <section className="surface p-5 sm:p-6">
      <div className="mb-3">
        <h2 className="text-base font-semibold tracking-tight">
          Bloom&rsquo;s taxonomy breakdown
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Where the marks were available, and how Riya performed at each cognitive level.
        </p>
      </div>

      <div className="flex h-3 w-full overflow-hidden rounded-full bg-black/[0.04]">
        {buckets.map((b) => (
          <div
            key={b.level}
            className={cn("h-full", colors[b.level])}
            style={{ width: `${(b.marksMax / totalMax) * 100}%` }}
            title={`${b.level}: ${b.marksObtained}/${b.marksMax}`}
          />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {buckets.map((b) => {
          const pct = Math.round((b.marksObtained / b.marksMax) * 100);
          return (
            <div key={b.level} className="rounded-md bg-muted/40 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-foreground">
                  <span
                    className={cn("h-2 w-2 rounded-full", colors[b.level])}
                  />
                  {b.level}
                </span>
                <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                  {b.marksObtained}/{b.marksMax}
                </span>
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-black/[0.05]">
                <div
                  className={cn("h-full rounded-full", colors[b.level])}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
