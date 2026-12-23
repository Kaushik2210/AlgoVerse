"use client";

import { useEffect, useMemo, useState } from "react";
import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ComplexityTable from "@/components/ui/ComplexityTable";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import NaryTreeView from "@/components/visualizers/NaryTreeView";
import { narySteps, NARY_DEMO_TREE, type NaryOp } from "@/lib/algorithms/naryTree";
import { NARY_CODE_SAMPLES } from "@/lib/codeSamples/naryTree";
import { useProgressStore } from "@/lib/store/progress";

const MODULE_SLUG = "n-ary-trees";

const OP_LABELS: Record<NaryOp, string> = {
  preorder: "Preorder",
  postorder: "Postorder",
  levelOrder: "Level order",
};

const QUIZ: QuizQuestion[] = [
  {
    question: "How does an N-ary tree differ from a binary tree?",
    options: [
      "It cannot be traversed recursively",
      "Each node may have any number of children",
      "Its values must be sorted",
      "It has more than one root",
    ],
    correctIndex: 1,
    explanation: "A binary tree limits each node to two children. An N-ary tree keeps a list of them.",
  },
  {
    question: "Which traversal naturally suits computing the size of every folder in a file system?",
    options: ["Preorder", "Level order", "Postorder", "Inorder"],
    correctIndex: 2,
    explanation: "A folder's size depends on its contents, so the children must be finished first.",
  },
  {
    question: "Why is there no single standard inorder traversal for an N-ary tree?",
    options: [
      "With many children there is no one obvious place to visit the parent between them",
      "Inorder only works on graphs",
      "It would visit some nodes twice",
      "It needs a queue",
    ],
    correctIndex: 0,
    explanation: "Inorder means between the left and right child, which is only well defined with exactly two.",
  },
  {
    question: "What is the time cost of any full traversal of a tree with n nodes?",
    options: ["O(log n)", "O(n)", "O(n log n)", "O(n^2)"],
    correctIndex: 1,
    explanation: "Every node and every edge is handled once.",
  },
];

export default function NaryTreesPage() {
  const [op, setOp] = useState<NaryOp>("preorder");
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 40 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => narySteps(NARY_DEMO_TREE, op), [op]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-[1fr_480px] gap-8 px-4 sm:px-6 py-8 max-w-[1400px] mx-auto">
      <div className="flex flex-col gap-10 min-w-0">
        <header>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="cyan">Data Structure</Badge>
            <Badge variant="neutral">Beginner</Badge>
          </div>
          <h1 className="text-2xl font-bold font-mono-data">N-ary Trees</h1>
          <p className="text-text-muted mt-2 text-sm max-w-xl">
            A tree whose nodes can have any number of children: the shape of file systems, HTML documents,
            organisation charts and comment threads.
          </p>
        </header>

        <TheorySection title="Intuition">
          <p>
            A binary tree gives every node a left and a right. Real hierarchies rarely stop at two: a folder
            holds as many files as you like. An N-ary tree replaces the two named pointers with a list of
            children.
          </p>
          <p>
            Almost everything you know about binary trees carries over. Wherever you would have recursed left
            and then right, you now loop over the list.
          </p>
        </TheorySection>

        <TheorySection title="Formal Definition">
          <p>
            A rooted tree is a connected set of nodes with no cycles and one node chosen as the root. Every
            other node has exactly one parent and zero or more ordered children. A tree with n nodes has
            exactly n - 1 edges.
          </p>
        </TheorySection>

        <TheorySection title="Complexity">
          <ComplexityTable
            rows={[
              { operation: "Preorder or postorder", best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(h)" },
              { operation: "Level order", best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(w)" },
              { operation: "Search by value", best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(h)" },
            ]}
          />
          <p className="text-xs text-text-muted">
            h is the height of the tree and w the largest number of nodes on one level.
          </p>
        </TheorySection>

        <TheorySection title="Common Pitfalls">
          <PitfallList
            items={[
              "Using only the last child's result when combining answers: take the maximum or sum across every child.",
              "Forgetting that a leaf has an empty list of children, not a null list.",
              "Recursing on a very deep tree and overflowing the call stack. An explicit stack avoids it.",
              "Calling shift() on a large JavaScript array for the queue: each call moves every element.",
            ]}
          />
        </TheorySection>

        <TheorySection title="When to Use vs Not">
          <WhenToUse
            use={[
              "The data is hierarchical and a parent can have any number of children.",
              "You are modelling folders, a DOM, a menu or a category tree.",
              "Order among siblings is meaningful and should be preserved.",
            ]}
            avoid={[
              "You need fast ordered search: use a balanced binary search tree or a B-tree.",
              "A node can have several parents: that is a graph.",
              "The data is a flat list with no nesting.",
            ]}
          />
        </TheorySection>

        <TheorySection title="Quiz">
          <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
        </TheorySection>
      </div>

      <div className="lg:sticky lg:top-20 self-start flex flex-col gap-4 min-w-0">
        <GlassCard className="!py-3 !px-4">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(OP_LABELS) as NaryOp[]).map((o) => (
              <Button
                key={o}
                size="sm"
                variant={op === o ? "primary" : "secondary"}
                aria-pressed={op === o}
                onClick={() => setOp(o)}
              >
                {OP_LABELS[o]}
              </Button>
            ))}
          </div>
        </GlassCard>

        <VisualizerEngine
          key={op}
          steps={steps}
          codeSamples={NARY_CODE_SAMPLES[op]}
          onComplete={() => setModuleProgress(MODULE_SLUG, { percent: 80 })}
        >
          {(state) => <NaryTreeView state={state} />}
        </VisualizerEngine>
      </div>
    </div>
  );
}
