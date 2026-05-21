"use client";

import type { StepAnalysis } from "@/types";
import { cn } from "@/lib/utils";
import { Check, X, AlertTriangle, ChevronRight } from "lucide-react";
import { useState } from "react";

type Props = {
  steps: StepAnalysis[];
};

export function StepByStepAnalysis({ steps }: Props) {
  // Desktop: two-column side-by-side. Mobile: tab toggle.
  const [tab, setTab] = useState<"answer" | "analysis">("answer");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold tracking-tight">
            Step-by-step analysis
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Maven examined every line of the answer and matched it against the
            expected reasoning chain.
          </p>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
          <Legend tone="correct" label="Correct" />
          <Legend tone="partial" label="Partial" />
          <Legend tone="incorrect" label="Slip" />
        </div>
      </div>

      {/* Mobile tabs */}
      <div className="lg:hidden">
        <div className="inline-flex rounded-full border border-black/[0.06] bg-white p-0.5 text-xs font-medium">
          <button
            onClick={() => setTab("answer")}
            className={cn(
              "rounded-full px-3 py-1.5 transition",
              tab === "answer"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Student answer
          </button>
          <button
            onClick={() => setTab("analysis")}
            className={cn(
              "rounded-full px-3 py-1.5 transition",
              tab === "analysis"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Maven analysis
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div
          className={cn(
            "space-y-2 lg:block",
            tab === "answer" ? "block" : "hidden",
          )}
        >
          <div className="hidden text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground lg:block">
            Student&rsquo;s answer · OCR-rendered
          </div>
          {steps.map((s) => (
            <AnswerStep key={s.stepNumber} step={s} />
          ))}
        </div>
        <div
          className={cn(
            "space-y-2 lg:block",
            tab === "analysis" ? "block" : "hidden",
          )}
        >
          <div className="hidden text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground lg:block">
            Maven&rsquo;s verdict per step
          </div>
          {steps.map((s) => (
            <AnalysisStep key={s.stepNumber} step={s} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Legend({
  tone,
  label,
}: {
  tone: "correct" | "partial" | "incorrect";
  label: string;
}) {
  const dot =
    tone === "correct"
      ? "bg-emerald-500"
      : tone === "partial"
        ? "bg-amber-500"
        : "bg-rose-500";
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn("h-2 w-2 rounded-full", dot)} />
      {label}
    </span>
  );
}

function gutterTone(c: StepAnalysis["correctness"]) {
  if (c === "correct")
    return {
      border: "border-l-emerald-500",
      bg: "bg-emerald-50",
      icon: <Check className="h-3 w-3 text-emerald-700" />,
      ring: "ring-emerald-200",
      text: "text-emerald-700",
    };
  if (c === "partial")
    return {
      border: "border-l-amber-500",
      bg: "bg-amber-50",
      icon: <AlertTriangle className="h-3 w-3 text-amber-700" />,
      ring: "ring-amber-200",
      text: "text-amber-700",
    };
  return {
    border: "border-l-rose-500",
    bg: "bg-rose-50",
    icon: <X className="h-3 w-3 text-rose-700" />,
    ring: "ring-rose-200",
    text: "text-rose-700",
  };
}

function AnswerStep({ step }: { step: StepAnalysis }) {
  const tone = gutterTone(step.correctness);
  return (
    <div
      className={cn(
        "group relative rounded-lg border border-black/[0.06] bg-white p-3 pl-4 transition hover:shadow-soft",
        "border-l-[3px]",
        tone.border,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "inline-flex h-5 w-5 items-center justify-center rounded-full ring-1",
              tone.bg,
              tone.ring,
            )}
          >
            {tone.icon}
          </span>
          <span className="font-mono text-[11px] font-medium text-muted-foreground">
            Step {step.stepNumber}
          </span>
        </div>
        <span
          className={cn(
            "text-[10px] font-medium uppercase tracking-[0.12em]",
            tone.text,
          )}
        >
          {step.correctness}
        </span>
      </div>
      <div className="mt-2 font-mono text-[13px] leading-relaxed text-foreground">
        {step.studentWrote}
      </div>
      {step.mavenNote && step.correctness !== "correct" ? (
        <div className="mt-2 flex items-start gap-1.5 rounded-md bg-maven-soft/60 p-2 text-[11px] leading-snug text-maven">
          <span className="mt-0.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-maven" />
          <span>{step.mavenNote}</span>
        </div>
      ) : null}
    </div>
  );
}

function AnalysisStep({ step }: { step: StepAnalysis }) {
  const tone = gutterTone(step.correctness);
  return (
    <div
      className={cn(
        "relative rounded-lg border border-black/[0.06] bg-white p-3",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "inline-flex h-5 w-5 items-center justify-center rounded-full ring-1",
              tone.bg,
              tone.ring,
            )}
          >
            {tone.icon}
          </span>
          <span className="font-mono text-[11px] font-medium text-muted-foreground">
            Step {step.stepNumber}
          </span>
          <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-foreground/70">
            {step.skillTested}
          </span>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
          {Math.round(step.scoreShare * 100)}% weight
        </span>
      </div>
      <div className="mt-2 space-y-2 text-[12.5px] leading-relaxed">
        <Row label="Expected">{step.expected}</Row>
        <Row label="Evidence">{step.evidence}</Row>
        {step.correctness !== "correct" ? (
          <Row label="Maven note" tone="maven">
            {step.mavenNote}
          </Row>
        ) : null}
      </div>
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-black/[0.05]">
        <div
          className={cn(
            "h-full rounded-full",
            step.correctness === "correct"
              ? "bg-emerald-500"
              : step.correctness === "partial"
                ? "bg-amber-500"
                : "bg-rose-500",
          )}
          style={{ width: `${Math.max(8, step.scoreShare * 100)}%` }}
        />
      </div>
    </div>
  );
}

function Row({
  label,
  children,
  tone,
}: {
  label: string;
  children: React.ReactNode;
  tone?: "maven";
}) {
  return (
    <div className="flex items-start gap-2">
      <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground/50" />
      <div>
        <span
          className={cn(
            "mr-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em]",
            tone === "maven" ? "text-maven" : "text-muted-foreground",
          )}
        >
          {label}
        </span>
        <span
          className={cn(tone === "maven" ? "text-foreground" : "text-foreground/85")}
        >
          {children}
        </span>
      </div>
    </div>
  );
}
