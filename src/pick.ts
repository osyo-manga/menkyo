import type { HazardQuestion, Question } from './data/types';

/** 1回分の問題 */
export type Round = { questions: Question[]; hazards: HazardQuestion[] };

/** 1回に出す問題数の内訳 */
export type RoundPlan = { text: number; motorcycle: number; sign: number; hazard: number };

type HasId = { id: string };

/** 重複なしで count 問を選ぶ。excludeIds の問題は後回しにして、足りないときだけ使う。 */
export function pickQuestions<T extends HasId>(
  pool: readonly T[],
  count: number,
  excludeIds: ReadonlySet<string> = new Set(),
  random: () => number = Math.random,
): T[] {
  const fresh = shuffle(pool.filter((q) => !excludeIds.has(q.id)), random);
  const recent = shuffle(pool.filter((q) => excludeIds.has(q.id)), random);
  return [...fresh, ...recent].slice(0, count);
}

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** 試験の区分ごとの、問題の集まりと1回分の内訳 */
export type Exam = {
  name: string;
  plan: RoundPlan;
  pools: {
    texts: readonly Question[];
    motorcycles: readonly Question[];
    signs: readonly Question[];
    hazards: readonly HazardQuestion[];
  };
};

/** 内訳どおりに選ぶ関数を作る。文章・二輪車・標識の問題は混ぜ、危険予測問題は本番と同じように最後に出す */
export function createRoundPicker({ plan, pools }: Exam) {
  return (previousIds: ReadonlySet<string>): Round => ({
    questions: shuffle([
      ...pickQuestions(pools.texts, plan.text, previousIds),
      ...pickQuestions(pools.motorcycles, plan.motorcycle, previousIds),
      ...pickQuestions(pools.signs, plan.sign, previousIds),
    ]),
    hazards: pickQuestions(pools.hazards, plan.hazard, previousIds),
  });
}
