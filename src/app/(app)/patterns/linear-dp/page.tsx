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
import { fibonacciSteps, FIBONACCI_CODE } from "@/lib/algorithms/dp";
import { FIBONACCI_CODE_SAMPLES } from "@/lib/codeSamples/dp";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "linear-dp";


const QUIZ: QuizQuestion[] = [
  {
    question: "What makes dynamic programming faster than plain recursion here?",
    options: [
      "It sorts the input",
      "Each subproblem is solved once and reused",
      "It skips the base cases",
      "It uses more threads",
    ],
    correctIndex: 1,
    explanation: "Plain recursion recomputes the same values exponentially often.",
  },
  {
    question: "How much memory does Fibonacci really need?",
    options: [
      "O(n^2)",
      "O(n)",
      "O(1)",
      "O(log n)",
    ],
    correctIndex: 2,
    explanation: "Only the two previous values are needed to compute the next one.",
  },
  {
    question: "What are the base cases for Fibonacci?",
    options: [
      "dp[0] = 0 and dp[1] = 1",
      "dp[0] = 1 only",
      "dp[n] = n",
      "There are none",
    ],
    correctIndex: 0,
    explanation: "Every later entry is built from these two.",
  },
];

export default function LinearDpPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => fibonacciSteps(8), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Dynamic Programming</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Linear Dynamic Programming</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"When the answer for position i depends only on answers for earlier positions, compute them once, left to right, and reuse them."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "The question asks for a count of ways, or a minimum or maximum, over a sequence.",
            "A recursive solution calls itself with the same argument many times.",
            "The choice at each position depends on the last one or two positions.",
            "You can describe the answer for n using answers for smaller n.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: Fibonacci numbers filled into a table. Each cell is the sum of the two before it, so nothing is computed twice. Only the last two cells are ever needed, which is why the memory can shrink to two variables."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={FIBONACCI_CODE_SAMPLES}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <DPTableView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {FIBONACCI_CODE}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Bottom-up table", best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(n)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"Keeping only the last two values brings the space down to O(1)."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "Subproblems overlap and form a single line.",
            "Each state looks back a fixed number of steps.",
            "The order of computation is simply left to right.",
          ]}
          avoid={[
            "Subproblems never repeat: plain recursion is enough.",
            "A greedy choice is provably correct and simpler.",
            "The state needs two independent indices, which calls for a two-dimensional table.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["linear-dp"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
