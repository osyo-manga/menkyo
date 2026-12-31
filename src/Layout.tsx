import type { ReactNode } from 'react';
import { LAW_AS_OF } from './data/types';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="page">
      <main>{children}</main>
      <footer>
        <p>
          非公式の学習用教材です。問題は{LAW_AS_OF}時点の法令と「交通の方法に関する教則」をもとに作成しています。
          最新の内容は公式の情報で確認してください。
        </p>
      </footer>
    </div>
  );
}
