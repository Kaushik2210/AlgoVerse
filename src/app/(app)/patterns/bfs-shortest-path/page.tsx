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
import { bfsSteps, DEMO_NODES, DEMO_EDGES, GRAPH_CODE } from "@/lib/algorithms/graph";
import { GRAPH_CODE_SAMPLES } from "@/lib/codeSamples/graph";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "bfs-shortest-path";


const QUIZ: QuizQuestion[] = [
  {
    question: "Why does the first visit to a node give the shortest path?",
    options: [
      "The graph is a tree",
      "Nodes are processed in rings of equal distance",
      "Edges are sorted",
      "The queue is a heap",
    ],
    correctIndex: 1,
    explanation: "All nodes at distance d leave the queue before any at distance d + 1.",
  },
  {
    question: "When should a node be marked as visited?",
    options: [
      "When it is taken out of the queue",
      "When it is first added to the queue",
      "After all neighbours finish",
      "Never",
    ],
    correctIndex: 1,
    explanation: "Marking at queue time stops the same node from being added twice.",
  },
  {
    question: "Which structure replaces the queue to get Dijkstra's algorithm?",
    options: [
      "A stack",
      "A hash set",
      "A priority queue",
      "An array",
    ],
    correctIndex: 2,
    explanation: "With weights, the closest unvisited node is not always the oldest one in the queue.",
  },
];

export default function BfsShortestPathPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => bfsSteps(DEMO_NODES, DEMO_EDGES, "A"), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Graphs</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Breadth-First Shortest Path</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"Breadth-first search spreads outward from the start in rings. Every node in one ring is exactly one step farther than the ring before, so the first visit to a node always uses the fewest edges."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "The question asks for the fewest moves, steps or edges.",
            "Every move costs the same, so there are no weights.",
            "States can be written as nodes, for example a lock combination or a word.",
            "Several start points spread at the same time, as with rotting oranges.",
            "The input is a grid or graph and the target is the nearest cell of some kind.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: a search from A. The queue holds the frontier. Nodes leave in the order they entered, so everything one step away is processed before anything two steps away. Mark a node when it is queued, not when it is taken out, or it can enter twice."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={GRAPH_CODE_SAMPLES.bfs}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <GraphView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {GRAPH_CODE.bfs}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Breadth-first search", best: "O(V + E)", average: "O(V + E)", worst: "O(V + E)", space: "O(V)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"Every node is queued once and every edge is looked at once. The queue can hold a full ring at the widest point."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "All edges have the same cost and you want the fewest of them.",
            "You need the nearest node of some kind, or the level of each node.",
            "The search should start from many sources at once.",
          ]}
          avoid={[
            "Edges have different weights: use Dijkstra's algorithm.",
            "You only need to know whether a path exists, where depth-first search is shorter to write.",
            "The graph is huge and very wide: memory for the frontier can blow up.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["bfs-shortest-path"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
