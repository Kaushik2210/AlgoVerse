/** Pure rules for a boss battle, kept apart from the UI. */

export const PLAYER_LIVES = 3;
export const HITS_TO_WIN = 6;

export interface BattleState {
  questionIndex: number;
  bossHp: number;
  lives: number;
  /** the choice made on the current question; null means time ran out */
  answer?: { choice: number | null; correct: boolean };
  status: "fighting" | "won" | "lost";
}

export const initialBattle: BattleState = {
  questionIndex: 0,
  bossHp: HITS_TO_WIN,
  lives: PLAYER_LIVES,
  status: "fighting",
};

/** Resolve the current question. A second answer to the same question is ignored. */
export function answerQuestion(state: BattleState, choice: number | null, correctIndex: number): BattleState {
  if (state.status !== "fighting" || state.answer) return state;
  const correct = choice === correctIndex;
  const bossHp = correct ? state.bossHp - 1 : state.bossHp;
  const lives = correct ? state.lives : state.lives - 1;
  return {
    ...state,
    bossHp,
    lives,
    answer: { choice, correct },
    status: bossHp === 0 ? "won" : lives === 0 ? "lost" : "fighting",
  };
}

export function nextQuestion(state: BattleState): BattleState {
  if (state.status !== "fighting" || !state.answer) return state;
  return { ...state, questionIndex: state.questionIndex + 1, answer: undefined };
}
