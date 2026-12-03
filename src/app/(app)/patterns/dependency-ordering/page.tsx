"use client";

import { useEffect, useMemo } from "react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import ProblemList, { type Problem } from "@/components/ui/ProblemList";
import ComplexityTable from "@/components/ui/ComplexityTable";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import GraphView from "@/components/visualizers/GraphView";
import { topologicalSortSteps, TOPO_NODES, TOPO_EDGES, TOPO_CODE } from "@/lib/algorithms/topologicalSort";
import { TOPO_CODE_SAMPLES } from "@/lib/codeSamples/topologicalSort";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "dependency-ordering";


const QUIZ: QuizQuestion[] = [
  {
    question: "What does it mean if the output has fewer nodes than the graph?",
    options: [
      "The queue was too small",
      "There is a cycle",
      "The graph is disconnected",
      "Nothing",
    ],
    correctIndex: 1,
    explanation: "Nodes on a cycle never reach zero unmet prerequisites.",
  },
  {
    question: "Which nodes can be taken first?",
    options: [
      "Those with no outgoing edges",
      "Those with no incoming edges",
      "The smallest labels",
      "Any node",
    ],
    correctIndex: 1,
    explanation: "No incoming edges means no prerequisites.",
  },
  {
    question: "Is a topological order unique?",
    options: [
      "Always",
      "Never",
      "Only when exactly one node is ready at every step",
      "Only for trees",
    ],
    correctIndex: 2,
    explanation: "Two ready nodes can be taken in either order.",
  },
];

export default function DependencyOrderingPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => topologicalSortSteps(TOPO_NODES, TOPO_EDGES), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Graphs</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Topological Ordering</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"When some things must happen before others, model them as a directed graph and repeatedly take whatever has no unmet prerequisite."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "The input lists pairs meaning one item must come before another.",
            "You are asked whether all tasks can be finished, or in what order.",
            "Courses, builds, packages or recipes depend on each other.",
            "A circular dependency has to be detected.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: Kahn's algorithm. Each node tracks how many prerequisites are unmet. Nodes at zero are ready. Taking one lowers the count of everything that depends on it."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={TOPO_CODE_SAMPLES}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <GraphView state={state} directed />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {TOPO_CODE}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Kahn's algorithm", best: "O(V + E)", average: "O(V + E)", worst: "O(V + E)", space: "O(V + E)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"Each node enters the queue once and each edge is examined once."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "Relations are one-way and you need a valid sequence.",
            "You need to know whether a cycle makes the task impossible.",
            "Processing in layers gives the fewest rounds when tasks can run in parallel.",
          ]}
          avoid={[
            "Edges are undirected: there is no before and after.",
            "You need shortest distances in a graph with cycles.",
            "Dependencies change constantly and you only need local updates.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["dependency-ordering"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
