"use client";

import { cn } from "@/lib/utils";
import type { PersonaId } from "@/types";

type Props = {
  personaId: PersonaId;
  size?: "sm" | "md" | "lg";
  pulse?: boolean;
  className?: string;
};

const sizeMap = {
  sm: "h-8 w-8",
  md: "h-11 w-11",
  lg: "h-14 w-14",
};

export function ExpertAvatar({
  personaId,
  size = "md",
  pulse = false,
  className,
}: Props) {
  const accent =
    personaId === "atlas"
      ? "from-indigo-500 to-violet-500"
      : personaId === "synth"
        ? "from-emerald-500 to-teal-500"
        : "from-amber-500 to-orange-500";

  const ring =
    personaId === "atlas"
      ? "ring-indigo-100"
      : personaId === "synth"
        ? "ring-emerald-100"
        : "ring-amber-100";

  const pulseClass =
    personaId === "atlas"
      ? "animate-ring-pulse"
      : personaId === "synth"
        ? "animate-ring-pulse-synth"
        : "animate-ring-pulse-maven";

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center rounded-full ring-2 bg-white",
        sizeMap[size],
        ring,
        pulse && pulseClass,
        className,
      )}
    >
      <div
        className={cn(
          "absolute inset-[3px] rounded-full bg-gradient-to-br shadow-inner",
          accent,
        )}
      />
      <svg
        viewBox="0 0 24 24"
        className="relative h-1/2 w-1/2 text-white"
        fill="none"
        strokeWidth="1.8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {personaId === "atlas" && (
          <>
            <path d="M3 19 L12 3 L21 19 Z" />
            <path d="M7 14 L17 14" opacity="0.7" />
            <circle cx="12" cy="11" r="1.4" fill="currentColor" />
          </>
        )}
        {personaId === "synth" && (
          <>
            <path d="M3 12 C 6 4, 8 20, 12 12 C 16 4, 18 20, 21 12" />
            <circle cx="6" cy="9" r="0.9" fill="currentColor" />
            <circle cx="18" cy="15" r="0.9" fill="currentColor" />
          </>
        )}
        {personaId === "maven" && (
          <>
            <circle cx="11" cy="11" r="6" />
            <path d="M15.5 15.5 L20 20" />
            <path d="M11 8 L11 14 M8 11 L14 11" opacity="0.7" />
          </>
        )}
      </svg>
    </div>
  );
}
