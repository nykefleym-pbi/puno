// Every caption in Japanese, in the order of words-en.js. Checked by no native speaker yet.
import { clock, day, fullDay, money, peso } from '../format.js'
import { droppedOf, ilan, isaOf, laki, reachedOf, shakeOf } from '../sabi.js'

export const APP = {
  name: 'Punô 貯金チャレンジ',
  title: ['わたしのデジタル', 'アルカンシャ'],
  pitch: ['貯金がもっとラクになった！', 'アルカンシャはフィリピンの貯金箱。これは手のひらサイズです！'],
  start: '貯金をはじめる',
  restore: '前に貯めた記録を復元する',
  again: 'また貯めてみる？',
  againOld: '前のものを続ける', againNew: '今回は新しいアルカンシャ',
  moved: 'Punôは引っ越しました。', movedText: (url) => `新しい場所は ${url} です。電波があれば、貯金の記録も一緒に移ります。`, movedAct: '新しいPunôを開く',
  heroAlt: '空き缶の貯金箱に硬貨を入れる女性',
  lolaAlt: 'いっぱいになったアルカンシャを抱きしめるおばあさん',
}
export const TABS = [['home', '貯金箱', 'alkansya'], ['tansan', '王冠', 'tansan'], ['history', '記録', 'listahan'], ['settings', '設定', 'ayos']]

export const LIPAT = {
  title: 'あなたのアルカンシャ', now: '表示中', add: 'アルカンシャを追加', full: 'すでに3つ進行中です。追加する前に、どれかを終えるか休止してください。',
  old: '前のものを続ける？',
}

export const UNLIMITED = {
  title: 'Punô Unlimited', what: 'アルカンシャがいくつでも', once: '支払いは1回だけ。フィリピンペソで請求されます。',
  soon: '近日公開', isa: '支払いは1回だけ', more: '詳しく見る',
  full: '無料の3つのアルカンシャはすべて使用中です。',
  why: [
    ['alkansya', 'いくつでも同時に', '夢ごとにひとつずつ。最初の3つはこれからも無料です。'],
    ['salo', 'Salò: Pinoy Paluwagan', '知り合いどうしで順番に受け取る、頼母子講のような貯金です。このPunôの中で使えます。まだ制作中です。公開後にUnlimitedが必要なのは主催者だけで、追加料金はありません。招待された人は無料で参加できます。'],
    ['pahinga', '月額料金なし', '今お支払いいただくだけ。あとからの請求はありません。'],
    ['listahan', '貯金はそのまま', '入れた記録も合計も、すべて残ります。'],
  ],
  buy: (a) => `${peso(a)}を支払う`, opening: '支払いページを開いています…', again: '支払いを続ける',
  how: 'PayMongoのページで、GCash、Maya、QR Ph、カードから選べます。Punôがカードや電子ウォレットの情報を見ることはありません。これはアプリの代金で、貯金には入りません。',
  have: '復元コードを持っています',
  waiting: 'お支払いを待っています', waitingText: '確認でき次第、すぐに使えます。閉じて貯金を続けても大丈夫です。', unpaid: 'まだ支払っていません',
  elsewhere: 'その支払いはここにはありません', elsewhereText: 'お支払い済みの場合は、支払いボタンを押したPunôに戻ってください。そちらで使えるようになります。',
  failed: '支払いができませんでした', failedText: 'もう一度試すか、別の方法でお支払いください。',
  cancelled: '支払いは完了していません', cancelledText: '大丈夫です。準備ができたら、いつでもどうぞ。', cancel: '支払いをやめる',
  refunded: '返金されました', refundedText: '何も削除されていません。アルカンシャはすべて続けられます。新しく追加するときは、また同時に3つまでになります。',
  lost: 'Unlimitedを復元しましょう', lostText: 'このスマホを確認できなくなりました。復元コードを入力すると、また使えます。',
  stale: 'しばらくオフラインです', staleText: 'Unlimitedを確認するため、少しだけネットにつないでください。アルカンシャはそのまま使えます。', retry: 'もう一度試す',
  done: 'Unlimitedになりました！', doneText: 'ありがとうございます！アルカンシャをいくつでも追加できます。', add: 'アルカンシャを追加',
  doneToast: 'Punô Unlimitedが使えます！',
  row: (a) => `${peso(a)}、支払いは1回だけ`, rowOwned: '利用中です。ありがとうございます！',
  problem: { slow: '回数が多すぎます。1時間ほど休んでください。', other: 'サーバーにつながりません。電波を確認して、もう一度お試しください。' },
}
export const CODE = {
  title: '復元コード', make: '復元コードを作る', makeAgain: '新しい復元コードを作る',
  why: 'スマホを替えたときやアプリが消えたとき、これが唯一の鍵です。Punôにはメールもパスワードもありません。',
  row: '新しいスマホのために', rowNone: 'まだありません。今すぐ作りましょう。',
  replace: '新しく作ると、古いコードは使えなくなります。', act: 'コードを作る', making: '作成中…',
  once: '表示されるのは一度だけです。自分だけが見られる場所に保管してください。このコードを持つ人が、あなたのUnlimitedを使えます。',
  copy: 'コピー', copied: 'コピーしました！', save: 'ファイルに保存', kept: '保管しました',
  fileText: (code) => `Punô Unlimited 復元コード\n\n${code}\n\n新しいスマホで：Punôを開き、${SETTINGS.title}、${UNLIMITED.have}。\n誰にも教えないでください。\n`,
  enter: '復元コードを入力', label: 'あなたの復元コード', hint: 'PUNOで始まります。小文字でも、ハイフンなしでも大丈夫です。', restore: 'Unlimitedを復元', restoring: '確認中…',
  notRecord: '復元されるのはUnlimitedだけです。貯金の記録にはバックアップファイルを使ってください。',
  wrong: 'コードが一致しません。もう一度確認してください。', refunded: 'このコードのUnlimitedは返金済みです。', slow: '間違いが多すぎます。1時間後にもう一度お試しください。',
}

