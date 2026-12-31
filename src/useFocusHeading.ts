import { useEffect, useRef } from 'react';

/** ページを移らずに画面が切り替わったとき(key が変わったとき)に、先頭へ戻して見出しにフォーカスする */
export function useFocusHeading(key: unknown) {
  const previous = useRef(key);
  useEffect(() => {
    if (previous.current === key) return;
    previous.current = key;
    window.scrollTo(0, 0);
    document.querySelector('h1')?.focus({ preventScroll: true });
  }, [key]);
}
