import { cn } from "@/lib/utils";
import type { PersonaId } from "@/types";
import { ExpertHeaderBadge } from "./ExpertHeaderBadge";
import { Sparkles } from "lucide-react";

type Props = {
  personaId: PersonaId;
  customRole?: string;
  confidence: number;
  itemsExamined: string;
  durationMs: number;
  verdictLine?: string;
  paragraphs?: string[];
  children?: React.ReactNode;
  className?: string;
};

export function ExpertCommentaryBlock({
  personaId,
  customRole,
  confidence,
  itemsExamined,
  durationMs,
  verdictLine,
  paragraphs,
  children,
  className,
}: Props) {
  const accentBorder =
    personaId === "atlas"
      ? "border-l-atlas"
      : personaId === "synth"
        ? "border-l-synth"
        : "border-l-maven";

  const tagBg =
    personaId === "atlas"
      ? "bg-atlas-soft text-atlas"
      : personaId === "synth"
        ? "bg-synth-soft text-synth"
        : "bg-maven-soft text-maven";

  return (
    <section
      className={cn(
        "surface-elevated relative overflow-hidden border-l-[3px]",
        accentBorder,
        className,
      )}
    >
      <div className="flex flex-col gap-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <ExpertHeaderBadge
            personaId={personaId}
            customRole={customRole}
            confidence={confidence}
            itemsExamined={itemsExamined}
            durationMs={durationMs}
          />
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em]",
              tagBg,
            )}
          >
            <Sparkles className="h-3 w-3" />
            AI commentary
          </span>
        </div>

        {verdictLine ? (
          <p className="text-balance text-lg font-medium leading-snug text-foreground sm:text-xl">
            {verdictLine}
          </p>
        ) : null}

        {paragraphs ? (
          <div className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
            {paragraphs.map((p, i) => (
              <p key={i} className="text-pretty">
                {p}
              </p>
            ))}
          </div>
        ) : null}

        {children}
      </div>
    </section>
  );
}
