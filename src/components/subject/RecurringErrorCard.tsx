import Link from "next/link";
import type { Subject } from "@/types";
import { getQuestion } from "@/data/questions";
import { Repeat2, ArrowRight } from "lucide-react";

type Props = { pattern: Subject["errorPattern"]; subjectId: string };

export function RecurringErrorCard({ pattern, subjectId }: Props) {
  return (
    <section className="surface overflow-hidden">
      <div className="border-l-[3px] border-l-amber-500 p-5 sm:p-6">
        <div className="flex items-center gap-2 text-amber-700">
          <Repeat2 className="h-4 w-4" />
          <span className="text-[11px] font-medium uppercase tracking-[0.14em]">
            Recurring error pattern
          </span>
        </div>
        <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground">
          {pattern.title}
        </h3>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
          {pattern.body}
        </p>
        {pattern.relatedQuestionIds.length ? (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Where it appears
            </span>
            {pattern.relatedQuestionIds.map((qid) => {
              const q = getQuestion(qid);
              if (!q) return null;
              return (
                <Link
                  key={qid}
                  href={`/result/subject/${subjectId}/question/${q.id}`}
                  className="group inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-700 transition hover:bg-amber-100"
                >
                  <span>Q{q.number}</span>
                  <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
