import { describe, expect, it } from 'vitest';
import { gazou } from './exams/gazou';
import { honmen } from './exams/honmen';
import { karimen } from './exams/karimen';
import { countRemaining, gradeRound } from './grade';
import { createRoundPicker } from './pick';

const allCorrect = (round: ReturnType<ReturnType<typeof createRoundPicker>>) =>
  Object.fromEntries([...round.questions, ...round.hazards.flatMap((h) => h.statements)].map((q) => [q.id, q.answer]));

describe.each([karimen, honmen, gazou])('$name の出題と採点', (exam) => {
  const pick = createRoundPicker(exam);

  it('内訳どおりに10問を選び、次の回では直前の問題を避ける', () => {
    const round = pick(new Set());
    const count = (pool: readonly { id: string }[]) => {
      const ids = new Set(pool.map((q) => q.id));
      return [...round.questions, ...round.hazards].filter((q) => ids.has(q.id)).length;
    };
    const { plan, pools } = exam;
    expect(plan.text + plan.motorcycle + plan.sign + plan.hazard).toBe(10);
    expect([count(pools.texts), count(pools.motorcycles), count(pools.signs), count(pools.hazards)]).toEqual([plan.text, plan.motorcycle, plan.sign, plan.hazard]);

    const previous = new Set([...round.questions, ...round.hazards].map((q) => q.id));
    const next = pick(previous);
    expect([...next.questions, ...next.hazards].some((q) => previous.has(q.id))).toBe(false);
  });

  it('全問正解と、1問だけ不正解を正しく数える', () => {
    const round = pick(new Set());
    const answers = allCorrect(round);
    expect(gradeRound(round, answers).filter((r) => r.correct)).toHaveLength(10);
    const id = round.questions[0].id;
    expect(gradeRound(round, { ...answers, [id]: !answers[id] }).filter((r) => !r.correct)).toEqual([{ id, correct: false }]);
  });
});

it('危険予測は、設問が1つでも違えば不正解、1つでも残っていれば未回答になる', () => {
  const hazard = honmen.pools.hazards[0];
  const round = { questions: [], hazards: [hazard] };
  const answers = allCorrect(round);
  for (const { id, answer } of hazard.statements) {
    expect(gradeRound(round, { ...answers, [id]: !answer })).toEqual([{ id: hazard.id, correct: false }]);
    const { [id]: _, ...rest } = answers;
    expect(countRemaining(round, rest)).toBe(1);
  }
  expect(countRemaining(round, answers)).toBe(0);
});
