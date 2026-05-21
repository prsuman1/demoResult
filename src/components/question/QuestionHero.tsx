import type { Question, Subject } from "@/types";
import { Pill } from "@/components/ui/Pill";
import { cn } from "@/lib/utils";
import { CheckCircle2, CircleDot, XCircle } from "lucide-react";

type Props = {
  question: Question;
  subject: Subject;
};

export function QuestionHero({ question, subject }: Props) {
  const StatusIcon =
    question.status === "full"
      ? CheckCircle2
      : question.status === "partial"
        ? CircleDot
        : XCircle;
  const statusTone =
    question.status === "full"
      ? "text-emerald-600"
      : question.status === "partial"
        ? "text-amber-600"
        : "text-rose-600";
  const statusLabel =
    question.status === "full"
      ? "Full marks"
      : question.status === "partial"
        ? "Partial credit"
        : "Marks lost";

  return (
    <section className="surface-elevated overflow-hidden">
      <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[1fr_auto]">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="default">
              <span className="font-mono tabular-nums">
                {subject.name} · Q{question.number}
              </span>
            </Pill>
            <Pill tone="atlas">{question.bloomLevel}</Pill>
            <Pill
              tone={
                question.difficulty === "Easy"
                  ? "success"
                  : question.difficulty === "Medium"
                    ? "warning"
                    : "danger"
              }
            >
              {question.difficulty}
            </Pill>
            {question.examplarTag ? (
              <Pill tone="maven">★ {question.examplarTag}</Pill>
            ) : null}
          </div>
          <h1 className="text-balance text-lg font-medium leading-snug text-foreground sm:text-xl">
            {question.text}
          </h1>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Concepts tested
            </span>
            {question.concepts.map((c) => (
              <Pill key={c} tone="default" className="font-mono text-[11px]">
                {c}
              </Pill>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Non-technical skills
            </span>
            {question.nonTechnicalSkills.map((s) => (
              <Pill key={s} tone="info">
                {s}
              </Pill>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col items-start gap-3 rounded-xl border border-black/[0.06] bg-muted/40 p-4 lg:w-[260px]">
          <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Marks
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-4xl font-semibold tabular-nums text-foreground">
              {question.marksObtained}
            </span>
            <span className="font-mono text-2xl tabular-nums text-muted-foreground">
              / {question.marksMax}
            </span>
          </div>
          <div
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-medium",
              statusTone,
            )}
          >
            <StatusIcon className="h-4 w-4" />
            {statusLabel}
          </div>
          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.05]">
            <div
              className={cn(
                "h-full rounded-full",
                question.status === "full"
                  ? "bg-emerald-500"
                  : question.status === "partial"
                    ? "bg-amber-500"
                    : "bg-rose-500",
              )}
              style={{
                width: `${(question.marksObtained / question.marksMax) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
