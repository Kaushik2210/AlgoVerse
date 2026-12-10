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
import { knapsackSteps, KNAPSACK_ITEMS, KNAPSACK_CAPACITY, KNAPSACK_CODE } from "@/lib/algorithms/dp";
import { KNAPSACK_CODE_SAMPLES } from "@/lib/codeSamples/dp";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "knapsack-dp";


const QUIZ: QuizQuestion[] = [
  {
    question: "When updating a single row, why go from high capacity to low?",
    options: [
      "It is faster",
      "So each item is counted at most once",
      "To keep the row sorted",
      "It does not matter",
    ],
    correctIndex: 1,
    explanation: "Going upward would reuse the current item within the same pass.",
  },
  {
    question: "What does a cell compare?",
    options: [
      "Two different items",
      "Skipping the item against taking it",
      "Weight against capacity only",
      "The first and last rows",
    ],
    correctIndex: 1,
    explanation: "Those are the only two choices for each item.",
  },
  {
    question: "Why does greedy by value per weight fail for 0/1 knapsack?",
    options: [
      "Ratios cannot be computed",
      "A high-ratio item can waste capacity that a better pair would fill",
      "Items must be taken in order",
      "It never fails",
    ],
    correctIndex: 1,
    explanation: "Items cannot be split, so leftover capacity may be lost.",
  },
];

export default function KnapsackDpPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => knapsackSteps(KNAPSACK_ITEMS, KNAPSACK_CAPACITY), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Dynamic Programming</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Knapsack (Take or Skip)</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"Each item can be taken or left, and there is a limit on the total. The table records the best result for every number of items and every capacity."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "Each item is used at most once and there is a capacity or target.",
            "The question asks whether some subset reaches an exact sum.",
            "You must split numbers into two groups with sums as close as possible.",
            "You are counting the ways to pick items that reach a total.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: four items and a capacity of 7. Each cell compares skipping the item (the value directly above) with taking it (the item's value plus the best for the remaining capacity). The best total is 9, from items B and C."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={KNAPSACK_CODE_SAMPLES}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <DPTableView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {KNAPSACK_CODE}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Full table", best: "O(nW)", average: "O(nW)", worst: "O(nW)", space: "O(nW)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"W is the capacity. A single row, updated from high capacity to low, reduces the space to O(W)."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "Items are indivisible and each choice is yes or no.",
            "The capacity or target is small enough to index a table.",
            "Greedy by value per weight would give wrong answers.",
          ]}
          avoid={[
            "Items can be split into fractions: greedy by ratio is optimal.",
            "The capacity is astronomically large.",
            "There is no limit linking the choices together.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["knapsack-dp"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
