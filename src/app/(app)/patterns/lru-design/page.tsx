"use client";

import { useEffect, useMemo } from "react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import ProblemList, { type Problem } from "@/components/ui/ProblemList";
import ComplexityTable from "@/components/ui/ComplexityTable";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import LRUCacheView from "@/components/visualizers/LRUCacheView";
import { runOpsSteps, LRU_CACHE_CODE } from "@/lib/algorithms/lruCache";
import { LRU_CACHE_CODE_SAMPLES } from "@/lib/codeSamples/lruCache";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "lru-design";


const QUIZ: QuizQuestion[] = [
  {
    question: "Why a doubly linked list rather than a singly linked one?",
    options: [
      "It uses less memory",
      "A node can be removed without searching for the one before it",
      "It keeps keys sorted",
      "It allows binary search",
    ],
    correctIndex: 1,
    explanation: "Each node already knows its predecessor.",
  },
  {
    question: "Which entry is evicted when the cache is full?",
    options: [
      "The newest",
      "The least recently used",
      "The smallest key",
      "A random one",
    ],
    correctIndex: 1,
    explanation: "That is the end of the list that has gone longest untouched.",
  },
  {
    question: "What does a successful get do to the order?",
    options: [
      "Nothing",
      "Moves the entry to the most recent end",
      "Deletes the entry",
      "Moves it to the oldest end",
    ],
    correctIndex: 1,
    explanation: "Reading counts as using it.",
  },
];

export default function LruDesignPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => runOpsSteps(2, [{ type: "put", key: "1", value: 1 }, { type: "put", key: "2", value: 2 }, { type: "get", key: "1" }, { type: "put", key: "3", value: 3 }, { type: "get", key: "2" }, { type: "get", key: "3" }]), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Design</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Combined Structures (LRU Cache)</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"Design questions often need two things no single structure gives: instant lookup and a changeable order. Use one structure for each and keep them in step."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "The question asks you to design a class with several operations.",
            "Each operation is required to run in O(1).",
            "You need both lookup by key and an ordering by recency or frequency.",
            "Items must be removed from the middle of a sequence quickly.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: a cache that holds two entries. Reading key 1 makes it the most recently used, so adding key 3 evicts key 2, and the later read of key 2 misses."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={LRU_CACHE_CODE_SAMPLES.ops}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <LRUCacheView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {LRU_CACHE_CODE.ops}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "get", best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(capacity)" },
            { operation: "put", best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(capacity)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"The map finds the node, and the doubly linked list moves or removes it."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "One structure gives fast lookup but loses order.",
            "The other keeps order but searches slowly.",
            "Every change can be applied to both at once.",
          ]}
          avoid={[
            "A built-in ordered map is allowed and the interviewer accepts it.",
            "Nothing is ever evicted or reordered.",
            "The operations can afford O(log n): a balanced tree may be simpler.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["lru-design"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
