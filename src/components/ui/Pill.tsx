import { cn } from "@/lib/utils";

type Tone =
  | "default"
  | "atlas"
  | "synth"
  | "maven"
  | "success"
  | "warning"
  | "danger"
  | "info";

const toneClass: Record<Tone, string> = {
  default:
    "border-black/[0.06] bg-white text-muted-foreground",
  atlas: "border-atlas/15 bg-atlas-soft text-atlas",
  synth: "border-synth/15 bg-synth-soft text-synth",
  maven: "border-maven/15 bg-maven-soft text-maven",
  success: "border-emerald-200 bg-emerald-50 text-emerald-700",
  warning: "border-amber-200 bg-amber-50 text-amber-700",
  danger: "border-rose-200 bg-rose-50 text-rose-700",
  info: "border-sky-200 bg-sky-50 text-sky-700",
};

type Props = {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
};

export function Pill({ tone = "default", className, children }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        toneClass[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
