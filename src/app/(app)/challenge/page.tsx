import type { Metadata } from "next";
import { Swords } from "lucide-react";
import BossBattle from "@/components/challenge/BossBattle";
import { HITS_TO_WIN, PLAYER_LIVES } from "@/lib/bossBattle";

export const metadata: Metadata = {
  title: "Boss Battles — AlgoVerse",
  description: "Timed algorithm quizzes against three bosses. Land six correct answers before you run out of lives.",
};

export default function ChallengePage() {
  return (
    <div className="px-4 py-10 sm:px-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <div className="flex items-center gap-3">
          <span className="glass flex h-11 w-11 items-center justify-center rounded-xl text-violet">
            <Swords size={20} aria-hidden />
          </span>
          <div>
            <h1 className="font-mono-data text-2xl font-bold tracking-tight">Boss Battles</h1>
            <p className="mt-0.5 text-sm text-text-muted">
              Answer {HITS_TO_WIN} questions correctly to defeat a boss. You have {PLAYER_LIVES} lives.
            </p>
          </div>
        </div>
        <BossBattle />
      </div>
    </div>
  );
}
