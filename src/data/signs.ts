import { signCatalog } from './signCatalog';
import type { Question } from './types';

/** 仮免ページだけに出す問題 */
const karimenOnly: Question[] = [
  { id: 's01', answer: true, image: signCatalog.stop.image, text: 'この標識のある交差点では、停止線の直前(停止線がないときは交差点の直前)で一時停止し、交差する道路を通行する車の進行を妨げてはならない。', explanation: '「一時停止」の標識です。車が来ていないように見えても、必ず一時停止します。', source: '教則 第5章第7節3(3)、付表3(1)40' },
  { id: 's04', answer: true, image: signCatalog.noEntry.image, text: 'この標識があるとき、車は標識の設置されている方向から道路に進入してはならない。', explanation: '「車両進入禁止」の標識です。一方通行の道路の出口などに設置され、反対方向からの進入を禁止しています。', source: '教則 付表3(1)3' },
  { id: 's05', answer: false, image: signCatalog.roadClosed.image, text: 'この標識のある道路は、車は通行できないが、歩行者は通行することができる。', explanation: '「通行止め」の標識です。車だけでなく、歩行者や路面電車も通行できません。', source: '教則 付表3(1)1' },
  { id: 's06', answer: true, image: signCatalog.vehiclesClosed.image, text: 'この標識は、車の通行を禁止しているが、歩行者の通行を禁止するものではない。', explanation: '「車両通行止め」の標識です。歩行者も通行できない「通行止め」と区別して覚えます。', source: '教則 付表3(1)2' },
  { id: 's07', answer: false, image: signCatalog.maxSpeed50.image, text: 'この標識のある道路では、普通自動車は時速50キロメートル以上の速度で走らなければならない。', explanation: '「最高速度」の標識です。時速50キロメートルを超えて運転してはいけないことを示します。', source: '教則 第5章第4節1(1)、付表3(1)25' },
  { id: 's09', answer: false, image: signCatalog.oneWay.image, text: 'この標識は、矢印の示す方向に車が通行することを禁止している。', explanation: '「一方通行」の標識です。禁止されているのは、矢印の示す方向とは反対の方向への通行です。', source: '教則 付表3(1)31' },
  { id: 's10', answer: true, image: signCatalog.crossroads.image, text: 'この標識は、この先に十字形の交差点があることを知らせる警戒標識である。', explanation: '「十形道路交差点あり」の標識です。黄色いひし形の標識は、危険や注意すべき状況を前もって知らせる警戒標識です。', source: '教則 第1章第2節2(4)、付表3(1)171' },
  { id: 's11', answer: false, image: signCatalog.slow.image, text: 'この標識のある場所では、必ず一時停止しなければならない。', explanation: '「徐行」の標識です。すぐ停止できるような速度で進むことを示します。一時停止の標識は、赤地に白い文字です。', source: '教則 第5章第4節4(1)、付表3(1)38' },
  { id: 's12', answer: true, image: signCatalog.straightOrLeft.image, text: 'この標識のある交差点では、車は右折してはならない。', explanation: '「指定方向外進行禁止」の標識です。矢印の方向(直進と左折)以外へは進めません。', source: '教則 第5章第7節2(7)、付表3(1)12' },
  { id: 's13', answer: false, image: signCatalog.noUTurn.image, text: 'この標識は、車の右折を禁止している。', explanation: '「転回禁止」の標識です。禁止されているのは転回(Uターン)で、右折ではありません。', source: '教則 第5章第5節3(2)、付表3(1)14' },
  { id: 's14', answer: true, image: signCatalog.noCrossingCenter.image, text: 'この標識のある道路では、追越しのために道路の右側部分にはみ出して通行してはならない。', explanation: '「追越しのための右側部分はみ出し通行禁止」の標識です。下に「追越し禁止」の補助標識があるときは、はみ出さない追越しも禁止されます。', source: '教則 第5章第6節1(4)、付表3(1)15、16' },
  { id: 's15', answer: true, image: signCatalog.signalAhead.image, text: 'この標識は、この先に信号機があることを知らせている。', explanation: '「信号機あり」の警戒標識です。見通しの悪い場所などでは、信号に備えて速度を調節します。', source: '教則 付表3(1)183' },
  { id: 's16', answer: false, image: signCatalog.priorityRoad.image, text: 'この標識は、前方で交差する道路のほうが優先道路であることを示している。', explanation: '「優先道路」の標識です。この標識のある道路自体が優先道路であることを示します。', source: '教則 付表3(1)55' },
  { id: 's17', answer: true, image: signCatalog.markingDiamond.image, text: 'この標示は、前方に横断歩道や自転車横断帯があることを予告している。', explanation: '「横断歩道又は自転車横断帯あり」の標示です。横断する人がいないか注意し、停止できる速度で近づきます。', source: '教則 付表3(2)38' },
  { id: 's18', answer: false, image: signCatalog.markingNoStoppingZone.image, text: 'この標示は、車が通行してはならない部分を示している。', explanation: '「停止禁止部分」の標示です。通行はできますが、前方の混雑などで中に停止するおそれがあるときは、青信号でも入ってはいけません。通行してはならないのは、黄色の線で囲まれた「立入り禁止部分」です。', source: '教則 第5章第7節2(9)、付表3(2)8' },
  { id: 's19', answer: false, image: signCatalog.policeArmsOut.image, text: '交差点で警察官がこの手信号をしているとき、警察官と向かい合う方向の車は、青色の灯火の信号と同じ意味なので進むことができる。', explanation: '警察官の正面と背面に対する交通は、赤色の灯火の信号と同じ意味です。身体の正面に平行する方向の交通は、青色と同じ意味です。', source: '教則 付表1(3)' },
  { id: 's34', answer: false, image: signCatalog.markingYellowCenter.image, text: 'この道路では、見通しがよければ、追越しのために黄色の中央線から右側部分にはみ出してもよい。', explanation: '「追越しのための右側部分はみ出し通行禁止」の標示です。見通しがよくても、追越しのためにはみ出してはいけません。', source: '教則 第5章第6節1(4)、付表3(2)2' },
  { id: 's35', answer: true, image: signCatalog.markingNoLaneChange.image, text: 'この道路では、緊急自動車に進路を譲る場合や道路工事などでやむを得ない場合を除き、黄色の線を越えて隣の車両通行帯へ進路を変えてはならない。', explanation: '「進路変更禁止」の標示です。左右どちらの車両通行帯からも、黄色の線を越えて進路を変えられません。', source: '道路交通法 第26条の2第3項、教則 付表3(2)3' },
  { id: 's36', answer: true, image: signCatalog.markingKeepOut.image, text: '道路にこの標示があるとき、車はこの部分に入って通行してはならない。', explanation: '「立入り禁止部分」の標示です。黄色の線で囲まれた中に、白い斜線があります。', source: '教則 第5章第2節7(3)、付表3(2)7' },
  { id: 's37', answer: false, image: signCatalog.markingPriorityAhead.image, text: 'この標示は、標示のある道路のほうが、前方で交差する道路より優先することを示している。', explanation: '「前方優先道路」の標示です。優先するのは前方で交差する道路です。徐行し、その道路の車の進行を妨げてはいけません。', source: '教則 第5章第7節3(1)、付表3(2)39' },
  { id: 's38', answer: true, image: signCatalog.noOvertaking.image, text: 'この標識のある道路では、道路の右側部分にはみ出さなくても、自動車を追い越してはならない。', explanation: '「追越し禁止」の標識です。下の補助標識がないものは、右側部分にはみ出す追越しだけを禁止しています。', source: '教則 第5章第6節1(3)ア、付表3(1)16' },
  { id: 's39', answer: false, image: signCatalog.noCrossing.image, text: 'この標識のある道路では、道路外の施設に入るために左折を伴う横断をすることも禁止されている。', explanation: '「車両横断禁止」の標識です。道路外の施設などに出入りするための、左折を伴う横断は除かれます。', source: '教則 付表3(1)13' },
  { id: 's40', answer: false, image: signCatalog.busOnlyLane.image, text: '普通自動車は、路線バスが近づいてこなければ、この標識で指定された車両通行帯を通行し続けてよい。', explanation: '「専用通行帯」の標識です。普通自動車は、右左折をする場合や工事などでやむを得ない場合を除き、通行できません。', source: '教則 第5章第2節6(2)、付表3(1)33' },
  { id: 's41', answer: true, image: signCatalog.busPriorityLane.image, text: 'この標識で指定された車両通行帯を通行している普通自動車は、右左折をする場合や工事などでやむを得ない場合を除き、路線バスなどが近づいてきたときは、速やかにそこから出なければならない。', explanation: '「路線バス等優先通行帯」の標識です。普通自動車も通行できますが、路線バスなどが優先します。', source: '教則 第5章第2節6(3)、付表3(1)34' },
  { id: 's42', answer: true, image: signCatalog.crosswalk.image, text: 'この標識は、横断歩道があることを示している。', explanation: '「横断歩道」の標識です。横断しようとする歩行者がいるときは、一時停止して道を譲ります。', source: '教則 第5章第3節2(2)、付表3(1)57' },
  { id: 's43', answer: false, image: signCatalog.pedestriansOnly.image, text: 'この標識は、この先に学校や幼稚園などがあることを知らせている。', explanation: '「歩行者等専用」の標識です。車は、歩行者がいなくても、特に通行を認められたものしか通行できません。学校などがあることを知らせる標識は、黄色いひし形です。', source: '教則 第5章第2節7(1)、第3節6(1)、付表3(1)30' },
  { id: 's44', answer: false, image: signCatalog.railroad.image, text: 'この標識は、この先に鉄道の駅があることを知らせている。', explanation: '「踏切あり」の警戒標識です。踏切の直前では一時停止し、安全を確かめます。', source: '教則 第6章第1節1(1)、付表3(1)181' },
  { id: 's45', answer: true, image: signCatalog.school.image, text: 'この標識のある場所の付近では、子供が突然飛び出してくることがあるので、特に注意して運転する。', explanation: '「学校、幼稚園、保育所などあり」の警戒標識です。', source: '教則 第5章第3節4(3)、付表3(1)182' },
  { id: 's46', answer: false, image: signCatalog.policeArmUp.image, text: '警察官がこの手信号をしているとき、警察官の身体の正面に平行する方向の交通は、青色の灯火の信号と同じ意味である。', explanation: '腕を垂直に上げているときは、身体の正面に平行する交通は黄色、これと交差する交通は赤色の灯火と同じ意味です。', source: '教則 付表1(3)' },
  { id: 's47', answer: true, image: signCatalog.policeFromSide.image, text: '警察官がこのように両腕を水平に上げているとき、図の赤い車は、青色の灯火の信号と同じ意味なので進むことができる。', explanation: '警察官の身体の正面に平行する方向(腕の伸びている方向)の交通は、青色の灯火と同じ意味です。', source: '教則 付表1(3)' },
  { id: 's48', answer: true, image: signCatalog.leftTurnOk.image, text: '信号機にこの標示板があるときは、前方の信号が赤でも、歩行者など周りの交通に注意しながら左折することができる。', explanation: '「左折可」の標示板です。信号に従って横断している歩行者や自転車などの通行を妨げてはいけません。', source: '教則 第1章第2節1(4)、付表2(2)' },
];

