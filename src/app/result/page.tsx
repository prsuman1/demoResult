import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { ExpertCommentaryBlock } from "@/components/persona/ExpertCommentaryBlock";
import { ScoreHero } from "@/components/result/ScoreHero";
import { KeyInsightCard } from "@/components/result/KeyInsightCard";
import { SubjectGridCard } from "@/components/result/SubjectGridCard";
import { CrossSubjectPatternCard } from "@/components/result/CrossSubjectPatternCard";
import { FutureTrajectoryCard } from "@/components/result/FutureTrajectoryCard";
import { ExpertAvatar } from "@/components/persona/ExpertAvatar";
import { subjects } from "@/data/subjects";
import { questions } from "@/data/questions";
import { overallNarrative } from "@/data/narratives";
import { personas } from "@/data/personas";
import { ArrowDownRight } from "lucide-react";

export default function OverallResultPage() {
  return (
    <AppShell crumbs={[{ label: "Overall result" }]}>
      <div className="space-y-6">
        <ScoreHero />

        <ExpertCommentaryBlock
          personaId="atlas"
          confidence={0.96}
          itemsExamined={`examined ${questions.length} questions across ${subjects.length} subjects`}
          durationMs={2400}
          verdictLine={overallNarrative.oneLine}
          paragraphs={overallNarrative.paragraphs}
        >
          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
            {overallNarrative.keyInsights.map((i, idx) => (
              <KeyInsightCard key={idx} insight={i} />
            ))}
          </div>
        </ExpertCommentaryBlock>

        <section>
          <SectionHeading
            kicker="Synth · Subject Synthesis Expert"
            title="Subject summaries"
            description="Each subject independently synthesised by Synth, with one verdict line, mini growth trend and a route into the full deep-dive."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((s) => (
              <SubjectGridCard key={s.id} subject={s} />
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <CrossSubjectPatternCard
            pattern={overallNarrative.crossSubjectPattern}
          />
          <FutureTrajectoryCard trajectory={overallNarrative.futureTrajectory} />
        </div>

        <PanelOfExperts />

        <Link
          href="/result/subject/math"
          className="group surface-elevated flex items-center justify-between gap-3 p-5 transition hover:border-atlas/40 hover:shadow-card sm:p-6"
        >
          <div>
            <div className="text-[11px] uppercase tracking-[0.14em] text-atlas">
              Recommended next step
            </div>
            <div className="mt-1 text-base font-semibold text-foreground">
              Open the Mathematics deep-dive &mdash; that&rsquo;s where the highest-leverage
              insights sit.
            </div>
            <div className="mt-0.5 text-[13px] text-muted-foreground">
              Includes the algebraic-expansion pattern, the trigonometry
              dependency, and Q4 / Q5 step-by-step.
            </div>
          </div>
          <ArrowDownRight className="h-5 w-5 shrink-0 text-atlas transition group-hover:translate-x-0.5" />
        </Link>
      </div>
    </AppShell>
  );
}

function SectionHeading({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-4 space-y-1">
      <div className="text-[10px] font-medium uppercase tracking-[0.14em] text-synth">
        {kicker}
      </div>
      <h2 className="text-lg font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

function PanelOfExperts() {
  return (
    <section className="surface overflow-hidden">
      <div className="grid grid-cols-1 divide-y divide-black/[0.04] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {(["atlas", "synth", "maven"] as const).map((id) => {
          const p = personas[id];
          return (
            <div key={id} className="flex items-start gap-3 p-5">
              <ExpertAvatar personaId={id} size="md" />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-foreground">
                  {p.name}
                </div>
                <div className="text-[11px] text-muted-foreground">
                  {p.baseRole}
                </div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                  {p.shortBio}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