export const PICK = 'アルカンシャを選ぶ'
export const KINDS = {
  same: { title: '空き缶', what: '毎回同じ金額。', open: '缶を開ける！' },
  growing: { title: '竹筒', what: 'だんだん増やす、だんだん減らす、またはバラバラに。', open: '竹を割る！' },
  board: { title: '木箱', get what() { return `数字をひとつ選び、その金額を入れます。${laki(1)}から${laki(100)}まで、同じ数字は一度だけ。` }, open: '箱を開ける！' },
  bill: { title: 'ブタの貯金箱', get what() { return this.whatOf(money().first.bill) }, whatOf: (a) => `${peso(a)}札が手に入るたびにしまいます。ブタは太り、あなたはお金持ちに。`, open: 'ブタを割る！' },
  dates: { title: '昔のカレンダー', what: '毎日の日付に折ったお札を1枚ずつ。ひと月が埋まるまで。', whatOf: (a) => `毎日の日付に折った${peso(a)}札を1枚ずつ。ひと月が埋まるまで。`, open: '全部集める！' },
  bottle: { title: 'ペットボトル', what: 'どの硬貨でも、いつでも。首のところまでいっぱいに。', open: 'ボトルを切る！' },
}

export const SETUP = {
  name: '何のために貯める？', namePlaceholder: '新しいスマホ', noName: 'とりあえず貯金',
  often: 'どのくらいの間隔で？',
  daily: ['毎日', '小銭をこつこつ、毎日。'], weekly: ['毎週', '週に一度。'], biweekly: ['給料日', '給料日にすぐ。なくなる前に。'], monthly: ['毎月', '毎月の支払いと一緒に。'],
  daily365: '365日貯金チャレンジ。',
  payday: '給料日はいつ？', semi: '15日と月末', every2: '2週間ごと',
  amount: '1回に入れる金額', least: 'いちばん小さい金額', leastHint: '毎回この金額ずつ増えていきます。',
  quick: 'かんたん選択', get amountError() { return `${peso(money().least)}から${peso(money().most)}までです。` },
  order: 'どこから始める？', small: '小さい順', big: '大きい順', mix: 'バラバラ',
  ends: (c) => [c.circles[0], c.circles.at(-1)].map((x) => `${isa(c, x.n)}は${peso(x.amount)}。`).join(''),
  mixed: (c) => `くじ引きのように、${peso(c.amount)}から${peso(Math.max(...c.circles.map((x) => x.amount)))}までが順不同で出ます。`,
  bill: 'どのお札をしまう？',
  months: '日付を埋める期間は…', monthsOf: { 1: '1か月', 3: '3か月', 6: '6か月', 12: '1年' }, monthsHint: (n, a) => `${n}日分、1日${peso(a)}。`,
  goal: 'ここまで貯めたい…', goalHint: '目標に届くまで、毎回いくら入れてもOKです。',
  start: 'いつから始める？', startError: '今日以降の日付を選んでください。',
  plan: 'わたしの約束', full: '貯める金額', reason: '目的',
  firstDrop: '最初の日', lastDrop: '最後の日', count: '回数',
  countOf: (n, often) => `${n}回、${often}`, countBoard: '数字100個、遅れなし', countBill: (a) => `${peso(a)}札を100枚`, countBottle: 'どの硬貨でも、いつでも',
  go: 'さあ、始めよう！', sum: 'が貯まる予定',
}
export const HOW_OFTEN = { daily: '毎日', weekly: '毎週', biweekly: '2週間ごと', semi: '15日と月末', monthly: '毎月' }
const UNIT = { daily: (n) => `${n}日目`, weekly: (n) => `${n}週目`, biweekly: (n) => `給料日${n}回目`, semi: (n) => `給料日${n}回目`, monthly: (n) => `${n}か月目` }
const said = (c, n) => ({ board: (x) => `数字${x}`, bill: (x) => `${x}枚目` }[c.kind] ?? UNIT[c.freq])(n)
export const isa = isaOf(said)

