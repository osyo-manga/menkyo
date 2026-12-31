import { numberGroups, placeRows, placeSource, type PlaceCell } from './data/summary';
import { Layout } from './Layout';
import { TermText } from './TermText';

function Cell({ cell }: { cell: PlaceCell }) {
  if (!cell) return <td className="none">-</td>;
  return (
    <td>
      <b>{cell.range}</b>
      {cell.note && <small>{cell.note}</small>}
    </td>
  );
}

export function Summary() {
  return (
    <Layout>
      <a className="back" href={import.meta.env.BASE_URL}>トップへ戻る</a>
      <h1>数字と場所のまとめ</h1>
      <p>混同しやすい数字と場所を、並べて見比べられます。</p>
      <nav className="category-links" aria-label="分類">
        <a href="#places">場所の比較</a>
        {numberGroups.map((g) => (
          <a key={g.id} href={`#${g.id}`}>{g.name}</a>
        ))}
      </nav>

      <section id="places" className="list-section" aria-labelledby="places-title">
        <h2 id="places-title">場所の比較</h2>
        <p>同じ場所でも、徐行・追越し禁止・駐停車禁止では範囲が違います。「-」は、その場所だけを理由とする決まりがないものです。</p>
        <div className="table-wrap">
          <table className="place-table">
            <thead>
              <tr>
                <th scope="col">場所</th>
                <th scope="col">徐行</th>
                <th scope="col">追越し禁止</th>
                <th scope="col">駐停車禁止</th>
              </tr>
            </thead>
            <tbody>
              {placeRows.map((r) => (
                <tr key={r.place}>
                  <th scope="row">{r.place}</th>
                  <Cell cell={r.slow} />
                  <Cell cell={r.overtaking} />
                  <Cell cell={r.stopping} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="points">
          <li><b>条件なしで3つとも当てはまる:</b> 曲がり角、上り坂の頂上付近、こう配の急な下り坂</li>
          <li><b>こう配の急な上り坂:</b> 禁止されているのは駐停車だけ</li>
          <li><b>手前か前後か:</b> 追越し禁止は「手前30m」、横断歩道や踏切の駐停車禁止は「前後」</li>
        </ul>
        <p className="source">根拠: {placeSource}。このほか、標識や標示で指定された場所があります。</p>
      </section>

      {numberGroups.map((g) => (
        <section key={g.id} id={g.id} className="list-section" aria-labelledby={`${g.id}-title`}>
          <h2 id={`${g.id}-title`}>{g.name}</h2>
          <p>{g.description}</p>
          <dl className="number-list">
            {g.items.map((item) => (
              <div key={item.value + item.text}>
                <dt>{item.value}</dt>
                <dd>
                  <TermText>{item.text}</TermText>
                  {item.note && <span className="number-note">{item.note}</span>}
                  <span className="source">根拠: {item.source}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </Layout>
  );
}
