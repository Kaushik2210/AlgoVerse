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
import { assignmentSteps, ASSIGN_COSTS, ADVANCED_DP_CODE } from "@/lib/algorithms/advancedDp";
import { ADVANCED_DP_CODE_SAMPLES } from "@/lib/codeSamples/advancedDp";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "bitmask-dp";


const QUIZ: QuizQuestion[] = [
  {
    question: "What does bit j of the mask mean?",
    options: [
      "The j-th item has been used",
      "The j-th item costs one",
      "The mask has j items",
      "The j-th item is skipped",
    ],
    correctIndex: 0,
    explanation: "A set is stored as a binary number with one bit per item.",
  },
  {
    question: "Why is this faster than trying every permutation?",
    options: [
      "It sorts the items",
      "Different orders reaching the same set share one table entry",
      "It uses recursion",
      "It skips costly items",
    ],
    correctIndex: 1,
    explanation: "There are 2 to the n sets but n factorial orders.",
  },
  {
    question: "How do you test whether item j is in the mask?",
    options: [
      "mask + j",
      "mask & (1 << j)",
      "mask >> j == 0",
      "mask | j",
    ],
    correctIndex: 1,
    explanation: "Shift a one into position j and use AND.",
  },
];

export default function BitmaskDpPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => assignmentSteps(ASSIGN_COSTS), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Dynamic Programming</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Bitmask Dynamic Programming</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"When the state is a subset of a small group of items, encode the subset as a binary number. Each number then indexes one table entry."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "There are at most about 20 items.",
            "The question asks for the best way to order, assign or cover all of them.",
            "What matters is which items are used, not the order they were used in.",
            "Brute force would try every permutation.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: three workers and three jobs, where each column of the table is a set of taken jobs written in binary. Adding one job to a set costs the next worker's price for it. The cheapest assignment costs 9."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={ADVANCED_DP_CODE_SAMPLES.bitmask}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <DPTableView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {ADVANCED_DP_CODE.bitmask}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Over all subsets", best: "O(2^n n)", average: "O(2^n n)", worst: "O(2^n n)", space: "O(2^n)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"Trying every permutation would cost n factorial. Subsets cost 2 to the n."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "n is small enough that 2 to the n fits in memory.",
            "Many orders lead to the same set of used items.",
            "You need the best result over all complete selections.",
          ]}
          avoid={[
            "n is more than about 25.",
            "The order itself matters to the cost beyond which items are used.",
            "A greedy or sorting solution is provably correct.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["bitmask-dp"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