export const HOME = {
  region: 'あなたのアルカンシャ', goal: '目標', meter: 'これまでの貯金',
  drop: (a) => `${peso(a)}を入れる`, hide: (a) => `${peso(a)}をしまう`, stick: (a) => `${peso(a)}を貼る`,
  today: '今日', on: (d) => day(d), bill: '手に入ったときに', coins: '硬貨を入れる', coinsLine: 'いくらでも、いつでも',
  finishWith: (a) => `${peso(a)}で終える`,
  allIn: 'すべて入れました', allInLine: '取り出した分があるので、まだいっぱいではありません。足すか、ここで終えましょう。',
  pick: '数字を選ぶ', pickLine: 'その金額を入れてから、ここで数字をタップします。', picked: (list) => `今日入れた分：${list}`, pickedLine: 'もうひとつ入れてもOKです。',
  missed: (n, a) => `入れ忘れ${n}回分：${peso(a)}`, missedLine: '利息もお説教もなし。できるときに入れましょう。', dropOld: (c, x) => `${isa(c, x.n)}、${peso(x.amount)}を入れる`,
  drops: '貯金のようす', count: (done, all) => (all ? `${all}回中${done}回` : done ? `これまで${done}回` : 'まだ入れていません'), each: (a) => `1回${peso(a)}`, get board() { return `${laki(1)}から${laki(100)}` }, bottle: 'どの硬貨でも、いつでも',
  page: (c, a, b, all) => `${said(c, `${a}〜${b}`)}${all ? `／全${all}` : ''}`, loose: (a) => `追加：${peso(a)}`,
  cell: (what, done, due) => `${what}、${done ? '済み' : `まだ${due ? `、${day(due)}` : ''}`}`,
  more: '足す・出す', streak: (n) => `${n}回連続！`, rest: (n, d) => `${n}回連続！次は${day(d)}。`,
}
export const PAANO = {
  title: '使い方は？', open: 'アルカンシャの使い方',
  steps: (c, paged, many) => [
    ['alkansya', '入れる', {
      board: 'その金額を取り分けたら、数字をタップします。',
      dates: 'お金を取り分けたら、黄色いボタンをタップします。お札がその日付に貼られます。日付を直接タップしてもOKです。',
      bottle: '硬貨を数えて黄色いボタンをタップし、それぞれ何枚あるか入れます。ボトルがだんだんいっぱいになります。',
    }[c.kind] ?? 'お金を取り分けたら、黄色いボタンをタップします。数字を直接タップしてもOKです。'],
    paged && (c.kind === 'dates' ? ['buklat', 'めくる', '上に動かすと次の月、下に動かすと戻ります。'] : ['swipe', 'スワイプ', '左右に動かすと、ほかの回が見られます。']),
    ['dagdag', '足す', { dates: '小銭が余ったら追加しましょう。日付の下、底のほうに落ちます。', bottle: 'お札や、使わずにすんだお金はここで追加できます。ボトルの中身も増えます。' }[c.kind] ?? '小銭が余ったら追加しましょう。数字の下、底のほうに落ちます。'],
    ['listahan', 'ほかのアルカンシャ', '上の名前をタップすると、切り替えや追加ができます。' + (many ? 'いくつでも追加できます。' : '3つまでです。')],
    ['magnet', '取り出す', { dates: '取り出すと、まず追加分が減ります。足りなければ新しい回から順に減り、その日付はまた空きになります。', bottle: '取り出すと、ボトルの中身が減ります。' }[c.kind] ?? '取り出すと、まず追加分が減ります。足りなければ新しい回から順に減り、その数字はまた空きになります。'],
  ].filter(Boolean),
}
export const shake = shakeOf(
  [[0, 'ふりふり…まだ音がしません。'], [1e-9, 'チャリン！何か入っています。'], [10, 'チャリンチャリン！音がしてきました。'], [25, 'にぎやかになってきました。きょうだいには内緒です。'],
    [50, '半分！昼食後のまぶたみたいに重いです。'], [75, 'ぎっしり。もうほとんど鳴りません。'], [92, 'あと少しだけ押し込もう！']],
  [[0, 'ふりふり…ブタはまだはらぺこです。'], [1e-9, 'カサッ！お札が入っています。'], [10, 'カサカサ。太ってきました。'], [25, 'まんまるに。焼き肉には近づけないで。'],
    [50, '半分！りっぱなおなかです。'], [75, 'ぎっしり。立つのもやっとです。'], [92, 'あとひと口！']],
  [[0, 'ぱたぱた…まだ日付だけです。'], [1e-9, 'カサッ！1日分が埋まりました。'], [10, 'カサカサ。厚くなってきました。'], [25, 'だいぶ厚くなりました。パン屋さんのカレンダーみたい。'],
    [50, '半分！もう日付がほとんど読めません。'], [75, 'いっぱいです。釘さん、がんばって！'], [92, 'あと数日分だけ！']],
)

