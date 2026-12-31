import type { Term } from './data/glossary';

/** 全角・半角、カタカナ・ひらがな、大文字・小文字、空白の違いをなくす */
export const normalize = (text: string) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

/** 用語、読み方、意味、違いのどれかに query を含むものを返す。用語と読み方が一致したものを先に並べる */
export function searchTerms(terms: readonly Term[], query: string): Term[] {
  const q = normalize(query);
  if (!q) return [...terms];
  const inName = (t: Term) => normalize(t.term).includes(q) || normalize(t.reading).includes(q);
  const inBody = (t: Term) => normalize(t.meaning + (t.note ?? '')).includes(q);
  return [...terms.filter(inName), ...terms.filter((t) => !inName(t) && inBody(t))];
}
