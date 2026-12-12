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
import { treeRobSteps, HOUSE_TREE, ADVANCED_DP_CODE } from "@/lib/algorithms/advancedDp";
import { ADVANCED_DP_CODE_SAMPLES } from "@/lib/codeSamples/advancedDp";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "tree-dp";


const QUIZ: QuizQuestion[] = [
  {
    question: "Why must children be solved before the parent?",
    options: [
      "It is faster",
      "The parent's values are built from the children's values",
      "Trees are sorted",
      "To avoid recursion",
    ],
    correctIndex: 1,
    explanation: "A post-order visit guarantees the children are ready.",
  },
  {
    question: "What does the skip value of a node add up?",
    options: [
      "The node's value",
      "The better of rob or skip for each child",
      "Only the rob values of its children",
      "Zero always",
    ],
    correctIndex: 1,
    explanation: "Skipping frees each child to choose its best option.",
  },
  {
    question: "What is the answer for the whole tree?",
    options: [
      "The root's rob value",
      "The better of the root's rob and skip",
      "The sum of all values",
      "The largest value",
    ],
    correctIndex: 1,
    explanation: "Either choice is allowed at the root.",
  },
];

export default function TreeDpPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => treeRobSteps(HOUSE_TREE), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Dynamic Programming</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Tree Dynamic Programming</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"On a tree, the answer for a node depends on its children. Solve the leaves, then work upward, and have each node hand its parent a small summary."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "A choice at a node limits the choices at its parent or children.",
            "The question is about a whole tree: largest, smallest, count, best.",
            "The answer for a subtree is enough to build the answer for its parent.",
            "Paths that may bend at a node, such as a longest path.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: a tree of houses where two directly connected houses cannot both be robbed. Every house reports what it earns if robbed and if skipped, and its parent combines them. The best total is 9."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={ADVANCED_DP_CODE_SAMPLES.tree}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <DPTableView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {ADVANCED_DP_CODE.tree}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "One post-order visit", best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(h)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"h is the height of the tree, used by the recursion."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "The structure is a tree, so subtrees do not overlap.",
            "A small fixed summary per node is enough.",
            "You visit children before the parent.",
          ]}
          avoid={[
            "The graph has cycles, so subtrees are not independent.",
            "The state needs more than a few numbers per node.",
            "The tree is a long chain and the recursion would be too deep.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["tree-dp"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