const PASOK = ['、入りました！', '、入りました！どこかでミルクティーがすねています。', '、入りました！いい音。', '、入りました！今日は衝動買いなし。', '、入りました！未来の自分に愛されています。', '、入りました！カートに勝ちました。',
  '、入りました！小さな一歩、大きな夢！', '、入りました！ちゃんと我慢できるじゃないですか！', '、入りました！目標に一歩近づきました！', '、入りました！貯金モード、オン！', '、入りました！もう後戻りはなし！',
  '、入りました！お財布がありがとうと言っています！', '、入りました！セールだからって買わなくていい！', '、入りました！続ける力がすごい！', '、入りました！少しずつ、必ず届きます！', '、入りました！ありがとう、昔の自分！']
export const dropped = droppedOf(PASOK, (row) => HOME.streak(row))

export const reached = reachedOf(
  [[100, 'おっ、進んでいます！'], [500, 'もう冗談じゃありません！'], [1000, 'はじめての1,000達成！', '次のレベル達成！'], [2000, '育ってきました！'], [5000, 'もう止まりません！'], [10000, '未来の自分がうれし泣き！']],
  [[25, 'その調子！'], [50, '夢まであと半分！'], [75, 'あともう少し！'], [100, '伝説の貯金達成！']],
  (a, line) => `もう${a}！${line}`, (percent, line) => `${percent}%達成！${line}`,
)

