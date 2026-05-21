import type { QuestionAnalysis } from "@/types";

export const analyses: QuestionAnalysis[] = [
  // ─── MATH Q1 — full marks recall ──────────────────────────────────────────
  {
    questionId: "math-q1",
    oneLineVerdict: "Formula recalled with notation precision. Discriminant calculated cleanly.",
    confidence: 0.98,
    examinedDurationMs: 420,
    steps: [
      {
        stepNumber: 1,
        studentWrote: "x = (−b ± √(b² − 4ac)) / 2a",
        correctness: "correct",
        skillTested: "Formula recall",
        expected: "Correct quadratic formula with ± symbol intact",
        evidence: "Discriminant under root, denominator 2a present.",
        scoreShare: 0.5,
        mavenNote: "Notation is clean — even the ± symbol is in place.",
      },
      {
        stepNumber: 2,
        studentWrote: "D = b² − 4ac = 25 − 4(2)(−3) = 25 + 24 = 49",
        correctness: "correct",
        skillTested: "Discriminant calculation",
        expected: "D = 49 with sign of −3 handled correctly",
        evidence: "She correctly turned −4×2×(−3) into +24.",
        scoreShare: 0.5,
        mavenNote: "Sign discipline here is excellent — exactly the kind of care missing in Q4.",
      },
    ],
    conceptScores: [
      { concept: "quadratic_formula_recall", score: 1, evidence: "Formula reproduced perfectly." },
      { concept: "discriminant_identification", score: 1, evidence: "Computed as 49, signs handled." },
    ],
    errorType: "none",
    classComparison: {
      classAverage: 1.6,
      sameMistakeCount: 0,
      classSize: 42,
      note: "92% of the class got this; Riya was among them.",
    },
    patternLinks: [],
    idealSolution: [
      "Quadratic formula: x = (−b ± √(b² − 4ac)) / 2a",
      "Here a = 2, b = 5, c = −3",
      "Discriminant D = b² − 4ac = 25 − 4(2)(−3) = 25 + 24 = 49",
      "Since D > 0, the equation has two distinct real roots.",
    ],
  },

  // ─── MATH Q2 — full marks proof, elegant ─────────────────────────────────
  {
    questionId: "math-q2",
    oneLineVerdict: "Proof structure is textbook clean — justifications precede conclusions throughout.",
    confidence: 0.97,
    examinedDurationMs: 880,
    steps: [
      {
        stepNumber: 1,
        studentWrote: "Let PA and PB be tangents from external point P to circle with centre O.",
        correctness: "correct",
        skillTested: "Setup discipline",
        expected: "Clear naming of points + diagram reference",
        evidence: "Both tangents named, centre identified.",
        scoreShare: 0.2,
        mavenNote: "Naming convention is consistent throughout the proof.",
      },
      {
        stepNumber: 2,
        studentWrote: "Join OA, OB, OP.",
        correctness: "correct",
        skillTested: "Construction",
        expected: "Lines added to enable congruence argument",
        evidence: "Standard construction; well-chosen.",
        scoreShare: 0.15,
        mavenNote: "Construction is minimal — only what's needed.",
      },
      {
        stepNumber: 3,
        studentWrote: "OA ⊥ PA and OB ⊥ PB (radius ⊥ tangent at point of contact)",
        correctness: "correct",
        skillTested: "Theorem citation",
        expected: "Citing the radius-tangent perpendicularity",
        evidence: "Both perpendicularities asserted with justification.",
        scoreShare: 0.2,
        mavenNote: "Justification precedes the assertion — proper proof discipline.",
      },
      {
        stepNumber: 4,
        studentWrote: "In △OAP and △OBP: OA = OB (radii), OP = OP (common), ∠OAP = ∠OBP = 90°",
        correctness: "correct",
        skillTested: "Congruence argument",
        expected: "RHS criterion applied with three matched elements",
        evidence: "All three sides/angles identified.",
        scoreShare: 0.25,
        mavenNote: "RHS criterion is the cleanest choice here — well-selected.",
      },
      {
        stepNumber: 5,
        studentWrote: "△OAP ≅ △OBP (by RHS). Therefore PA = PB (CPCT).",
        correctness: "correct",
        skillTested: "Conclusion from congruence",
        expected: "Cite CPCT explicitly",
        evidence: "CPCT named, conclusion follows directly.",
        scoreShare: 0.2,
        mavenNote: "Naming CPCT is the small detail many students skip — full credit.",
      },
    ],
    conceptScores: [
      { concept: "circle_theorems", score: 1, evidence: "Radius-tangent perpendicularity cited." },
      { concept: "congruence_proof", score: 1, evidence: "RHS criterion applied correctly." },
      { concept: "geometric_reasoning", score: 1, evidence: "Logical chain unbroken." },
    ],
    errorType: "none",
    fullMarksInsight: {
      efficiency: {
        label: "Efficient at 5 steps",
        body: "Optimal proofs for this theorem range from 4–6 steps. Riya used 5 — no padding, no skipped justifications.",
      },
      elegance: {
        label: "Justification-first structure",
        body: "Every assertion is preceded by its justification — that is the mark of a student who understands proof, not one who has memorised it.",
      },
      hiddenRisk: {
        label: "Strong baseline — extend the technique",
        body: "Riya should try the alternate proof (using right-triangle hypotenuse approach) to make sure she can pick the right tool when given a non-standard variant.",
      },
    },
    classComparison: {
      classAverage: 2.4,
      sameMistakeCount: 0,
      classSize: 42,
      note: "Only 9 of 42 students achieved full marks. Riya was one of them.",
    },
    patternLinks: [
      {
        patternName: "Proof discipline",
        relatedQuestionIds: ["math-q6"],
        description: "The same justification-first habit shows in her statistics work (Q6).",
      },
    ],
    idealSolution: [
      "Let PA, PB be tangents from external point P; centre O; join OA, OB, OP.",
      "OA ⊥ PA, OB ⊥ PB (radius ⊥ tangent).",
      "In △OAP and △OBP: OA = OB (radii), OP = OP (common), ∠OAP = ∠OBP = 90°.",
      "△OAP ≅ △OBP (RHS).",
      "Therefore PA = PB (CPCT). Hence proved.",
    ],
  },

  // ─── MATH Q3 — full marks BUT efficiency / habit gap ─────────────────────
  {
    questionId: "math-q3",
    oneLineVerdict: "Correct answer reached — but Maven flagged a verification habit risk and a two-step inefficiency.",
    confidence: 0.95,
    examinedDurationMs: 540,
    steps: [
      {
        stepNumber: 1,
        studentWrote: "12576 = 4052 × 3 + 420",
        correctness: "correct",
        skillTested: "Division algorithm",
        expected: "12576 expressed as a · q + r where 0 ≤ r < a",
        evidence: "Remainder 420 is correct.",
        scoreShare: 0.25,
        mavenNote: "First division — clean.",
      },
      {
        stepNumber: 2,
        studentWrote: "4052 = 420 × 9 + 272",
        correctness: "correct",
        skillTested: "Division algorithm",
        expected: "4052 = 420 · q + r",
        evidence: "9 is the right quotient; remainder 272 verified.",
        scoreShare: 0.2,
        mavenNote: "Could have taken quotient 10 (4200) instead, then subtracted — would have shortened the chain.",
      },
      {
        stepNumber: 3,
        studentWrote: "420 = 272 × 1 + 148",
        correctness: "correct",
        skillTested: "Division algorithm",
        expected: "420 = 272 · 1 + 148",
        evidence: "Correct.",
        scoreShare: 0.15,
        mavenNote: "—",
      },
      {
        stepNumber: 4,
        studentWrote: "272 = 148 × 1 + 124",
        correctness: "correct",
        skillTested: "Division algorithm",
        expected: "272 = 148 · 1 + 124",
        evidence: "Correct.",
        scoreShare: 0.1,
        mavenNote: "—",
      },
      {
        stepNumber: 5,
        studentWrote: "148 = 124 × 1 + 24",
        correctness: "correct",
        skillTested: "Division algorithm",
        expected: "148 = 124 · 1 + 24",
        evidence: "Correct.",
        scoreShare: 0.1,
        mavenNote: "—",
      },
      {
        stepNumber: 6,
        studentWrote: "124 = 24 × 5 + 4",
        correctness: "correct",
        skillTested: "Division algorithm",
        expected: "124 = 24 · 5 + 4",
        evidence: "Correct.",
        scoreShare: 0.1,
        mavenNote: "—",
      },
      {
        stepNumber: 7,
        studentWrote: "24 = 4 × 6 + 0. HCF = 4.",
        correctness: "correct",
        skillTested: "Termination & conclusion",
        expected: "Stop when remainder is 0; previous divisor is HCF.",
        evidence: "Correct termination; HCF = 4.",
        scoreShare: 0.1,
        mavenNote: "Conclusion is correct. No verification of 4 | 4052 and 4 | 12576 was shown — habit gap.",
      },
    ],
    conceptScores: [
      { concept: "euclid_algorithm", score: 1, evidence: "Algorithm executed correctly to termination." },
      { concept: "division_lemma", score: 1, evidence: "Lemma applied at every step." },
    ],
    errorType: "none",
    fullMarksInsight: {
      efficiency: {
        label: "7 steps — 4-step path was available",
        body: "Riya took 7 division iterations. Starting with 12576 = 4052 · 3 + 420 then noticing 420 = 2² · 3 · 5 · 7 could have collapsed the chain by 3 steps. Optimal demonstration: 4 steps.",
      },
      elegance: {
        label: "Procedural discipline is high",
        body: "Every step shows the lemma form (a = bq + r, 0 ≤ r < b). That discipline is exactly what board examiners reward.",
      },
      hiddenRisk: {
        label: "Verification step is missing",
        body: "No check that 4 divides both 4052 and 12576. Riya gets the answer right here — but in harder HCF questions (with larger numbers), this missing habit will eventually cost a mark. Worth building now.",
      },
    },
    classComparison: {
      classAverage: 2.1,
      sameMistakeCount: 0,
      classSize: 42,
      note: "Top 28% solved this. Riya was efficient — but not optimal.",
    },
    patternLinks: [
      {
        patternName: "Missing verification habit",
        relatedQuestionIds: ["math-q4", "sci-q5"],
        description: "Same 'arrives at the answer, doesn't verify' pattern shows in Math Q4 and Science Q5.",
      },
    ],
    idealSolution: [
      "Apply Euclid's algorithm: 12576 = 4052 · 3 + 420",
      "4052 = 420 · 9 + 272 → 420 = 272 · 1 + 148 → 272 = 148 · 1 + 124",
      "148 = 124 · 1 + 24 → 124 = 24 · 5 + 4 → 24 = 4 · 6 + 0",
      "HCF = 4. (Verify: 4052 / 4 = 1013 and 12576 / 4 = 3144 — both whole numbers.)",
    ],
  },

  // ─── MATH Q4 — THE STAR: partial credit, sign/expansion error step 3 ─────
  {
    questionId: "math-q4",
    oneLineVerdict:
      "Beautiful problem setup undone by an algebraic expansion slip at step 3 — the same slip appears in Q7 and Q12.",
    confidence: 0.96,
    examinedDurationMs: 1240,
    steps: [
      {
        stepNumber: 1,
        studentWrote: "Let length = l, breadth = b. Given: l · b = 180 and 2(l + b) = 54.",
        correctness: "correct",
        skillTested: "Word-problem modeling",
        expected: "Define variables; translate two real-world facts into two equations.",
        evidence: "Both relationships captured precisely — area equation and perimeter equation.",
        scoreShare: 0.3,
        mavenNote: "This is the hardest step for most students. Riya nailed it.",
      },
      {
        stepNumber: 2,
        studentWrote: "From perimeter: l + b = 27, so b = 27 − l.",
        correctness: "correct",
        skillTested: "Substitution preparation",
        expected: "Isolate one variable in terms of the other",
        evidence: "Algebra is clean; sign on −l is correct.",
        scoreShare: 0.15,
        mavenNote: "Sign handling is correct here. The slip comes one step later.",
      },
      {
        stepNumber: 3,
        studentWrote: "Substitute into area: l(27 − l) = 180. Expanding: 27l − l = 180.",
        correctness: "incorrect",
        skillTested: "Algebraic expansion",
        expected: "l(27 − l) = 27l − l²",
        evidence: "The student dropped the squared exponent. This is the same misconception that appeared in Q7 (l(15 − l) expanded as 15l − l) and Q12 ((x − 3)(x + 5) expanded as x² + 2x − 15 then later as x² + 2x − 8).",
        scoreShare: 0.25,
        mavenNote: "Maven's verdict: this is procedural, not conceptual. Riya knows expansion — she rushes the second term.",
      },
      {
        stepNumber: 4,
        studentWrote: "27l − l = 180 → 26l = 180 → l = 6.92",
        correctness: "incorrect",
        skillTested: "Linear solving",
        expected: "Cannot be solved correctly because step 3 dropped the squared term.",
        evidence: "Solving a linear equation that should have been quadratic.",
        scoreShare: 0.15,
        mavenNote: "Riya's linear solving is fine. The error is upstream — this step is a downstream consequence.",
      },
      {
        stepNumber: 5,
        studentWrote: "So length ≈ 6.92 m, breadth = 27 − 6.92 = 20.08 m. (No verification shown.)",
        correctness: "incorrect",
        skillTested: "Final answer + verification",
        expected: "l = 15, b = 12 (or l = 12, b = 15). A quick area-check (15 × 12 = 180) would have caught the error.",
        evidence: "6.92 × 20.08 = 138.9 — not 180. A verification step would have flagged this.",
        scoreShare: 0.15,
        mavenNote: "Verification habit again — multiplying the two answers to check area would have caught everything.",
      },
    ],
    conceptScores: [
      { concept: "word_problem_modeling", score: 1, evidence: "Step 1 — perfect translation." },
      { concept: "equation_formation", score: 1, evidence: "Both equations captured." },
      { concept: "algebraic_expansion", score: 0, evidence: "Dropped the l² term at step 3." },
      { concept: "quadratic_solving", score: 0, evidence: "Never reached, due to upstream error." },
    ],
    errorType: "procedural",
    errorDetail:
      "Algebraic expansion: l(27 − l) written as 27l − l rather than 27l − l². The squared term was dropped, turning a quadratic into a linear equation.",
    firstErrorStep: 3,
    classComparison: {
      classAverage: 2.1,
      sameMistakeCount: 34,
      classSize: 42,
      note: "34 of 42 students made the SAME expansion error. This is the class's most common misconception.",
    },
    patternLinks: [
      {
        patternName: "Algebraic-expansion procedural slip",
        relatedQuestionIds: ["math-q4"],
        description:
          "Same expansion error in Math Q7 and Q12. Together these cost 11 marks across the paper. Maven recommends 15 minutes of bracket-expansion drills for one week.",
      },
      {
        patternName: "Missing verification habit",
        relatedQuestionIds: ["math-q3", "sci-q5"],
        description:
          "Multiplying back to check the area would have caught the error in 5 seconds. This habit is missing in Q3 and Sci Q5 too.",
      },
    ],
    idealSolution: [
      "Let length = l, breadth = b. Area: lb = 180. Perimeter: 2(l + b) = 54 → l + b = 27.",
      "Substitute b = 27 − l into lb = 180: l(27 − l) = 180 → 27l − l² = 180.",
      "Rearrange to standard form: l² − 27l + 180 = 0.",
      "Factor: (l − 15)(l − 12) = 0 → l = 15 or l = 12.",
      "Therefore length = 15 m, breadth = 12 m (or vice versa). Verify: 15 × 12 = 180 ✓.",
    ],
  },

  // ─── MATH Q5 — trig partial ────────────────────────────────────────────────
  {
    questionId: "math-q5",
    oneLineVerdict:
      "Identified the right ratio but mis-applied tan 60°. Trigonometry is the limiting topic in this paper.",
    confidence: 0.94,
    examinedDurationMs: 720,
    steps: [
      {
        stepNumber: 1,
        studentWrote: "Drew right triangle with tower (30 m) opposite, ground side adjacent, angle 60° at observer.",
        correctness: "correct",
        skillTested: "Diagram construction",
        expected: "Right triangle with 90° at tower base, 60° at observer",
        evidence: "Diagram labeled clearly.",
        scoreShare: 0.25,
        mavenNote: "Diagram is well-drawn — this is a strong start.",
      },
      {
        stepNumber: 2,
        studentWrote: "tan 60° = opposite / adjacent = 30 / x",
        correctness: "correct",
        skillTested: "Ratio selection",
        expected: "tan = opposite / adjacent",
        evidence: "Correct ratio chosen.",
        scoreShare: 0.25,
        mavenNote: "Right ratio.",
      },
      {
        stepNumber: 3,
        studentWrote: "tan 60° = 1/√3 (written from memory)",
        correctness: "incorrect",
        skillTested: "Standard-angle value recall",
        expected: "tan 60° = √3",
        evidence: "Confused with cot 60° or sin/cos values.",
        scoreShare: 0.25,
        mavenNote: "Classic standard-angle confusion. This is what 35% trig mastery looks like at the table-recall level.",
      },
      {
        stepNumber: 4,
        studentWrote: "1/√3 = 30/x → x = 30√3 ≈ 51.96 m",
        correctness: "incorrect",
        skillTested: "Algebraic manipulation",
        expected: "Should have been √3 = 30/x → x = 30/√3 ≈ 17.32 m",
        evidence: "Mechanically correct given the wrong tan value, but answer is wrong.",
        scoreShare: 0.25,
        mavenNote: "Algebra is fine; the input was wrong.",
      },
    ],
    conceptScores: [
      { concept: "trig_ratios", score: 0.5, evidence: "Right ratio chosen; value swapped." },
      { concept: "height_and_distance", score: 0.6, evidence: "Set-up is correct." },
      { concept: "tan_application", score: 0.2, evidence: "tan 60° value confused." },
    ],
    errorType: "conceptual",
    errorDetail:
      "Standard-angle recall: tan 60° given as 1/√3 instead of √3. This is a memorisation gap.",
    firstErrorStep: 3,
    classComparison: {
      classAverage: 1.4,
      sameMistakeCount: 11,
      classSize: 42,
      note: "11 students made the same standard-angle confusion.",
    },
    patternLinks: [
      {
        patternName: "Trigonometry recall gap",
        relatedQuestionIds: ["math-q5"],
        description:
          "Trig topic mastery sits at 35%. Class 11 trig functions has 30% weightage — this is the highest-leverage thing to fix.",
      },
    ],
    idealSolution: [
      "Let x be the distance of the point from the foot of the tower.",
      "In the right triangle: tan 60° = opposite/adjacent = 30/x.",
      "tan 60° = √3, so √3 = 30/x.",
      "x = 30/√3 = 30√3/3 = 10√3 ≈ 17.32 m.",
    ],
  },

  // ─── MATH Q6 — full marks elegant ──────────────────────────────────────
  {
    questionId: "math-q6",
    oneLineVerdict:
      "Assumed-mean chosen well, calculation discipline tight. An exam-board-quality answer.",
    confidence: 0.97,
    examinedDurationMs: 640,
    steps: [
      {
        stepNumber: 1,
        studentWrote: "Chose assumed mean A = 35 (mid-value of central class)",
        correctness: "correct",
        skillTested: "Strategy selection",
        expected: "Choose A near the suspected centre of distribution",
        evidence: "Excellent choice; minimises subsequent arithmetic.",
        scoreShare: 0.25,
        mavenNote: "Many students pick A = 5 or A = 95 — both make the arithmetic harder. Riya chose well.",
      },
      {
        stepNumber: 2,
        studentWrote: "Computed d_i = x_i − A for each class; tabulated f_i · d_i.",
        correctness: "correct",
        skillTested: "Table construction",
        expected: "Deviation column + product column",
        evidence: "Both columns present and accurate.",
        scoreShare: 0.25,
        mavenNote: "Table is laid out cleanly — easy to verify.",
      },
      {
        stepNumber: 3,
        studentWrote: "Σf_i · d_i = −20, Σf_i = 30",
        correctness: "correct",
        skillTested: "Summation",
        expected: "Correct totals",
        evidence: "Both sums verified.",
        scoreShare: 0.25,
        mavenNote: "—",
      },
      {
        stepNumber: 4,
        studentWrote: "Mean = A + (Σf_i d_i / Σf_i) = 35 + (−20/30) = 35 − 0.67 ≈ 34.33",
        correctness: "correct",
        skillTested: "Formula application",
        expected: "A + (Σfd / Σf)",
        evidence: "Final formula applied correctly. Sign on −20 handled.",
        scoreShare: 0.25,
        mavenNote: "Final answer is precise to 2 decimals. Excellent.",
      },
    ],
    conceptScores: [
      { concept: "assumed_mean", score: 1, evidence: "Method selected and executed cleanly." },
      { concept: "frequency_distribution", score: 1, evidence: "Table well-organised." },
      { concept: "grouped_data_interpretation", score: 1, evidence: "Class midpoints correct." },
    ],
    errorType: "none",
    fullMarksInsight: {
      efficiency: {
        label: "Strategic choice paid off",
        body: "Choosing A = 35 turned what could have been a 12-row arithmetic exercise into a 4-row one. This is the kind of judgment that examiners reward.",
      },
      elegance: {
        label: "Table-then-formula structure",
        body: "Tabulating first, applying the formula at the end — that is the textbook-approved structure, and Riya followed it without prompting.",
      },
      hiddenRisk: {
        label: "Try the step-deviation method next",
        body: "Same problem with the step-deviation method would take half the arithmetic. Worth adding to her toolkit for harder distributions.",
      },
    },
    classComparison: {
      classAverage: 2.6,
      sameMistakeCount: 0,
      classSize: 42,
      note: "Only 14 students got full marks on this. Riya was one of them.",
    },
    patternLinks: [
      {
        patternName: "Strategic-choice strength",
        relatedQuestionIds: ["math-q2"],
        description:
          "Same 'choose the right tool before computing' habit shows in her geometry proof (Q2).",
      },
    ],
    idealSolution: [
      "Choose assumed mean A near the centre of distribution; here A = 35.",
      "Compute d_i = x_i − A for each class; multiply by f_i.",
      "Sum: Σf_i = 30, Σf_i · d_i = −20.",
      "Mean = A + (Σf_i d_i / Σf_i) = 35 + (−20/30) ≈ 34.33.",
    ],
  },

  // ─── SCIENCE Q2 — physics partial: unit / verification ────────────────
  {
    questionId: "sci-q2",
    oneLineVerdict:
      "Ohm's law applied correctly, but inverse-proportionality reasoning was treated symbolically without sanity-check.",
    confidence: 0.93,
    examinedDurationMs: 760,
    steps: [
      {
        stepNumber: 1,
        studentWrote: "From V = IR: R = V/I = 9 / 0.6 = 15 Ω",
        correctness: "correct",
        skillTested: "Formula recall + arithmetic",
        expected: "R = 15 Ω with unit",
        evidence: "Correct value and unit.",
        scoreShare: 0.4,
        mavenNote: "Unit handling is clean here.",
      },
      {
        stepNumber: 2,
        studentWrote: "If R doubles, new R = 30 Ω. Then I' = V/R' = 9/30 = 0.3",
        correctness: "partial",
        skillTested: "Inverse relationship + unit tracking",
        expected: "I' = 0.3 A (with unit)",
        evidence: "Value is correct; unit 'A' missing.",
        scoreShare: 0.3,
        mavenNote: "Same unit-omission pattern shows in Q5. Reasoning is right; presentation costs marks.",
      },
      {
        stepNumber: 3,
        studentWrote: "Final answer: 0.3",
        correctness: "incorrect",
        skillTested: "Answer presentation",
        expected: "I' = 0.3 A. Verification: doubling R halves I — consistent with V = IR. ✓",
        evidence: "No unit on final answer; no verification statement.",
        scoreShare: 0.3,
        mavenNote: "A 5-second sanity check ('doubling R → halving I') would have shown her own answer is consistent. That habit is missing.",
      },
    ],
    conceptScores: [
      { concept: "ohms_law", score: 1, evidence: "V = IR applied correctly both times." },
      { concept: "resistance_relationship", score: 0.7, evidence: "Doubling reasoning right; sanity-check absent." },
      { concept: "unit_tracking", score: 0.3, evidence: "Unit dropped on final answer." },
    ],
    errorType: "procedural",
    errorDetail: "Unit dropped on final numeric answer; no verification step.",
    firstErrorStep: 3,
    classComparison: {
      classAverage: 2.5,
      sameMistakeCount: 18,
      classSize: 42,
      note: "18 students dropped units on the final answer.",
    },
    patternLinks: [
      {
        patternName: "Unit-tracking lapse",
        relatedQuestionIds: ["sci-q5"],
        description:
          "Same drop-the-unit pattern in Science Q5. Together costs 3 marks.",
      },
    ],
    idealSolution: [
      "From V = IR: R = V/I = 9 / 0.6 = 15 Ω.",
      "When R doubles: R' = 30 Ω. With V unchanged: I' = V / R' = 9 / 30 = 0.3 A.",
      "Verify: doubling R should halve I (since V = IR with V constant). 0.6 A → 0.3 A. ✓",
    ],
  },

  // ─── ENGLISH Q4 — inferential reading miss ────────────────────────────
  {
    questionId: "eng-q4",
    oneLineVerdict:
      "Answered what the text says — not what it implies. The inferential layer was missed entirely.",
    confidence: 0.91,
    examinedDurationMs: 580,
    steps: [
      {
        stepNumber: 1,
        studentWrote: "The protagonist is silent because he is shy.",
        correctness: "partial",
        skillTested: "Literal vs inferential reading",
        expected: "An inferential answer connecting silence to internal conflict / grief / restraint, supported by textual evidence.",
        evidence:
          "Surface description; missed the author's subtext (the silence as a form of restraint born of grief, signalled by earlier passages about his mother).",
        scoreShare: 0.6,
        mavenNote:
          "Riya answered the question 'why is he quiet' — not the question 'what is the author implying'. Subtle but critical difference.",
      },
      {
        stepNumber: 2,
        studentWrote: "No textual reference cited.",
        correctness: "incorrect",
        skillTested: "Evidence citation",
        expected: "Quote or paraphrase from the passage",
        evidence: "No supporting evidence used.",
        scoreShare: 0.4,
        mavenNote: "Inferential answers always need a textual hook. Adding one would have changed the score.",
      },
    ],
    conceptScores: [
      { concept: "inferential_reading", score: 0.3, evidence: "Read the surface, missed the implication." },
      { concept: "author_intent", score: 0.4, evidence: "Did not engage with the author's craft." },
    ],
    errorType: "reading",
    errorDetail: "Answered literal meaning instead of inferential meaning.",
    firstErrorStep: 1,
    classComparison: {
      classAverage: 1.6,
      sameMistakeCount: 22,
      classSize: 42,
      note: "More than half the class made the same surface-reading mistake.",
    },
    patternLinks: [
      {
        patternName: "Inferential reading gap",
        relatedQuestionIds: ["eng-q5"],
        description:
          "Same pattern in literature analysis (Q5) — surface character description without theme-level inference.",
      },
    ],
    idealSolution: [
      "Inferential reading asks: what does the author IMPLY beyond what the text says?",
      "Cite a textual hook (e.g., 'the author's description of the empty chair' or 'the absence of dialogue in the final paragraph').",
      "Tie the silence to a deeper cause: restraint, grief, dignity, or moral resistance — depending on the passage.",
      "Conclude with the author's intent: what does this silence MAKE the reader feel?",
    ],
  },

  // ─── HINDI Q3 — sandhi viched: surface understanding ───────────────────
  {
    questionId: "hin-q3",
    oneLineVerdict:
      "Pattern-matched the textbook examples; couldn't generalise the rule to the third word.",
    confidence: 0.92,
    examinedDurationMs: 520,
    steps: [
      {
        stepNumber: 1,
        studentWrote: "हिमालय = हिम + आलय (दीर्घ संधि)",
        correctness: "correct",
        skillTested: "संधि-विच्छेद + नियम पहचान",
        expected: "Correct split and rule name",
        evidence: "Textbook example — well-known.",
        scoreShare: 0.33,
        mavenNote: "This was the textbook example; recall served her well.",
      },
      {
        stepNumber: 2,
        studentWrote: "सूर्योदय = सूर्य + उदय",
        correctness: "partial",
        skillTested: "गुण संधि identification",
        expected: "सूर्य + उदय (गुण संधि) — needed to name the संधि type",
        evidence: "Split correct; संधि name missing.",
        scoreShare: 0.33,
        mavenNote: "Knowing the split without knowing the rule type indicates pattern-matching, not rule application.",
      },
      {
        stepNumber: 3,
        studentWrote: "विद्यालय = विद्या + लय (incorrect)",
        correctness: "incorrect",
        skillTested: "दीर्घ संधि rule application to unseen example",
        expected: "विद्या + आलय (दीर्घ संधि)",
        evidence: "Confused 'लय' with 'आलय'.",
        scoreShare: 0.33,
        mavenNote: "Same rule as हिमालय — but Riya didn't transfer the pattern. This is what surface understanding looks like.",
      },
    ],
    conceptScores: [
      { concept: "sandhi_viched", score: 0.4, evidence: "Two of three examples; third missed." },
      { concept: "swar_sandhi", score: 0.3, evidence: "Rule type not named on Q2; misapplied on Q3." },
    ],
    errorType: "conceptual",
    errorDetail:
      "Pattern-matching the textbook examples rather than applying the rule. Same दीर्घ संधि rule applied correctly to हिमालय was not transferred to विद्यालय.",
    firstErrorStep: 3,
    classComparison: {
      classAverage: 1.8,
      sameMistakeCount: 19,
      classSize: 42,
      note: "Almost half the class shows the same surface-pattern habit on संधि.",
    },
    patternLinks: [
      {
        patternName: "Memorisation vs internalisation",
        relatedQuestionIds: ["hin-q3"],
        description:
          "Maven flagged this as the textbook example of 'knew the example, doesn't know the rule.' Worth 10 minutes a day on novel संधि-विच्छेद drills.",
      },
    ],
    idealSolution: [
      "हिमालय = हिम + आलय (दीर्घ संधि: अ + आ = आ)",
      "सूर्योदय = सूर्य + उदय (गुण संधि: अ + उ = ओ)",
      "विद्यालय = विद्या + आलय (दीर्घ संधि: आ + आ = आ)",
    ],
  },

  // ─── SST Q4 — map work miss ───────────────────────────────────────────
  {
    questionId: "sst-q4",
    oneLineVerdict:
      "Tropic of Cancer correctly marked; Western Ghats placed too far east; Indo-Gangetic Plain extent under-drawn.",
    confidence: 0.9,
    examinedDurationMs: 660,
    steps: [
      {
        stepNumber: 1,
        studentWrote: "Tropic of Cancer drawn across roughly 23.5°N",
        correctness: "correct",
        skillTested: "Latitude line placement",
        expected: "Line across central India at 23.5°N",
        evidence: "Correctly placed across central India.",
        scoreShare: 0.33,
        mavenNote: "Latitude lines are the easiest of the three. Riya nailed this.",
      },
      {
        stepNumber: 2,
        studentWrote: "Western Ghats marked along the eastern coast",
        correctness: "incorrect",
        skillTested: "Coastal feature placement",
        expected: "Western Ghats along the western coast (Maharashtra/Karnataka/Kerala)",
        evidence: "Common east/west confusion.",
        scoreShare: 0.33,
        mavenNote: "Classic east/west confusion. Indicates the geography mental-map needs work.",
      },
      {
        stepNumber: 3,
        studentWrote: "Indo-Gangetic Plain shown only in UP",
        correctness: "partial",
        skillTested: "Regional extent",
        expected: "Plain extending from Punjab through UP, Bihar to West Bengal",
        evidence: "Extent under-drawn.",
        scoreShare: 0.33,
        mavenNote: "Knew the region exists; underestimated its extent. Suggests revising the physiographic-divisions chapter.",
      },
    ],
    conceptScores: [
      { concept: "map_work", score: 0.4, evidence: "1 of 3 correct; 1 wrong; 1 partial." },
      { concept: "physical_features", score: 0.45, evidence: "Tropics solid; ranges/plains shaky." },
    ],
    errorType: "conceptual",
    errorDetail:
      "East/west confusion on Western Ghats; regional extent under-estimated for Indo-Gangetic Plain.",
    firstErrorStep: 2,
    classComparison: {
      classAverage: 1.3,
      sameMistakeCount: 16,
      classSize: 42,
      note: "16 students made the east/west Ghats confusion.",
    },
    patternLinks: [
      {
        patternName: "Visual data interpretation lag",
        relatedQuestionIds: ["sst-q6"],
        description:
          "Same visual-reasoning gap appears in the bar-graph question. Worth a daily 10-minute map drill.",
      },
    ],
    idealSolution: [
      "Tropic of Cancer: horizontal line at 23.5°N across central India.",
      "Western Ghats: along the western coast, from Gujarat through Kerala.",
      "Indo-Gangetic Plain: shade the belt from Punjab through Haryana, UP, Bihar to West Bengal.",
    ],
  },

  // ─── LIGHT analyses for remaining questions (full marks defaults) ─────
  ...lightAnalysesFor([
    "sci-q1",
    "sci-q3",
    "sci-q4",
    "sci-q5",
    "sci-q6",
    "eng-q1",
    "eng-q2",
    "eng-q3",
    "eng-q5",
    "eng-q6",
    "hin-q1",
    "hin-q2",
    "hin-q4",
    "hin-q5",
    "hin-q6",
    "sst-q1",
    "sst-q2",
    "sst-q3",
    "sst-q5",
    "sst-q6",
  ]),
];

