import type { OverallNarrative, SubjectNarrative, SubjectId } from "@/types";

export const overallNarrative: OverallNarrative = {
  oneLine:
    "Strong analytical instincts across the board — recurring procedural slips are the single largest opportunity.",
  paragraphs: [
    "Riya scored 374/500 (74.8%) — up 8 points from last term and into the top quartile of her class. Read at the surface, this is a steady-improvement story. Read deeper, it is two stories overlapping: one of genuine conceptual fluency, and one of a single procedural habit costing marks across subjects.",
    "Her conceptual setup is consistently excellent. She translates word problems into equations, structures geometry proofs justification-first, picks the right chemistry equations, and writes formal letters that hit tone and register. Where examiners gave her a chance to think, she thought well.",
    "Where she lost marks, it was rarely because she didn't understand — it was because she rushed. The same algebraic-expansion slip appears in Math Q4, Q7 and Q12. Units are dropped from final physics answers in Sci Q2 and Q5. Verification steps are missing in Math Q3 and Sci Q5. Together, these are 14 marks left on the table by habit, not by gap.",
    "The single highest-leverage intervention is Trigonometry. At 35% mastery, it is her weakest topic in her strongest subject — and it carries 30% weightage in Class 11. Three weeks of 30-minute daily drills on standard-angle values and height-and-distance setups would meaningfully change her Class 11 projection.",
  ],
  keyInsights: [
    {
      kind: "strength",
      title: "Word-problem modeling is exam-board grade",
      body: "On 4 of 5 Math word problems and the Salt March history question, Riya's opening setup was the kind examiners hold up as exemplars. Whatever you do, do not let her lose this.",
    },
    {
      kind: "gap",
      title: "Algebraic expansion — 11 marks lost to one habit",
      body: "The same expansion slip (dropping the squared term) appears in Math Q4, Q7 and Q12. 15 minutes of bracket-expansion drills per day for a week should close this.",
    },
    {
      kind: "risk",
      title: "Trigonometry — the Class 11 limiting factor",
      body: "Trig at 35% mastery costs ~7 marks in Class 10 (10% weightage). The same gap will cost ~20 marks in Class 11 (30% weightage). Highest-leverage repair on the paper.",
    },
  ],
  crossSubjectPattern: {
    title: "Procedural execution — same habit, multiple subjects",
    body: "Maven and Synth jointly flagged the same underlying pattern across Math and Science: Riya arrives at the right approach but skips verification. Adding a 5-second 'sanity check' habit (substitute back, check units, check signs) would convert 4–6 lost marks per paper into earned marks.",
    appearances: [
      { subjectId: "math", questionIds: ["math-q3", "math-q4"] },
      { subjectId: "science", questionIds: ["sci-q2", "sci-q5"] },
    ],
  },
  futureTrajectory: {
    headline: "If current trends continue: Class 11 Math projected 65–72%",
    body: "Riya's Class 11 stream choice (Science) will be driven primarily by her current Math and Science performance. With trig remediation, projected Math rises to 78–84%; without it, settles at 65–72%. The single largest determinant of her Class 11 result sits in her current Class 10 trig topic mastery.",
    targetClass: "Class 11 Science Stream",
    projectedRangePct: [65, 72],
    limitingFactor: "Trigonometry mastery (currently 35%)",
  },
};

