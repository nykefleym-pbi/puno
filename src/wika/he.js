// Every caption in Hebrew, in the order of words-en.js. Checked by no native speaker yet. It speaks to everyone in the plural.
// The ceramic bank is a pig in the picture, but it is not called one here.
import { clock, day, fullDay, money, peso } from '../format.js'
import { droppedOf, ilan, isaOf, laki, reachedOf, shakeOf } from '../sabi.js'

// A name or an address of any script keeps its own direction, so it does not turn the sentence around.
const kusa = (text) => `\u2068${text}\u2069`, sipi = (name) => `”${kusa(name)}“`

export const APP = {
  name: 'Punô, אתגר החיסכון',
  title: ['קופת החיסכון', 'הדיגיטלית שלי'],
  pitch: ['לחסוך נהיה קל יותר!', 'אלקנסיה היא קופת חיסכון פיליפינית. זו נכנסת לכם לכף היד!'],
  start: 'מתחילים לחסוך',
  restore: 'כבר חסכתם כאן? שחזרו את הנתונים.',
  again: 'חוסכים שוב?',
  againOld: 'ממשיכים קופה ישנה', againNew: 'הפעם קופה חדשה',
  moved: 'Punô עבר דירה.', movedText: (url) => `הכתובת החדשה היא ${kusa(url)}. החיסכון עובר איתכם, כל עוד יש קליטה.`, movedAct: 'לפתוח את Punô החדש',
  heroAlt: 'אישה מפילה מטבע לקופת חיסכון מפחית',
  lolaAlt: 'סבתא מחבקת את הקופה המלאה שלה',
}
export const TABS = [['home', 'הקופה', 'alkansya'], ['tansan', 'פקקים', 'tansan'], ['history', 'היסטוריה', 'listahan'], ['settings', 'הגדרות', 'ayos']]

export const LIPAT = {
  title: 'הקופות שלכם', now: 'פתוחה עכשיו', add: 'הוספת קופה', full: 'כבר יש לכם שלוש קופות פעילות. סיימו או השהו אחת לפני שמוסיפים עוד.',
  old: 'ממשיכים קופה ישנה?',
}

export const PICK = 'בחרו קופה'
export const KINDS = {
  same: { title: 'פחית', what: 'אותו סכום בכל פעם.', open: 'פותחים את הפחית!' },
  growing: { title: 'במבוק', what: 'הולך וגדל, הולך וקטן, או הכול מעורבב.', open: 'מבקעים את הבמבוק!' },
  board: { title: 'תיבת עץ', get what() { return `בחרו מספר, וזה הסכום שמפקידים. מ-${laki(1)} עד ${laki(100)}, כל מספר פעם אחת.` }, open: 'פותחים את התיבה!' },
  bill: { title: 'קופת קרמיקה', get what() { return this.whatOf(money().first.bill) }, whatOf: (a) => `שימו בצד כל שטר של ${peso(a)} שמגיע אליכם. הקופה מתמלאת, ואתם מתעשרים.`, open: 'שוברים את הקופה!' },
}

