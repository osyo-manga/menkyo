import { useRef, useState } from 'react';
import { honmen } from './exams/honmen';
import { karimen } from './exams/karimen';
import { Layout } from './Layout';
import { pickQuestions, type Round } from './pick';
import { Quiz } from './Quiz';
import { ReviewToggle } from './ReviewToggle';
import { resetReview, useReview } from './reviewStore';
import { useFocusHeading } from './useFocusHeading';

const QUESTIONS_PER_ROUND = 10;

const exams = [karimen, honmen].map(({ name, pools }) => ({
  name,
  questions: [...pools.texts, ...pools.motorcycles, ...pools.signs],
  hazards: pools.hazards,
}));

export function Review() {
  const { enabled, wrong } = useReview();
  const [current, setCurrent] = useState<{ name: string; round: Round } | null>(null);
  useFocusHeading(current);
  const [message, setMessage] = useState('');
  const resetHeadingRef = useRef<HTMLHeadingElement>(null);

  if (current) {
    return <Quiz title={`${current.name}の復習`} pickRound={() => current.round} onExit={() => setCurrent(null)} />;
  }

  const lists = exams.map((exam) => ({
    name: exam.name,
    questions: exam.questions.filter((q) => q.id in wrong),
    hazards: exam.hazards.filter((h) => h.id in wrong),
  }));
  // 仮免と本免の両方に出る問題があるので、重複を除いて数える
  const total = new Set(lists.flatMap((l) => [...l.questions, ...l.hazards].map((q) => q.id))).size;

  const start = ({ name, questions, hazards }: (typeof lists)[number]) => {
    const picked = new Set(pickQuestions([...questions, ...hazards], QUESTIONS_PER_ROUND).map((q) => q.id));
    setCurrent({
      name,
      round: {
        questions: pickQuestions(questions.filter((q) => picked.has(q.id)), QUESTIONS_PER_ROUND),
        hazards: hazards.filter((h) => picked.has(h.id)),
      },
    });
  };

  return (
    <Layout>
      <a className="back" href={import.meta.env.BASE_URL}>トップへ戻る</a>
      <h1 tabIndex={-1}>間違えた問題の復習</h1>
      <p>間違えた問題だけを、もう一度解けます。1回に出るのは最大{QUESTIONS_PER_ROUND}問です。</p>
      <ReviewToggle />

      {total > 0 ? (
        <>
          <div className="review-starts">
            {lists.map((l) => {
              const count = l.questions.length + l.hazards.length;
              return (
                <button key={l.name} type="button" className="primary" disabled={count === 0} onClick={() => start(l)}>
                  {l.name}を復習する({count}問)
                </button>
              );
            })}
          </div>
          {!enabled && <p>保存がオフなので、復習で正解しても、記録は変わりません。</p>}
        </>
      ) : (
        <p>
          {enabled
            ? '復習する問題はありません。仮免・本免・画像問題のページで間違えると、ここに追加されます。'
            : 'まだ記録がありません。上の設定をオンにすると、その後に間違えた問題がここに追加されます。'}
        </p>
      )}

      <section className="review-reset" aria-labelledby="reset-title">
        <h2 id="reset-title" ref={resetHeadingRef} tabIndex={-1}>記録のリセット</h2>
        <p>保存した間違えた問題を、すべて消します。元に戻すことはできません。</p>
        <button
          type="button"
          className="danger"
          disabled={total === 0}
          onClick={() => {
            if (!window.confirm(`間違えた問題の記録(${total}問)をすべて消しますか?`)) return;
            setMessage(resetReview() ? '記録を消しました。' : '記録を消せませんでした。ブラウザの設定を確認してください。');
            // ボタンが無効になってフォーカスが失われるので、見出しに移す
            resetHeadingRef.current?.focus();
          }}
        >
          記録をリセットする
        </button>
        <p role="status">{message}</p>
      </section>
    </Layout>
  );
}
