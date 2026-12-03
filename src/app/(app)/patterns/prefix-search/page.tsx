"use client";

import { useEffect, useMemo } from "react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { TheorySection, PitfallList, WhenToUse } from "@/components/ui/TheorySection";
import ProblemList, { type Problem } from "@/components/ui/ProblemList";
import ComplexityTable from "@/components/ui/ComplexityTable";
import Quiz, { type QuizQuestion } from "@/components/ui/Quiz";
import VisualizerEngine from "@/components/visualizers/VisualizerEngine";
import TrieView from "@/components/visualizers/TrieView";
import { trieSearchSteps, TRIE_CODE } from "@/lib/algorithms/trie";
import { TRIE_CODE_SAMPLES } from "@/lib/codeSamples/trie";
import { useProgressStore } from "@/lib/store/progress";
import problems from "@/data/problems.json";

const MODULE_SLUG = "prefix-search";
const DEMO_WORDS = ["car", "card", "care", "cat", "dog"];

const QUIZ: QuizQuestion[] = [
  {
    question: "What distinguishes a stored word from a mere prefix?",
    options: [
      "Its depth",
      "An end-of-word mark on its last node",
      "It has no children",
      "Its first letter",
    ],
    correctIndex: 1,
    explanation: "car is a word and also a prefix of card, so the mark is needed.",
  },
  {
    question: "How does lookup time depend on the number of stored words?",
    options: [
      "Linearly",
      "Logarithmically",
      "It does not; it depends on the query length",
      "Quadratically",
    ],
    correctIndex: 2,
    explanation: "Each letter of the query follows one link.",
  },
  {
    question: "When is a hash set the better choice?",
    options: [
      "For prefix queries",
      "For exact whole-word lookups only",
      "For autocomplete",
      "For grid word search",
    ],
    correctIndex: 1,
    explanation: "It does that job with less memory and code.",
  },
];

export default function PrefixSearchPage() {
  const setModuleProgress = useProgressStore((s) => s.setModuleProgress);
  const completeModule = useProgressStore((s) => s.completeModule);

  useEffect(() => {
    setModuleProgress(MODULE_SLUG, { percent: 50 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(() => trieSearchSteps(DEMO_WORDS, "card"), []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="violet">Pattern</Badge>
          <Badge variant="neutral">Strings</Badge>
        </div>
        <h1 className="text-2xl font-bold font-mono-data">Prefix Search</h1>
        <p className="text-text-muted mt-2 text-sm max-w-xl">
          {"A trie stores words letter by letter, so words with a common start share a path. Looking something up costs the length of the query, however many words are stored."}
        </p>
      </header>

      <TheorySection title="Recognition Signals">
        <PitfallList
          items={[
            "Queries ask which words start with a given prefix.",
            "Many words must be searched for at once, for example in a letter grid.",
            "Input arrives one character at a time, as in autocomplete.",
            "The problem is about the longest or shortest shared prefix.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Visual Blueprint">
        <p>{"Below: searching for card among car, card, care, cat and dog. Each letter follows one child link. The word counts as found only if the final node is marked as the end of a word."}</p>
      </TheorySection>

      <VisualizerEngine
        steps={steps}
        codeSamples={TRIE_CODE_SAMPLES.search}
        onComplete={() => completeModule(MODULE_SLUG)}
      >
        {(state) => <TrieView state={state} />}
      </VisualizerEngine>

      <TheorySection title="Annotated Code Template">
        <GlassCard>
          <pre className="font-mono-data text-xs leading-relaxed whitespace-pre-wrap">
            {TRIE_CODE.search}
          </pre>
        </GlassCard>
      </TheorySection>

      <TheorySection title="Complexity">
        <ComplexityTable
          rows={[
            { operation: "Insert or search a word of length L", best: "O(L)", average: "O(L)", worst: "O(L)", space: "O(total letters)" },
          ]}
        />
        <p className="text-xs text-text-muted">{"A search can stop early at the first missing letter. Space grows with the number of distinct prefixes."}</p>
      </TheorySection>

      <TheorySection title="When to Use vs Not">
        <WhenToUse
          use={[
            "There are many prefix queries against the same word set.",
            "A search over a grid or stream should drop dead branches early.",
            "You need words in alphabetical order by walking the tree.",
          ]}
          avoid={[
            "You only test whether whole words exist: a hash set is simpler and smaller.",
            "Words share few prefixes and memory is tight.",
            "You search for substrings in the middle of words.",
          ]}
        />
      </TheorySection>

      <TheorySection title="Quiz">
        <Quiz moduleSlug={MODULE_SLUG} questions={QUIZ} />
      </TheorySection>

      <TheorySection title="Curated Problems">
        <ProblemList problems={problems["prefix-search"] as Problem[]} />
      </TheorySection>
    </div>
  );
}