/** 本免ページだけに出す問題 */
const honmenOnly: Question[] = [
  { id: 's08', answer: true, image: signCatalog.minSpeed30.image, text: 'この標識のある道路では、危険を防止するためやむを得ない場合などを除き、自動車は時速30キロメートルに達しない速度で運転してはならない。', explanation: '「最低速度」の標識です。数字の下に線があるのが、「最高速度」との違いです。', source: '道路交通法 第23条、教則 付表3(1)26' },
  { id: 's23', answer: false, image: signCatalog.height33.image, text: '荷物を積んだ高さが3.3メートルを超えていても、車体だけの高さが3.3メートル以下であれば、この標識のある道路を通行できる。', explanation: '「高さ制限」の標識です。積んだ荷物の高さを含めて、3.3メートルを超える車は通行できません。', source: '教則 付表3(1)23' },
  { id: 's24', answer: true, image: signCatalog.roadNarrows.image, text: 'この標識は、この先で道路の幅が狭くなることを知らせている。', explanation: '「幅員減少」の警戒標識です。対向車との行き違いなどに注意します。', source: '教則 付表3(1)189' },
  { id: 's25', answer: false, image: signCatalog.twoWay.image, text: 'この標識は、この先の道路が一方通行であることを知らせている。', explanation: '「二方向交通」の警戒標識です。この先は対面通行になるので、対向車に注意します。', source: '教則 付表3(1)190' },
  { id: 's26', answer: true, image: signCatalog.merge.image, text: 'この標識は、この先に合流してくる交通があることを知らせている。', explanation: '「合流交通あり」の警戒標識です。合流してくる車の動きに注意します。', source: '教則 付表3(1)187' },
  { id: 's27', answer: true, image: signCatalog.downhill.image, text: 'この標識は、この先にこう配の急な下り坂があることを知らせている。', explanation: '「下り急こう配あり」の警戒標識です。こう配の急な下り坂では徐行し、追越しをしてはいけません。', source: '教則 第5章第4節4(4)、付表3(1)192' },
  { id: 's28', answer: false, image: signCatalog.uphill.image, text: 'この標識は、この先の道路が急な下り坂になることを知らせている。', explanation: '「上り急こう配あり」の警戒標識です。中の矢印は、進む方向に上がっていくことを表しています。', source: '教則 付表3(1)191' },
  { id: 's29', answer: false, image: signCatalog.otherDanger.image, text: 'この標識は、この先が行き止まりであることを知らせている。', explanation: '「その他の危険」の警戒標識です。ほかの警戒標識では表せない危険があることを知らせています。', source: '教則 第1章第2節2(4)、付表3(1)196' },
  { id: 's30', answer: true, image: signCatalog.slippery.image, text: 'この標識は、この先の道路が滑りやすいことを知らせている。', explanation: '「滑りやすい」の警戒標識です。速度を落とし、急ブレーキや急ハンドルを避けます。', source: '教則 付表3(1)184' },
  { id: 's31', answer: true, image: signCatalog.motorway.image, text: 'この標識のある道路は、一般原動機付自転車では通行できない。', explanation: '「自動車専用」の標識です。高速自動車国道や自動車専用道路であることを示し、一般原動機付自転車は通行できません。', source: '教則 第7章、付表3(1)27' },
  { id: 's33', answer: true, image: signCatalog.fallingRocks.image, text: 'この標識は、この先に落石のおそれがあることを知らせている。', explanation: '「落石のおそれあり」の警戒標識です。落ちてくる石だけでなく、路上に落ちている石にも注意します。', source: '教則 付表3(1)185' },
  { id: 's51', answer: true, image: signCatalog.markingStripSingle.image, text: '駐停車が禁止されていない場所にあるこの路側帯は、幅が広ければ、0.75メートル以上の余地を空けて中に入り、駐停車することができる。', explanation: '白い実線1本の「路側帯」です。歩行者などが通れるように、0.75メートル以上の余地を空けます。', source: '教則 第5章第8節3(3)、付表3(2)9' },
];

