import { expect, it } from 'vitest';
import { honmenQuestions } from './data/honmen';
import { karimenQuestions } from './data/karimen';
import { motorcycleQuestions } from './data/motorcycle';
import { honmenSigns, karimenSigns } from './data/signs';
import { termCategories, terms } from './data/glossary';
import { splitByTerms } from './linkTerms';
import { searchTerms } from './searchTerms';

const names = (query: string) => searchTerms(terms, query).map((t) => t.term);

it('用語が重複せず、読み方はひらがなで、空の分類がない', () => {
  expect(new Set(terms.map((t) => t.term)).size).toBe(terms.length);
  for (const t of terms) expect(t.reading, t.term).toMatch(/^[ぁ-ゖー・()]+$/);
  for (const c of termCategories) expect(terms.some((t) => t.category === c.id), c.name).toBe(true);
});

it('漢字・ひらがな・カタカナ・全角英字で探せる', () => {
  expect(names('徐行')[0]).toBe('徐行');
  expect(names('ろそくたい')).toContain('路側帯');
  expect(names('ジョコウ')).toContain('徐行');
  expect(names('ABS')).toContain('アンチロックブレーキシステム');
  expect(names('abs')).toContain('アンチロックブレーキシステム');
});

it('空の検索では全件、当てはまらないときは0件を返す', () => {
  expect(names('  ')).toHaveLength(terms.length);
  expect(names('存在しない用語')).toHaveLength(0);
});

const linked = (text: string) => splitByTerms(text).filter((p) => p.term).map((p) => [p.text, p.term!.term]);

it('文の中の用語を、長い表記を優先して最初の1回だけリンクにする', () => {
  expect(linked('停止表示器材を置く')).toEqual([['停止表示器材', '停止表示器材']]);
  expect(linked('駐停車も駐車もしない')).toEqual([['駐停車', '停車'], ['駐車', '駐車']]);
  expect(linked('徐行して、徐行する')).toEqual([['徐行', '徐行']]);
  expect(linked('横断歩道を渡る車')).toEqual([]);
  expect(linked('駐車場に入る')).toEqual([]);
});

it('リンクにしても、元の文は変わらない', () => {
  for (const q of [...karimenQuestions, ...honmenQuestions, ...motorcycleQuestions, ...karimenSigns, ...honmenSigns]) {
    for (const text of [q.text, q.explanation]) expect(splitByTerms(text).map((p) => p.text).join('')).toBe(text);
  }
});

it('リンクにする表記が、用語どうしで重複しない', () => {
  const words = terms.flatMap((t) => t.linkWords ?? [t.term]);
  expect(new Set(words).size).toBe(words.length);
});
