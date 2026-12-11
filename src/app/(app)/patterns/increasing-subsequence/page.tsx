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
import { lisSteps, LIS_INPUT, ADVANCED_DP_CODE } from "@/lib/algorithms/advancedDp";
import { ADVANCED_DP_CODE_SAMPLES } from "@/lib/codeSamples/advancedDp";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "increasing-subsequence";


const QUIZ: QuizQuestion[] = [
  {
    question: "What does length[i] mean?",
    options: [
      "The best answer among the first i items",
      "The longest increasing subsequence ending at i",
      "The number of smaller items",
      "The index of the largest value",
    ],
    correctIndex: 1,
    explanation: "Fixing the last element is what makes the recurrence work.",
  },
  {
    question: "Where is the final answer?",
    options: [
      "Always in the last cell",
      "The maximum over all cells",
      "In the first cell",
      "The sum of the cells",
    ],
    correctIndex: 1,
    explanation: "The best sequence can end anywhere.",
  },
  {
    question: "What lets the O(n log n) version work?",
    options: [
      "The tails array stays sorted",
      "The input is sorted",
      "A hash map",
      "Recursion",
    ],
    correctIndex: 0,
    explanation: "A sorted array can be binary searched.",
  },
];

export default function IncreasingSubsequencePage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => lisSteps(LIS_INPUT), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Dynamic Programming</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Longest Increasing Subsequence</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"Ask a narrower question at every position: what is the longest chain that ends exactly here? Each answer builds on any earlier compatible one."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "You need the longest chain where each item must follow some rule with the one before.",
            "Items may be skipped but their order is kept.",
            "Envelopes, boxes or intervals that nest or stack.",
            "The minimum number of deletions to make a sequence sorted.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: the values 10, 9, 2, 5, 3, 7, 101, 18. Each position looks at every earlier smaller value and adds one to the longest of them. The longest increasing subsequence has length 4."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={ADVANCED_DP_CODE_SAMPLES.lis}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <DPTableView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {ADVANCED_DP_CODE.lis}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Table", best: "O(n^2)", average: "O(n^2)", worst: "O(n^2)", space: "O(n)" },
            { operation: "Binary search on tails", best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(n)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"The faster version keeps the smallest possible last value for each length."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "The relation between consecutive items is transitive.",
            "Skipping items is allowed.",
            "You can sort first to remove one dimension of the rule.",
          ]}
          avoid={[
            "The chain must be contiguous: one linear scan is enough.",
            "The order of items can be changed freely.",
            "Each item can follow only its immediate neighbour.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["increasing-subsequence"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
