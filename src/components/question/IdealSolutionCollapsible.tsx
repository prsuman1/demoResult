"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown, BookOpen } from "lucide-react";

type Props = {
  steps: string[];
};

export function IdealSolutionCollapsible({ steps }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <section className="surface overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 p-5 text-left transition hover:bg-muted/40 sm:p-6"
      >
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-muted-foreground" />
          <span className="text-base font-semibold tracking-tight">
            Ideal solution
          </span>
          <span className="hidden text-[11px] text-muted-foreground sm:inline">
            · model answer
          </span>
        </div>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted-foreground transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      {open ? (
        <div className="border-t border-black/[0.04] p-5 sm:p-6">
          <ol className="space-y-2.5">
            {steps.map((s, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-md bg-muted/30 p-3 font-mono text-[13px] leading-relaxed"
              >
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground text-[11px] font-semibold text-background">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </section>
  );
}
