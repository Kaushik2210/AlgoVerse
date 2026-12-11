"use client";

import { useEffect, useMemo } from "react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import ProblemList, { type Problem } from "@/components/ui/ProblemList";
import ComplexityTable from "@/components/ui/ComplexityTable";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import SegmentTreeView from "@/components/visualizers/SegmentTreeView";
import { querySteps, SEGMENT_TREE_CODE } from "@/lib/algorithms/segmentTree";
import { SEGMENT_TREE_CODE_SAMPLES } from "@/lib/codeSamples/segmentTree";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "range-queries";


const QUIZ: QuizQuestion[] = [
  {
    question: "Why not just use prefix sums?",
    options: [
      "They cannot sum ranges",
      "One update forces many of them to be recomputed",
      "They need more memory",
      "They only work on sorted data",
    ],
    correctIndex: 1,
    explanation: "Changing one value affects every later prefix.",
  },
  {
    question: "What happens to a node completely inside the query range?",
    options: [
      "Its two children are visited",
      "Its stored value is returned directly",
      "It is skipped",
      "It is rebuilt",
    ],
    correctIndex: 1,
    explanation: "No need to look deeper.",
  },
  {
    question: "How many nodes change when one value is updated?",
    options: [
      "All of them",
      "Only those on the path to the root",
      "Only the leaf",
      "Half of them",
    ],
    correctIndex: 1,
    explanation: "Only segments containing that index change.",
  },
];

export default function RangeQueriesPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => querySteps([2, 1, 5, 3, 4, 7], 1, 4), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Trees</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Range Queries with a Segment Tree</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"When you must answer many range questions on data that also changes, precompute answers for halves, quarters and so on, then combine only the pieces you need."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "Many queries ask for a sum, minimum or maximum over a range.",
            "Values are updated between queries.",
            "Both operations must be faster than scanning.",
            "You need to count earlier elements that fall in a value range.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: the sum of positions 1 to 4 in [2, 1, 5, 3, 4, 7]. A node fully inside the range is used whole, a node fully outside is skipped, and a partial one is split. The answer is 13."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={SEGMENT_TREE_CODE_SAMPLES.query}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <SegmentTreeView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {SEGMENT_TREE_CODE.query}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Query", best: "O(log n)", average: "O(log n)", worst: "O(log n)", space: "O(n)" },
            { operation: "Update", best: "O(log n)", average: "O(log n)", worst: "O(log n)", space: "O(n)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"Building the tree once costs O(n)."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "Queries and updates are interleaved.",
            "The combining operation is associative.",
            "The array size is fixed.",
          ]}
          avoid={[
            "The data never changes: prefix sums answer sums in O(1).",
            "Only point updates and prefix sums are needed: a Fenwick tree is shorter to write.",
            "There are only a handful of queries.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["range-queries"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
