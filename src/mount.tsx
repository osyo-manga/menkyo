import { StrictMode, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { TermDialogProvider } from './TermText';
import './style.css';

export function mount(node: ReactNode) {
  const root = createRoot(document.getElementById('root')!);
  flushSync(() => root.render(<StrictMode><TermDialogProvider>{node}</TermDialogProvider></StrictMode>));
  // 「#mark」のような行き先は、ブラウザが探す時点ではまだ表示されていないので、表示した後に移動する
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
