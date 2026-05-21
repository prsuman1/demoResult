import { notFound } from "next/navigation";
import { AppShell } from "@/components/shell/AppShell";
import { ExpertCommentaryBlock } from "@/components/persona/ExpertCommentaryBlock";
import { SubjectHero } from "@/components/subject/SubjectHero";
import { TopicMasteryRow } from "@/components/subject/TopicMasteryRow";
import { BloomStackedBar } from "@/components/subject/BloomStackedBar";
import { RecurringErrorCard } from "@/components/subject/RecurringErrorCard";
import { CrossClassRiskAlert } from "@/components/subject/CrossClassRiskAlert";
import { ConceptDependencyGraph } from "@/components/subject/ConceptDependencyGraph";
import { QuestionListRow } from "@/components/subject/QuestionListRow";
import { Pill } from "@/components/ui/Pill";
import { subjects, getSubject } from "@/data/subjects";
import { getQuestionsForSubject } from "@/data/questions";
import { subjectNarratives } from "@/data/narratives";
import { synthRoleFor } from "@/data/personas";

export const dynamicParams = false;

export function generateStaticParams() {
  return subjects.map((s) => ({ subjectId: s.id }));
}

export default function SubjectPage({
  params,
}: {
  params: { subjectId: string };
}) {
  const subject = getSubject(params.subjectId);
  if (!subject) notFound();

  const narrative = subjectNarratives[subject.id];
  const subjectQuestions = getQuestionsForSubject(subject.id);

  return (
    <AppShell
      crumbs={[
        { label: "Overall result", href: "/result" },
        { label: subject.name },
      ]}
    >
      <div className="space-y-6">
        <SubjectHero subject={subject} />

        <ExpertCommentaryBlock
          personaId="synth"
          customRole={synthRoleFor(subject.id)}
          confidence={0.94}
          itemsExamined={`examined ${subjectQuestions.length} questions`}
          durationMs={1800}
          verdictLine={narrative.verdictLine}
          paragraphs={narrative.paragraphs}
        >
          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
            <div>
              <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Highlight strengths
              </div>
              <div className="flex flex-wrap gap-1.5">
                {narrative.highlightStrengths.map((s) => (
                  <Pill key={s} tone="success">
                    {s}
                  </Pill>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Highlight gaps
              </div>
              <div className="flex flex-wrap gap-1.5">
                {narrative.highlightGaps.map((g) => (
                  <Pill key={g} tone="warning">
                    {g}
                  </Pill>
                ))}
              </div>
            </div>
          </div>
        </ExpertCommentaryBlock>

        <section className="surface p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold tracking-tight">
                Topic mastery map
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Synth synthesised mastery per topic from every question in this
                subject.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {subject.topics.map((t) => (
              <TopicMasteryRow key={t.id} topic={t} />
            ))}
          </div>
        </section>

        <BloomStackedBar buckets={subject.bloomBreakdown} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <RecurringErrorCard
            pattern={subject.errorPattern}
            subjectId={subject.id}
          />
          <CrossClassRiskAlert risk={subject.crossClassRisk} />
        </div>

        <ConceptDependencyGraph nodes={subject.dependencyGraph} />

        <section className="surface p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold tracking-tight">
                Question-by-question · Maven analysis
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Every question examined by the question-specialist agent. Click
                any row to open the step-by-step breakdown.
              </p>
            </div>
            <span className="hidden font-mono text-[11px] tabular-nums text-muted-foreground sm:inline">
              {subjectQuestions.length} questions
            </span>
          </div>
          <div className="space-y-2">
            {subjectQuestions.map((q) => (
              <QuestionListRow key={q.id} question={q} />
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
