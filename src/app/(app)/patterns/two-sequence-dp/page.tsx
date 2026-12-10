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
import { lcsSteps, LCS_STRING_A, LCS_STRING_B, LCS_CODE } from "@/lib/algorithms/dp";
import { LCS_CODE_SAMPLES } from "@/lib/codeSamples/dp";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "two-sequence-dp";


const QUIZ: QuizQuestion[] = [
  {
    question: "What does a cell (i, j) represent?",
    options: [
      "The letters at i and j only",
      "The answer for the first i and first j characters",
      "The total length",
      "The number of matches in row i",
    ],
    correctIndex: 1,
    explanation: "Each cell solves the problem for a pair of prefixes.",
  },
  {
    question: "What happens when the two characters match?",
    options: [
      "Take the diagonal value plus one",
      "Take the cell above",
      "Reset to zero",
      "Skip the row",
    ],
    correctIndex: 0,
    explanation: "Both characters are used, so both prefixes shrink by one.",
  },
  {
    question: "How can the space be reduced when only the length is needed?",
    options: [
      "Sort both strings",
      "Keep only the previous and current rows",
      "Use recursion without memory",
      "It cannot",
    ],
    correctIndex: 1,
    explanation: "Each row depends only on the one before it.",
  },
];

export default function TwoSequenceDpPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => lcsSteps(LCS_STRING_A, LCS_STRING_B), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Dynamic Programming</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Two-Sequence Dynamic Programming</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"To compare two sequences, solve it for every pair of prefixes. Each cell depends on its neighbours above, to the left and diagonally."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "The input is two strings or two arrays.",
            "You are asked for a common subsequence, or the cost to turn one into the other.",
            "Pattern matching with wildcards against a text.",
            "Whether a third string can be formed by interleaving two others.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: the longest common subsequence of AGGTAB and GXTXAYB. When the two letters match, extend the diagonal result by one. Otherwise carry the better of dropping a letter from either side."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={LCS_CODE_SAMPLES}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <DPTableView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {LCS_CODE}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Full grid", best: "O(mn)", average: "O(mn)", worst: "O(mn)", space: "O(mn)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"m and n are the two lengths. Two rows are enough when only the length is needed."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "The order of characters matters and gaps are allowed.",
            "The answer for two prefixes follows from shorter prefixes.",
            "You need to reconstruct the matching afterwards from the grid.",
          ]}
          avoid={[
            "You need a contiguous exact match: string search is faster.",
            "Both inputs are so long that a quadratic grid will not fit.",
            "Order does not matter, so counting letters is enough.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["two-sequence-dp"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
