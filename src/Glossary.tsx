import { useState } from 'react';
import { termCategories, terms, type Term } from './data/glossary';
import { Layout } from './Layout';
import { searchTerms } from './searchTerms';

function TermList({ items }: { items: readonly Term[] }) {
  return (
    <dl className="term-list">
      {items.map((t) => (
        <div key={t.term} className="card">
          <dt>
            {t.term} <span className="reading">{t.reading}</span>
          </dt>
          <dd>{t.meaning}</dd>
          {t.note && <dd className="tip"><b>ポイント:</b> {t.note}</dd>}
          <dd className="source">根拠: {t.source}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Glossary() {
  const [query, setQuery] = useState(() => new URLSearchParams(window.location.search).get('q') ?? '');
  const searching = query.trim() !== '';
  const results = searchTerms(terms, query);

  return (
    <Layout>
      <a className="back" href={import.meta.env.BASE_URL}>トップへ戻る</a>
      <h1>用語集</h1>
      <p>問題や解説に出てくる{terms.length}語の意味です。</p>
      <div className="search">
        <label htmlFor="term-search">用語を探す</label>
        <input
          id="term-search"
          type="search"
          autoComplete="off"
          placeholder="例: 徐行、ろかた"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <p role="status">{searching ? `${results.length}件見つかりました` : ''}</p>
      </div>
      {searching ? (
        results.length > 0 ? (
          <TermList items={results} />
        ) : (
          <p>当てはまる用語がありません。短い言葉や、ひらがなで試してください。</p>
        )
      ) : (
        <>
          <nav className="category-links" aria-label="分類">
            {termCategories.map((c) => (
              <a key={c.id} href={`#${c.id}`}>{c.name}</a>
            ))}
          </nav>
          {termCategories.map((c) => (
            <section key={c.id} id={c.id} className="list-section" aria-labelledby={`${c.id}-title`}>
              <h2 id={`${c.id}-title`}>{c.name}</h2>
              <p>{c.description}</p>
              <TermList items={terms.filter((t) => t.category === c.id)} />
            </section>
          ))}
        </>
      )}
    </Layout>
  );
}
