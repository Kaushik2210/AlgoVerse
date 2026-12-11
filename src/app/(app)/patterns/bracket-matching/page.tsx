"use client";

import { useEffect, useMemo } from "react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import ProblemList, { type Problem } from "@/components/ui/ProblemList";
import ComplexityTable from "@/components/ui/ComplexityTable";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import StackView from "@/components/visualizers/StackView";
import { balancedParensSteps, STACK_CODE } from "@/lib/algorithms/stack";
import { STACK_CODE_SAMPLES } from "@/lib/codeSamples/stack";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "bracket-matching";


const QUIZ: QuizQuestion[] = [
  {
    question: "What does a non-empty stack at the end mean?",
    options: [
      "The string is valid",
      "Some opening bracket was never closed",
      "A closing bracket came first",
      "The input was empty",
    ],
    correctIndex: 1,
    explanation: "Whatever remains is still waiting for a partner.",
  },
  {
    question: "What should happen if a closing bracket arrives and the stack is empty?",
    options: [
      "Push it",
      "Report the string as invalid",
      "Ignore it",
      "Restart",
    ],
    correctIndex: 1,
    explanation: "There is nothing for it to close.",
  },
  {
    question: "Why is a single counter not enough with three bracket types?",
    options: [
      "Counters overflow",
      "It cannot tell which type must close next",
      "It is slower",
      "It is enough",
    ],
    correctIndex: 1,
    explanation: "([)] has balanced counts but wrong nesting.",
  },
];

export default function BracketMatchingPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => balancedParensSteps("{[()()]}"), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Stack</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Stack Matching</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"Nested structures close in the reverse order they opened. A stack remembers what is still open, with the most recent on top."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "Symbols come in open and close pairs that may nest.",
            "Something must be undone or cancelled by the most recent earlier item.",
            "You are parsing an expression with brackets.",
            "Adjacent items destroy each other, and that can expose new neighbours.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: checking the string {[()()]}. Every opening bracket is pushed. Every closing bracket must match the one on top. The string is valid because the stack ends empty."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={STACK_CODE_SAMPLES.balanced}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <StackView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {STACK_CODE.balanced}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "One pass", best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(n)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"Each symbol is pushed and popped at most once."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "The last thing opened must be the first closed.",
            "You process input left to right and look back only at the latest unresolved item.",
            "Nesting depth is unknown in advance.",
          ]}
          avoid={[
            "There is only one kind of bracket and you just need validity: a counter is enough.",
            "Matches can cross each other in any order.",
            "You need random access to older items.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["bracket-matching"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
