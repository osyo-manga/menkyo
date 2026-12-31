import { expect, it } from 'vitest';
import { applyResults, initialReview, parseReview } from './review';

const on = { enabled: true, wrong: {} };

it('初期状態では記録しない設定になっている', () => {
  expect(initialReview.enabled).toBe(false);
  expect(parseReview(null)).toEqual(initialReview);
});

it('間違えた問題を加え、2回続けて正解したら外す', () => {
  let s = applyResults(on, [{ id: 'k01', correct: false }, { id: 'k02', correct: true }]);
  expect(s.wrong).toEqual({ k01: 0 });
  s = applyResults(s, [{ id: 'k01', correct: true }]);
  expect(s.wrong).toEqual({ k01: 1 });
  s = applyResults(s, [{ id: 'k01', correct: true }]);
  expect(s.wrong).toEqual({});
});

it('途中で間違えると、続けて正解した回数が0に戻る', () => {
  expect(applyResults({ enabled: true, wrong: { k01: 1 } }, [{ id: 'k01', correct: false }]).wrong).toEqual({ k01: 0 });
});

it('壊れた保存データは捨てる', () => {
  for (const raw of ['{', 'null', '1', '[]', '{"enabled":"yes","wrong":3}']) expect(parseReview(raw), raw).toEqual(initialReview);
  expect(parseReview('{"enabled":true,"wrong":{"k01":0,"k02":"x","k03":9}}')).toEqual({ enabled: true, wrong: { k01: 0 } });
});
