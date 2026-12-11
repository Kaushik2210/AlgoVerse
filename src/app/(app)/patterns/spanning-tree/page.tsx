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
import { kruskalSteps, MST_NODES, MST_EDGES, MST_CODE } from "@/lib/algorithms/mst";
import { MST_CODE_SAMPLES } from "@/lib/codeSamples/mst";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "spanning-tree";


const QUIZ: QuizQuestion[] = [
  {
    question: "How many edges does a spanning tree of V nodes have?",
    options: [
      "V",
      "V - 1",
      "V + 1",
      "It depends on the weights",
    ],
    correctIndex: 1,
    explanation: "Fewer would leave a node out, more would create a cycle.",
  },
  {
    question: "When is an edge rejected?",
    options: [
      "When it is the most expensive",
      "When both ends are already connected",
      "When it touches the start node",
      "Never",
    ],
    correctIndex: 1,
    explanation: "Adding it would only create a cycle.",
  },
  {
    question: "Which structure answers the connectivity question quickly?",
    options: [
      "Stack",
      "Union-Find",
      "Queue",
      "Trie",
    ],
    correctIndex: 1,
    explanation: "It merges groups and finds a node's group in near constant time.",
  },
];

export default function SpanningTreePage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => kruskalSteps(MST_NODES, MST_EDGES), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Graphs</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Minimum Spanning Tree</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"To link all points as cheaply as possible, sort the edges by cost and keep each one that joins two groups that are still separate."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "All points must end up connected, directly or indirectly.",
            "You want the smallest total cost of the connections.",
            "You may choose which links to build from a list of priced options.",
            "Points on a plane where any pair can be joined at a distance cost.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: Kruskal's algorithm on six nodes. Edges are tried from cheapest to most expensive, and one is rejected when both ends are already connected. The finished tree uses five edges with total weight 19."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={MST_CODE_SAMPLES.kruskal}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <GraphView state={state} acceptedEdges={state.acceptedEdges} rejectedEdges={state.rejectedEdges} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {MST_CODE.kruskal}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Kruskal", best: "O(E log E)", average: "O(E log E)", worst: "O(E log E)", space: "O(V)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"Sorting dominates. Union-Find makes each cycle check nearly constant."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "The graph is undirected.",
            "You need connectivity at minimum total cost.",
            "Edges are easy to list and sort.",
          ]}
          avoid={[
            "You need the cheapest route between two particular nodes: that is a shortest path.",
            "The edges are directed.",
            "The graph is dense and implicit: Prim's algorithm suits it better.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["spanning-tree"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
