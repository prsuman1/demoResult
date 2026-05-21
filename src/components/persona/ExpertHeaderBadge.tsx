import { cn } from "@/lib/utils";
import type { PersonaId } from "@/types";
import { personas } from "@/data/personas";
import { ExpertAvatar } from "./ExpertAvatar";
import { ConfidenceMeter } from "./ConfidenceMeter";

type Props = {
  personaId: PersonaId;
  customRole?: string;
  confidence: number;
  itemsExamined: string;
  durationMs: number;
  className?: string;
};

export function ExpertHeaderBadge({
  personaId,
  customRole,
  confidence,
  itemsExamined,
  durationMs,
  className,
}: Props) {
  const persona = personas[personaId];
  const role = customRole ?? `${persona.name} · ${persona.baseRole}`;

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <ExpertAvatar personaId={personaId} pulse />
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-semibold tracking-tight text-foreground">
            {role}
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:inline">
            AI agent
          </span>
        </div>
        <ConfidenceMeter
          personaId={personaId}
          confidence={confidence}
          itemsExamined={itemsExamined}
          durationMs={durationMs}
          className="mt-0.5"
        />
      </div>
    </div>
  );
}
