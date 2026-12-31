import busOnlyLane from '../assets/signs/bus-only-lane.svg';
import busPriorityLane from '../assets/signs/bus-priority-lane.svg';
import crossroads from '../assets/signs/crossroads.svg';
import crosswalk from '../assets/signs/crosswalk.svg';
import downhill from '../assets/signs/downhill.svg';
import fallingRocks from '../assets/signs/falling-rocks.svg';
import height33 from '../assets/signs/height-3-3.svg';
import leftTurnOk from '../assets/signs/left-turn-ok.svg';
import markBeginner from '../assets/signs/mark-beginner.svg';
import markDisabled from '../assets/signs/mark-disabled.svg';
import markElderly from '../assets/signs/mark-elderly.svg';
import markHearing from '../assets/signs/mark-hearing.svg';
import markingCurbDashed from '../assets/signs/marking-curb-dashed.svg';
import markingCurbSolid from '../assets/signs/marking-curb-solid.svg';
import markingDiamond from '../assets/signs/marking-diamond.svg';
import markingKeepOut from '../assets/signs/marking-keep-out.svg';
import markingNoLaneChange from '../assets/signs/marking-no-lane-change.svg';
import markingNoStoppingZone from '../assets/signs/marking-no-stopping-zone.svg';
import markingPriorityAhead from '../assets/signs/marking-priority-ahead.svg';
import markingRoadsideStrip from '../assets/signs/marking-roadside-strip.svg';
import markingStripDouble from '../assets/signs/marking-strip-double.svg';
import markingStripSingle from '../assets/signs/marking-strip-single.svg';
import markingYellowCenter from '../assets/signs/marking-yellow-center.svg';
import maxSpeed50 from '../assets/signs/max-speed-50.svg';
import merge from '../assets/signs/merge.svg';
import minSpeed30 from '../assets/signs/min-speed-30.svg';
import motorway from '../assets/signs/motorway.svg';
import noCrossing from '../assets/signs/no-crossing.svg';
import noCrossingCenter from '../assets/signs/no-crossing-center.svg';
import noEntry from '../assets/signs/no-entry.svg';
import noOvertaking from '../assets/signs/no-overtaking.svg';
import noParking from '../assets/signs/no-parking.svg';
import noStopping from '../assets/signs/no-stopping.svg';
import noUTurn from '../assets/signs/no-u-turn.svg';
import oneWay from '../assets/signs/one-way.svg';
import otherDanger from '../assets/signs/other-danger.svg';
import parkingOk from '../assets/signs/parking-ok.svg';
import pedestriansOnly from '../assets/signs/pedestrians-only.svg';
import policeArmsOut from '../assets/signs/police-arms-out.svg';
import policeArmUp from '../assets/signs/police-arm-up.svg';
import policeFromSide from '../assets/signs/police-from-side.svg';
import priorityRoad from '../assets/signs/priority-road.svg';
import railroad from '../assets/signs/railroad.svg';
import roadClosed from '../assets/signs/road-closed.svg';
import roadNarrows from '../assets/signs/road-narrows.svg';
import school from '../assets/signs/school.svg';
import signalAhead from '../assets/signs/signal-ahead.svg';
import slippery from '../assets/signs/slippery.svg';
import slow from '../assets/signs/slow.svg';
import stop from '../assets/signs/stop.svg';
import stoppingOk from '../assets/signs/stopping-ok.svg';
import straightOrLeft from '../assets/signs/straight-or-left.svg';
import twoWay from '../assets/signs/two-way.svg';
import uphill from '../assets/signs/uphill.svg';
import vehiclesClosed from '../assets/signs/vehicles-closed.svg';
import type { QuestionImage } from './types';

export type SignCategory = 'regulatory' | 'instruction' | 'warning' | 'marking' | 'board' | 'police' | 'mark';

export type Sign = {
  category: SignCategory;
  name: string;
  image: QuestionImage;
  meaning: string;
  /** 似たものとの見分け方 */
  tip?: string;
  source: string;
};

