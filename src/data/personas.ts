import type { Persona, PersonaId, SubjectId } from "@/types";

export const personas: Record<PersonaId, Persona> = {
  atlas: {
    id: "atlas",
    name: "Atlas",
    baseRole: "Chief Academic Analyst",
    accentClass: "text-atlas",
    softClass: "bg-atlas-soft",
    ringClass: "ring-atlas-ring",
    pulseClass: "animate-ring-pulse",
    shortBio:
      "Synthesises the full exam — links subjects, surfaces hidden patterns, projects forward into the next class.",
    signature: "examines whole exams",
  },
  synth: {
    id: "synth",
    name: "Synth",
    baseRole: "Subject Synthesis Expert",
    accentClass: "text-synth",
    softClass: "bg-synth-soft",
    ringClass: "ring-synth-ring",
    pulseClass: "animate-ring-pulse-synth",
    shortBio:
      "Reads every question in a subject side-by-side, finds recurring errors and cross-class dependency risks.",
    signature: "synthesises a subject",
  },
  maven: {
    id: "maven",
    name: "Maven",
    baseRole: "Question Analyst",
    accentClass: "text-maven",
    softClass: "bg-maven-soft",
    ringClass: "ring-maven-ring",
    pulseClass: "animate-ring-pulse-maven",
    shortBio:
      "Examines a single answer step-by-step — every line, every concept, every assumption.",
    signature: "examines a single question",
  },
};

const subjectMavenTitle: Record<SubjectId, string> = {
  math: "Mathematics Analyst",
  science: "Science Analyst",
  english: "Language Analyst",
  hindi: "Bhasha Analyst",
  sst: "Humanities Analyst",
};

export function mavenRoleFor(subjectId: SubjectId): string {
  return `${personas.maven.name} · ${subjectMavenTitle[subjectId]}`;
}

export function synthRoleFor(subjectId: SubjectId): string {
  return `${personas.synth.name} · ${
    subjectId === "math"
      ? "Mathematics Subject Expert"
      : subjectId === "science"
        ? "Science Subject Expert"
        : subjectId === "english"
          ? "English Subject Expert"
          : subjectId === "hindi"
            ? "Hindi Subject Expert"
            : "Social Science Subject Expert"
  }`;
}
