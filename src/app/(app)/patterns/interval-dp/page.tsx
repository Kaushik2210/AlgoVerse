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
import { matrixChainSteps, CHAIN_DIMS, ADVANCED_DP_CODE } from "@/lib/algorithms/advancedDp";
import { ADVANCED_DP_CODE_SAMPLES } from "@/lib/codeSamples/advancedDp";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "interval-dp";


const QUIZ: QuizQuestion[] = [
  {
    question: "In what order must the table be filled?",
    options: [
      "Row by row",
      "By increasing span length",
      "From the largest span down",
      "Any order",
    ],
    correctIndex: 1,
    explanation: "A span needs all the shorter spans inside it.",
  },
  {
    question: "What does the split point k represent?",
    options: [
      "The final operation that joins the two halves",
      "The middle index",
      "The smallest matrix",
      "A wasted step",
    ],
    correctIndex: 0,
    explanation: "Everything left of k and right of k is solved first.",
  },
  {
    question: "Why is the cost cubic?",
    options: [
      "Three nested choices: start, length and split",
      "Matrices are three-dimensional",
      "Sorting is required",
      "It is not cubic",
    ],
    correctIndex: 0,
    explanation: "Each of the three loops runs up to n times.",
  },
];

export default function IntervalDpPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => matrixChainSteps(CHAIN_DIMS), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Dynamic Programming</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Interval Dynamic Programming</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"When the answer for a stretch of items depends on where you divide it, solve all short stretches first and build longer ones from them."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "You merge, cut or burst items and the cost depends on the neighbours.",
            "The question is about a substring or subarray and what happens inside it.",
            "The order of operations changes the total.",
            "The input is small, often a few hundred at most.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: choosing the order to multiply four matrices. The table is filled by span length, and each cell tries every split point. The cheapest order needs 4300 multiplications."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={ADVANCED_DP_CODE_SAMPLES.interval}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <DPTableView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {ADVANCED_DP_CODE.interval}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "All spans and splits", best: "O(n^3)", average: "O(n^3)", worst: "O(n^3)", space: "O(n^2)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"There are about n squared spans, and each tries up to n split points."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "A range splits into two independent smaller ranges.",
            "n is small enough for cubic time.",
            "Greedy choices give wrong answers.",
          ]}
          avoid={[
            "The sides of a split affect each other.",
            "Only prefixes matter, so one dimension is enough.",
            "n is in the tens of thousands.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["interval-dp"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