/**
 * 仮免と本免の両方に出す問題(駐停車の標識・標示と、運転者のマーク)。
 * 駐停車の規則は仮免の出題範囲外だが、標識・標示の意味は範囲に含まれる
 */
const shared: Question[] = [
  { id: 's02', answer: false, image: signCatalog.noParking.image, text: 'この標識のある場所では、駐車も停車もしてはならない。', explanation: '「駐車禁止」の標識です。禁止されているのは駐車だけで、停車は禁止されていません。斜線が2本のものが「駐停車禁止」です。', source: '教則 付表3(1)18' },
  { id: 's03', answer: false, image: signCatalog.noStopping.image, text: 'この標識のある場所でも、人を降ろすための短時間の停車であれば、してもよい。', explanation: '「駐停車禁止」の標識です。危険防止のための一時停止などを除き、短時間の停車もできません。', source: '教則 第5章第8節2(2)ア、付表3(1)17' },
  { id: 's21', answer: true, image: signCatalog.parkingOk.image, text: '駐車が禁止されている場所でも、この標識によって認められている場合は、駐車することができる。', explanation: '「駐車可」の標識です。標識で特に認められている場所では、駐車ができます。', source: '教則 第5章第8節2(5)、付表3(1)53' },
  { id: 's22', answer: false, image: signCatalog.stoppingOk.image, text: 'この標識は、車が駐車できることを示している。', explanation: '「停車可」の標識です。示しているのは停車ができることで、駐車ができる標識は「P」です。', source: '教則 付表3(1)54' },
  { id: 's32', answer: false, image: signCatalog.markingRoadsideStrip.image, text: '路側帯にこの標示があるとき、路側帯の幅が広ければ、中に入って駐車してもよい。', explanation: '「駐停車禁止路側帯」の標示です。白の実線と破線の路側帯では、幅が広くても中に入って駐停車できません。', source: '教則 第5章第8節3(3)、付表3(2)10' },
  { id: 's49', answer: true, image: signCatalog.markingCurbSolid.image, text: 'この標示のある場所では、人を乗り降りさせるための停車もしてはならない。', explanation: '黄色の実線は「駐停車禁止」の標示です。駐車も停車もできません。', source: '教則 第5章第8節2(2)ア、付表3(2)4' },
  { id: 's50', answer: false, image: signCatalog.markingCurbDashed.image, text: 'この標示のある場所では、駐車も停車もしてはならない。', explanation: '黄色の破線は「駐車禁止」の標示です。停車は禁止されていません。', source: '教則 第5章第8節2(3)ア、付表3(2)5' },
  { id: 's52', answer: false, image: signCatalog.markingStripDouble.image, text: 'この標示のある路側帯は、自転車などの軽車両であれば通行することができる。', explanation: '「歩行者用路側帯」の標示です。車の駐停車だけでなく、軽車両の通行も禁止されています。', source: '教則 付表3(2)11' },
  { id: 's53', answer: true, image: signCatalog.markBeginner.image, text: '初心運転者がこのマークを付けて運転している普通自動車に対しては、危険を避けるためやむを得ない場合を除き、幅寄せや無理な割込みをしてはならない。', explanation: '「初心者マーク」です。高齢者マークや身体障害者マーク、聴覚障害者マークを付けた車などに対しても同じです。', source: '教則 第5章第3節8(1)、付表5(3)' },
  { id: 's54', answer: false, image: signCatalog.markElderly.image, text: 'このマークは、聴覚障害のある運転者が運転していることを示している。', explanation: '「高齢者マーク」です。70歳以上の高齢運転者が普通自動車を運転するときに付けます。聴覚障害者マークは、緑の円形に黄色いちょうの形です。', source: '教則 第4章第1節1(2)、付表5(4)' },
  { id: 's55', answer: true, image: signCatalog.markDisabled.image, text: 'このマークは、肢体不自由であることを理由に免許に条件を付されている運転者が、普通自動車を運転するときに付けるものである。', explanation: '「身体障害者マーク」です。車の前と後ろの定められた位置に付けます。', source: '教則 第4章第1節1(3)、付表5(6)' },
  { id: 's56', answer: false, image: signCatalog.markHearing.image, text: 'このマークは、肢体不自由であることを理由に免許に条件を付されている運転者が運転していることを示している。', explanation: '「聴覚障害者マーク」です。運転者に警音器の音が聞こえないことがあるので、安全に通行できるように配慮します。身体障害者マークは、青い円形に白い四つ葉のクローバーです。', source: '教則 第4章第1節1(1)、第5章第3節8(2)、付表5(5)' },
];

export const karimenSigns: Question[] = [...karimenOnly, ...shared];
export const honmenSigns: Question[] = [...honmenOnly, ...shared];
/** 重複を除いた全部 */
export const allSigns: Question[] = [...karimenOnly, ...honmenOnly, ...shared];
