// Every caption in Traditional Chinese, for Taiwan and Hong Kong, in the order of words-en.js. Checked by no native speaker yet.
import { clock, day, fullDay, money, peso } from '../format.js'
import { droppedOf, ilan, isaOf, laki, reachedOf, shakeOf } from '../sabi.js'

export const APP = {
  name: 'Punô 存錢挑戰',
  title: ['我的數位', '撲滿'],
  pitch: ['存錢變得更簡單了！', 'Alkansya 是菲律賓的撲滿。這一個就在你的手心裡！'],
  start: '開始存錢',
  restore: '以前存過？把紀錄找回來。',
  again: '再存一次吧？',
  againOld: '繼續以前的', againNew: '這次用新的撲滿',
  moved: 'Punô 搬家了。', movedText: (url) => `新的網址是 ${url}。只要有網路，你的存錢紀錄會一起搬過去。`, movedAct: '打開新的 Punô',
  heroAlt: '一位女子把硬幣投進鐵罐撲滿',
  lolaAlt: '一位奶奶抱著裝滿的撲滿',
}
export const TABS = [['home', '撲滿', 'alkansya'], ['tansan', '瓶蓋', 'tansan'], ['history', '紀錄', 'listahan'], ['settings', '設定', 'ayos']]

export const LIPAT = {
  title: '你的撲滿', now: '目前打開', add: '新增撲滿', full: '已經有三個在進行。請先完成或暫停一個，再新增。',
  old: '繼續以前的？',
}

export const UNLIMITED = {
  title: 'Punô Unlimited', what: '撲滿數量無上限', once: '只付一次，以菲律賓披索計價。',
  soon: '即將推出', isa: '只付一次', more: '了解更多',
  full: '三個免費撲滿都在使用中。',
  why: [
    ['alkansya', '想要幾個撲滿都可以', '可以同時進行，一個夢想一個撲滿。前三個永遠免費。'],
    ['salo', 'Salò: Pinoy Paluwagan', '和認識的人輪流存錢、輪流領，類似標會，就在 Punô 裡。我們還在製作中。推出之後，只有發起人需要 Unlimited，不另收費。受邀的朋友免費加入。'],
    ['pahinga', '沒有月費', '現在付清就好，之後不會再扣款。'],
    ['listahan', '你存的錢不會變', '每一筆、總額和紀錄都還在。'],
  ],
  buy: (a) => `付款 ${peso(a)}`, opening: '正在打開付款頁面…', again: '繼續付款',
  how: '在 PayMongo 的頁面用 GCash、Maya、QR Ph 或信用卡付款。Punô 看不到你的卡片或電子錢包。這是 App 的費用，不會存進你的撲滿。',
  have: '我有復原碼',
  waiting: '正在等待你的付款', waitingText: '付款確認後會立刻開通。你可以先關掉這裡，繼續存錢。', unpaid: '我還沒付款',
  elsewhere: '這裡找不到那筆付款', elsewhereText: '如果你已經付款，請回到你按下付款的那個 Punô，會在那裡開通。',
  failed: '付款沒有成功', failedText: '你可以再試一次，或換一種付款方式。',
  cancelled: '付款沒有完成', cancelledText: '沒關係，準備好了再來就行。', cancel: '取消付款',
  refunded: '你的付款已經退回', refundedText: '沒有刪除任何東西，所有撲滿都會繼續。之後要新增時，同時進行的上限又是三個。',
  lost: '把你的 Unlimited 找回來吧', lostText: '系統認不出這支手機了。請輸入復原碼，重新開通。',
  stale: '已經很久沒有連線', staleText: '請連線一下，讓我們再確認你的 Unlimited。你的撲滿照常可以使用。', retry: '再試一次',
  done: '你有 Unlimited 了！', doneText: '謝謝你！想加幾個撲滿都可以。', add: '新增撲滿',
  doneToast: 'Punô Unlimited 開通了！',
  row: (a) => `${peso(a)}，只付一次`, rowOwned: '已開通，謝謝你！',
  problem: { slow: '試太多次了，請休息一小時。', other: '連不上伺服器。請檢查訊號後再試一次。' },
}
export const CODE = {
  title: '復原碼', make: '建立復原碼', makeAgain: '建立新的復原碼',
  why: '換手機或 App 被刪除時，這是你唯一的鑰匙。Punô 沒有電子郵件或密碼。',
  row: '換新手機時使用', rowNone: '你還沒有復原碼，現在就建立吧。',
  replace: '建立新的之後，舊的就不能用了。', act: '建立復原碼', making: '建立中…',
  once: '只會顯示一次。請收在只有你看得到的地方：誰有這組碼，誰就有你的 Unlimited。',
  copy: '複製', copied: '已複製！', save: '存成檔案', kept: '我收好了',
  fileText: (code) => `Punô Unlimited 復原碼\n\n${code}\n\n在新手機上：打開 Punô，${SETTINGS.title}，${UNLIMITED.have}。\n請不要給任何人。\n`,
  enter: '輸入復原碼', label: '你的復原碼', hint: '以 PUNO 開頭。用小寫字母或省略連字號都可以。', restore: '找回 Unlimited', restoring: '確認中…',
  notRecord: '這只會找回 Unlimited。存錢紀錄請用備份檔案還原。',
  wrong: '復原碼不符，請再檢查一次。', refunded: '這組碼的 Unlimited 已經退款。', slow: '輸入錯誤太多次。請一小時後再試。',
}

