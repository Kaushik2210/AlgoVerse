"use client";

import { useEffect, useMemo } from "react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import ProblemList, { type Problem } from "@/components/ui/ProblemList";
import ComplexityTable from "@/components/ui/ComplexityTable";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import LinkedListView from "@/components/visualizers/LinkedListView";
import { reverseListSteps, LINKED_LIST_CODE } from "@/lib/algorithms/linkedList";
import { LINKED_LIST_CODE_SAMPLES } from "@/lib/codeSamples/linkedList";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "list-reversal";


const QUIZ: QuizQuestion[] = [
  {
    question: "What must be saved before changing a node's next pointer?",
    options: [
      "The node's value",
      "The next node",
      "The head",
      "The tail",
    ],
    correctIndex: 1,
    explanation: "After the pointer is turned, the only link to the rest of the list would be lost.",
  },
  {
    question: "What does the previous pointer hold when the loop ends?",
    options: [
      "Null",
      "The old head",
      "The new head",
      "The middle node",
    ],
    correctIndex: 2,
    explanation: "The loop ends when the current node is null, and the node behind it is the new first node.",
  },
  {
    question: "Why use iteration rather than recursion for O(1) space?",
    options: [
      "It is faster",
      "Recursion cannot reverse lists",
      "Each recursive call uses stack space proportional to the length",
      "Iteration needs no pointers",
    ],
    correctIndex: 2,
    explanation: "The recursive version holds one stack frame per node.",
  },
];

export default function ListReversalPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => reverseListSteps([1, 2, 3, 4, 5]), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Linked Lists</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">In-place List Reversal</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"Reversing a linked list in place means turning each node's next pointer around as you walk. Keeping a pointer to the node behind, the current node and the node ahead is enough."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "The problem asks to reverse all or part of a linked list.",
            "The result must use O(1) extra memory.",
            "A list must be compared with itself backward, as in a palindrome check.",
            "Nodes are processed in groups of a fixed size.",
            "The second half of a list must be read in reverse order.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: reversing 1, 2, 3, 4, 5. At each step the current node's pointer is turned back to the node behind it. Save the next node first, or the rest of the list is lost."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={LINKED_LIST_CODE_SAMPLES.reverse}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <LinkedListView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {LINKED_LIST_CODE.reverse}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Reverse a whole list", best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(1)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"One pass visits every node once. Recursion would reach the same time but use O(n) stack space."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "You need to reverse a list or a section of it without a copy.",
            "A list problem needs the back half read backward, after finding the middle with two pointers.",
            "Nodes must be regrouped in blocks and each block reversed.",
          ]}
          avoid={[
            "You can freely copy values into an array and index them.",
            "The list is doubly linked and you only need to walk backward.",
            "The original order must stay intact for other readers while you work.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["list-reversal"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
