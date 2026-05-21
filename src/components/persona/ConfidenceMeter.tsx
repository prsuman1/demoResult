import { cn } from "@/lib/utils";
import type { PersonaId } from "@/types";

type Props = {
  personaId: PersonaId;
  confidence: number;
  itemsExamined: string;
  durationMs: number;
  className?: string;
};

export function ConfidenceMeter({
  personaId,
  confidence,
  itemsExamined,
  durationMs,
  className,
}: Props) {
  const accent =
    personaId === "atlas"
      ? "text-atlas"
      : personaId === "synth"
        ? "text-synth"
        : "text-maven";

  const dot =
    personaId === "atlas"
      ? "bg-atlas"
      : personaId === "synth"
        ? "bg-synth"
        : "bg-maven";

  const duration =
    durationMs >= 1000
      ? `${(durationMs / 1000).toFixed(1)}s`
      : `${durationMs}ms`;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground",
        className,
      )}
    >
      <span className="inline-flex items-center gap-1.5">
        <span className={cn("h-1.5 w-1.5 rounded-full", dot)} />
        <span className={cn("font-mono tabular-nums font-medium", accent)}>
          {Math.round(confidence * 100)}%
        </span>
        <span>confidence</span>
      </span>
      <span className="text-muted-foreground/40">·</span>
      <span className="font-mono tabular-nums">{itemsExamined}</span>
      <span className="text-muted-foreground/40">·</span>
      <span className="font-mono tabular-nums">analyzed in {duration}</span>
    </div>
  );
}