export const PICK = '選一個撲滿'
export const KINDS = {
  same: { title: '鐵罐', what: '每次都存一樣的金額。', open: '打開罐子！' },
  growing: { title: '竹筒', what: '越存越多、越存越少，或是全部打亂。', open: '劈開竹筒！' },
  board: { title: '木箱', get what() { return `選一個數字，就存那個金額。從 ${laki(1)} 到 ${laki(100)}，每個只能選一次。` }, open: '打開木箱！' },
  bill: { title: '小豬撲滿', get what() { return this.whatOf(money().first.bill) }, whatOf: (a) => `每拿到一張 ${peso(a)} 鈔票就存起來。小豬變胖，你變有錢。`, open: '敲開小豬！' },
  dates: { title: '老式掛曆', what: '每個日期貼一張摺好的鈔票，直到貼滿整個月。', whatOf: (a) => `每個日期貼一張摺好的 ${peso(a)} 鈔票，直到貼滿整個月。`, open: '全部收下來！' },
  bottle: { title: '塑膠瓶', what: '什麼硬幣都可以，哪天都可以。一直裝到瓶口。', open: '剪開瓶子！' },
}

export const SETUP = {
  name: '我存錢是為了…', namePlaceholder: '新手機', noName: '就是想存錢',
  often: '我多久存一次…',
  daily: ['每天', '零錢，一天一天存。'], weekly: ['每週', '一週一次。'], biweekly: ['發薪日', '一發薪就存，免得花光。'], monthly: ['每月', '跟帳單一起處理。'],
  daily365: '365 天存錢挑戰。',
  payday: '什麼時候發薪？', semi: '15 日和月底', every2: '每兩週',
  amount: '我每次存…', least: '我最少存…', leastHint: '每次也會增加這個金額。',
  quick: '快速選擇', get amountError() { return `只能從 ${peso(money().least)} 到 ${peso(money().most)}。` },
  order: '我想從哪裡開始…', small: '最小的', big: '最大的', mix: '打亂',
  ends: (c) => [c.circles[0], c.circles.at(-1)].map((x) => `${isa(c, x.n)}：${peso(x.amount)}。`).join(''),
  mixed: (c) => `像抽籤一樣：從 ${peso(c.amount)} 到 ${peso(Math.max(...c.circles.map((x) => x.amount)))}，順序全部打亂。`,
  bill: '你要存哪一種鈔票？',
  months: '我要把日期貼滿...', monthsOf: { 1: '1 個月', 3: '3 個月', 6: '6 個月', 12: '1 年' }, monthsHint: (n, a) => `${n} 天，每天 ${peso(a)}。`,
  goal: '我想存到...', goalHint: '每次存多少都可以，存到目標為止。',
  start: '我開始的日子…', startError: '請選今天或以後的日期。',
  plan: '我的承諾', full: '我會存到', reason: '用在',
  firstDrop: '第一天', lastDrop: '最後一天', count: '次數',
  countOf: (n, often) => `${n} 次，${often}`, countBoard: '100 個數字，永遠不遲到', countBill: (a) => `${peso(a)} 鈔票 100 張`, countBottle: '什麼硬幣都可以，隨時都可以',
  go: '開始吧！', sum: '就是我要存的',
}
export const HOW_OFTEN = { daily: '每天', weekly: '每週', biweekly: '每兩週', semi: '每月 15 日和最後一天', monthly: '每月' }
const UNIT = { daily: '天', weekly: '週', biweekly: '次發薪', semi: '次發薪', monthly: '個月' }
const said = (c, n) => (c.kind === 'board' ? `數字 ${n}` : `第 ${n} ${c.kind === 'bill' ? '張' : UNIT[c.freq]}`)
export const isa = isaOf(said)

