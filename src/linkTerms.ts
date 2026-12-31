import { terms, type Term } from './data/glossary';

const wordToTerm = new Map<string, Term>(
  terms.flatMap((t) => (t.linkWords ?? [t.term]).map((word) => [word, t] as const)),
);
/** 用語を含むが別の意味の言葉。リンクにしない */
const ignoredWords = ['駐車場'];
// 「停止表示器材」と「標示」のような重なりがあるので、長い表記から順に当てはめる
const pattern = new RegExp([...wordToTerm.keys(), ...ignoredWords].sort((a, b) => b.length - a.length).join('|'), 'g');

export type TextPart = { text: string; term?: Term };

/** 文を、用語とそれ以外に分ける。同じ用語は、文の中で最初に出てきたものだけを対象にする */
export function splitByTerms(text: string): TextPart[] {
  const parts: TextPart[] = [];
  const used = new Set<Term>();
  let end = 0;
  for (const match of text.matchAll(pattern)) {
    const term = wordToTerm.get(match[0]);
    if (!term || used.has(term)) continue;
    used.add(term);
    if (match.index > end) parts.push({ text: text.slice(end, match.index) });
    parts.push({ text: match[0], term });
    end = match.index + match[0].length;
  }
  if (end < text.length) parts.push({ text: text.slice(end) });
  return parts;
}
