import { useState } from 'react';
import { CORRECT_TO_CLEAR } from './review';
import { setReviewEnabled, useReview } from './reviewStore';

export function ReviewToggle() {
  const { enabled } = useReview();
  const [failed, setFailed] = useState(false);

  return (
    <div className="review-toggle">
      <label>
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => setFailed(!setReviewEnabled(e.target.checked))}
        />
        間違えた問題を保存する
      </label>
      <p>
        保存先は、このブラウザの中だけです。{CORRECT_TO_CLEAR}回続けて正解した問題は、復習から外れます。
      </p>
      {failed && <p role="alert" className="error">このブラウザの設定では保存できませんでした。</p>}
    </div>
  );
}