export const HOME = {
  region: '你的撲滿', goal: '目標', meter: '目前存了',
  drop: (a) => `存入 ${peso(a)}`, hide: (a) => `收好 ${peso(a)}`, stick: (a) => `貼上 ${peso(a)}`,
  today: '今天', on: (d) => day(d), bill: '拿到一張就存', coins: '投入硬幣', coinsLine: '多少都可以，隨時都可以',
  finishWith: (a) => `以 ${peso(a)} 完成`,
  allIn: '每一次都存好了', allInLine: '有些錢被拿出來了，所以還沒滿。再存一點，或在這裡結束。',
  pick: '選一個數字', pickLine: '存入那個金額，再到這裡點它。', picked: (list) => `今天存了：${list}`, pickedLine: '想的話，還可以再存一個。',
  missed: (n, a) => `漏了 ${n} 次：${peso(a)}`, missedLine: '不收利息，也不會唸你。方便時再補。', dropOld: (c, x) => `存入${isa(c, x.n)}，${peso(x.amount)}`,
  drops: '你的存錢進度', count: (done, all) => (all ? `已存 ${done} 次，共 ${all} 次` : done ? `目前存了 ${done} 次` : '還沒開始存'), each: (a) => `每次 ${peso(a)}`, get board() { return `${laki(1)} 到 ${laki(100)}` }, bottle: '什麼硬幣都可以，隨時都可以',
  page: (c, a, b, all) => `${said(c, `${a} - ${b}`)}${all ? `，共 ${all}` : ''}`, loose: (a) => `額外：${peso(a)}`,
  cell: (what, done, due) => `${what}，${done ? '已存' : `還沒${due ? `，${day(due)}` : ''}`}`,
  more: '加錢或取出', streak: (n) => `連續 ${n} 次！`, rest: (n, d) => `連續 ${n} 次！${day(d)}見。`,
}
export const PAANO = {
  title: '怎麼用？', open: '撲滿的用法',
  steps: (c, paged, many) => [
    ['alkansya', '存入', {
      board: '把那個金額收好以後，點那個數字。',
      dates: '把錢收好以後，點黃色按鈕，鈔票就會貼到那個日期上。直接點日期也可以。',
      bottle: '數一數硬幣，點黃色按鈕，再填每種有幾枚。瓶子會越來越滿。',
    }[c.kind] ?? '把錢收好以後，點黃色按鈕。直接點數字也可以。'],
    paged && (c.kind === 'dates' ? ['buklat', '翻頁', '往上滑看下個月，往下滑回上個月。'] : ['swipe', '滑動', '向左或向右滑，看其他幾次。']),
    ['dagdag', '加錢', { dates: '有多的零錢？它會掉到底部，在日期下面。', bottle: '有鈔票，或是省下來的錢？在這裡加進去，瓶子也會變滿。' }[c.kind] ?? '有多的零錢？它會掉到底部，在數字下面。'],
    ['listahan', '其他撲滿', '點上方的名稱可以切換或' + (many ? '新增，數量不限。' : '新增，最多三個。')],
    ['magnet', '取出', { dates: '拿錢出來時，會先扣額外的錢。不夠的話，再從最近存的扣，那些日期也會重新打開。', bottle: '拿錢出來時，瓶子裡的錢會變少。' }[c.kind] ?? '拿錢出來時，會先扣額外的錢。不夠的話，再從最近存的扣，那些數字也會重新打開。'],
  ].filter(Boolean),
}
export const shake = shakeOf(
  [[0, '搖一搖…還沒有聲音。'], [1e-9, '叮！裡面有東西了。'], [10, '叮叮！開始有聲音了。'], [25, '越來越吵了，別讓兄弟姊妹聽到。'],
    [50, '一半了！重得像吃完午餐後的眼皮。'], [75, '塞得滿滿的，幾乎搖不出聲音。'], [92, '再擠一點點就好！']],
  [[0, '搖一搖…小豬還很餓。'], [1e-9, '沙沙！裡面有鈔票了。'], [10, '沙沙沙，牠變胖了。'], [25, '圓滾滾的，離烤肉架遠一點。'],
    [50, '一半了！好大的肚子。'], [75, '塞得滿滿的，快站不穩了。'], [92, '再吃一口就好！']],
  [[0, '啪啦啪啦…目前只有日期。'], [1e-9, '沙沙！已經貼了一天。'], [10, '沙沙沙，越來越厚了。'], [25, '好厚，就像麵包店送的月曆。'],
    [50, '一半了！日期都快看不到了。'], [75, '貼滿滿了。釘子，撐住！'], [92, '只剩幾天了！']],
)

