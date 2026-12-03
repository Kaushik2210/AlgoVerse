"use client";

import { useEffect, useMemo } from "react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import ProblemList, { type Problem } from "@/components/ui/ProblemList";
import ComplexityTable from "@/components/ui/ComplexityTable";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import UnionFindView from "@/components/visualizers/UnionFindView";
import { unionManySteps, DSU_LABELS, UNION_FIND_CODE } from "@/lib/algorithms/unionFind";
import { UNION_FIND_CODE_SAMPLES } from "@/lib/codeSamples/unionFind";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "connected-components";
const DEMO_PAIRS: [number, number][] = [[0, 1], [2, 3], [1, 3], [4, 5], [0, 2]];

const QUIZ: QuizQuestion[] = [
  {
    question: "What does path compression do?",
    options: [
      "Removes duplicate nodes",
      "Points visited nodes closer to the root",
      "Sorts the parents",
      "Deletes edges",
    ],
    correctIndex: 1,
    explanation: "Later finds on those nodes become almost immediate.",
  },
  {
    question: "How do you know an edge would create a cycle?",
    options: [
      "Both ends already share a root",
      "Both ends are new",
      "The edge is the longest",
      "One end is a root",
    ],
    correctIndex: 0,
    explanation: "They are already connected, so a second route closes a loop.",
  },
  {
    question: "Why attach the shorter tree under the taller one?",
    options: [
      "To save memory",
      "To keep trees shallow",
      "To keep labels sorted",
      "It is required for correctness",
    ],
    correctIndex: 1,
    explanation: "Shallow trees keep find fast. The answers would be correct either way.",
  },
];

export default function ConnectedComponentsPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => unionManySteps(DSU_LABELS, DEMO_PAIRS), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Graphs</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Connected Components</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"Union-Find keeps items in groups. Each group is a small tree with one root, so asking whether two items are connected means comparing roots."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "Connections arrive one at a time and you are asked about groups in between.",
            "You need the number of connected components.",
            "An extra edge that creates a cycle must be found.",
            "Records should be merged when they share any attribute.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: six items, merged pair by pair. The shorter tree is hung under the taller one. The last pair is already connected, so nothing changes."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={UNION_FIND_CODE_SAMPLES.union}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <UnionFindView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {UNION_FIND_CODE.union}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Union or find", best: "O(1)", average: "O(α(n)) amortised", worst: "O(log n)", space: "O(n)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"With union by rank and path compression the amortised cost is the inverse Ackermann function, effectively constant."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "Edges are only added, never removed.",
            "You care whether items are connected, not about the path between them.",
            "Kruskal's minimum spanning tree needs a cycle test.",
          ]}
          avoid={[
            "You need the actual path or the distance: use breadth-first search.",
            "Edges are deleted over time.",
            "The graph is directed and direction matters.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["connected-components"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