export const signCategories: { id: SignCategory; name: string; description: string }[] = [
  { id: 'regulatory', name: '規制標識', description: '特定の通行方法を禁止したり、指定したりします。' },
  { id: 'instruction', name: '指示標識', description: '特定の通行方法ができることや、道路交通上決められた場所などを示します。' },
  { id: 'warning', name: '警戒標識', description: '道路上の危険や注意すべき状況を、前もって知らせます。黄色いひし形です。' },
  { id: 'marking', name: '標示', description: '路面にペイントなどで示された線、記号、文字です。' },
  { id: 'board', name: '標示板', description: '信号機や道路の左端に取り付けられ、信号の例外などを示します。' },
  { id: 'police', name: '警察官などの手信号', description: '信号機の信号と違うときは、手信号が優先します。' },
  { id: 'mark', name: '運転者のマーク', description: '車の前と後ろに付けます。危険を避けるためやむを得ない場合を除き、付けている車への幅寄せや無理な割込みは禁止です。' },
];

/** 画像の名前と意味。一覧ページに表示し、画像は問題(signs.ts)でも使う */
export const signCatalog = {
  stop: { category: 'regulatory', name: '一時停止', image: { src: stop, alt: '赤い逆三角形に、白い文字で「止まれ」「STOP」と書かれた標識' }, meaning: '停止線の直前(停止線がないときは交差点の直前)で、必ず一時停止しなければなりません。', tip: '赤地に白い文字。白地に青い文字なら「徐行」です。', source: '教則 付表3(1)40' },
  slow: { category: 'regulatory', name: '徐行', image: { src: slow, alt: '赤い枠の白い逆三角形に、青い文字で「徐行」「SLOW」と書かれた標識' }, meaning: 'すぐ停止できるような速度で進まなければなりません。', tip: '白地に青い文字。止まる義務があるのは「一時停止」です。', source: '教則 付表3(1)38' },
  roadClosed: { category: 'regulatory', name: '通行止め', image: { src: roadClosed, alt: '赤い枠の円形で、白地に赤い斜線が2本交差し、下に青い文字で「通行止」と書かれた標識' }, meaning: '歩行者、車、路面電車のすべてが通行できません。', tip: '斜線が2本で「通行止」の文字があります。', source: '教則 付表3(1)1' },
  vehiclesClosed: { category: 'regulatory', name: '車両通行止め', image: { src: vehiclesClosed, alt: '赤い枠の円形で、白地に左上から右下への赤い斜線が1本ある標識' }, meaning: '車は通行できません。歩行者の通行は禁止していません。', tip: '白地に斜線が1本。青地なら「駐車禁止」です。', source: '教則 付表3(1)2' },
  noEntry: { category: 'regulatory', name: '車両進入禁止', image: { src: noEntry, alt: '赤い円形に、白い横長の帯がある標識' }, meaning: '標識のある方向から車が進入することを禁止しています。一方通行の道路の出口などにあります。', tip: '赤地に白い横の帯があります。', source: '教則 付表3(1)3' },
  oneWay: { category: 'regulatory', name: '一方通行', image: { src: oneWay, alt: '青い横長の四角形に、左向きの白い矢印がある標識' }, meaning: '矢印の示す方向とは反対の方向に、車が通行することを禁止しています。', source: '教則 付表3(1)31' },
  straightOrLeft: { category: 'regulatory', name: '指定方向外進行禁止', image: { src: straightOrLeft, alt: '青い円形に、上向きと左向きに分かれた白い矢印がある標識' }, meaning: '車は、矢印の方向以外へ進めません。この図では、直進と左折だけができます。', tip: '矢印の形で、進める方向が変わります。', source: '教則 付表3(1)12' },
  noUTurn: { category: 'regulatory', name: '転回禁止', image: { src: noUTurn, alt: '赤い枠の円形で、白地に赤い斜線と、U字形に折り返す青い矢印がある標識' }, meaning: '車の転回(Uターン)を禁止しています。右折は禁止していません。', source: '教則 付表3(1)14' },
  noCrossing: { category: 'regulatory', name: '車両横断禁止', image: { src: noCrossing, alt: '赤い枠の円形で、白地に赤い斜線と、下から右へ直角に曲がる青い矢印がある標識' }, meaning: '車の横断を禁止しています。道路外の施設などに出入りするための、左折を伴う横断は除きます。', tip: '矢印が右へ直角に曲がっています。U字形なら「転回禁止」です。', source: '教則 付表3(1)13' },
  noCrossingCenter: { category: 'regulatory', name: '追越しのための右側部分はみ出し通行禁止', image: { src: noCrossingCenter, alt: '赤い枠の円形で、白地に赤い斜線と、まっすぐな青い矢印、右から回り込む青い矢印がある標識' }, meaning: '追越しのために、道路の右側部分にはみ出して通行することを禁止しています。', tip: '下に「追越し禁止」の補助標識があるときは、はみ出さない追越しも禁止です。', source: '教則 付表3(1)15、16' },
  noOvertaking: { category: 'regulatory', name: '追越し禁止', image: { src: noOvertaking, alt: '赤い枠の円形で、白地に赤い斜線と、まっすぐな青い矢印、右から回り込む青い矢印があり、下に「追越し禁止」と書かれた白い板が付いた標識' }, meaning: '車の追越しを禁止しています。道路の右側部分にはみ出さない追越しもできません。', tip: '下に「追越し禁止」の補助標識があります。ないものは、右側部分へのはみ出しだけを禁止しています。', source: '教則 付表3(1)16' },
  noParking: { category: 'regulatory', name: '駐車禁止', image: { src: noParking, alt: '赤い枠の円形で、青地に左上から右下への赤い斜線が1本ある標識' }, meaning: '車の駐車を禁止しています。停車は禁止していません。', tip: '青地に斜線が1本。2本なら「駐停車禁止」です。', source: '教則 付表3(1)18' },
  noStopping: { category: 'regulatory', name: '駐停車禁止', image: { src: noStopping, alt: '赤い枠の円形で、青地に赤い斜線が2本交差している標識' }, meaning: '車の駐車と停車の両方を禁止しています。', tip: '青地に斜線が2本。1本なら「駐車禁止」です。', source: '教則 付表3(1)17' },
  maxSpeed50: { category: 'regulatory', name: '最高速度', image: { src: maxSpeed50, alt: '赤い枠の円形で、白地に青い数字で50と書かれた標識' }, meaning: '示された速度を超えて運転してはいけません。この図では時速50キロメートルです。', tip: '数字の下に線がありません。', source: '教則 付表3(1)25' },
  minSpeed30: { category: 'regulatory', name: '最低速度', image: { src: minSpeed30, alt: '赤い枠の円形で、白地に青い数字で30と書かれ、数字の下に青い線がある標識' }, meaning: '自動車は、やむを得ない場合などを除き、示された速度に達しない速度で運転してはいけません。この図では時速30キロメートルです。', tip: '数字の下に線があります。', source: '教則 付表3(1)26' },
  height33: { category: 'regulatory', name: '高さ制限', image: { src: height33, alt: '赤い枠の円形で、白地に青い文字で「3.3m」と書かれ、その上下に青い三角形がある標識' }, meaning: '積んだ荷物を含めて、示された高さを超える車は通行できません。この図では3.3メートルです。', tip: '上下の三角形が、高さを表しています。', source: '教則 付表3(1)23' },
  motorway: { category: 'regulatory', name: '自動車専用', image: { src: motorway, alt: '青い円形に、正面から見た自動車の白い記号がある標識' }, meaning: '高速自動車国道か自動車専用道路であることを示します。一般原動機付自転車などは通行できません。', source: '教則 付表3(1)27' },
  pedestriansOnly: { category: 'regulatory', name: '歩行者等専用', image: { src: pedestriansOnly, alt: '青い円形に、手をつないだ大人と子供の白い記号がある標識' }, meaning: '歩行者専用道路や歩行者用道路であることを示します。車は、特に通行を認められたもの以外は通行できません。', tip: '青い円形です。「横断歩道」は、青い三角形に近い形です。', source: '教則 付表3(1)30' },
  busOnlyLane: { category: 'regulatory', name: '専用通行帯', image: { src: busOnlyLane, alt: '青い正方形に、バスの記号と「専用」の文字、下向きの矢印があり、両側に白い実線がある標識' }, meaning: '標示板に示された車(この図では路線バスなど)の専用の通行帯です。普通自動車は、右左折や工事などでやむを得ない場合を除き、通行できません。', tip: '「専用」の文字があり、両側の線が実線です。', source: '教則 付表3(1)33' },
  busPriorityLane: { category: 'regulatory', name: '路線バス等優先通行帯', image: { src: busPriorityLane, alt: '青い正方形に、バスの記号と「優先」の文字、下向きの矢印があり、両側に白い破線がある標識' }, meaning: '路線バスなどの優先通行帯です。普通自動車も通行できますが、路線バスなどが近づいてきたら、速やかに出なければなりません。', tip: '「優先」の文字があり、両側の線が破線です。', source: '教則 付表3(1)34' },
  parkingOk: { category: 'instruction', name: '駐車可', image: { src: parkingOk, alt: '青い正方形に、白い文字で「P」と書かれた標識' }, meaning: '車の駐車ができることを示します。', source: '教則 付表3(1)53' },
  stoppingOk: { category: 'instruction', name: '停車可', image: { src: stoppingOk, alt: '青い正方形に、白い文字で「停」と書かれた標識' }, meaning: '車の停車ができることを示します。', tip: '駐車ができるのは「P」の標識です。', source: '教則 付表3(1)54' },
  priorityRoad: { category: 'instruction', name: '優先道路', image: { src: priorityRoad, alt: '青い正方形に、上向きの太い白い矢印と、それに交差する横の帯がある標識' }, meaning: 'この標識のある道路が、優先道路であることを示します。', tip: '交差する相手の道路ではなく、自分の通行している道路が優先です。', source: '教則 付表3(1)55' },
  crosswalk: { category: 'instruction', name: '横断歩道', image: { src: crosswalk, alt: '青い三角形に近い形に、しま模様の上を歩く人の白い記号がある標識' }, meaning: '横断歩道であることを示します。横断しようとする歩行者がいるときは、一時停止して道を譲ります。', tip: '警戒標識の「学校、幼稚園、保育所などあり」は、黄色いひし形です。', source: '教則 付表3(1)57' },
  crossroads: { category: 'warning', name: '十形道路交差点あり', image: { src: crossroads, alt: '黄色いひし形に、黒い十字の記号がある標識' }, meaning: 'この先に十字形の交差点があります。', source: '教則 付表3(1)171' },
  signalAhead: { category: 'warning', name: '信号機あり', image: { src: signalAhead, alt: '黄色いひし形に、青・黄・赤の丸が並んだ黒い横長の記号がある標識' }, meaning: 'この先に信号機があります。', source: '教則 付表3(1)183' },
  railroad: { category: 'warning', name: '踏切あり', image: { src: railroad, alt: '黄色いひし形に、蒸気機関車の黒い記号がある標識' }, meaning: 'この先に踏切があります。', tip: '電車の絵のものもあり、意味は同じです。', source: '教則 付表3(1)181' },
  school: { category: 'warning', name: '学校、幼稚園、保育所などあり', image: { src: school, alt: '黄色いひし形に、歩いている2人の子供の黒い記号がある標識' }, meaning: 'この先に学校、幼稚園、保育所などがあります。子供の飛び出しに注意します。', tip: '青い三角形に近い形なら「横断歩道」です。', source: '教則 付表3(1)182' },
  merge: { category: 'warning', name: '合流交通あり', image: { src: merge, alt: '黄色いひし形に、縦の太い線へ左下から線が合わさる黒い記号がある標識' }, meaning: 'この先に、合流してくる交通があります。', source: '教則 付表3(1)187' },
  roadNarrows: { category: 'warning', name: '幅員減少', image: { src: roadNarrows, alt: '黄色いひし形に、上へ行くほど間隔が狭くなる2本の黒い線がある標識' }, meaning: 'この先で道路の幅が狭くなります。', source: '教則 付表3(1)189' },
  twoWay: { category: 'warning', name: '二方向交通', image: { src: twoWay, alt: '黄色いひし形に、上向きと下向きの黒い矢印が並んでいる標識' }, meaning: 'この先は対面通行になります。対向車に注意します。', tip: '一方通行の標識は、青い四角形に矢印が1本です。', source: '教則 付表3(1)190' },
  uphill: { category: 'warning', name: '上り急こう配あり', image: { src: uphill, alt: '黄色いひし形に、右へ行くほど高くなる黒い三角形と、「10%」の文字がある標識' }, meaning: 'この先に、こう配の急な上り坂があります。', tip: '三角形が右へ行くほど高くなります。', source: '教則 付表3(1)191' },
  downhill: { category: 'warning', name: '下り急こう配あり', image: { src: downhill, alt: '黄色いひし形に、右へ行くほど低くなる黒い三角形と、「10%」の文字がある標識' }, meaning: 'この先に、こう配の急な下り坂があります。徐行が必要で、追越しは禁止です。', tip: '三角形が右へ行くほど低くなります。', source: '教則 付表3(1)192' },
  slippery: { category: 'warning', name: '滑りやすい', image: { src: slippery, alt: '黄色いひし形に、傾いた車と、曲がりくねった2本のタイヤの跡がある標識' }, meaning: 'この先の道路は滑りやすくなっています。', source: '教則 付表3(1)184' },
  fallingRocks: { category: 'warning', name: '落石のおそれあり', image: { src: fallingRocks, alt: '黄色いひし形に、がけと、そこから落ちる石の黒い記号がある標識' }, meaning: 'この先に落石のおそれがあります。路上に落ちている石にも注意します。', source: '教則 付表3(1)185' },
  otherDanger: { category: 'warning', name: 'その他の危険', image: { src: otherDanger, alt: '黄色いひし形に、黒い「!」の記号がある標識' }, meaning: 'ほかの警戒標識では表せない危険があります。', source: '教則 付表3(1)196' },
  markingYellowCenter: { category: 'marking', name: '追越しのための右側部分はみ出し通行禁止(中央線)', image: { src: markingYellowCenter, alt: '中央に黄色い実線が引かれた道路の図' }, meaning: '追越しのために、道路の右側部分にはみ出して通行することを禁止しています。', tip: '中央線が黄色です。', source: '教則 付表3(2)2' },
  markingNoLaneChange: { category: 'marking', name: '進路変更禁止', image: { src: markingNoLaneChange, alt: '同じ方向に進む2つの車線の間に、黄色い実線が引かれた道路の図' }, meaning: '黄色い線を越えて、隣の車両通行帯へ進路を変えることを禁止しています。', tip: '同じ方向に進む車線の間の線が黄色です。中央線が黄色なら、はみ出し通行禁止です。', source: '教則 付表3(2)3' },
  markingDiamond: { category: 'marking', name: '横断歩道又は自転車横断帯あり', image: { src: markingDiamond, alt: '車線の中央に、白いひし形の標示が前後に2つ並んでいる道路の図' }, meaning: '前方に横断歩道や自転車横断帯があることを予告しています。', source: '教則 付表3(2)38' },
  markingPriorityAhead: { category: 'marking', name: '前方優先道路', image: { src: markingPriorityAhead, alt: '交差点の手前の車線に、白い逆三角形の標示が前後に2つ並んでいる図' }, meaning: '交差する前方の道路が優先道路であることを示します。徐行し、交差する道路の車の進行を妨げてはいけません。', tip: 'ひし形なら「横断歩道又は自転車横断帯あり」です。', source: '教則 付表3(2)39' },
  markingCurbSolid: { category: 'marking', name: '駐停車禁止(路端の標示)', image: { src: markingCurbSolid, alt: '歩道の縁に、黄色い実線が引かれた道路の図' }, meaning: '車の駐車と停車の両方を禁止しています。', tip: '黄色の実線です。破線なら「駐車禁止」です。', source: '教則 付表3(2)4' },
  markingCurbDashed: { category: 'marking', name: '駐車禁止(路端の標示)', image: { src: markingCurbDashed, alt: '歩道の縁に、黄色い破線が引かれた道路の図' }, meaning: '車の駐車を禁止しています。停車は禁止していません。', tip: '黄色の破線です。実線なら「駐停車禁止」です。', source: '教則 付表3(2)5' },
  markingNoStoppingZone: { category: 'marking', name: '停止禁止部分', image: { src: markingNoStoppingZone, alt: '道路に、白い線の枠と、枠の内側に沿った斜めの線が描かれている図' }, meaning: '前方の混雑などで、この中で停止してしまうおそれがあるときは、入ってはいけません。', source: '教則 付表3(2)8' },
  markingKeepOut: { category: 'marking', name: '立入り禁止部分', image: { src: markingKeepOut, alt: '道路に、黄色い線で囲まれ、中に白い斜線がある細長い標示が描かれた図' }, meaning: '車が通行してはならない部分です。', tip: '囲む線が黄色です。白い線で囲まれたものは「停止禁止部分」です。', source: '教則 付表3(2)7' },
  markingStripSingle: { category: 'marking', name: '路側帯', image: { src: markingStripSingle, alt: '道路の左側に、白い実線が1本引かれた図' }, meaning: '路側帯であることを示します。幅が広いときは、0.75メートル以上の余地を空けて、中に入って駐停車できます。', tip: '白い実線が1本です。', source: '教則 付表3(2)9' },
  markingRoadsideStrip: { category: 'marking', name: '駐停車禁止路側帯', image: { src: markingRoadsideStrip, alt: '道路の左側に、路端側が白の破線、車道側が白の実線になっている2本の線が引かれた図' }, meaning: '路側帯の中に入って、駐車や停車をしてはいけません。', tip: '白い実線と破線の組み合わせです。実線2本なら「歩行者用路側帯」です。', source: '教則 付表3(2)10' },
  markingStripDouble: { category: 'marking', name: '歩行者用路側帯', image: { src: markingStripDouble, alt: '道路の左側に、白い実線が2本並んで引かれた図' }, meaning: '車の駐停車のほか、特例特定小型原動機付自転車と、自転車などの軽車両の通行も禁止しています。', tip: '白い実線が2本です。実線と破線なら「駐停車禁止路側帯」です。', source: '教則 付表3(2)11' },
  policeArmsOut: { category: 'police', name: '腕を横に水平に上げる手信号', image: { src: policeArmsOut, alt: '警察官が正面を向き、両腕を横に水平に上げている図' }, meaning: '警察官の正面や背面に向かう交通は赤色の灯火と同じ、身体の正面に平行する交通は青色の灯火と同じ意味です。', tip: '警察官と向かい合っているときは「赤」と覚えます。', source: '教則 付表1(3)' },
  policeFromSide: { category: 'police', name: '腕を横に水平に上げる手信号(横から見たとき)', image: { src: policeFromSide, alt: '交差点を真上から見た図。中央の警察官が両腕を横に水平に上げていて、腕の伸びている方向から赤い車が近づいている' }, meaning: '腕の伸びている方向(身体の正面に平行する方向)に進む車には、青色の灯火と同じ意味です。', tip: '警察官を横から見る向きなら「青」、正面や背中を見る向きなら「赤」です。', source: '教則 付表1(3)' },
  policeArmUp: { category: 'police', name: '腕を垂直に上げる手信号', image: { src: policeArmUp, alt: '警察官が正面を向き、片方の腕を真上に上げている図' }, meaning: '身体の正面に平行する交通は黄色の灯火と同じ、これと交差する交通は赤色の灯火と同じ意味です。', tip: '水平から垂直に変わると、青だった方向が黄になります。', source: '教則 付表1(3)' },
  leftTurnOk: { category: 'board', name: '左折可', image: { src: leftTurnOk, alt: '白い横長の板に、青い枠と左向きの青い矢印がある標示板' }, meaning: '前方の信号が赤や黄でも、歩行者など周りの交通に注意しながら左折できます。', tip: '白地に青い矢印です。青地に白い矢印なら「一方通行」です。', source: '教則 付表2(2)' },
  markBeginner: { category: 'mark', name: '初心者マーク', image: { src: markBeginner, alt: '左半分が黄色、右半分が緑色の、若葉の形のマーク' }, meaning: '準中型免許や普通免許を受けて1年を経過していない初心運転者が、普通自動車などを運転するときに付けます。', source: '教則 付表5(3)' },
  markElderly: { category: 'mark', name: '高齢者マーク', image: { src: markElderly, alt: '黄緑、緑、黄、オレンジの4枚の葉が組み合わさった形のマーク' }, meaning: '70歳以上の高齢運転者が、普通自動車を運転するときに付けるようにします。', source: '教則 付表5(4)' },
  markDisabled: { category: 'mark', name: '身体障害者マーク', image: { src: markDisabled, alt: '青い円形に、白い四つ葉のクローバーがあるマーク' }, meaning: '肢体不自由であることを理由に免許に条件を付されている運転者が、普通自動車を運転するときに付けるようにします。', source: '教則 付表5(6)' },
  markHearing: { category: 'mark', name: '聴覚障害者マーク', image: { src: markHearing, alt: '緑の円形に、黄色いちょうの形があるマーク' }, meaning: '聴覚障害のあることを理由に免許に条件を付されている運転者が、準中型自動車や普通自動車を運転するときに付けます。警音器の音が聞こえないことがあるので、配慮が必要です。', source: '教則 付表5(5)' },
} satisfies Record<string, Sign>;

export const signList: Sign[] = Object.values(signCatalog);