const PASOK = ['，存進去了！', '，存進去了！某個地方有杯奶茶在生悶氣。', '，存進去了！這聲音真好聽。', '，存進去了！今天沒有衝動購物。', '，存進去了！未來的你會愛死你。', '，存進去了！購物車輸了。',
  '，存進去了！小小的步伐，大大的夢想！', '，存進去了！原來你很有自制力！', '，存進去了！離目標又近一步！', '，存進去了！省錢模式：開！', '，存進去了！不能回頭了！',
  '，存進去了！你的錢包說謝謝！', '，存進去了！特價也不一定要買！', '，存進去了！你最富有的是自律！', '，存進去了！一點一滴，總會到的！', '，存進去了！謝謝過去的自己！']
export const dropped = droppedOf(PASOK, (row) => HOME.streak(row))

export const reached = reachedOf(
  [[100, '嘿，有進展了！'], [500, '這可不是開玩笑！'], [1000, '第一個一千達成！', '又升一級！'], [2000, '看它越來越多！'], [5000, '誰都擋不住你！'], [10000, '未來的你正喜極而泣！']],
  [[25, '繼續加油！'], [50, '離夢想剩一半了！'], [75, '再一點點就好！'], [100, '傳說級的存錢成就！']],
  (a, line) => `已經 ${a} 了！${line}`, (percent, line) => `完成 ${percent}%！${line}`,
)

export const TANSAN = {
  title: '瓶蓋', line: '以前菲律賓的孩子會在街上撿瓶蓋。你的瓶蓋靠存錢得來。', count: (n, all) => `你有 ${n} 個，共 ${all} 個`,
  next: '下一個瓶蓋：', got: '已得到', not: '還沒',
  row: (n) => `連續 ${n} 次`, rowLine: '一次都沒漏。繼續保持！',
}
const drops = (n) => `還差 ${n} 次`, left = (a) => `還差 ${peso(a)}`
export const BADGES = {
  buena: { name: '第一步', how: '你的第一次存錢', left: drops },
  pito: { name: '連續七次', how: '連續 7 次沒有漏', left: drops },
  tipid: { name: '省錢高手', how: '把省下的錢額外存入 3 次', left: (n) => `還差 ${n} 次額外存入省下的錢` },
  bawi: { name: '補回來', how: '把漏掉的一次補上' },
  dosena: { name: '一打', how: '連續 12 次沒有漏', left: drops },
  libo: { get name() { return ilan(1000, '一千') }, get how() { return `存到 ${laki(1000)}` }, left },
  sandaan: { name: '一百次', how: '總共存 100 次', left: drops },
  kalahati: { name: '一半', how: '達到目標的一半', left },
  tibay: { name: '封得牢牢的', how: '沒有取出過，存到一半' },
  sampu: { get name() { return ilan(10000, '一萬') }, get how() { return `存到 ${laki(10000)}` }, left },
  puno: { name: '滿到邊緣', how: '裝滿一個撲滿', left },
  isapa: { name: '再來一個', how: '存進第二個撲滿' },
}

export const FULL = {
  title: '滿了！', line: (name) => `已經搖不出聲音了。為了「${name}」。`, open: '還有幾次沒存，但你已經達到目標。',
  title2: '就在這裡！', line2: (c) => `從 ${fullDay(c.start)} 開始，你一次又一次地存。現在終於可以拿了。`, warn: (name) => `提醒：這是給「${name}」的，不是用來請整條街吃飯的。`,
  finish: '完成挑戰', got: '我拿到了', closedAlt: '裝滿的撲滿，最後一次的錢露在外面', openAlt: '打開的撲滿，錢都滿出來了',
}

