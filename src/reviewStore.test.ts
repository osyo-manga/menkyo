import { beforeEach, expect, it, vi } from 'vitest';
import { recordResults, resetReview, setReviewEnabled } from './reviewStore';

const KEY = 'menkyo:review';
let data: Map<string, string>;
const saved = () => JSON.parse(data.get(KEY) ?? 'null');

beforeEach(() => {
  data = new Map();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
  });
});

it('オフのままなら何も保存しない', () => {
  recordResults([{ id: 'k01', correct: false }]);
  expect(data.size).toBe(0);
});

it('オンなら記録し、オフにしても記録は残り、リセットで記録だけを消す', () => {
  setReviewEnabled(true);
  recordResults([{ id: 'k01', correct: false }]);
  expect(saved()).toEqual({ enabled: true, wrong: { k01: 0 } });
  setReviewEnabled(false);
  expect(saved()).toEqual({ enabled: false, wrong: { k01: 0 } });
  setReviewEnabled(true);
  resetReview();
  expect(saved()).toEqual({ enabled: true, wrong: {} });
  setReviewEnabled(false);
  expect(data.size).toBe(0);
});

it('保存に失敗したら false を返す', () => {
  setReviewEnabled(true);
  vi.stubGlobal('localStorage', { ...localStorage, setItem: () => { throw new Error('quota'); } });
  expect(recordResults([{ id: 'k01', correct: false }])).toBe(false);
});
