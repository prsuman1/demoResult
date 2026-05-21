import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPct(n: number): string {
  return `${Math.round(n * 100)}%`;
}

export function gradeFromPct(pct: number): string {
  if (pct >= 0.91) return "A1";
  if (pct >= 0.81) return "A2";
  if (pct >= 0.71) return "B1";
  if (pct >= 0.61) return "B2";
  if (pct >= 0.51) return "C1";
  if (pct >= 0.41) return "C2";
  if (pct >= 0.33) return "D";
  return "E";
}

export function masteryLabel(score: number): {
  label: string;
  tone: "success" | "warning" | "danger" | "muted";
} {
  if (score >= 0.8) return { label: "Mastered", tone: "success" };
  if (score >= 0.6) return { label: "Proficient", tone: "muted" };
  if (score >= 0.4) return { label: "Developing", tone: "warning" };
  return { label: "Struggling", tone: "danger" };
}