export const subjectNarratives: Record<SubjectId, SubjectNarrative> = {
  math: {
    subjectId: "math",
    verdictLine:
      "Conceptual setup is exam-board grade — undone by a single recurring expansion slip and a trigonometry topic gap.",
    paragraphs: [
      "Across 6 questions, Riya's opening moves were almost without exception correct: she translated word problems into equations cleanly, named theorems before using them in proofs, and chose the assumed-mean centre wisely in her statistics question. The setup quality is the single most reliable signal in her paper.",
      "The marks she lost are concentrated in two places. First, a procedural algebraic-expansion error that recurs in Q4, Q7 and Q12 — she drops the squared term when expanding brackets. The same slip, three times, costs 11 marks. Second, trigonometry: standard-angle values are confused (tan 60° given as 1/√3 instead of √3), which sinks Q5.",
      "Recommendation: 15 minutes of daily bracket-expansion practice for one week (mechanical fix) plus 30 minutes daily on trig standard angles and height-and-distance setups for three weeks (substantive fix). Both are well-scoped.",
    ],
    highlightStrengths: [
      "Equation-from-word-problem setup (Q1, Q4, Q7)",
      "Proof discipline — justification before assertion (Q2)",
      "Assumed-mean strategic selection (Q6)",
    ],
    highlightGaps: [
      "Algebraic-expansion procedural slip (Q4, Q7, Q12)",
      "Trigonometry standard-angle recall (Q5)",
      "Verification / sanity-check habit (Q3, Q4)",
    ],
  },
  science: {
    subjectId: "science",
    verdictLine:
      "Chemistry near-perfect, biology strong, physics conceptually right but presentation costs marks.",
    paragraphs: [
      "Chemistry is the standout: equation balancing, ionic reasoning and conceptual answers all at near-full marks. Biology runs a close second — diagrams labeled accurately, blood-flow path traced correctly, decomposer-role argument well-structured. These two subjects, on their own, would put her near the top of the class.",
      "Physics is the limiting factor. Riya's formula application is correct — Ohm's law in Q2, mirror formula in Q5 — but units are dropped from final answers and verification steps are skipped. The reasoning is right; the presentation costs marks.",
      "Recommendation: a 'units-on-final-answer' habit drill (sounds trivial; consistently worth 2–3 marks per physics paper). Plus 1–2 sanity-check questions per week where she explicitly writes the verification step.",
    ],
    highlightStrengths: [
      "Chemistry — equation balancing, ionic concepts (Q3, near-full elsewhere)",
      "Biology — diagram labeling, life processes (Q4, Q6)",
      "Conceptual answers on long-form questions",
    ],
    highlightGaps: [
      "Unit-tracking on final physics answers (Q2, Q5)",
      "Verification habit (Q5)",
      "Sign-convention discipline in optics (Q5)",
    ],
  },
  english: {
    subjectId: "english",
    verdictLine:
      "Writing voice has visibly matured. Inferential reading is the next layer to develop.",
    paragraphs: [
      "Riya's writing is the clearest growth area in the whole paper: tone, structure and register on the formal letter (Q2) are consistently strong. Grammar accuracy is high and vocabulary use is precise.",
      "Where she lost marks is in inferential reading. On Q4 she answered the literal question rather than the inferential one — what the author said rather than what the author implied. The same pattern shows in literature analysis (Q5), where her character description was accurate but her theme-level inference was generic.",
      "Recommendation: weekly inferential-reading practice using passages she has not seen before, with explicit prompts like 'what is the author implying?' rather than 'what is the author saying?'. This is also a transferable skill — it will help in Class 11 humanities subjects regardless of stream choice.",
    ],
    highlightStrengths: [
      "Formal letter writing (Q2) — tone, register, structure",
      "Grammar precision (Q1, Q3)",
      "Vocabulary range (Q6)",
    ],
    highlightGaps: [
      "Inferential reading — literal vs implied (Q4)",
      "Theme-level literary analysis (Q5)",
      "Citing textual evidence in interpretive answers",
    ],
  },
  hindi: {
    subjectId: "hindi",
    verdictLine:
      "Recall is solid. Rule-application to novel examples (especially sandhi) is the next layer.",
    paragraphs: [
      "Riya's recall layer is dependable: synonyms, idioms, formal-letter format, all reliable. Patra lekhan (Q2) showed good register control. Padyansh recall (Q4) was confident.",
      "Where she lost marks is on rule application. On sandhi-viched (Q3), she split हिमालय correctly (textbook example) but could not generalise the same दीर्घ संधि rule to विद्यालय (novel example). This is the textbook signature of memorisation rather than internalisation.",
      "Recommendation: 10 minutes of daily drilling on novel sandhi/samas examples — same rules, unfamiliar words. The rules are there; the application bridge needs reinforcement.",
    ],
    highlightStrengths: [
      "Vocabulary recall — paryayvachi, muhavare (Q1, Q6)",
      "Patra lekhan format and register (Q2)",
      "Padyansh recall (Q4)",
    ],
    highlightGaps: [
      "Sandhi/samas rule application to novel examples (Q3)",
      "Inferential padyansh analysis depth (Q4)",
      "Kavita-saaransh interpretive depth (Q5)",
    ],
  },
  sst: {
    subjectId: "sst",
    verdictLine:
      "History and Civics narrative-strong. Geography and Economics visual-data reading is the gap.",
    paragraphs: [
      "Cause-and-consequence reasoning in History (Q1, Q3) and conceptual answers in Civics (Q2) are the standouts. When the answer is textual, Riya does well — 78% average on text-heavy questions.",
      "Visual-data reading is the consistent gap. Map-work (Q4) confused Western Ghats east/west, and the GDP bar-graph question (Q6) lost marks on interpretation rather than reading. Average on visual-data questions: 52%.",
      "Recommendation: 10-minute daily map drill (one physical feature per day; trace, label, recite) plus weekly practice on graph interpretation. Both are skills, not knowledge — they respond well to short focused drills.",
    ],
    highlightStrengths: [
      "Cause-and-effect history reasoning (Q1, Q3)",
      "Civics conceptual structure (Q2)",
      "Tropic/latitude line placement (Q4)",
    ],
    highlightGaps: [
      "Map-work — east/west confusion on coastal ranges (Q4)",
      "Regional extent under-estimation (Q4 Indo-Gangetic Plain)",
      "Bar-graph interpretation (Q6)",
    ],
  },
};