export const SETUP = {
  name: 'אני בחיסכון בשביל...', namePlaceholder: 'טלפון חדש', noName: 'סתם חיסכון',
  often: 'מפקידים כל...',
  daily: ['יום', 'כסף קטן, יום אחרי יום.'], weekly: ['שבוע', 'פעם בשבוע.'], biweekly: ['משכורת', 'מיד כשנכנסת המשכורת, לפני שהיא נגמרת.'], monthly: ['חודש', 'יחד עם החשבונות.'],
  daily365: 'אתגר החיסכון של 365 ימים.',
  payday: 'מתי נכנסת המשכורת?', semi: 'ב-15 ובסוף החודש', every2: 'כל שבועיים',
  amount: 'בכל פעם אפקיד...', least: 'הסכום הקטן ביותר שאפקיד...', leastHint: 'כל הפקדה גם גדלה בסכום הזה.',
  quick: 'בחירה מהירה', get amountError() { return `רק בין ${peso(money().least)} ל-${peso(money().most)}.` },
  order: 'מתחילים עם...', small: 'הקטן', big: 'הגדול', mix: 'מעורבב',
  ends: (c) => [c.circles[0], c.circles.at(-1)].map((x) => `${isa(c, x.n)}: ${peso(x.amount)}.`).join(' '),
  mixed: (c) => `כמו בהגרלה: בין ${peso(c.amount)} ל-${peso(Math.max(...c.circles.map((x) => x.amount)))}, בלי שום סדר.`,
  bill: 'איזה שטר תשימו בצד?',
  start: 'מתחילים ב...', startError: 'בחרו את היום או יום מאוחר יותר.',
  plan: 'ההבטחה שלי', full: 'אחסוך', reason: 'בשביל',
  firstDrop: 'היום הראשון', lastDrop: 'היום האחרון', count: 'הפקדות',
  countOf: (n, often) => `${n}, ${often}`, countBoard: '100 מספרים, אף פעם לא מאוחר', countBill: (a) => `100 שטרות של ${peso(a)}`,
  go: 'יוצאים לדרך!', sum: 'זה מה שאחסוך',
}
export const HOW_OFTEN = { daily: 'כל יום', weekly: 'כל שבוע', biweekly: 'כל שבועיים', semi: 'ב-15 ובסוף החודש', monthly: 'כל חודש' }
const UNIT = { daily: 'יום', weekly: 'שבוע', biweekly: 'משכורת', semi: 'משכורת', monthly: 'חודש' }
const unitOf = (c) => ({ board: 'מספר', bill: 'שטר' }[c.kind] ?? UNIT[c.freq])
export const isa = isaOf((c, n) => `${unitOf(c)} ${n}`)

export const HOME = {
  region: 'הקופה שלכם', goal: 'יעד', meter: 'נחסך עד עכשיו',
  drop: (a) => `להפקיד ${peso(a)}`, hide: (a) => `לשים בצד ${peso(a)}`,
  today: 'היום', on: (d) => day(d), bill: 'כשמגיע שטר',
  finishWith: (a) => `לסיים עם ${peso(a)}`,
  allIn: 'כל ההפקדות בפנים', allInLine: 'הוצא מכאן כסף, ולכן הקופה עוד לא מלאה. הוסיפו עוד, או סיימו כאן.',
  pick: 'בחרו מספר', pickLine: 'הפקידו את הסכום הזה, ואז הקישו עליו כאן.', picked: (list) => `הופקד היום: ${list}`, pickedLine: 'יש מקום לעוד אחד, אם בא לכם.',
  missed: (n, a) => `הפקדות שהוחמצו (${n}): ${peso(a)}`, missedLine: 'בלי ריבית ובלי נזיפות. הפקידו כשאפשר.', dropOld: (c, x) => `להפקיד ${isa(c, x.n)}, ${peso(x.amount)}`,
  drops: 'ההפקדות שלכם', count: (done, all) => `${done} מתוך ${all}`, each: (a) => `${peso(a)} בכל פעם`, get board() { return `מ-${laki(1)} עד ${laki(100)}` },
  page: (c, a, b, all) => `${unitOf(c)} ${a} - ${b}${all ? ` מתוך ${all}` : ''}`, loose: (a) => `תוספת: ${peso(a)}`,
  cell: (what, done, due) => `${what}, ${done ? 'הופקד' : `עוד לא${due ? `, ${day(due)}` : ''}`}`,
  more: 'להוסיף או להוציא', streak: (n) => `${n} ברצף!`, rest: (n, d) => `${n} ברצף! ההפקדה הבאה: ${day(d)}.`,
}
export const PAANO = {
  title: 'איך זה עובד?', open: 'איך משתמשים בקופה',
  steps: (c, paged) => [
    ['alkansya', 'הפקדה', c.kind === 'board' ? 'הקישו על מספר אחרי ששמתם בצד את הסכום הזה.' : 'הקישו על הכפתור הצהוב אחרי ששמתם את הכסף בצד. אפשר גם להקיש על המספר עצמו.'],
    paged && ['swipe', 'החלקה', 'ימינה או שמאלה, כדי לראות את שאר ההפקדות.'],
    ['dagdag', 'תוספת', 'נשאר כסף קטן? הוא נופל לתחתית, מתחת למספרים.'],
    ['listahan', 'קופות אחרות', 'הקישו על השם למעלה כדי להחליף או להוסיף קופה, עד שלוש.'],
    ['magnet', 'הוצאה', 'אם מוציאים כסף, התוספות יורדות קודם. אם זה לא מספיק, יורדות ההפקדות האחרונות, והמספרים שלהן נפתחים שוב.'],
  ].filter(Boolean),
}
export const shake = shakeOf(
  [[0, 'מנערים, מנערים… עוד אין צליל.'], [1e-9, 'צליל! יש שם משהו.'], [10, 'צליל ועוד צליל! זה מתחיל לקרקש.'], [25, 'נהיה רועש. שהאחים לא ישמעו.'],
    [50, 'חצי דרך! כבדה כמו העיניים אחרי ארוחת צהריים.'], [75, 'דחוסה. היא כבר כמעט לא מקרקשת.'], [92, 'רק לדחוס עוד קצת!']],
  [[0, 'מנערים, מנערים… הקופה עדיין רעבה.'], [1e-9, 'רשרוש! יש שם שטרות.'], [10, 'רשרוש ועוד רשרוש. היא מעלה במשקל.'], [25, 'היא מתעגלת יפה.'],
    [50, 'חצי דרך! איזו בטן מלאה.'], [75, 'דחוסה. היא בקושי עומדת.'], [92, 'רק עוד ביס אחד!']],
)

