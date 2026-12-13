"use client";

import { useEffect, useMemo } from "react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import ProblemList, { type Problem } from "@/components/ui/ProblemList";
import ComplexityTable from "@/components/ui/ComplexityTable";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import IntervalView from "@/components/visualizers/IntervalView";
import { sweepLineSteps, MEETINGS, SWEEP_CODE } from "@/lib/algorithms/sweepLine";
import { SWEEP_CODE_SAMPLES } from "@/lib/codeSamples/sweepLine";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "sweep-line";


const QUIZ: QuizQuestion[] = [
  {
    question: "Why does an ending sort before a starting at the same time?",
    options: [
      "It is faster",
      "The room is free again before the next meeting begins",
      "Starts must come last",
      "It does not matter",
    ],
    correctIndex: 1,
    explanation: "A meeting ending at 10 and one starting at 10 can share a room.",
  },
  {
    question: "What does the running count represent?",
    options: [
      "The number of meetings in total",
      "The number of meetings in progress right now",
      "The longest meeting",
      "The number of ends",
    ],
    correctIndex: 1,
    explanation: "Starts add one and ends subtract one.",
  },
  {
    question: "What is the answer to the room question?",
    options: [
      "The final count",
      "The largest the count ever reached",
      "The number of events",
      "The number of meetings",
    ],
    correctIndex: 1,
    explanation: "The busiest moment decides how many rooms are needed.",
  },
];

export default function SweepLinePage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => sweepLineSteps(MEETINGS), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Intervals</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Sweep Line</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"Questions about overlap are easier to answer by moving along the timeline than by comparing every pair. Each start adds one, each end removes one, and the running total tells you how crowded it is."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "You need the most things happening at the same moment.",
            "Ranges overlap and you must count, merge or schedule them.",
            "Rooms, platforms, workers or any resource used for a period of time.",
            "Skyline, coverage or booking problems along a line.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: five meetings. Each start raises the count of rooms in use and each end lowers it. The busiest moment has 3 meetings at once, so three rooms are enough."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={SWEEP_CODE_SAMPLES}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <IntervalView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {SWEEP_CODE}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Sort the events", best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(n)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"Sorting dominates. Walking through the events afterwards takes O(n)."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "Only the order of starts and ends matters, not which meeting is which.",
            "You want a maximum or a count over all moments.",
            "The inputs are ranges on a single axis.",
          ]}
          avoid={[
            "You must also say which resource each task uses: add a heap of end times.",
            "The ranges are on two axes, which needs a different approach.",
            "There are only a few ranges and comparing pairs is clear enough.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["sweep-line"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
