import { createContext, useContext, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import type { Term } from './data/glossary';
import { splitByTerms } from './linkTerms';

const OpenTermContext = createContext<(term: Term) => void>(() => {});

const glossaryUrl = (term: Term) => `${import.meta.env.BASE_URL}yogo/?q=${encodeURIComponent(term.term)}`;

/** 用語の説明を、ページを移らずに表示する(移ると途中の回答が消えるため) */
export function TermDialogProvider({ children }: { children: ReactNode }) {
  const [term, setTerm] = useState<Term | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutside = useRef(false);

  useEffect(() => {
    if (term) dialogRef.current?.showModal();
  }, [term]);

  return (
    <OpenTermContext value={setTerm}>
      {children}
      <dialog
        ref={dialogRef}
        className="term-dialog"
        aria-labelledby="term-dialog-title"
        onClose={() => setTerm(null)}
        // 説明の外側を押したら閉じる。文章を選択していて外側で離しただけのときは閉じない
        onPointerDown={(e) => {
          pressedOutside.current = e.target === e.currentTarget;
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget && pressedOutside.current) e.currentTarget.close();
        }}
      >
        {term && (
          <div className="term-dialog-body">
            <h2 id="term-dialog-title">
              {term.term} <span className="reading">{term.reading}</span>
            </h2>
            <p>{term.meaning}</p>
            {term.note && <p className="tip"><b>ポイント:</b> {term.note}</p>}
            <div className="term-dialog-actions">
              <button type="button" className="primary" onClick={() => dialogRef.current?.close()}>閉じる</button>
              <a href={glossaryUrl(term)} target="_blank" rel="noopener">用語集で見る(別のタブ)</a>
            </div>
          </div>
        )}
      </dialog>
    </OpenTermContext>
  );
}

/** 文の中の用語をリンクにする */
export function TermText({ children }: { children: string }) {
  const openTerm = useContext(OpenTermContext);
  const onClick = (term: Term) => (e: MouseEvent) => {
    // Ctrl などを押しながらのクリックは、ふつうのリンクとして新しいタブで開く
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    openTerm(term);
  };
  return splitByTerms(children).map((part, i) =>
    part.term ? (
      <a key={i} className="term-link" href={glossaryUrl(part.term)} target="_blank" rel="noopener" aria-haspopup="dialog" onClick={onClick(part.term)}>
        {part.text}
      </a>
    ) : (
      part.text
    ),
  );
}