const PASOK = [' בפנים!', ' בפנים! איפשהו יש תה חלב שנעלב.', ' בפנים! איזה צליל יפה.', ' בפנים! היום בלי קניות בדחף.', ' בפנים! העתיד שלכם אוהב אתכם.', ' בפנים! עגלת הקניות הפסידה.',
  ' בפנים! צעדים קטנים, חלומות גדולים!', ' בפנים! אז יש לכם שליטה עצמית!', ' בפנים! עוד צעד קרוב ליעד!', ' בפנים! מצב חיסכון: פועל!', ' בפנים! עכשיו אין דרך חזרה!',
  ' בפנים! הארנק אומר תודה!', ' בפנים! לא חייבים לקנות רק כי זה במבצע!', ' בפנים! עשירים במשמעת!', ' בפנים! לאט לאט מגיעים!', ' בפנים! כל הכבוד לכם!']
export const dropped = droppedOf(PASOK, (row) => HOME.streak(row))

export const reached = reachedOf(
  [[100, 'היי, יש התקדמות!'], [500, 'זה כבר לא צחוק!'], [1000, 'האלף הראשון בכיס!', 'עוד שלב מאחוריכם!'], [2000, 'תראו איך זה גדל!'], [5000, 'אי אפשר לעצור אתכם!'], [10000, 'העתיד שלכם בוכה מאושר!']],
  [[25, 'ממשיכים ככה!'], [50, 'חצי דרך לחלום!'], [75, 'רק עוד קצת!'], [100, 'חיסכון אגדי!']],
  (a, line) => `כבר ${a}! ${line}`, (percent, line) => `${percent}% הושלמו! ${line}`,
)

export const TANSAN = {
  title: 'פקקי בקבוקים', line: 'ילדים בפיליפינים היו אוספים אותם ברחוב. אתם מקבלים אותם על חיסכון.', count: (n, all) => `יש לכם ${n} מתוך ${all}`,
  next: 'הפקק הבא:', got: 'יש', not: 'עוד לא',
  row: (n) => `${n} ברצף`, rowLine: 'לא דילגתם אפילו פעם אחת. ממשיכים!',
}
const drops = (n) => `הפקדות שנותרו: ${n}`, left = (a) => `נותרו ${peso(a)}`
export const BADGES = {
  buena: { name: 'הראשונה', how: 'ההפקדה הראשונה שלכם', left: drops },
  pito: { name: 'שבע ברצף', how: '7 הפקדות בלי לדלג', left: drops },
  tipid: { name: 'חסכנות', how: '3 תוספות מכסף שלא הוצאתם', left: (n) => `תוספות שנותרו מכסף שלא הוצאתם: ${n}` },
  bawi: { name: 'קאמבק', how: 'השלמתם הפקדה שהוחמצה' },
  dosena: { name: 'תריסר', how: '12 הפקדות בלי לדלג', left: drops },
  libo: { get name() { return ilan(1000, 'אלף') }, get how() { return `הגעתם ל-${laki(1000)}` }, left },
  sandaan: { name: 'מאה', how: '100 הפקדות בסך הכול', left: drops },
  kalahati: { name: 'חצי דרך', how: 'הגעתם לחצי מהיעד', left },
  tibay: { name: 'אטומה', how: 'חצי דרך בלי להוציא כלום' },
  sampu: { get name() { return ilan(10000, 'עשרת אלפים') }, get how() { return `הגעתם ל-${laki(10000)}` }, left },
  puno: { name: 'מלאה עד הסוף', how: 'מילאתם קופה שלמה', left },
  isapa: { name: 'עוד אחת', how: 'הפקדתם בקופה שנייה' },
}