export const TANSAN = {
  title: '王冠コレクション', line: 'フィリピンの子どもたちは、びんの王冠を道で拾って集めました。あなたは貯金で集めます。', count: (n, all) => `${all}個中${n}個`,
  next: '次の王冠：', got: '獲得', not: 'まだ',
  row: (n) => `${n}回連続`, rowLine: '一度も休んでいません。その調子！',
}
const drops = (n) => `あと${n}回`, left = (a) => `あと${peso(a)}`
export const BADGES = {
  buena: { name: 'はじめの一歩', how: '最初の1回', left: drops },
  pito: { name: '7回連続', how: '休まず7回入れる', left: drops },
  tipid: { name: '節約じょうず', how: '使わずにすんだお金を3回追加', left: (n) => `使わずにすんだお金の追加、あと${n}回` },
  bawi: { name: '巻き返し', how: '入れ忘れた分をあとから入れる' },
  dosena: { name: '1ダース', how: '休まず12回入れる', left: drops },
  libo: { get name() { return ilan(1000, '1,000達成') }, get how() { return `${laki(1000)}に到達` }, left },
  sandaan: { name: '100回', how: '全部で100回入れる', left: drops },
  kalahati: { name: '半分', how: '目標の半分に到達', left },
  tibay: { name: '封印', how: '一度も取り出さずに半分まで' },
  sampu: { get name() { return ilan(10000, '10,000達成') }, get how() { return `${laki(10000)}に到達` }, left },
  puno: { name: '満タン', how: 'アルカンシャをいっぱいにする', left },
  isapa: { name: 'もうひとつ', how: '2つ目のアルカンシャに入れる' },
}

export const FULL = {
  title: 'いっぱいです！', line: (name) => `もう音もしません。「${name}」のために。`, open: '空いている回はありますが、目標は達成しました。',
  title2: 'さあ、どうぞ！', line2: (c) => `${fullDay(c.start)}から、こつこつ入れてきました。やっと受け取れます。`, warn: (name) => `念のため：これは「${name}」のため。みんなにおごるためではありません。`,
  finish: 'チャレンジを終える', got: '受け取りました', closedAlt: '最後の1回がはみ出している、いっぱいのアルカンシャ', openAlt: 'あふれ出している、開いたアルカンシャ',
}

export const BUKAS = {
  silip: 'まずは中をのぞいてみましょう…', laktaw: 'スキップ', saya: '両手を上げて喜ぶ女性',
  gamit: { same: '缶切りをお願いします！', growing: '刃物です！少し下がって。', board: 'ハンマー！横を軽くたたくだけ。', bill: 'ごめんね、ブタさん。夢のためです。', dates: '集める時間です！どのページも残さずに。', bottle: 'はさみ！真ん中をチョキン。' },
}
const forName = (name) => (name === SETUP.noName ? '' : `「${name}」のために`)
export const KARD = {
  open: 'シェア用カードを作る', titleStart: 'スタート！', titleFull: 'さあ、見せちゃおう！', lineStart: '初日をシェアすれば、一緒に貯める仲間ができるかも。', lineFull: '見た人も貯金を始めたくなるかも。',
  selfie: '自撮りする', again: '撮り直す', remove: '自撮りを消す', share: 'シェア', save: '保存', later: 'またあとで', saved: 'カードを保存しました。',
  note: 'このカードはあなたのスマホの中で作られました。Punôは写真を保存しません。金額も表示されません。',
  start: ['今日から', '貯金スタート！'], startLine: (name) => `${forName(name)}貯金します。もう後戻りなし！`, first: (c) => (c.kind === 'bottle' ? ['はじめての', '硬貨'] : [c.kind === 'board' ? '1回目' : said(c, 1), `全${c.circles.length}回`]),
  full: ['アルカンシャが', 'いっぱい！'], fullLine: (name) => `${forName(name)}貯めました。こつこつ続けて、達成！`,
  early: ['アルカンシャを', '開けました！'], alt: 'あなたのシェア用カード',
  invite: '次はあなたの番！貯金はこちら', text: '次はあなたの番！Punôで貯金を始めよう：https://puno-iponchallenge.vercel.app',
}

