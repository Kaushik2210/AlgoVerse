"use client";

import { useEffect, useMemo } from "react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import ProblemList, { type Problem } from "@/components/ui/ProblemList";
import ComplexityTable from "@/components/ui/ComplexityTable";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import DPTableView from "@/components/visualizers/DPTableView";
import { digitDpSteps, DIGIT_LIMIT, ADVANCED_DP_CODE } from "@/lib/algorithms/advancedDp";
import { ADVANCED_DP_CODE_SAMPLES } from "@/lib/codeSamples/advancedDp";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "digit-dp";


const QUIZ: QuizQuestion[] = [
  {
    question: "Why does a smaller digit give a simple count for the places after it?",
    options: [
      "The number is already smaller than the limit, so the remaining places are unrestricted",
      "Smaller digits are always valid",
      "The digits are sorted",
      "It repeats the same number",
    ],
    correctIndex: 0,
    explanation: "Once a prefix is below the limit, nothing to its right is constrained by the limit.",
  },
  {
    question: "Why must the walk stop when the limit's own digit is a banned one?",
    options: [
      "It is faster",
      "No number matching the limit's prefix can be valid beyond that point",
      "The count would overflow",
      "Zeros are skipped",
    ],
    correctIndex: 1,
    explanation: "Any number that keeps matching the limit would have to contain the banned digit.",
  },
  {
    question: "How would you count numbers between a and b?",
    options: [
      "Count up to b minus count up to a minus 1",
      "Count up to b plus count up to a",
      "Count only up to b",
      "Multiply the two counts",
    ],
    correctIndex: 0,
    explanation: "Subtract the part below a.",
  },
];

export default function DigitDpPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => digitDpSteps(DIGIT_LIMIT), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Dynamic Programming</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Digit Dynamic Programming</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"To count numbers up to N that follow a digit rule, build them one digit at a time. While the digits still match N, every smaller digit opens up a whole set of free choices to its right that can be counted in one step."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "The question counts numbers up to a very large limit, such as 10 to the 18.",
            "The rule is about the digits, such as no repeated digit or a digit sum.",
            "Looping over every number would take far too long.",
            "The answer for a range is the answer up to the end minus the answer up to the start.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: count the numbers from 0 to 357 that never use the digit 4. At each place, count the smaller digits that are allowed, and multiply by the 9 digits each later place can use freely. The total is 286."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={ADVANCED_DP_CODE_SAMPLES.digit}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <DPTableView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {ADVANCED_DP_CODE.digit}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "By digits", best: "O(d x 10)", average: "O(d x 10)", worst: "O(d x 10)", space: "O(d)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"d is the number of digits in the limit, so even a limit of 10 to the 18 needs only a few dozen steps."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "The limit is far too large to loop over.",
            "The condition depends on the digits and a small amount of state about them.",
            "You can phrase the answer as how many numbers up to N satisfy it.",
          ]}
          avoid={[
            "The limit is small enough to check each number directly.",
            "The rule depends on the numeric value in a way digits do not capture.",
            "You need the numbers themselves, not just how many there are.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["digit-dp"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