export const FULL = {
  title: 'היא מלאה!', line: (name) => `היא כבר בכלל לא מקרקשת. בשביל ${sipi(name)}.`, open: 'יש עוד הפקדות פתוחות, אבל הגעתם ליעד.',
  title2: 'הנה זה!', line2: (c) => `מאז ${fullDay(c.start)} הפקדתם ועוד הפקדתם. עכשיו יש מה לקחת.`, warn: (name) => `תזכורת: זה בשביל ${sipi(name)}, לא כדי להזמין את כל השכונה.`,
  finish: 'לסיים את האתגר', got: 'לקחתי', closedAlt: 'קופה מלאה שההפקדה האחרונה מציצה ממנה', openAlt: 'קופה פתוחה שעולה על גדותיה',
}

export const BUKAS = {
  silip: 'קודם נציץ פנימה…', laktaw: 'דילוג', saya: 'אישה מרימה את שתי הידיים בשמחה',
  gamit: { same: 'פותחן קופסאות, בבקשה!', growing: 'הסכין בדרך! זוזו קצת.', board: 'פטיש! רק נקישה בצד.', bill: 'סליחה, קופה. זה בשביל החלום.' },
}
const forName = (name) => (name === SETUP.noName ? '' : ` בשביל ${sipi(name)}`)
export const KARD = {
  open: 'ליצור כרטיס לשיתוף', titleStart: 'יצאנו לדרך!', titleFull: 'קדימה, תראו לכולם!', lineStart: 'שתפו את היום הראשון, ואולי מישהו יחסוך יחד איתכם.', lineFull: 'אולי זה מידבק, ועוד אנשים יתחילו לחסוך.',
  selfie: 'לצלם סלפי', again: 'לצלם שוב', remove: 'להסיר את הסלפי', share: 'שיתוף', save: 'שמירה בטלפון', later: 'אולי אחר כך', saved: 'הכרטיס נשמר.',
  note: 'הכרטיס הזה נוצר כאן, בטלפון שלכם. Punô לא שומר תמונות, ולא מופיע בו שום סכום.',
  start: ['החיסכון שלי', 'מתחיל היום!'], startLine: (name) => `התחלתי לחסוך${forName(name)}. אין דרך חזרה!`, first: (c) => [`${c.kind === 'board' ? 'הפקדה' : unitOf(c)} 1`, `מתוך ${c.circles.length}`],
  full: ['הקופה שלי', 'מלאה!'], fullLine: (name) => `חסכתי${forName(name)}. מטבע אחרי מטבע, הגעתי!`,
  early: ['פתחתי את', 'הקופה שלי!'], alt: 'הכרטיס שלכם לשיתוף',
  invite: 'עכשיו תורכם! חוסכים ב', text: 'עכשיו תורכם! מתחילים לחסוך עם Punô: https://puno-iponchallenge.vercel.app',
}