export const COMMON = { cancel: 'キャンセル', close: '閉じる', save: '保存', back: '戻る', dot: '。' }
export const MONEY = {
  title: '足す・取り出す', what: '何をしますか？', extra: '追加する', out: '取り出した', amount: 'いくら？',
  extraHint: '通常の回とは別の追加です。そのまま合計に入ります。',
  from: '貯められた理由は？', choose: 'ひとつ選ぶ', skipped: ['歩いて行った', 'お弁当を作った', 'ボーナスが出た', '副業をした', 'ダイエット中だから', '支払いを忘れているかも'],
  other: 'その他', otherHint: 'ここに書く', otherBack: 'リストから選ぶ',
  outHint: '大丈夫、また取り戻せます。まず追加分から、次に新しい回から減ります。',
  coins: '硬貨は何枚？', coinsLine: '硬貨をタップして1枚ずつ足すか、枚数を入力します。', coin: (a) => `${peso(a)}を足す`, less: (a) => `${peso(a)}を減らす`, many: (a) => `${peso(a)}は何枚？`, drop: '入れる', noCoins: '1枚以上入れてください。',
  spent: 'このお金の一部はもう取り出しているため、残りが足りなくなります。',
  tooMuch: (a) => `アルカンシャには${peso(a)}しかありません。`, extraDone: (a, note) => `${note ? `${note}：${peso(a)}` : `追加${peso(a)}`}、入りました！`, outDone: (a) => `${peso(a)}を取り出しました。貯金は続きます。`,
}
export const ENTRY = {
  title: (c, e) => (e.n || e.was ? isa(c, e.n ?? e.was) : e.type === 'extra' ? e.note ?? (c.kind === 'bottle' ? '硬貨' : '追加') : '取り出し'), date: '日付', time: '時刻',
  when: (e) => `${day(e.date)}${e.time ? ` ${clock(e.time)}` : ''}`,
  dateError: '今日かそれより前の日だけです。', changed: '変更しました。', change: '変更', delete: '削除', deleted: '削除しました。',
}
export const MOVE = {
  title: '日付をずらす', act: 'ずらす', done: 'ずらしました。また進みます。', row: '入れ忘れた回のために',
  first: (c, x) => `${isa(c, x.n)}（${peso(x.amount)}）の新しい日付：`, rest: 'ほかの回も、駅の行列のように後ろへ続きます。', last: '最後の回：', goal: (a) => `目標は変わりません：${peso(a)}。`,
}
export const REMIND = {
  title: 'リマインダー', row: (time) => (time ? `${clock(time)}に設定` : 'まだありません。設定しましょう。'), time: '何時に？',
  line: (c, first) => `「${c.name}」の貯金のリマインダーを、${fullDay(first)}からスマホのカレンダーに追加します。`,
  google: 'Googleカレンダーに追加', mine: '自分のカレンダーに追加', other: '別のカレンダーアプリ',
  note: 'Googleカレンダーの通知設定に従います（通常は各回の30分前）。追加する前に変更できます。', moveFirst: '次の回をお知らせできるように、先に日付をずらしてください。',
  ask: 'カレンダーに保存しましたか？', askText: '貯金を習慣にするには、アルカンシャごとにリマインダーが必要です。', yes: 'はい、設定しました', have: 'すでにリマインダーがあります',
  event: (c) => `貯金：${c.name}`, details: (url) => `貯金箱、銀行、電子マネーなどに入れてから、Punôで「入れる」をタップしてください：${url}`,
}
export const TIPS = {
  title: 'ホーム画面に追加', text: 'ホーム画面にアイコンを置くと、すぐに開けます', add: 'アイコンを追加', later: 'またあとで',
  iphone: 'Safariで共有をタップし、「ホーム画面に追加」を選びます。', android: 'ブラウザのメニューで「ホーム画面に追加」または「アプリをインストール」をタップします。',
}

