import { expect, it } from 'vitest';
import { numberGroups, placeRows } from './data/summary';

it('場所の比較表と数字の一覧に、重複や空の項目がない', () => {
  expect(new Set(placeRows.map((r) => r.place)).size).toBe(placeRows.length);
  for (const r of placeRows) expect(r.slow ?? r.overtaking ?? r.stopping, r.place).not.toBeNull();
  const items = numberGroups.flatMap((g) => g.items);
  expect(new Set(items.map((i) => i.value + i.text)).size).toBe(items.length);
  for (const i of items) expect(i.value && i.text && i.source, i.text).toBeTruthy();
});