export const BUKAS = {
  silip: '先偷看一下裡面…', laktaw: '跳過', saya: '一位女子開心地高舉雙手',
  gamit: { same: '開罐器，麻煩了！', growing: '出刀了！退後一點。', board: '槌子！輕敲旁邊就好。', bill: '對不起，小豬。這是為了夢想。', dates: '收錢時間到！每一頁都不要漏掉。', bottle: '剪刀！從正中間剪下去。' },
}
const forName = (name) => (name === SETUP.noName ? '' : `為了「${name}」，`)
export const KARD = {
  open: '做一張分享卡', titleStart: '出發了！', titleFull: '快拿出來炫耀！', lineStart: '分享你的第一天，也許有人會跟你一起存。', lineFull: '說不定會傳染，讓別人也開始存錢。',
  selfie: '自拍', again: '重拍', remove: '移除自拍', share: '分享', save: '存到手機', later: '以後再說', saved: '卡片已儲存。',
  note: '這張卡片是在你的手機上做的。Punô 不會保留照片，卡片上也不會顯示金額。',
  start: ['我從今天', '開始存錢！'], startLine: (name) => `${forName(name)}我開始存錢了。絕不放棄！`, first: (c) => (c.kind === 'bottle' ? ['我的第一批', '硬幣'] : [c.kind === 'board' ? '第 1 次' : said(c, 1), `共 ${c.circles.length} 次`]),
  full: ['我的撲滿', '滿了！'], fullLine: (name) => `${forName(name)}我一點一滴存到了！`,
  early: ['我打開了', '我的撲滿！'], alt: '你的分享卡',
  invite: '換你了！來這裡存錢', text: '換你了！用 Punô 開始存錢：https://puno-iponchallenge.vercel.app',
}

export const COMMON = { cancel: '取消', close: '關閉', save: '儲存', back: '返回', dot: '。' }
export const MONEY = {
  title: '加錢或取出', what: '發生了什麼事？', extra: '額外存入', out: '拿了一些出來', amount: '多少？',
  extraHint: '這是平常以外多存的，會直接加進總額。',
  from: '省下這筆錢是因為…', choose: '選一個', skipped: ['我改用走路', '我自己帶便當', '我拿到獎金', '我接了兼差', '我在減肥，好嗎', '我可能忘了一張帳單'],
  other: '其他原因', otherHint: '寫在這裡', otherBack: '從清單選',
  outHint: '別擔心，我們會補回來。會先扣額外的錢，再扣最近存的。',
  coins: '有幾枚硬幣？', coinsLine: '點一下硬幣就加一枚，或直接寫有幾枚。', coin: (a) => `加一枚 ${peso(a)}`, less: (a) => `減一枚 ${peso(a)}`, many: (a) => `${peso(a)} 有幾枚？`, drop: '存入', noCoins: '至少放一枚硬幣。',
  spent: '這筆錢有一部分已經拿出來了，剩下的會不夠。',
  tooMuch: (a) => `撲滿裡只有 ${peso(a)}。`, extraDone: (a, note) => `${note ? `${note}：${peso(a)}` : `額外 ${peso(a)}`}，存進去了！`, outDone: (a) => `取出了 ${peso(a)}。我們繼續存。`,
}
export const ENTRY = {
  title: (c, e) => (e.n || e.was ? isa(c, e.n ?? e.was) : e.type === 'extra' ? e.note ?? (c.kind === 'bottle' ? '硬幣' : '額外') : '取出'), date: '哪一天？', time: '幾點？',
  when: (e) => `${day(e.date)}${e.time ? ` ${clock(e.time)}` : ''}`,
  dateError: '只能選今天或更早。', changed: '已更改。', change: '更改', delete: '刪除', deleted: '已刪除。',
}
export const MOVE = {
  title: '調整日期', act: '順延', done: '已順延，隊伍繼續前進。', row: '給漏掉的那幾次',
  first: (c, x) => `${isa(c, x.n)}（${peso(x.amount)}）改到：`, rest: '其他的會跟著往後，就像車站排隊一樣。', last: '最後一次是：', goal: (a) => `目標不變：${peso(a)}。`,
}
export const REMIND = {
  title: '提醒', row: (time) => (time ? `設定在 ${clock(time)}` : '還沒有，來設一個吧。'), time: '幾點？',
  line: (c, first) => `在手機行事曆加入「${c.name}」的存錢提醒，從 ${fullDay(first)} 開始。`,
  google: '加入 Google 日曆', mine: '加入我的行事曆', other: '其他行事曆 App',
  note: '會依照你 Google 日曆的通知設定（通常在每次存錢前 30 分鐘）。加入提醒前可以更改。', moveFirst: '請先調整日期，才有下一次可以提醒你。',
  ask: '已經存到行事曆了嗎？', askText: '每個撲滿都需要提醒，存錢才會變成習慣。', yes: '是，設好了', have: '我已經有提醒了',
  event: (c) => `存錢：${c.name}`, details: (url) => `把錢放進撲滿、銀行或電子錢包，再到 Punô 點「存入」：${url}`,
}
export const TIPS = {
  title: '加到主畫面', text: '把圖示放到主畫面，打開更快', add: '加入圖示', later: '以後再說',
  iphone: '在 Safari 點「分享」，再點「加入主畫面」。', android: '在瀏覽器選單點「加到主畫面」或「安裝應用程式」。',
}

