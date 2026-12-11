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
import { stockCooldownSteps, STOCK_PRICES, ADVANCED_DP_CODE } from "@/lib/algorithms/advancedDp";
import { ADVANCED_DP_CODE_SAMPLES } from "@/lib/codeSamples/advancedDp";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "state-machine-dp";


const QUIZ: QuizQuestion[] = [
  {
    question: "Why does the resting state exist here?",
    options: [
      "To store the price",
      "A sale must be followed by a day off before buying",
      "To count days",
      "It is optional",
    ],
    correctIndex: 1,
    explanation: "You can only buy from resting, which enforces the cooldown.",
  },
  {
    question: "Why can the table be replaced by three variables?",
    options: [
      "Prices repeat",
      "Each day only reads the previous day",
      "The states are equal",
      "It cannot",
    ],
    correctIndex: 1,
    explanation: "Older days are never needed.",
  },
  {
    question: "Which state cannot be the final answer?",
    options: [
      "Resting",
      "Just sold",
      "Holding",
      "All can",
    ],
    correctIndex: 2,
    explanation: "An unsold share has cost money and returned nothing.",
  },
];

export default function StateMachineDpPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => stockCooldownSteps(STOCK_PRICES), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Dynamic Programming</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">State Machine Dynamic Programming</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"When what you may do next depends on what you did last, name those situations as states and keep the best result for each one."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "Actions have rules, such as a cooldown, a fee or a limit on how many times.",
            "At each step you are in one of a few clear situations.",
            "Buying and selling problems.",
            "The same position gives different options depending on history.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: trading prices 1, 2, 3, 0, 2 with a one-day rest after every sale. Three rows track holding a share, having just sold, and resting. The best profit is 3."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={ADVANCED_DP_CODE_SAMPLES.stateMachine}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <DPTableView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {ADVANCED_DP_CODE.stateMachine}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "One pass over the states", best: "O(nk)", average: "O(nk)", worst: "O(nk)", space: "O(k)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"k is the number of states, which is usually a small constant."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "History can be summarised by a handful of states.",
            "Transitions between states are fixed.",
            "Each step depends only on the previous step.",
          ]}
          avoid={[
            "The state would need the whole history.",
            "There are no restrictions, so a greedy sum of rises works.",
            "The number of states grows with the input exponentially.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["state-machine-dp"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
