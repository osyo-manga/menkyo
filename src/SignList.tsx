import { signCategories, signList } from './data/signCatalog';
import { Layout } from './Layout';

const base = import.meta.env.BASE_URL;

export function SignList() {
  return (
    <Layout>
      <a className="back" href={base}>トップへ戻る</a>
      <h1>標識・標示の一覧</h1>
      <p>画像問題に出てくる{signList.length}種類の名前と意味です。覚えたら画像問題で確認できます。</p>
      <nav className="category-links" aria-label="種類">
        {signCategories.map((c) => (
          <a key={c.id} href={`#${c.id}`}>{c.name}</a>
        ))}
      </nav>
      {signCategories.map((c) => (
        <section key={c.id} id={c.id} className="list-section" aria-labelledby={`${c.id}-title`}>
          <h2 id={`${c.id}-title`}>{c.name}</h2>
          <p>{c.description}</p>
          <ul className="sign-list">
            {signList
              .filter((s) => s.category === c.id)
              .map((s) => (
                <li key={s.name} className="card">
                  <img src={s.image.src} alt={s.image.alt} />
                  <div>
                    <h3>{s.name}</h3>
                    <p>{s.meaning}</p>
                    {s.tip && <p className="tip"><b>見分け方:</b> {s.tip}</p>}
                    <p className="source">根拠: {s.source}</p>
                  </div>
                </li>
              ))}
          </ul>
        </section>
      ))}
      <div className="actions">
        <a className="primary" href={`${base}gazou/`}>画像問題を解く</a>
        <a className="secondary" href={base}>トップへ戻る</a>
      </div>
    </Layout>
  );
}
