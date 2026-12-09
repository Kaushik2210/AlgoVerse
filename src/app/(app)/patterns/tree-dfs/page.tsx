"use client";

import { useEffect, useMemo } from "react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import ProblemList, { type Problem } from "@/components/ui/ProblemList";
import ComplexityTable from "@/components/ui/ComplexityTable";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import BSTView from "@/components/visualizers/BSTView";
import { inorderSteps, BST_CODE } from "@/lib/algorithms/bst";
import { BST_CODE_SAMPLES } from "@/lib/codeSamples/bst";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "tree-dfs";


const QUIZ: QuizQuestion[] = [
  {
    question: "Which order visits a node between its two subtrees?",
    options: [
      "Pre-order",
      "In-order",
      "Post-order",
      "Level order",
    ],
    correctIndex: 1,
    explanation: "In-order handles left, then the node, then right.",
  },
  {
    question: "What does an in-order walk of a binary search tree produce?",
    options: [
      "Values in sorted order",
      "Values by depth",
      "Values in insertion order",
      "Values in random order",
    ],
    correctIndex: 0,
    explanation: "Everything smaller is on the left and everything larger is on the right.",
  },
  {
    question: "What is the space cost of recursive depth-first search?",
    options: [
      "O(1)",
      "O(height)",
      "O(width)",
      "O(n log n)",
    ],
    correctIndex: 1,
    explanation: "The call stack holds one frame per level of the current path.",
  },
];

export default function TreeDfsPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => inorderSteps([8, 3, 10, 1, 6, 14, 4, 7, 13]), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Trees</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Tree Depth-First Search</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"Depth-first search on a tree is recursion: handle the left subtree, handle the right subtree, and combine. Where you do the work (before, between or after the two calls) decides the order of the visit."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "The answer for a node depends on the answers for its two children.",
            "You must find a path from the root to a leaf, or between two nodes.",
            "Depth, height, diameter or a running total along a path is asked for.",
            "The problem is about validating a property that every subtree must satisfy.",
            "Sorted order of a search tree is needed.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: an in-order walk of a search tree. The left subtree is finished first, then the node is visited, then the right subtree, so the values come out sorted. Moving the visit before the two calls gives pre-order, and after them post-order."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={BST_CODE_SAMPLES.inorder}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <BSTView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {BST_CODE.inorder}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Visit every node", best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(h)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"Every node is visited once. The extra space is the recursion depth h, which is log n for a balanced tree and n for a chain."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "A node's result is built from its children's results.",
            "You need a path, depth or subtree property.",
            "The tree is deep and narrow, where breadth-first search would hold wide levels in memory.",
          ]}
          avoid={[
            "The question is about levels, such as a right side view: breadth-first search fits better.",
            "The tree can be a very long chain and recursion depth is limited.",
            "You need the nearest node to the root that satisfies a test, which breadth-first search finds sooner.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["tree-dfs"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
