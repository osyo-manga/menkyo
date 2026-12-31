export type PlaceCell = { range: string; note?: string } | null;

/** 徐行・追越し禁止・駐停車禁止の場所の比較。null は決まりがないことを示す */
export type PlaceRow = { place: string; slow: PlaceCell; overtaking: PlaceCell; stopping: PlaceCell };

export const placeRows: PlaceRow[] = [
  { place: '交差点', slow: { range: '徐行', note: '左右の見通しがきかない所。信号機などがある場合と、優先道路を通行中は除く' }, overtaking: { range: '手前30mと交差点', note: '優先道路を通行中は除く' }, stopping: { range: '端から5m以内' } },
  { place: '曲がり角', slow: { range: '付近' }, overtaking: { range: '付近' }, stopping: { range: '5m以内' } },
  { place: '上り坂の頂上付近', slow: { range: '付近' }, overtaking: { range: '付近' }, stopping: { range: '付近' } },
  { place: 'こう配の急な下り坂', slow: { range: '徐行' }, overtaking: { range: '禁止' }, stopping: { range: '禁止' } },
  { place: 'こう配の急な上り坂', slow: null, overtaking: null, stopping: { range: '禁止' } },
  { place: 'トンネル', slow: null, overtaking: { range: '禁止', note: '車両通行帯がある場合は除く' }, stopping: { range: '禁止' } },
  { place: '横断歩道・自転車横断帯', slow: null, overtaking: { range: '手前30mとその場所', note: '追抜きも禁止' }, stopping: { range: '前後5m以内' } },
  { place: '踏切', slow: null, overtaking: { range: '手前30mと踏切' }, stopping: { range: '前後10m以内' } },
  { place: '安全地帯', slow: { range: 'そばを通るとき', note: '歩行者がいる場合' }, overtaking: null, stopping: { range: '左側と前後10m以内' } },
  { place: 'バス・路面電車の停留所', slow: null, overtaking: null, stopping: { range: '10m以内', note: '運行時間中だけ' } },
];

export const placeSource = '教則 第5章第3節1(2)、第4節4、第6節1(3)、第8節2(2)';

export type NumberItem = { value: string; text: string; note?: string; source: string };
export type NumberGroup = { id: string; name: string; description: string; items: NumberItem[] };

