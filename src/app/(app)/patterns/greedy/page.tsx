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
import { greedySteps, PATTERN_CODE } from "@/lib/algorithms/patterns";
import { PATTERN_CODE_SAMPLES } from "@/lib/codeSamples/patterns";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "greedy";
const DEMO_VALUES = [2, 3, 1, 2, 0, 4];

const QUIZ: QuizQuestion[] = [
  {
    question: "How do you justify a greedy rule?",
    options: [
      "It passes the sample cases",
      "Show that swapping an optimal solution's choice for the greedy one never makes it worse",
      "It runs in linear time",
      "It uses sorting",
    ],
    correctIndex: 1,
    explanation: "This is the exchange argument. Passing examples proves nothing about other inputs.",
  },
  {
    question: "For the most non-overlapping intervals, which do you keep first?",
    options: [
      "The shortest",
      "The one that starts first",
      "The one that ends first",
      "The one with the most overlaps",
    ],
    correctIndex: 2,
    explanation: "Ending first leaves the most room for the intervals that follow.",
  },
  {
    question: "With coins [1, 3, 4] and amount 6, what goes wrong?",
    options: [
      "Nothing",
      "Greedy uses 4 + 1 + 1, but 3 + 3 is better",
      "The amount cannot be made",
      "Greedy loops forever",
    ],
    correctIndex: 1,
    explanation: "The largest coin first is not safe for every coin system.",
  },
];

export default function GreedyPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => greedySteps(DEMO_VALUES), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Optimisation</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Greedy</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"Make the best local choice and never revisit it. This is only correct when you can argue that the choice never rules out an optimal answer."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "You want a minimum or maximum, and sorting makes one choice obviously safest.",
            "Intervals or deadlines must be scheduled.",
            "Only one summary value, such as the farthest reach, needs to be carried forward.",
            "Constraints are around 10^5, too large for an O(n^2) dynamic programme.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: Jump Game on [2, 3, 1, 2, 0, 4], where each value is the longest jump from that index. Only the farthest reachable index matters, so it is the single thing tracked. If the scan ever passes it, the end is unreachable."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={PATTERN_CODE_SAMPLES.greedy}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <ArrayBars state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {PATTERN_CODE.greedy}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Single scan (Jump Game)", best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(1)" },
            { operation: "Sort, then scan (interval scheduling)", best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(n)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"The scan is cheap. When sorting is needed it dominates the cost. The best case for Jump Game is an early exit."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "An exchange argument shows any optimal answer can adopt your choice without getting worse.",
            "Sorting by one key makes the next decision unambiguous.",
            "Past choices can be summarised in a few variables.",
          ]}
          avoid={[
            "A choice now changes which choices are worthwhile later: use dynamic programming.",
            "You can find a small counterexample, such as coins [1, 3, 4] making 6.",
            "You need to count or list all optimal answers.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["greedy"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
