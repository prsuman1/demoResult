import Link from "next/link";
import type { Question } from "@/types";
import { getAnalysis } from "@/data/analyses";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  CircleDot,
  XCircle,
  ArrowRight,
} from "lucide-react";

type Props = { question: Question };

export function QuestionListRow({ question }: Props) {
  const analysis = getAnalysis(question.id);
  const Status =
    question.status === "full"
      ? CheckCircle2
      : question.status === "partial"
        ? CircleDot
        : XCircle;
  const statusTone =
    question.status === "full"
      ? "text-emerald-600 bg-emerald-50 border-emerald-200"
      : question.status === "partial"
        ? "text-amber-600 bg-amber-50 border-amber-200"
        : "text-rose-600 bg-rose-50 border-rose-200";

  return (
    <Link
      href={`/result/subject/${question.subjectId}/question/${question.id}`}
      className="group flex flex-col gap-2 rounded-lg border border-black/[0.06] bg-white p-4 transition hover:border-maven hover:shadow-soft sm:flex-row sm:items-center sm:gap-4"
    >
      <div className="flex items-center gap-3 sm:w-[140px] sm:shrink-0">
        <span
          className={cn(
            "inline-flex h-7 w-7 items-center justify-center rounded-full border",
            statusTone,
          )}
        >
          <Status className="h-3.5 w-3.5" />
        </span>
        <div className="font-mono text-[12px]">
          <div className="font-medium text-foreground">
            Q{question.number}
          </div>
          <div className="text-[11px] text-muted-foreground">
            {question.marksObtained}/{question.marksMax}m
          </div>
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 text-[13.5px] leading-snug text-foreground sm:line-clamp-1">
          {question.text}
        </p>
        {analysis ? (
          <p className="mt-0.5 line-clamp-1 text-[12px] text-muted-foreground">
            <span className="font-medium text-maven">Maven · </span>
            {analysis.oneLineVerdict}
          </p>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="hidden text-[11px] text-muted-foreground sm:inline">
          {question.bloomLevel}
        </span>
        <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-maven" />
      </div>
    </Link>
  );
}
