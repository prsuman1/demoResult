import Link from "next/link";
import { cn } from "@/lib/utils";
import { student } from "@/data/student";
import { exam } from "@/data/exam";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

type Props = {
  crumbs?: Crumb[];
  children: React.ReactNode;
  className?: string;
};

export function AppShell({ crumbs, children, className }: Props) {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      {crumbs && crumbs.length ? <Breadcrumbs crumbs={crumbs} /> : null}
      <main
        className={cn(
          "mx-auto w-full max-w-[1200px] px-4 pb-24 pt-6 sm:px-6 lg:px-8",
          className,
        )}
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}

function TopNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-foreground text-background">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
              <path d="M3 12 L8 2 L13 12 Z" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="text-[13px] font-semibold tracking-tight">
              EduAI
            </div>
            <div className="text-[10px] text-muted-foreground">
              AI Result · Demo
            </div>
          </div>
        </Link>
        <div className="hidden items-center gap-4 sm:flex">
          <div className="text-right leading-tight">
            <div className="text-[13px] font-medium text-foreground">
              {student.name}
            </div>
            <div className="text-[11px] text-muted-foreground">
              {student.className}-{student.section} · {student.board} ·{" "}
              {student.rollNo}
            </div>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-slate-700 to-slate-900 text-[12px] font-semibold text-white shadow-soft">
            {student.avatarInitials}
          </div>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-slate-700 to-slate-900 text-[11px] font-semibold text-white sm:hidden">
          {student.avatarInitials}
        </div>
      </div>
      <div className="border-t border-black/[0.04] bg-muted/50">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-2 px-4 py-1.5 text-[11px] text-muted-foreground sm:px-6 lg:px-8">
          <span className="truncate">
            <span className="font-medium text-foreground">{exam.name}</span>
            <span className="mx-1.5 opacity-50">·</span>
            {exam.termLabel}
            <span className="mx-1.5 opacity-50">·</span>
            {exam.date}
          </span>
          <span className="hidden font-mono tabular-nums sm:inline">
            Total {exam.totalMarks} · Obtained {exam.marksObtained}
          </span>
        </div>
      </div>
    </header>
  );
}

function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav className="border-b border-black/[0.04] bg-background">
      <div className="mx-auto flex w-full max-w-[1200px] items-center gap-1.5 overflow-x-auto px-4 py-2.5 text-[12px] sm:px-6 lg:px-8">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <span key={i} className="flex shrink-0 items-center gap-1.5">
              {c.href && !last ? (
                <Link
                  href={c.href}
                  className="text-muted-foreground transition hover:text-foreground"
                >
                  {c.label}
                </Link>
              ) : (
                <span
                  className={cn(
                    "truncate",
                    last
                      ? "font-medium text-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {c.label}
                </span>
              )}
              {!last ? (
                <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
              ) : null}
            </span>
          );
        })}
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t border-black/[0.04] bg-muted/30">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start justify-between gap-2 px-4 py-5 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          EduAI · Result Demo · Three AI agents · Built for the upcoming pilot.
        </div>
        <div className="font-mono tabular-nums">
          Atlas + Synth + Maven · v0.1 · Mock data
        </div>
      </div>
    </footer>
  );
}
