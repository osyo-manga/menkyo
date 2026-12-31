import { Layout } from './Layout';

const base = import.meta.env.BASE_URL;

export function Top() {
  return (
    <Layout>
      <h1>運転免許 学科試験の練習</h1>
      <p>普通免許の学科試験に向けた○×問題です。1回10問で、採点すると解説が表示されます。</p>
      <nav className="exam-links" aria-label="学習メニュー">
        <a href={`${base}karimen/`}>
          <strong>仮免</strong>
          <span>信号、標識、通行方法、速度、追越し、交差点、歩行者の保護など</span>
        </a>
        <a href={`${base}honmen/`}>
          <strong>本免</strong>
          <span>高速道路、駐停車、標識、夜間・悪天候、危険予測、二輪車、事故時の対応など</span>
        </a>
        <a href={`${base}gazou/`}>
          <strong>画像問題</strong>
          <span>標識・標示・手信号・マークと、イラストの危険予測だけを練習する</span>
        </a>
        <a href={`${base}fukushu/`}>
          <strong>間違えた問題の復習</strong>
          <span>間違えた問題だけをもう一度解く。保存の設定とリセットもここから</span>
        </a>
        <a href={`${base}matome/`}>
          <strong>数字と場所のまとめ</strong>
          <span>「5m以内」「30m手前」など、混同しやすい数字と場所を見比べる</span>
        </a>
        <a href={`${base}ichiran/`}>
          <strong>標識・標示の一覧</strong>
          <span>画像問題に出てくる標識などの名前と意味を覚える</span>
        </a>
        <a href={`${base}yogo/`}>
          <strong>用語集</strong>
          <span>徐行、路側帯、空走距離など、問題に出てくる言葉の意味を調べる</span>
        </a>
      </nav>
    </Layout>
  );
}
