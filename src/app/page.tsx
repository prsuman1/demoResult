import Link from "next/link";
import { ExpertAvatar } from "@/components/persona/ExpertAvatar";
import { personas } from "@/data/personas";
import { student } from "@/data/student";
import { exam } from "@/data/exam";
import { ArrowRight, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-gradient-to-br from-atlas/12 via-synth/8 to-transparent blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1100px] flex-col px-4 sm:px-6">
        <header className="flex items-center justify-between py-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background">
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor">
                <path d="M3 12 L8 2 L13 12 Z" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight">EduAI</div>
              <div className="text-[10px] text-muted-foreground">
                Intelligent assessment
              </div>
            </div>
          </div>
          <div className="hidden text-[11px] text-muted-foreground sm:block">
            Result demo · for stakeholder PPT
          </div>
        </header>

        <main className="flex flex-1 flex-col items-center justify-center py-16 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-white px-3 py-1 text-[11px] font-medium text-muted-foreground shadow-soft">
            <Sparkles className="h-3 w-3 text-atlas" />
            Three AI agents examined every question of this exam
          </span>

          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            What if a result told you{" "}
            <span className="bg-gradient-to-r from-atlas via-violet-500 to-synth bg-clip-text text-transparent">
              why
            </span>
            , not just{" "}
            <span className="bg-gradient-to-r from-maven via-orange-500 to-rose-500 bg-clip-text text-transparent">
              how much
            </span>
            ?
          </h1>

          <p className="mt-5 max-w-2xl text-balance text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Open Riya Sharma&rsquo;s Pre-Board result. Every question examined
            step-by-step by{" "}
            <span className="font-medium text-foreground">Maven</span>, every
            subject synthesised by{" "}
            <span className="font-medium text-foreground">Synth</span>, the
            whole exam connected by{" "}
            <span className="font-medium text-foreground">Atlas</span>.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/result"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background shadow-card transition hover:opacity-90"
            >
              Open the AI result
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/result/subject/math/question/math-q4"
              className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-5 py-3 text-sm font-medium text-foreground transition hover:border-maven"
            >
              Jump to the star question (Math Q4)
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          </div>

          <div className="mt-12 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            {(["atlas", "synth", "maven"] as const).map((id) => {
              const p = personas[id];
              return (
                <div
                  key={id}
                  className="surface flex flex-col items-start gap-3 p-5 text-left"
                >
                  <ExpertAvatar personaId={id} size="lg" pulse />
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      {p.name}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {p.baseRole}
                    </div>
                  </div>
                  <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                    {p.shortBio}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-muted-foreground">
            <span>
              <span className="font-medium text-foreground">{student.name}</span>{" "}
              · {student.className}-{student.section} · {student.board}
            </span>
            <span className="text-muted-foreground/40">·</span>
            <span>{exam.name}</span>
            <span className="text-muted-foreground/40">·</span>
            <span className="font-mono tabular-nums">
              {exam.marksObtained} / {exam.totalMarks}
            </span>
          </div>
        </main>

        <footer className="border-t border-black/[0.04] py-5 text-center text-[11px] text-muted-foreground">
          Built with mock data · for the upcoming pilot · v0.1
        </footer>
      </div>
    </div>
  );
}
