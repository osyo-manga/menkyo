import { describe, expect, it } from 'vitest';
import { hazardQuestions } from './data/hazards';
import { honmenQuestions } from './data/honmen';
import { karimenQuestions } from './data/karimen';
import { motorcycleQuestions } from './data/motorcycle';
import { signCategories, signList } from './data/signCatalog';
import { allSigns, honmenSigns, karimenSigns } from './data/signs';
import { pickQuestions } from './pick';

describe.each([
  ['仮免', karimenQuestions, 50],
  ['本免', honmenQuestions, 50],
  ['二輪車', motorcycleQuestions, 16],
])('%sの問題データ', (_name, questions, count) => {
  it('決めた問題数があり、○と×が同数', () => {
    expect(questions).toHaveLength(count);
    expect(questions.filter((q) => q.answer)).toHaveLength(count / 2);
  });

  it('必要な項目がすべて埋まっている', () => {
    for (const q of questions) {
      expect(q.text.trim(), q.id).not.toBe('');
      expect(q.explanation.trim(), q.id).not.toBe('');
      expect(q.source.trim(), q.id).not.toBe('');
    }
  });
});

it('IDと問題文が全体で重複しない', () => {
  const all = [...karimenQuestions, ...honmenQuestions, ...motorcycleQuestions, ...allSigns, ...hazardQuestions.flatMap((h) => h.statements)];
  expect(new Set(all.map((q) => q.id)).size).toBe(all.length);
  expect(new Set(all.map((q) => q.text)).size).toBe(all.length);
});

it.each([
  ['仮免', karimenSigns, 43],
  ['本免', honmenSigns, 24],
])('%sの画像問題は、○と×の差が3問以内。すべて別の画像と代替テキストがある', (_name, signs, count) => {
  expect(signs).toHaveLength(count);
  const trueCount = signs.filter((q) => q.answer).length;
  expect(Math.abs(trueCount * 2 - count)).toBeLessThanOrEqual(3);
  expect(new Set(signs.map((q) => q.image?.src)).size).toBe(count);
  for (const q of signs) expect(q.image?.alt, q.id).toBeTruthy();
});

it('一覧と画像問題の画像が過不足なく一致し、名前の重複や空の種類がない', () => {
  const inQuestions = allSigns.map((q) => q.image?.src);
  expect(signList.map((s) => s.image.src).sort()).toEqual(inQuestions.sort());
  expect(new Set(signList.map((s) => s.name)).size).toBe(signList.length);
  for (const c of signCategories) expect(signList.some((s) => s.category === c.id), c.name).toBe(true);
});

it('危険予測問題は設問が3つある', () => {
  for (const h of hazardQuestions) expect(h.statements, h.id).toHaveLength(3);
});

describe('pickQuestions', () => {
  it('重複なしで指定数を選び、直前の問題を避ける', () => {
    const first = pickQuestions(karimenQuestions, 10);
    const previous = new Set(first.map((q) => q.id));
    const second = pickQuestions(karimenQuestions, 10, previous);
    expect(previous.size).toBe(10);
    expect(new Set(second.map((q) => q.id)).size).toBe(10);
    expect(second.some((q) => previous.has(q.id))).toBe(false);
  });

  it('避けると足りない場合だけ直前の問題も使い、元の配列は変えない', () => {
    const pool = karimenQuestions.slice(0, 12);
    const before = pool.map((q) => q.id);
    const picked = pickQuestions(pool, 10, new Set(before.slice(0, 10))).map((q) => q.id);
    expect(new Set(picked).size).toBe(10);
    expect(picked).toEqual(expect.arrayContaining(before.slice(10)));
    expect(pool.map((q) => q.id)).toEqual(before);
  });
});