export const LIST = {
  title: '紀錄', line: '嘿，這裡沒有欠債，只有存款。', slide: '向左滑可更改，向右滑可刪除。', saved: (a) => `存了 ${peso(a)}`, empty: '這裡還沒有紀錄。去存第一次吧！',
  earlier: '以前的撲滿', status: { finished: '已完成', stopped: '已暫停' }, of: (a, goal) => `${peso(a)}／${peso(goal)}`,
  each: '每月存了多少', resume: '繼續存', busy: '已經有三個在進行。請先完成或暫停一個，再繼續這個。', delete: '刪除挑戰',
}
export const SETTINGS = {
  title: '設定', stop: '暫停這個撲滿', stopSub: '讓存錢休息一下', early: '現在打開撲滿', earlySub: '就算還沒滿也可以',
  sound: '音樂和音效', soundOn: '開啟，包括小豬叫聲', soundOff: '關閉。噓，存錢是祕密。',
  record: '你的 Punô 紀錄', backup: '備份', backupSub: '還沒有備份。存成檔案吧。', lastBackup: (d) => `上次備份：${fullDay(d)}`, restore: '還原備份', restoreSub: '打開備份檔案',
  note: '所有紀錄都只存在這支手機上。記得偶爾備份，才不會弄丟！',
  privacy: '隱私權（英文）',
}
export const WIKA = {
  title: '語言和貨幣', both: 'Language and currency', wika: '語言 (Language)', pera: '貨幣 (Currency)',
  note: '選擇的貨幣會用在你的下一個撲滿。已經開始的會維持原本的貨幣。',
}
export const DONE = { finished: '挑戰完成！', stopped: (name) => `「${name}」休息中。`, resumed: '繼續存錢！', restored: '備份已還原。', backup: '備份已儲存。' }
const ringing = '它的提醒還是會響，請到行事曆刪除。'
export const WARN = {
  stop: (name) => `要暫停「${name}」嗎？`, stopText: `總額和紀錄都會保留，隨時可以繼續。${ringing}`, stopKeep: '繼續存錢', stopAct: '暫停',
  early: (name) => `現在打開「${name}」嗎？`, earlyText: (c, a) => `${a ? `裡面只有 ${peso(a)}` : '裡面還沒有錢'}，目標是 ${peso(c.goal)}。打開後挑戰就會結束，並移到紀錄。${ringing}`, earlyKeep: '還不要', earlyAct: '打開',
  backup: '備份存好了嗎？', backupText: (file) => `請在手機的「下載」裡找 ${file}。`, backupKeep: '還沒', backupAct: '是，存好了',
  entry: (title, a) => `要刪除${title}（${a}）嗎？`, entryText: (e) => (e.type === 'out' ? `${peso(e.amount)} 會回到你的存款。` : `你的存款會減少 ${peso(e.amount)}${e.n ? '，那個數字也會重新打開' : ''}。`),
  delete: (name) => `要刪除「${name}」嗎？`, deleteText: '所有紀錄會一起刪除，而且無法復原。', deleteKeep: '保留', deleteAct: '刪除',
  replace: '要取代這支手機上的紀錄嗎？', replaceText: (c, a) => `備份裡有：${c ? `${c.name}，存了 ${peso(a)}` : '沒有進行中的挑戰'}。它會取代目前這裡的一切，而且無法復原。`, replaceKeep: '保留這裡的紀錄', replaceAct: '取代',
  finish: (name) => `要結束「${name}」嗎？`, finishText: '它會移到紀錄，之後不能再存錢進去。', finishKeep: '還不要', finishAct: '結束',
  notSaved: '沒有存到', notSavedText: '手機空間不足，或是儲存被封鎖了。', notSavedAct: '現在備份',
  badFile: '這個檔案打不開', badFileText: '它不是 Punô 的備份，或是已經損壞。', unchanged: '沒有更改任何東西。',
}
