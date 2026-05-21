import Link from "next/link";
import type { OverallNarrative } from "@/types";
import { getQuestion } from "@/data/questions";
import { Network, ArrowRight } from "lucide-react";

type Props = { pattern: OverallNarrative["crossSubjectPattern"] };

export function CrossSubjectPatternCard({ pattern }: Props) {
  return (
    <section className="surface overflow-hidden border-l-[3px] border-l-atlas">
      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Network className="h-4 w-4 text-atlas" />
          <span className="rounded-full border border-atlas/20 bg-atlas-soft px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-atlas">
            Cross-subject pattern · Atlas
          </span>
        </div>
        <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground">
          {pattern.title}
        </h3>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
          {pattern.body}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {pattern.appearances.map((a) => (
            <div
              key={a.subjectId}
              className="rounded-md border border-black/[0.06] bg-muted/30 p-3"
            >
              <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                {a.subjectId.toUpperCase()}
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                {a.questionIds.map((qid) => {
                  const q = getQuestion(qid);
                  if (!q) return null;
                  return (
                    <Link
                      key={qid}
                      href={`/result/subject/${q.subjectId}/question/${q.id}`}
                      className="group inline-flex items-center gap-1 rounded-full border border-atlas/20 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-atlas transition hover:bg-atlas-soft"
                    >
                      Q{q.number}
                      <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
