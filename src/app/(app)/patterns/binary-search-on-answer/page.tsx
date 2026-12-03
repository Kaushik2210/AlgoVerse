"use client";

import { useEffect, useMemo } from "react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import ProblemList, { type Problem } from "@/components/ui/ProblemList";
import ComplexityTable from "@/components/ui/ComplexityTable";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import ArrayBars from "@/components/visualizers/ArrayBars";
import { searchOnAnswerSteps, PATTERN_CODE } from "@/lib/algorithms/patterns";
import { PATTERN_CODE_SAMPLES } from "@/lib/codeSamples/patterns";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "binary-search-on-answer";
const DEMO_PILES = [3, 6, 7, 11];

const QUIZ: QuizQuestion[] = [
  {
    question: "What property must the feasibility check have?",
    options: [
      "It must run in O(1)",
      "It must be monotonic over the candidate range",
      "The input must be sorted",
      "It must use recursion",
    ],
    correctIndex: 1,
    explanation: "Binary search relies on one boundary between failing and passing candidates.",
  },
  {
    question: "When the middle speed finishes in time, what happens next?",
    options: [
      "Search faster speeds",
      "Record nothing and stop",
      "Keep it as a candidate and search slower speeds",
      "Restart",
    ],
    correctIndex: 2,
    explanation: "It works, but something smaller might work too, so the upper bound moves to it.",
  },
  {
    question: "Do the piles need to be sorted?",
    options: [
      "Yes",
      "Only in descending order",
      "No, the search is over speeds and the check reads every pile",
      "Only for large inputs",
    ],
    correctIndex: 2,
    explanation: "The sorted thing being searched is the range of speeds.",
  },
];

export default function BinarySearchOnAnswerPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => searchOnAnswerSteps(DEMO_PILES, 8), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Searching</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Binary Search on the Answer</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"When you can cheaply test whether a candidate answer works, and every larger candidate also works, binary search the candidates instead of the input."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "The question asks for the smallest or largest value that satisfies a condition.",
            "Checking one candidate is easy, but computing the best one directly is not.",
            "If a value works, every value on one side of it also works.",
            "The answer lies in a numeric range that may be far larger than the input.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: Koko eating bananas. Piles are [3, 6, 7, 11] and there are 8 hours. Find the slowest eating speed that still finishes in time. Each guess is tested by adding up the hours every pile needs at that speed."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={PATTERN_CODE_SAMPLES.searchOnAnswer}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <ArrayBars state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {PATTERN_CODE.searchOnAnswer}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Binary search with a linear check", best: "O(n log M)", average: "O(n log M)", worst: "O(n log M)", space: "O(1)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"M is the size of the answer range, here the largest pile. Each of the log M guesses costs one pass over the n piles."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "Feasibility is monotonic: false up to a point, then true.",
            "The check costs far less than trying every candidate.",
            "Phrases such as minimise the maximum or maximise the minimum appear.",
          ]}
          avoid={[
            "Feasibility can flip back and forth, so halving the range would skip answers.",
            "The answer has a direct formula.",
            "Checking a candidate is as hard as solving the problem.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["binary-search-on-answer"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
