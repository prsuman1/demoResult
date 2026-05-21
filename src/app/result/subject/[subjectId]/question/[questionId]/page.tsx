import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/shell/AppShell";
import { ExpertCommentaryBlock } from "@/components/persona/ExpertCommentaryBlock";
import { QuestionHero } from "@/components/question/QuestionHero";
import { StepByStepAnalysis } from "@/components/question/StepByStepAnalysis";
import { FullMarksInsightCard } from "@/components/question/FullMarksInsightCard";
import { ConceptScoreBars } from "@/components/question/ConceptScoreBars";
import { ClassComparisonCard } from "@/components/question/ClassComparisonCard";
import { PatternLinkCard } from "@/components/question/PatternLinkCard";
import { IdealSolutionCollapsible } from "@/components/question/IdealSolutionCollapsible";
import { Pill } from "@/components/ui/Pill";
import { getSubject } from "@/data/subjects";
import { getQuestion, getQuestionsForSubject } from "@/data/questions";
import { getAnalysis } from "@/data/analyses";
import { mavenRoleFor } from "@/data/personas";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return getQuestionsForSubject("math")
    .concat(getQuestionsForSubject("science"))
    .concat(getQuestionsForSubject("english"))
    .concat(getQuestionsForSubject("hindi"))
    .concat(getQuestionsForSubject("sst"))
    .map((q) => ({ subjectId: q.subjectId, questionId: q.id }));
}

type Params = { subjectId: string; questionId: string };

export default function QuestionDetailPage({ params }: { params: Params }) {
  const subject = getSubject(params.subjectId);
  const question = getQuestion(params.questionId);
  const analysis = question ? getAnalysis(question.id) : undefined;

  if (!subject || !question || !analysis) {
    notFound();
  }

  const subjectQuestions = getQuestionsForSubject(subject.id);
  const idx = subjectQuestions.findIndex((q) => q.id === question.id);
  const prev = idx > 0 ? subjectQuestions[idx - 1] : undefined;
  const next =
    idx < subjectQuestions.length - 1 ? subjectQuestions[idx + 1] : undefined;

  return (
    <AppShell
      crumbs={[
        { label: "Overall result", href: "/result" },
        { label: subject.name, href: `/result/subject/${subject.id}` },
        { label: `Q${question.number}` },
      ]}
    >
      <div className="space-y-6">
        <QuestionHero question={question} subject={subject} />

        <ExpertCommentaryBlock
          personaId="maven"
          customRole={mavenRoleFor(subject.id)}
          confidence={analysis.confidence}
          itemsExamined={`examined ${analysis.steps.length} step${analysis.steps.length === 1 ? "" : "s"}`}
          durationMs={analysis.examinedDurationMs}
          verdictLine={analysis.oneLineVerdict}
        >
          {analysis.errorType !== "none" ? (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Pill tone="warning">Error type · {analysis.errorType}</Pill>
              {analysis.firstErrorStep ? (
                <Pill tone="default" className="font-mono">
                  First slip · step {analysis.firstErrorStep}
                </Pill>
              ) : null}
              {analysis.errorDetail ? (
                <p className="text-[13px] leading-relaxed text-muted-foreground">
                  {analysis.errorDetail}
                </p>
              ) : null}
            </div>
          ) : null}
        </ExpertCommentaryBlock>

        <section className="surface p-5 sm:p-6">
          <StepByStepAnalysis steps={analysis.steps} />
        </section>

        {analysis.fullMarksInsight ? (
          <FullMarksInsightCard insight={analysis.fullMarksInsight} />
        ) : null}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ConceptScoreBars conceptScores={analysis.conceptScores} />
          <ClassComparisonCard
            comparison={analysis.classComparison}
            question={question}
          />
        </div>

        <PatternLinkCard patternLinks={analysis.patternLinks} />

        <IdealSolutionCollapsible steps={analysis.idealSolution} />

        <nav className="flex flex-col items-stretch justify-between gap-3 pt-2 sm:flex-row">
          {prev ? (
            <Link
              href={`/result/subject/${subject.id}/question/${prev.id}`}
              className="group inline-flex items-center justify-start gap-2 rounded-lg border border-black/[0.06] bg-white px-4 py-3 text-sm transition hover:border-maven hover:shadow-soft"
            >
              <ArrowLeft className="h-4 w-4 text-muted-foreground transition group-hover:-translate-x-0.5 group-hover:text-maven" />
              <span>
                <span className="block text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  Previous
                </span>
                <span className="font-medium">
                  Q{prev.number} · {prev.bloomLevel}
                </span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/result/subject/${subject.id}/question/${next.id}`}
              className="group inline-flex items-center justify-end gap-2 rounded-lg border border-black/[0.06] bg-white px-4 py-3 text-sm transition hover:border-maven hover:shadow-soft"
            >
              <span className="text-right">
                <span className="block text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  Next
                </span>
                <span className="font-medium">
                  Q{next.number} · {next.bloomLevel}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-maven" />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </AppShell>
  );
}
