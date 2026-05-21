export type PersonaId = "atlas" | "synth" | "maven";

export type Persona = {
  id: PersonaId;
  name: string;
  baseRole: string;
  accentClass: string;
  softClass: string;
  ringClass: string;
  pulseClass: string;
  shortBio: string;
  signature: string;
};

export type Student = {
  id: string;
  name: string;
  className: string;
  section: string;
  board: string;
  rollNo: string;
  avatarInitials: string;
};

export type Exam = {
  id: string;
  name: string;
  termLabel: string;
  date: string;
  totalMarks: number;
  marksObtained: number;
  classRank: number;
  classSize: number;
  percentile: number;
  trendVsLast: number;
  attendanceDuringTerm: number;
};

export type SubjectId = "math" | "science" | "english" | "hindi" | "sst";

export type Subject = {
  id: SubjectId;
  name: string;
  icon: string;
  teacher: string;
  marksObtained: number;
  maxMarks: number;
  timeSpentMinutes: number;
  classAverage: number;
  growthSeries: number[];
  oneLineVerdict: string;
  strengths: string[];
  gaps: string[];
  topics: TopicMastery[];
  bloomBreakdown: BloomBucket[];
  errorPattern: {
    title: string;
    body: string;
    relatedQuestionIds: string[];
  };
  crossClassRisk: {
    headline: string;
    detail: string;
    severity: "info" | "watch" | "critical";
  };
  dependencyGraph: DependencyNode[];
};

export type TopicMastery = {
  id: string;
  name: string;
  mastery: number;
  note: string;
  questionRefs: string[];
};

export type BloomBucket = {
  level:
    | "Remember"
    | "Understand"
    | "Apply"
    | "Analyze"
    | "Evaluate"
    | "Create";
  marksObtained: number;
  marksMax: number;
};

export type DependencyNode = {
  id: string;
  label: string;
  classLevel: 10 | 11 | 12;
  mastery: number;
  feeds: string[];
};

export type QuestionStatus = "full" | "partial" | "lost";

export type Question = {
  id: string;
  subjectId: SubjectId;
  number: number;
  text: string;
  bloomLevel: BloomBucket["level"];
  difficulty: "Easy" | "Medium" | "Hard";
  concepts: string[];
  nonTechnicalSkills: string[];
  marksMax: number;
  marksObtained: number;
  status: QuestionStatus;
  examplarTag?: string;
};

export type StepAnalysis = {
  stepNumber: number;
  studentWrote: string;
  correctness: "correct" | "partial" | "incorrect";
  skillTested: string;
  expected: string;
  evidence: string;
  scoreShare: number;
  mavenNote: string;
};

export type QuestionAnalysis = {
  questionId: string;
  oneLineVerdict: string;
  confidence: number;
  examinedDurationMs: number;
  studentAnswerLatex?: string;
  steps: StepAnalysis[];
  conceptScores: { concept: string; score: number; evidence: string }[];
  errorType: "none" | "computational" | "conceptual" | "procedural" | "reading";
  errorDetail?: string;
  firstErrorStep?: number;
  fullMarksInsight?: {
    efficiency: { label: string; body: string };
    elegance: { label: string; body: string };
    hiddenRisk: { label: string; body: string };
  };
  classComparison: {
    classAverage: number;
    sameMistakeCount: number;
    classSize: number;
    note: string;
  };
  patternLinks: {
    patternName: string;
    relatedQuestionIds: string[];
    description: string;
  }[];
  idealSolution: string[];
};

export type SubjectNarrative = {
  subjectId: SubjectId;
  verdictLine: string;
  paragraphs: string[];
  highlightStrengths: string[];
  highlightGaps: string[];
};

export type OverallNarrative = {
  oneLine: string;
  paragraphs: string[];
  keyInsights: {
    kind: "strength" | "gap" | "risk";
    title: string;
    body: string;
  }[];
  crossSubjectPattern: {
    title: string;
    body: string;
    appearances: { subjectId: SubjectId; questionIds: string[] }[];
  };
  futureTrajectory: {
    headline: string;
    body: string;
    targetClass: string;
    projectedRangePct: [number, number];
    limitingFactor: string;
  };
};
