import { useSyncExternalStore } from 'react';
import { applyResults, initialReview, parseReview, type Result, type ReviewState } from './review';

const KEY = 'menkyo:review';
const listeners = new Set<() => void>();
let cache: { raw: string | null; state: ReviewState } = { raw: null, state: initialReview };

function read(): ReviewState {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    // 保存が禁止されているブラウザでは、記録なしとして動かす
  }
  if (raw !== cache.raw) cache = { raw, state: parseReview(raw) };
  return cache.state;
}

/** 保存できたら true。記録も設定も初期状態なら、保存データ自体を消す */
function write(state: ReviewState): boolean {
  try {
    if (!state.enabled && Object.keys(state.wrong).length === 0) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    return false;
  }
  listeners.forEach((notify) => notify());
  return true;
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  // 別のタブでの変更も反映する
  window.addEventListener('storage', notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener('storage', notify);
  };
}

export const useReview = () => useSyncExternalStore(subscribe, read);

export const setReviewEnabled = (enabled: boolean) => write({ ...read(), enabled });

/** 記録がオンのときだけ保存する */
export const recordResults = (results: readonly Result[]) => read().enabled && write(applyResults(read(), results));

/** 間違えた問題の記録を消す。記録するかどうかの設定は残す */
export const resetReview = () => write({ ...read(), wrong: {} });