export const LIST = {
  title: '記録', line: 'ここに借金はありません。貯金だけです。', slide: '左に動かすと変更、右に動かすと削除です。', saved: (a) => `貯金 ${peso(a)}`, empty: 'まだ何もありません。最初の1回を入れましょう！',
  earlier: '以前のアルカンシャ', status: { finished: '終了', stopped: '休止中' }, of: (a, goal) => `${peso(a)}／${peso(goal)}`,
  each: '月ごとの貯金', resume: '続ける', busy: 'すでに3つ進行中です。これを続けるには、どれかを終えるか休止してください。', delete: 'チャレンジを削除',
}
export const SETTINGS = {
  title: '設定', stop: 'このアルカンシャを休止', stopSub: '貯金をひと休みする', early: '今すぐアルカンシャを開ける', earlySub: 'まだいっぱいでなくても',
  sound: '音楽と効果音', soundOn: 'オン。ブタの鳴き声つき', soundOff: 'オフ。しーっ、貯金は秘密です。',
  record: 'Punôの記録', backup: 'バックアップ', backupSub: 'まだありません。ファイルに保存しましょう。', lastBackup: (d) => `最後のバックアップ：${fullDay(d)}`, restore: 'バックアップを復元', restoreSub: 'バックアップファイルを開く',
  note: '記録はすべて、このスマホだけに保存されています。なくさないように、ときどきバックアップしましょう！',
  privacy: 'プライバシー（英語）',
}
export const WIKA = {
  title: '言語と通貨', both: 'Language and currency', wika: '言語 (Language)', pera: '通貨 (Currency)',
  note: '選んだ通貨は、次に始めるアルカンシャから使われます。すでに始めたものは、元の通貨のままです。',
}
export const DONE = { finished: 'チャレンジ終了！', stopped: (name) => `「${name}」は休止中です。`, resumed: '貯金を再開！', restored: 'バックアップを復元しました。', backup: 'バックアップを保存しました。' }
const ringing = 'リマインダーは鳴り続けるので、カレンダーから削除してください。'
export const WARN = {
  stop: (name) => `「${name}」を休止しますか？`, stopText: `合計と記録は残り、いつでも再開できます。${ringing}`, stopKeep: '貯金を続ける', stopAct: '休止する',
  early: (name) => `「${name}」を今開けますか？`, earlyText: (c, a) => `${a ? `まだ${peso(a)}しか入っていません` : 'まだ何も入っていません'}。目標は${peso(c.goal)}です。開けるとチャレンジは終了し、記録に移ります。${ringing}`, earlyKeep: 'まだ開けない', earlyAct: '開ける',
  backup: 'バックアップは保存できましたか？', backupText: (file) => `スマホのダウンロードで ${file} を探してください。`, backupKeep: 'いいえ', backupAct: 'はい、保存しました',
  entry: (title, a) => `${title}（${a}）を削除しますか？`, entryText: (e) => (e.type === 'out' ? `${peso(e.amount)}が貯金に戻ります。` : `貯金が${peso(e.amount)}減ります${e.n ? '。その数字はまた空きになります' : ''}。`),
  delete: (name) => `「${name}」を削除しますか？`, deleteText: '記録もすべて消えます。元に戻せません。', deleteKeep: '残す', deleteAct: '削除',
  replace: 'このスマホの記録を置き換えますか？', replaceText: (c, a) => `バックアップの内容：${c ? `${c.name}、貯金${peso(a)}` : '進行中のチャレンジなし'}。今ここにあるものはすべて置き換わり、元に戻せません。`, replaceKeep: '今の記録を残す', replaceAct: '置き換える',
  finish: (name) => `「${name}」を終えますか？`, finishText: '記録に移り、これ以上は入れられなくなります。', finishKeep: 'まだ', finishAct: '終える',
  notSaved: '保存できませんでした', notSavedText: 'スマホの容量がいっぱいか、保存が制限されています。', notSavedAct: '今すぐバックアップ',
  badFile: 'このファイルは開けません', badFileText: 'Punôのバックアップではないか、壊れています。', unchanged: '何も変更していません。',
}
