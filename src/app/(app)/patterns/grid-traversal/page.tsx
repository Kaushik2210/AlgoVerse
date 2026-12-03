"use client";

import { useEffect, useMemo } from "react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import ProblemList, { type Problem } from "@/components/ui/ProblemList";
import ComplexityTable from "@/components/ui/ComplexityTable";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import GridView from "@/components/visualizers/GridView";
import { gridTraversalSteps, PATTERN_CODE } from "@/lib/algorithms/patterns";
import { PATTERN_CODE_SAMPLES } from "@/lib/codeSamples/patterns";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "grid-traversal";
const DEMO_GRID = [
  [1, 1, 0, 0],
  [1, 0, 0, 1],
  [0, 0, 1, 1],
  [1, 0, 0, 0],
];

const QUIZ: QuizQuestion[] = [
  {
    question: "When should a cell be marked as visited?",
    options: [
      "After it is popped",
      "When it is pushed",
      "At the end of the traversal",
      "Never",
    ],
    correctIndex: 1,
    explanation: "Marking on push stops the same cell being queued by several neighbours.",
  },
  {
    question: "Which traversal finds the fewest moves in an unweighted grid?",
    options: [
      "Depth-first",
      "Breadth-first",
      "Random order",
      "Either one",
    ],
    correctIndex: 1,
    explanation: "Breadth-first search visits cells in order of distance.",
  },
  {
    question: "Why can recursive flood fill fail on large grids?",
    options: [
      "It visits cells twice",
      "The call stack can grow to the number of cells",
      "It cannot check bounds",
      "Grids are not graphs",
    ],
    correctIndex: 1,
    explanation: "An explicit stack or queue avoids the recursion limit.",
  },
];

export default function GridTraversalPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => gridTraversalSteps(DEMO_GRID), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Graphs</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Grid Traversal</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"A grid is a graph in disguise: each cell is a node and its four neighbours are its edges. Flood filling from each unvisited cell finds the connected regions."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "The input is a matrix and the question mentions islands, regions or connected cells.",
            "You need the fewest moves through a maze (use breadth-first search).",
            "Something spreads outward from several cells at once.",
            "Movement is defined by adjacent cells.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: counting islands in a 4x4 grid. Scan row by row. Each unvisited land cell starts a new island, and a stack then claims every land cell connected to it. Diagonal cells do not connect."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={PATTERN_CODE_SAMPLES.gridTraversal}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <GridView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {PATTERN_CODE.gridTraversal}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Flood fill the whole grid", best: "O(mn)", average: "O(mn)", worst: "O(mn)", space: "O(mn)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"Every cell is scanned once and pushed at most once. The stack can hold most of the grid in the worst case."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "You need to count, size or label connected regions.",
            "Breadth-first search gives shortest paths when every move costs the same.",
            "Start from the border when asking what can escape or be reached from outside.",
          ]}
          avoid={[
            "Moves have different costs: use Dijkstra's algorithm.",
            "Cells are added over time and you need counts after each: use Union-Find.",
            "You only move right and down and want a best total: that is dynamic programming.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["grid-traversal"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