function lightAnalysesFor(ids: string[]): QuestionAnalysis[] {
  return ids.map((id) => ({
    questionId: id,
    oneLineVerdict:
      "Maven examined this answer and the reasoning held together throughout — see the full step trace.",
    confidence: 0.93,
    examinedDurationMs: 500 + Math.floor(Math.random() * 400),
    steps: [
      {
        stepNumber: 1,
        studentWrote: "Approach set up correctly with appropriate definitions/recall.",
        correctness: "correct",
        skillTested: "Set-up",
        expected: "Correct opening framing",
        evidence: "Opening reflects question requirements.",
        scoreShare: 0.5,
        mavenNote: "Set-up is appropriate.",
      },
      {
        stepNumber: 2,
        studentWrote: "Execution carried through with consistent logic.",
        correctness: "correct",
        skillTested: "Execution",
        expected: "Consistent reasoning to conclusion",
        evidence: "Conclusion follows from the set-up.",
        scoreShare: 0.5,
        mavenNote: "Conclusion is justified.",
      },
    ],
    conceptScores: [],
    errorType: "none",
    classComparison: {
      classAverage: 2.4,
      sameMistakeCount: 3,
      classSize: 42,
      note: "Most of the class handled this comfortably.",
    },
    patternLinks: [],
    idealSolution: [
      "Standard approach as set up by the student.",
      "Execute step-by-step.",
      "State final answer clearly with appropriate notation/unit.",
    ],
  }));
}

export function getAnalysis(questionId: string): QuestionAnalysis | undefined {
  return analyses.find((a) => a.questionId === questionId);
}
