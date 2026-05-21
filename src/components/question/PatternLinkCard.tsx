import Link from "next/link";
import type { QuestionAnalysis } from "@/types";
import { getQuestion } from "@/data/questions";
import { Network, ArrowRight } from "lucide-react";

type Props = {
  patternLinks: QuestionAnalysis["patternLinks"];
};

export function PatternLinkCard({ patternLinks }: Props) {
  if (!patternLinks.length) return null;

  return (
    <section className="surface p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Network className="h-4 w-4 text-muted-foreground" />
        <h2 className="text-base font-semibold tracking-tight">
          Patterns across this paper
        </h2>
      </div>
      <div className="space-y-3">
        {patternLinks.map((p, i) => (
          <div
            key={i}
            className="rounded-lg border border-black/[0.06] bg-muted/30 p-4"
          >
            <div className="text-sm font-semibold text-foreground">
              {p.patternName}
            </div>
            <div className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
              {p.description}
            </div>
            {p.relatedQuestionIds.length ? (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Linked questions
                </span>
                {p.relatedQuestionIds.map((qid) => {
                  const q = getQuestion(qid);
                  if (!q) return null;
                  return (
                    <Link
                      key={qid}
                      href={`/result/subject/${q.subjectId}/question/${q.id}`}
                      className="group inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground transition hover:border-maven hover:text-maven"
                    >
                      <span>
                        {q.subjectId.toUpperCase()} · Q{q.number}
                      </span>
                      <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
