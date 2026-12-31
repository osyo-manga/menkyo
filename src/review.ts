/** 間違えた問題の記録。ブラウザの localStorage だけに保存する */
export type ReviewState = {
  /** 記録するかどうか。初期状態は「しない」 */
  enabled: boolean;
  /** 間違えた問題のIDと、その後に続けて正解した回数 */
  wrong: Record<string, number>;
};

export type Result = { id: string; correct: boolean };

/** 続けてこの回数正解したら、復習から外す(○×は勘でも半分当たるため、1回では外さない) */
export const CORRECT_TO_CLEAR = 2;

export const initialReview: ReviewState = { enabled: false, wrong: {} };

export function applyResults(state: ReviewState, results: readonly Result[]): ReviewState {
  const wrong = { ...state.wrong };
  for (const { id, correct } of results) {
    if (!correct) wrong[id] = 0;
    else if (id in wrong) {
      wrong[id] += 1;
      if (wrong[id] >= CORRECT_TO_CLEAR) delete wrong[id];
    }
  }
  return { ...state, wrong };
}

/** 保存された文字列を読む。壊れている部分は捨てる */
export function parseReview(raw: string | null): ReviewState {
  if (!raw) return initialReview;
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== 'object' || data === null) return initialReview;
    const { enabled, wrong } = data as Partial<Record<keyof ReviewState, unknown>>;
    const entries = typeof wrong === 'object' && wrong !== null ? Object.entries(wrong) : [];
    return {
      enabled: enabled === true,
      wrong: Object.fromEntries(entries.filter(([, n]) => Number.isInteger(n) && n >= 0 && n < CORRECT_TO_CLEAR)),
    };
  } catch {
    return initialReview;
  }
}
