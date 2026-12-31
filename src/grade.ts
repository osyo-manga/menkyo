import type { HazardQuestion } from './data/types';
import type { Round } from './pick';
import type { Result } from './review';

/** キーは問題のID。危険予測問題は設問のID */
export type Answers = Readonly<Record<string, boolean>>;

/** 危険予測問題は、設問のすべてに正解したときだけ正解とする */
export const isHazardCorrect = (hazard: HazardQuestion, answers: Answers) =>
  hazard.statements.every((s) => answers[s.id] === s.answer);

export function gradeRound({ questions, hazards }: Round, answers: Answers): Result[] {
  return [
    ...questions.map((q) => ({ id: q.id, correct: answers[q.id] === q.answer })),
    ...hazards.map((h) => ({ id: h.id, correct: isHazardCorrect(h, answers) })),
  ];
}

/** まだ答えていない問題の数。危険予測問題は、設問が1つでも残っていれば未回答とする */
export function countRemaining({ questions, hazards }: Round, answers: Answers): number {
  return (
    questions.filter((q) => !(q.id in answers)).length +
    hazards.filter((h) => h.statements.some((s) => !(s.id in answers))).length
  );
}
