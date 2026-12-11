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
import { minPathSumSteps, PATH_GRID, ADVANCED_DP_CODE } from "@/lib/algorithms/advancedDp";
import { ADVANCED_DP_CODE_SAMPLES } from "@/lib/codeSamples/advancedDp";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "grid-dp";


const QUIZ: QuizQuestion[] = [
  {
    question: "Why does the fill order go row by row?",
    options: [
      "To sort the grid",
      "So the cells above and to the left are ready first",
      "It is the only order JavaScript allows",
      "To save time on the first row",
    ],
    correctIndex: 1,
    explanation: "Each cell needs both neighbours already computed.",
  },
  {
    question: "What is different about the first row?",
    options: [
      "It is skipped",
      "Each cell can only be reached from the left",
      "It costs nothing",
      "It is filled last",
    ],
    correctIndex: 1,
    explanation: "There is no row above it.",
  },
  {
    question: "Why can the memory be reduced to one row?",
    options: [
      "Costs repeat",
      "A cell only needs the previous row and the current one",
      "The grid is symmetric",
      "It cannot",
    ],
    correctIndex: 1,
    explanation: "Older rows are never read again.",
  },
];

export default function GridDpPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => minPathSumSteps(PATH_GRID), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Dynamic Programming</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Grid Dynamic Programming</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"When you can only move right or down, every cell is reached from one of two neighbours, so its answer follows from theirs."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "A robot or path moves across a grid in limited directions.",
            "You are asked to count paths, or find the cheapest or most valuable one.",
            "A cell's answer depends only on neighbours already computed.",
            "A triangle or table where each row builds on the previous one.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: the cheapest route from the top-left to the bottom-right of a 3 by 4 grid. Each cell adds its own cost to the cheaper of the totals above and to the left. The answer is 8."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={ADVANCED_DP_CODE_SAMPLES.grid}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <DPTableView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {ADVANCED_DP_CODE.grid}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Fill the grid", best: "O(mn)", average: "O(mn)", worst: "O(mn)", space: "O(n)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"m and n are the grid dimensions. One row of memory is enough."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "Movement is one-directional, so there are no cycles.",
            "The best path is made of best sub-paths.",
            "The grid is small enough to fill completely.",
          ]}
          avoid={[
            "You can move in all four directions: use breadth-first search or Dijkstra.",
            "Only reachability in an arbitrary maze is asked.",
            "The grid is huge but nearly empty, where counting formulas or graph search fit better.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["grid-dp"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