export const COMMON = { cancel: 'ביטול', close: 'סגירה', save: 'שמירה', back: 'חזרה', dot: '.' }
export const MONEY = {
  title: 'להוסיף או להוציא', what: 'מה קרה?', extra: 'תוספת', out: 'הוצאתי כסף', amount: 'כמה?',
  extraHint: 'זה מעבר להפקדות הרגילות, ונכנס ישר לסכום הכולל.',
  from: 'הכסף נחסך כי...', choose: 'בחרו אחד', skipped: ['הלכתי ברגל', 'הבאתי אוכל מהבית', 'קיבלתי בונוס', 'עשיתי עבודה נוספת', 'אני בדיאטה, בסדר?', 'אולי שכחתי חשבון'],
  other: 'משהו אחר', otherHint: 'כתבו כאן', otherBack: 'לבחור מהרשימה',
  outHint: 'לא לדאוג, נשלים את זה. התוספות יורדות קודם, ואז ההפקדות האחרונות.',
  spent: 'חלק מהכסף הזה כבר הוצא, ולכן לא יישאר מספיק.',
  tooMuch: (a) => `בקופה יש רק ${peso(a)}.`, extraDone: (a, note) => `${note ? `${kusa(note)}: ${peso(a)}` : `תוספת של ${peso(a)}`}, בפנים!`, outDone: (a) => `הוצאו ${peso(a)}. ממשיכים לחסוך.`,
}
export const ENTRY = {
  title: (c, e) => (e.n || e.was ? isa(c, e.n ?? e.was) : e.type === 'extra' ? e.note ?? 'תוספת' : 'הוצאה'), date: 'באיזה יום?', time: 'באיזו שעה?',
  when: (e) => `${day(e.date)}${e.time ? `, ${clock(e.time)}` : ''}`,
  dateError: 'רק היום או קודם.', changed: 'השינוי נשמר.', change: 'שינוי', delete: 'מחיקה', deleted: 'נמחק.',
}
export const MOVE = {
  title: 'הזזת התאריכים', act: 'להזיז', done: 'התאריכים הוזזו. ממשיכים.', row: 'להפקדות שהוחמצו',
  first: (c, x) => `${isa(c, x.n)}, ${peso(x.amount)}, התאריך החדש:`, rest: 'השאר באות אחריה, כמו תור בתחנת רכבת.', last: 'ההפקדה האחרונה:', goal: (a) => `היעד נשאר אותו דבר: ${peso(a)}.`,
}
export const REMIND = {
  title: 'תזכורת', row: (time) => (time ? `נקבעה לשעה ${clock(time)}` : 'עוד אין. בואו נקבע אחת.'), time: 'באיזו שעה?',
  line: (c, first) => `נוסיף ללוח השנה בטלפון תזכורת להפקדות של ${sipi(c.name)}, החל מ-${fullDay(first)}.`,
  google: 'הוספה ליומן Google', mine: 'הוספה ליומן שלי', other: 'אפליקציית יומן אחרת',
  note: 'היא פועלת לפי הגדרות ההתראה ביומן Google שלכם (בדרך כלל 30 דקות לפני כל הפקדה). אפשר לשנות אותן לפני שמוסיפים את התזכורת.', moveFirst: 'קודם הזיזו את התאריכים, כדי שתהיה הפקדה הבאה להזכיר.',
  ask: 'שמרתם את זה ביומן?', askText: 'כל קופה צריכה תזכורת, כדי שהחיסכון יהפוך להרגל.', yes: 'כן, נקבעה', have: 'כבר יש לי תזכורת לזה',
  event: (c) => `הפקדה: ${c.name}`, details: (url) => `שימו את הכסף בקופה, בבנק או בארנק הדיגיטלי, ואז הקישו על להפקיד ב-Punô: ${url}`,
}
export const TIPS = {
  title: 'הוספה למסך הבית', text: 'שימו את הסמל במסך הבית כדי לפתוח מהר יותר', add: 'הוספת הסמל', later: 'אולי אחר כך',
  iphone: 'ב-Safari הקישו על ”שיתוף“, ואז על ”הוסף למסך הבית“.', android: 'בתפריט הדפדפן הקישו על ”הוספה למסך הבית“ או על ”התקנת האפליקציה“.',
}

