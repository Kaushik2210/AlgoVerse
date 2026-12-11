"use client";

import { useEffect, useMemo } from "react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import ProblemList, { type Problem } from "@/components/ui/ProblemList";
import ComplexityTable from "@/components/ui/ComplexityTable";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import HashTableView from "@/components/visualizers/HashTableView";
import { lookupSteps, HASH_TABLE_CODE } from "@/lib/algorithms/hashTable";
import { HASH_TABLE_CODE_SAMPLES } from "@/lib/codeSamples/hashTable";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "hash-lookup";


const QUIZ: QuizQuestion[] = [
  {
    question: "What is a collision?",
    options: [
      "Two keys landing in the same bucket",
      "A key that is missing",
      "A full table",
      "A negative hash",
    ],
    correctIndex: 0,
    explanation: "The bucket then holds more than one entry.",
  },
  {
    question: "Why does a table resize as it fills?",
    options: [
      "To sort the keys",
      "To keep buckets short so lookups stay fast",
      "To save memory",
      "To remove duplicates",
    ],
    correctIndex: 1,
    explanation: "A low load factor keeps chains short.",
  },
  {
    question: "In Two Sum, what do you look up for each number x?",
    options: [
      "x",
      "target - x",
      "x * 2",
      "The index of x",
    ],
    correctIndex: 1,
    explanation: "That is the partner that would complete the pair.",
  },
];

export default function HashLookupPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => lookupSteps(["cat", "dog", "ant", "owl", "fox", "bee"], "fox"), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Hashing</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Hash Map Lookup</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"Many quadratic solutions search the same data again and again. Store each item under a key as you go, and the search becomes a single lookup."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "You keep asking whether something has appeared before.",
            "You need counts of each value.",
            "Items must be grouped by a shared property.",
            "You are looking for a partner, such as target minus the current number.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: looking up fox in a table of six animal names. The key is hashed to pick a bucket, and only that bucket is searched."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={HASH_TABLE_CODE_SAMPLES.lookup}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <HashTableView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {HASH_TABLE_CODE.lookup}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Lookup", best: "O(1)", average: "O(1)", worst: "O(n)", space: "O(n)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"The worst case happens when many keys land in the same bucket."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "Order does not matter, only membership or counts.",
            "Trading memory for speed is acceptable.",
            "Keys can be hashed cheaply.",
          ]}
          avoid={[
            "You need the keys in sorted order or the nearest key.",
            "The keys are small integers: a plain array is faster.",
            "Memory must stay constant.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["hash-lookup"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
