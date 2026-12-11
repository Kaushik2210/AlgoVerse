"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Heart, Swords, X } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { BOSSES, type Boss, type BossQuestion } from "@/data/boss-battles";
import {
  answerQuestion,
  initialBattle,
  nextQuestion,
  HITS_TO_WIN,
  PLAYER_LIVES,
  type BattleState,
} from "@/lib/bossBattle";
import { playError, playSuccess } from "@/lib/sound";
import { useProgressStore } from "@/lib/store/progress";
import { useMounted } from "@/lib/hooks/useMounted";
import { cn } from "@/lib/utils";

/** Shuffle the questions, and the options within each, so a rematch is not memorised. */
function shuffled<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepare(boss: Boss): BossQuestion[] {
  return shuffled(boss.questions).map((question) => {
    const order = shuffled(question.options.map((_, i) => i));
    return {
      ...question,
      options: order.map((i) => question.options[i]),
      correctIndex: order.indexOf(question.correctIndex),
    };
  });
}

interface Fight {
  boss: Boss;
  questions: BossQuestion[];
}

export default function BossBattle() {
  const [fight, setFight] = useState<Fight | null>(null);
  const [timed, setTimed] = useState(true);
  const [attempt, setAttempt] = useState(0);
  const modules = useProgressStore((s) => s.modules);
  const mounted = useMounted();

  const start = (boss: Boss) => {
    setFight({ boss, questions: prepare(boss) });
    setAttempt((n) => n + 1);
  };

  if (fight) {
    return (
      <Arena
        key={attempt}
        fight={fight}
        timed={timed}
        onRetry={() => start(fight.boss)}
        onLeave={() => setFight(null)}
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <label className="flex min-h-11 items-center gap-2 text-sm font-mono-data cursor-pointer">
        <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} className="h-4 w-4 accent-violet" />
        Timed questions
      </label>
      <ul className="grid gap-4 sm:grid-cols-3">
        {BOSSES.map((boss) => {
          const beaten = mounted && modules[`boss-${boss.id}`]?.completed;
          return (
            <li key={boss.id}>
              <GlassCard className="flex h-full flex-col gap-3">
                <h2 className="font-mono-data text-base font-bold">{boss.name}</h2>
                <p className="text-sm text-text-muted">{boss.theme}</p>
                <p className="text-xs font-mono-data text-text-muted">
                  {boss.seconds}s per question · {boss.xp} XP
                </p>
                {beaten && (
                  <p className="flex items-center gap-1.5 text-xs font-mono-data text-amber">
                    <Check size={14} aria-hidden /> Defeated
                  </p>
                )}
                <Button className="mt-auto min-h-11" onClick={() => start(boss)}>
                  <Swords size={15} aria-hidden /> {beaten ? "Rematch" : "Fight"}
                </Button>
              </GlassCard>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Arena({
  fight,
  timed,
  onRetry,
  onLeave,
}: {
  fight: Fight;
  timed: boolean;
  onRetry: () => void;
  onLeave: () => void;
}) {
  const { boss, questions } = fight;
  const [battle, setBattle] = useState<BattleState>(initialBattle);
  const [secondsLeft, setSecondsLeft] = useState(boss.seconds);
  const completeModule = useProgressStore((s) => s.completeModule);
  const heading = useRef<HTMLHeadingElement>(null);
  const question = questions[battle.questionIndex];
  const { answer, status } = battle;

  const resolve = (choice: number | null) => {
    const next = answerQuestion(battle, choice, question.correctIndex);
    if (next === battle) return;
    setBattle(next);
    if (next.answer?.correct) playSuccess();
    else playError();
    if (next.status === "won") completeModule(`boss-${boss.id}`, boss.xp);
  };

  // Move focus to each new question so keyboard and screen reader users follow along.
  useEffect(() => {
    heading.current?.focus();
  }, [battle.questionIndex]);

  useEffect(() => {
    if (!timed || answer) return;
    const id = setTimeout(() => {
      if (secondsLeft <= 1) {
        setSecondsLeft(0);
        resolve(null);
      } else {
        setSecondsLeft(secondsLeft - 1);
      }
    }, 1000);
    return () => clearTimeout(id);
  });

  const advance = () => {
    setBattle(nextQuestion(battle));
    setSecondsLeft(boss.seconds);
  };

  return (
    <div className="flex flex-col gap-4">
      <GlassCard className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono-data text-sm font-bold">{boss.name}</p>
          <p className="flex items-center gap-1" aria-label={`${battle.lives} of ${PLAYER_LIVES} lives left`}>
            {Array.from({ length: PLAYER_LIVES }, (_, i) => (
              <Heart
                key={i}
                size={18}
                aria-hidden
                className={i < battle.lives ? "text-violet" : "text-text-muted/40"}
                fill={i < battle.lives ? "currentColor" : "none"}
              />
            ))}
          </p>
        </div>
        <div
          role="progressbar"
          aria-label="Boss health"
          aria-valuemin={0}
          aria-valuemax={HITS_TO_WIN}
          aria-valuenow={battle.bossHp}
          className="h-3 w-full overflow-hidden rounded-full border border-glass-border-token"
        >
          <div
            className="h-full bg-amber transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${(battle.bossHp / HITS_TO_WIN) * 100}%` }}
          />
        </div>
        <p className="text-xs font-mono-data text-text-muted">
          {battle.bossHp} of {HITS_TO_WIN} health
          {timed && status === "fighting" && ` · ${secondsLeft}s left`}
        </p>
      </GlassCard>

      <GlassCard className="flex flex-col gap-3">
        <h2 ref={heading} tabIndex={-1} className="text-base font-semibold outline-none">
          {question.question}
        </h2>
        <div className="flex flex-col gap-2">
          {question.options.map((option, i) => {
            const isRight = answer && i === question.correctIndex;
            const isWrongPick = answer && i === answer.choice && !answer.correct;
            return (
              <button
                key={option}
                type="button"
                disabled={!!answer}
                onClick={() => resolve(i)}
                className={cn(
                  "flex min-h-11 items-center justify-between gap-2 rounded-xl border px-4 py-2 text-left text-sm transition-colors",
                  isRight
                    ? "border-cyan bg-cyan/15"
                    : isWrongPick
                      ? "border-red-500/60 bg-red-500/10"
                      : "border-glass-border-token enabled:hover:border-cyan/50"
                )}
              >
                {option}
                {isRight && <Check size={16} aria-label="Correct answer" />}
                {isWrongPick && <X size={16} aria-label="Your answer, incorrect" />}
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="flex flex-col gap-3">
          {answer && (
            <p className="text-sm">
              <strong className="font-mono-data">
                {answer.correct ? "Hit! " : answer.choice === null ? "Time ran out. " : "Miss. "}
              </strong>
              {question.explanation}
            </p>
          )}
          {status === "won" && <p className="font-mono-data font-bold text-amber">You defeated {boss.name}.</p>}
          {status === "lost" && <p className="font-mono-data font-bold">{boss.name} wins this round.</p>}
        </div>

        <div className="flex flex-wrap gap-2">
          {answer && status === "fighting" && (
            <Button className="min-h-11" onClick={advance}>
              Next question
            </Button>
          )}
          {status !== "fighting" && (
            <Button className="min-h-11" onClick={onRetry}>
              Fight again
            </Button>
          )}
          <Button variant="ghost" className="min-h-11" onClick={onLeave}>
            {status === "fighting" ? "Retreat" : "Choose another boss"}
          </Button>
        </div>
      </GlassCard>
    </div>
  );
}
