import { useEffect, useRef, useState } from 'react';
import type { QuestionImage } from './data/types';
import { countRemaining, gradeRound, isHazardCorrect } from './grade';
import { Layout } from './Layout';
import type { Round } from './pick';
import { recordResults, useReview } from './reviewStore';
import { ReviewToggle } from './ReviewToggle';
import { TermText } from './TermText';
import { useFocusHeading } from './useFocusHeading';

const mark = (answer: boolean) => (answer ? '○' : '×');

function Figure({ image, wide = false }: { image?: QuestionImage; wide?: boolean }) {
  if (!image) return null;
  return <img className={`question-image${wide ? ' wide' : ''}`} src={image.src} alt={image.alt} />;
}

function Choices({ name, value, onChange }: { name: string; value?: boolean; onChange: (value: boolean) => void }) {
  return (
    <div className="choices">
      {[true, false].map((choice) => (
        <label key={String(choice)} className="choice">
          <input
            type="radio"
            name={name}
            aria-label={choice ? '○(正しい)' : '×(誤り)'}
            checked={value === choice}
            onChange={() => onChange(choice)}
          />
          <span aria-hidden="true">{mark(choice)}</span>
        </label>
      ))}
    </div>
  );
}

function AnswerPair({ given, answer }: { given: boolean; answer: boolean }) {
  return (
    <p className="answers">
      <span>あなたの回答: <b>{mark(given)}</b></span>
      <span>正解: <b>{mark(answer)}</b></span>
    </p>
  );
}

function ResultHead({ number, correct }: { number: number; correct: boolean }) {
  return (
    <p className="card-head">
      <span>第{number}問</span>
      <span className="verdict">{correct ? '正解' : '不正解'}</span>
    </p>
  );
}

type Props = {
  title: string;
  /** 1回分の問題を選ぶ。直前に出した問題のIDを受け取る */
  pickRound: (previousIds: ReadonlySet<string>) => Round;
  /** 指定すると、結果の画面で「もう一度」の代わりに「復習のページへ戻る」を表示する */
  onExit?: () => void;
};

export function Quiz({ title, pickRound, onExit }: Props) {
  const [round, setRound] = useState(() => pickRound(new Set()));
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [graded, setGraded] = useState(false);
  const { enabled } = useReview();
  const [saveFailed, setSaveFailed] = useState(false);
  /** この回の結果を記録したか。同じ結果を二重に数えないために使う */
  const recorded = useRef(false);
  useFocusHeading(graded);

  const { questions, hazards } = round;
  const total = questions.length + hazards.length;
  const remaining = countRemaining(round, answers);
  const setAnswer = (id: string) => (value: boolean) => setAnswers((prev) => ({ ...prev, [id]: value }));

  // 採点したとき、または採点後に(別のタブからでも)保存をオンにしたときに、1回だけ記録する
  useEffect(() => {
    if (!graded || !enabled || recorded.current) return;
    recorded.current = recordResults(gradeRound(round, answers));
    setSaveFailed(!recorded.current);
  }, [graded, enabled, round, answers]);

  const retry = () => {
    recorded.current = false;
    setSaveFailed(false);
    setRound(pickRound(new Set([...questions, ...hazards].map((q) => q.id))));
    setAnswers({});
    setGraded(false);
  };

  if (graded) {
    const correctCount = gradeRound(round, answers).filter((r) => r.correct).length;
    return (
      <Layout>
        <h1 tabIndex={-1}>{title}の結果</h1>
        <p className="score">
          {total}問中 <strong>{correctCount}</strong>問正解
        </p>
        <ol className="cards">
          {questions.map((q, i) => {
            const correct = answers[q.id] === q.answer;
            return (
              <li key={q.id} className={`card ${correct ? 'correct' : 'wrong'}`}>
                <ResultHead number={i + 1} correct={correct} />
                <p className="question-text"><TermText>{q.text}</TermText></p>
                <Figure image={q.image} />
                <AnswerPair given={answers[q.id]} answer={q.answer} />
                <div className="explanation">
                  <p><TermText>{q.explanation}</TermText></p>
                  <p className="source">根拠: {q.source}</p>
                </div>
              </li>
            );
          })}
          {hazards.map((h, i) => {
            const correct = isHazardCorrect(h, answers);
            return (
              <li key={h.id} className={`card ${correct ? 'correct' : 'wrong'}`}>
                <ResultHead number={questions.length + i + 1} correct={correct} />
                <p className="question-text"><TermText>{h.situation}</TermText></p>
                <Figure image={h.image} wide />
                <ol className="statements">
                  {h.statements.map((s, j) => (
                    <li key={s.id} className={answers[s.id] === s.answer ? 'correct' : 'wrong'}>
                      <p className="card-head">
                        <span>({j + 1})</span>
                        <span className="verdict">{answers[s.id] === s.answer ? '正解' : '不正解'}</span>
                      </p>
                      <p className="question-text"><TermText>{s.text}</TermText></p>
                      <AnswerPair given={answers[s.id]} answer={s.answer} />
                      <p className="note"><TermText>{s.explanation}</TermText></p>
                    </li>
                  ))}
                </ol>
                <p className="source">根拠: {h.source}</p>
              </li>
            );
          })}
        </ol>
        <ReviewToggle />
        {saveFailed && <p role="alert" className="error">今回の結果を保存できませんでした。ブラウザの設定や空き容量を確認してください。</p>}
        <div className="actions">
          {onExit ? (
            <button type="button" className="primary" onClick={onExit}>復習のページへ戻る</button>
          ) : (
            <button type="button" className="primary" onClick={retry}>もう一度</button>
          )}
          <a className="secondary" href={import.meta.env.BASE_URL}>トップへ戻る</a>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <a className="back" href={import.meta.env.BASE_URL}>トップへ戻る</a>
      <h1 tabIndex={-1}>{title}</h1>
      <p>次の{total}問について、正しいものは○、誤っているものは×を選んでください。</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (remaining === 0) setGraded(true);
        }}
      >
        <ol className="cards">
          {questions.map((q, i) => (
            <li key={q.id} className="card">
              <fieldset>
                <legend>
                  <span className="card-head">第{i + 1}問</span>
                  <span className="question-text"><TermText>{q.text}</TermText></span>
                </legend>
                <Figure image={q.image} />
                <Choices name={q.id} value={answers[q.id]} onChange={setAnswer(q.id)} />
              </fieldset>
            </li>
          ))}
          {hazards.map((h, i) => (
            <li key={h.id} className="card">
              <p className="card-head">第{questions.length + i + 1}問(危険予測)</p>
              <p className="question-text"><TermText>{h.situation}</TermText></p>
              <Figure image={h.image} wide />
              <p className="note">(1)〜({h.statements.length})のすべてに正解すると、1問正解になります。</p>
              <ol className="statements">
                {h.statements.map((s, j) => (
                  <li key={s.id}>
                    <fieldset>
                      <legend className="question-text">({j + 1}) <TermText>{s.text}</TermText></legend>
                      <Choices name={s.id} value={answers[s.id]} onChange={setAnswer(s.id)} />
                    </fieldset>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
        <div className="submit-bar">
          <span aria-live="polite">{remaining > 0 ? `残り${remaining}問` : '全問に回答しました'}</span>
          <button type="submit" className="primary" disabled={remaining > 0}>採点する</button>
        </div>
      </form>
    </Layout>
  );
}
