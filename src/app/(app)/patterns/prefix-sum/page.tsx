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
import { prefixSumSteps, PATTERN_CODE } from "@/lib/algorithms/patterns";
import { PATTERN_CODE_SAMPLES } from "@/lib/codeSamples/patterns";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "prefix-sum";
const DEMO_VALUES = [3, 4, 1, 2, 5, 2];

const QUIZ: QuizQuestion[] = [
  {
    question: "Why does the map start with a total of 0 seen once?",
    options: [
      "To avoid an empty map error",
      "So that a subarray starting at index 0 is counted",
      "Because the first element is always zero",
      "To reserve memory",
    ],
    correctIndex: 1,
    explanation: "A subarray from the start has the running total itself as its sum, which needs the empty prefix to subtract.",
  },
  {
    question: "Why not use a sliding window when values may be negative?",
    options: [
      "Windows need sorted input",
      "Growing the window no longer guarantees the sum grows, so there is no rule for moving the left edge",
      "Negative numbers cannot be added",
      "It is always slower",
    ],
    correctIndex: 1,
    explanation: "The window technique relies on the sum changing in one direction as the window grows.",
  },
  {
    question: "What does sum(i..j) equal, with P[x] the total of the first x elements?",
    options: [
      "P[j] - P[i]",
      "P[j + 1] - P[i]",
      "P[j] + P[i]",
      "P[j + 1] - P[i + 1]",
    ],
    correctIndex: 1,
    explanation: "P[j + 1] includes element j, and subtracting P[i] removes everything before element i.",
  },
];

export default function PrefixSumPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => prefixSumSteps(DEMO_VALUES, 7), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Arrays</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Prefix Sum</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"Keep a running total. The sum of any slice is the difference of two totals, so a question about many subarrays becomes a lookup."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "The question asks about the sum, count or balance of contiguous subarrays.",
            "Many range-sum queries run against an array that does not change.",
            "Values can be negative, so a sliding window cannot decide when to shrink.",
            "The wording is \"how many subarrays sum to k\" or \"longest subarray with equal numbers of two things\".",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: counting subarrays of [3, 4, 1, 2, 5, 2] that sum to 7. At each index, a subarray ending here has sum 7 exactly when an earlier running total equals the current total minus 7. A map remembers how often each total has appeared."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={PATTERN_CODE_SAMPLES.prefixSum}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <ArrayBars state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {PATTERN_CODE.prefixSum}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Subarray sum equals k", best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(n)" },
            { operation: "Build prefix array, then answer a range query", best: "O(1) per query", average: "O(1) per query", worst: "O(1) per query", space: "O(n)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"Building the totals costs O(n) once. Map operations are O(1) on average."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "The array is static and you need many range sums.",
            "Negative values rule out a sliding window.",
            "You can rephrase the condition as the difference between two running states.",
          ]}
          avoid={[
            "Values are updated between queries: use a Fenwick or segment tree.",
            "All values are positive and you only need one window: a sliding window uses O(1) space.",
            "The operation has no inverse, such as maximum: use a sparse table or deque.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["prefix-sum"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