export const LIST = {
  title: 'היסטוריה', line: 'כאן אין חובות. רק חסכונות.', slide: 'החליקו שמאלה לשינוי, ימינה למחיקה.', saved: (a) => `נחסכו ${peso(a)}`, empty: 'עוד אין כאן כלום. קדימה, להפקדה הראשונה!',
  earlier: 'קופות קודמות', status: { finished: 'הסתיימה', stopped: 'מושהית' }, of: (a, goal) => `${peso(a)} מתוך ${peso(goal)}`,
  each: 'נחסך בכל חודש', resume: 'להמשיך', busy: 'כבר יש לכם שלוש קופות פעילות. סיימו או השהו אחת כדי להמשיך עם זו.', delete: 'מחיקת האתגר',
}
export const SETTINGS = {
  title: 'הגדרות', stop: 'להשהות את הקופה הזו', stopSub: 'הפסקה קצרה מהחיסכון', early: 'לפתוח את הקופה עכשיו', earlySub: 'גם אם היא עוד לא מלאה',
  sound: 'מוזיקה וצלילים', soundOn: 'פועל, עם כל הצלילים', soundOff: 'כבוי. ששש, החיסכון הוא סוד.',
  record: 'הנתונים שלכם ב-Punô', backup: 'גיבוי', backupSub: 'עוד אין גיבוי. שמרו אותו כקובץ.', lastBackup: (d) => `גיבוי אחרון: ${fullDay(d)}`, restore: 'שחזור גיבוי', restoreSub: 'פתיחת קובץ גיבוי',
  note: 'כל הנתונים שלכם שמורים רק בטלפון הזה. גבו אותם מדי פעם, כדי שלא יאבדו!',
  privacy: 'פרטיות (באנגלית)',
}
export const WIKA = {
  title: 'שפה ומטבע', both: 'Language and currency', wika: 'שפה (Language)', pera: 'מטבע (Currency)',
  note: 'המטבע שתבחרו יחול על הקופה הבאה. קופות שכבר התחלתם נשארות במטבע שלהן.',
}
export const DONE = { finished: 'האתגר הסתיים!', stopped: (name) => `${sipi(name)} בהפסקה.`, resumed: 'חוזרים לחסוך!', restored: 'הגיבוי שוחזר.', backup: 'הגיבוי נשמר.' }
const ringing = 'התזכורת תמשיך לצלצל, אז מחקו אותה מהיומן.'
export const WARN = {
  stop: (name) => `להשהות את ${sipi(name)}?`, stopText: `הסכום וההיסטוריה נשארים שמורים, ואפשר להמשיך בכל זמן. ${ringing}`, stopKeep: 'להמשיך לחסוך', stopAct: 'להשהות',
  early: (name) => `לפתוח את ${sipi(name)} עכשיו?`, earlyText: (c, a) => `${a ? `יש בה רק ${peso(a)}` : 'עוד אין בה כלום'}, והיעד הוא ${peso(c.goal)}. פתיחה מסיימת את האתגר ומעבירה אותו להיסטוריה. ${ringing}`, earlyKeep: 'עוד לא', earlyAct: 'לפתוח',
  backup: 'הגיבוי נשמר?', backupText: (file) => `חפשו את ${kusa(file)} בהורדות בטלפון.`, backupKeep: 'לא', backupAct: 'כן, נשמר',
  entry: (title, a) => `למחוק את ${kusa(title)}, ${a}?`, entryText: (e) => (e.type === 'out' ? `${peso(e.amount)} חוזרים לחיסכון שלכם.` : `החיסכון שלכם יקטן ב-${peso(e.amount)}${e.n ? ', והמספר ייפתח שוב' : ''}.`),
  delete: (name) => `למחוק את ${sipi(name)}?`, deleteText: 'כל ההיסטוריה שלה תימחק גם היא. אי אפשר לבטל את זה.', deleteKeep: 'להשאיר', deleteAct: 'למחוק',
  replace: 'להחליף את מה שבטלפון הזה?', replaceText: (c, a) => `בגיבוי: ${c ? `${kusa(c.name)}, נחסכו ${peso(a)}` : 'אין אתגר פעיל'}. הוא יחליף את כל מה שנמצא כאן עכשיו, ואי אפשר לבטל את זה.`, replaceKeep: 'להשאיר את מה שכאן', replaceAct: 'להחליף',
  finish: (name) => `לסיים את ${sipi(name)}?`, finishText: 'הקופה תעבור להיסטוריה, ואי אפשר יהיה להפקיד בה עוד.', finishKeep: 'עוד לא', finishAct: 'לסיים',
  notSaved: 'לא נשמר', notSavedText: 'אין מקום בטלפון, או שהשמירה חסומה.', notSavedAct: 'לגבות עכשיו',
  badFile: 'אי אפשר לפתוח את הקובץ הזה', badFileText: 'זה לא גיבוי של Punô, או שהוא פגום.', unchanged: 'שום דבר לא השתנה.',
}
