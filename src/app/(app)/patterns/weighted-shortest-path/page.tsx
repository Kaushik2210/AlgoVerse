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
import { dijkstraSteps, DIJKSTRA_NODES, DIJKSTRA_EDGES, DIJKSTRA_CODE } from "@/lib/algorithms/dijkstra";
import { DIJKSTRA_CODE_SAMPLES } from "@/lib/codeSamples/dijkstra";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "weighted-shortest-path";


const QUIZ: QuizQuestion[] = [
  {
    question: "Why must weights be non-negative?",
    options: [
      "The heap cannot store negative numbers",
      "A settled node could later be reached more cheaply",
      "The graph would become directed",
      "It would loop forever on every input",
    ],
    correctIndex: 1,
    explanation: "The algorithm treats a popped node's distance as final.",
  },
  {
    question: "What is popped from the priority queue each time?",
    options: [
      "The oldest node",
      "The node with the smallest tentative distance",
      "The node with most edges",
      "A random node",
    ],
    correctIndex: 1,
    explanation: "That distance can no longer be improved.",
  },
  {
    question: "What does it mean to relax an edge?",
    options: [
      "Delete it",
      "Lower the neighbour's distance if going through this edge is cheaper",
      "Halve its weight",
      "Mark it visited",
    ],
    correctIndex: 1,
    explanation: "Relaxation is how better routes are discovered.",
  },
];

export default function WeightedShortestPathPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => dijkstraSteps(DIJKSTRA_NODES, DIJKSTRA_EDGES, "A"), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Graphs</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Weighted Shortest Path</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"When edges have different non-negative costs, the number of hops no longer tells you the distance. Expand nodes in order of total cost so far."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "Edges carry costs such as time, distance or effort, none of them negative.",
            "You need the cheapest way from one source to one or many targets.",
            "The cost of a path is a sum, or a maximum, that never improves by walking further.",
            "A grid where moving between cells has a varying price.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: shortest distances from A in a five-node graph. B is reached more cheaply through C (cost 3) than directly (cost 4), and the final distance to E is 10, going through D."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={DIJKSTRA_CODE_SAMPLES}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <GraphView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {DIJKSTRA_CODE}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Binary heap", best: "O((V+E) log V)", average: "O((V+E) log V)", worst: "O((V+E) log V)", space: "O(V+E)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"V is the number of nodes and E the number of edges."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "Weights are non-negative.",
            "There is a single source.",
            "The graph is sparse enough that a heap pays off.",
          ]}
          avoid={[
            "Every edge costs the same: plain breadth-first search is enough.",
            "Some weights are negative: use Bellman-Ford.",
            "You need distances between all pairs of a small graph: Floyd-Warshall is simpler.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["weighted-shortest-path"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