export const numberGroups: NumberGroup[] = [
  {
    id: 'parking',
    name: '駐車・停車',
    description: '駐停車禁止は「5m」と「10m」、駐車禁止は「1m・3m・5m」です。',
    items: [
      { value: '5m以内', text: '駐停車禁止: 交差点の端、道路の曲がり角、横断歩道や自転車横断帯の前後', source: '教則 第5章第8節2(2)' },
      { value: '10m以内', text: '駐停車禁止: 踏切の前後、安全地帯の左側と前後、バスや路面電車の停留所', note: '停留所は運行時間中だけです。', source: '教則 第5章第8節2(2)' },
      { value: '1m以内', text: '駐車禁止: 火災報知機', source: '教則 第5章第8節2(3)イ' },
      { value: '3m以内', text: '駐車禁止: 駐車場や車庫などの、自動車用の出入口', source: '教則 第5章第8節2(3)ウ' },
      { value: '5m以内', text: '駐車禁止: 道路工事の区域の端、消防用の器具置場や防火水そうとその出入口、消火栓など', source: '教則 第5章第8節2(3)エ〜カ' },
      { value: '3.5m以上', text: '駐車するとき、車の右側の道路上に残す余地', note: '荷物の積卸しですぐ運転できるときと、傷病者の救護のためやむを得ないときは除きます。', source: '教則 第5章第8節2(4)' },
      { value: '0.75m以上', text: '幅の広い路側帯に入って駐停車するとき、左側に空けておく余地', note: '白い実線1本の路側帯の場合です。実線と破線、実線2本の路側帯には入れません。', source: '教則 第5章第8節3(3)' },
      { value: '5分以内', text: '荷物の積卸しのための停止が、駐車ではなく停車になる時間', note: '運転者がすぐに運転できる状態の場合です。', source: '教則 第5章第8節1' },
      { value: '12時間・8時間', text: '道路上の同じ場所に続けて駐車してはいけない時間(12時間以上。夜間は8時間以上)', source: '教則 第5章第8節9(2)' },
      { value: '2km以内', text: '使用の本拠の位置から、自動車の保管場所までの距離', source: '教則 第5章第8節9(1)' },
    ],
  },
  {
    id: 'driving',
    name: '走行中の距離と合図',
    description: '「30m」は、追越し禁止と右左折の合図の両方に出てきます。',
    items: [
      { value: '30m手前', text: '右折、左折、転回の合図を始める地点', note: '環状交差点は除きます。', source: '教則 第5章第5節1(1)' },
      { value: '約3秒前', text: '進路変更の合図を始める時', source: '教則 第5章第5節1(1)' },
      { value: '手前30m', text: '追越し禁止: 交差点、踏切、横断歩道、自転車横断帯と、その手前', note: '交差点は、優先道路を通行している場合を除きます。', source: '教則 第5章第6節1(3)オ、カ' },
      { value: '6m未満', text: '追越しのために右側部分にはみ出せる道路の、左側部分の幅', note: '見通しがよく、対向車の進行を妨げず、標識などで禁止されていない場合です。', source: '教則 第5章第2節1(3)、第6節1(2)ウ' },
      { value: '1.5m以上', text: '停留所で止まっている路面電車のそばを、徐行して進めるときの間隔', note: '安全地帯がなく、乗り降りする人がいないときの条件です。', source: '教則 第5章第3節1(3)' },
      { value: '0.5m', text: '路肩の幅。歩道や路側帯のない道路で、はみ出してはいけない部分', source: '教則 第5章第2節7(4)' },
      { value: '50m・200m', text: '昼間でもライトをつける見通しの距離。一般道路は50m、高速道路は200m先が見えないとき', source: '教則 第6章第3節2(1)' },
      { value: '5m以内', text: '故障車をロープなどでけん引するときの、車の間隔', note: 'ロープには、30cm四方以上の白い布を付けます。', source: '教則 第10章第2節4' },
    ],
  },
  {
    id: 'speed',
    name: '速度と停止距離',
    description: '速度は、標識や標示で指定されていないときの数字(法定速度)です。',
    items: [
      { value: '時速30km', text: '中央線などがない一般道路での、自動車の最高速度', note: '2026年9月に、時速60kmから変わりました。', source: '道路交通法施行令 第11条、教則 第5章第4節1(1)' },
      { value: '時速60km', text: '中央線がある一般道路や、自動車専用道路での、自動車の最高速度', source: '道路交通法施行令 第11条' },
      { value: '時速30km', text: '一般原動機付自転車の最高速度', source: '道路交通法施行令 第11条、教則 第5章第4節1(2)' },
      { value: '時速100km', text: '高速自動車国道の本線車道での、普通自動車の最高速度', note: '三輪のものと、ほかの車をけん引しているときなどは除きます。往復が分離されていない区間は、一般道路と同じです。', source: '道路交通法施行令 第27条、第27条の2' },
      { value: '時速50km', text: '高速自動車国道の本線車道での最低速度', note: '往復が分離されていない区間は除きます。', source: '道路交通法施行令 第27条の2、第27条の3' },
      { value: '約100m', text: '時速100kmで走るときの車間距離。時速80kmなら約80m', note: '路面が乾燥し、タイヤが新しい場合です。', source: '教則 第7章第2節2(4)' },
      { value: '約2倍', text: '路面が雨にぬれ、タイヤがすり減っているときの停止距離', source: '教則 第5章第4節2(3)' },
      { value: '4倍', text: '速度が2倍になったときの、制動距離・遠心力・衝撃力', note: '速度の2乗に比例します。', source: '教則 第4章第5節2(4)' },
    ],
  },
  {
    id: 'loading',
    name: '乗車・積載・けん引',
    description: '普通自動車の場合です。',
    items: [
      { value: '1.2倍まで', text: '積む荷物の長さ(自動車の長さに対して)と、幅(自動車の幅に対して)', note: 'はみ出してよいのは、前後は長さの10分の1まで、左右は幅の10分の1までです。', source: '道路交通法施行令 第22条、教則 第4章第4節1' },
      { value: '3.8m以下', text: '荷物を積んだときの、地面からの高さ', note: '三輪の普通自動車と、総排気量660cc以下の普通自動車は2.5m以下です。', source: '教則 第4章第4節1' },
      { value: '3人→2人', text: '乗車人数を数えるとき、12歳未満の子供3人を大人2人として計算する', source: '教則 第4章第4節1' },
      { value: '750kg以下', text: 'けん引免許がなくてもけん引できる、車の総重量', note: '故障車をロープなどでけん引するときも、けん引免許はいりません。', source: '教則 第4章第2節3' },
    ],
  },
  {
    id: 'years',
    name: '年数・年齢・点検',
    description: '免許の年数と、運転する人の年齢に関する数字です。',
    items: [
      { value: '1年未満', text: '初心者マークを付ける期間(準中型免許や普通免許を受けてから)', source: '教則 第4章第1節1(1)' },
      { value: '3年以上', text: '仮免許の練習で横に乗せる人が、第一種免許を受けている期間', note: '第二種免許を受けている人などでもかまいません。', source: '教則 第4章第2節1(3)' },
      { value: '70歳以上', text: '高齢者マークを付けるようにする年齢', source: '教則 第4章第1節1(2)' },
      { value: '1年・3年', text: '二輪車の二人乗りができるようになる、二輪免許の期間。一般道路は1年以上、高速道路は3年以上', note: '高速道路では、20歳以上であることも必要です。', source: '教則 第8章第1節4' },
      { value: '1年ごと', text: '自家用の普通乗用自動車などの定期点検', source: '教則 第4章第3節3' },
      { value: '2時間に1回', text: '長時間運転するときの休息', source: '教則 第4章第1節2' },
    ],
  },
];
