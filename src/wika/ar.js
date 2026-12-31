// Every caption in Arabic, in the order of words-en.js. Checked by no native speaker yet.
// The ceramic bank is a pig in the picture, but it is not called one here, and nothing speaks of draws or luck.
import { clock, day, fullDay, money, peso } from '../format.js'
import { droppedOf, ilan, isaOf, laki, reachedOf, shakeOf } from '../sabi.js'

// A name or an address of any script keeps its own direction, so it does not turn the sentence around.
const kusa = (text) => `\u2068${text}\u2069`, sipi = (name) => `«${kusa(name)}»`

export const APP = {
  name: 'Punô، تحدّي الادخار',
  title: ['حصّالتي', 'الرقمية'],
  pitch: ['صار الادخار أسهل!', 'ألكانسيا هي الحصّالة الفلبينية. وهذه تتسع لها راحة يدك!'],
  start: 'ابدأ الادخار',
  restore: 'ادّخرت هنا من قبل؟ استعد سجلّك.',
  again: 'هل ندّخر من جديد؟',
  againOld: 'متابعة حصّالة سابقة', againNew: 'حصّالة جديدة هذه المرة',
  moved: 'انتقل Punô إلى مكان جديد.', movedText: (url) => `عنوانه الآن ${kusa(url)}. تنتقل مدّخراتك معك ما دام الاتصال متوفرًا.`, movedAct: 'افتح Punô الجديد',
  heroAlt: 'امرأة تُسقط قطعة نقدية في حصّالة من علبة معدنية',
  lolaAlt: 'جدّة تحتضن حصّالتها الممتلئة',
}
export const TABS = [['home', 'الحصّالة', 'alkansya'], ['tansan', 'الأغطية', 'tansan'], ['history', 'السجلّ', 'listahan'], ['settings', 'الإعدادات', 'ayos']]

export const LIPAT = {
  title: 'حصّالاتك', now: 'مفتوحة الآن', add: 'إضافة حصّالة', full: 'لديك ثلاث حصّالات جارية. أنهِ واحدة أو أوقفها مؤقتًا قبل إضافة أخرى.',
  old: 'متابعة حصّالة سابقة؟',
}

export const PICK = 'اختر حصّالة'
export const KINDS = {
  same: { title: 'علبة معدنية', what: 'المبلغ نفسه في كل مرة.', open: 'افتح العلبة!' },
  growing: { title: 'خيزران', what: 'يزيد شيئًا فشيئًا، أو يقلّ، أو بلا ترتيب.', open: 'شُقّ الخيزران!' },
  board: { title: 'صندوق خشبي', get what() { return `اختر رقمًا وأودع المبلغ نفسه. من ${laki(1)} إلى ${laki(100)}، كل رقم مرة واحدة.` }, open: 'افتح الصندوق!' },
  bill: { title: 'حصّالة خزفية', get what() { return this.whatOf(money().first.bill) }, whatOf: (a) => `خبّئ كل ورقة نقدية من فئة ${peso(a)} تصل إليك. تمتلئ الحصّالة وتزيد مدّخراتك.`, open: 'اكسر الحصّالة!' },
}

export const SETUP = {
  name: 'أدّخر من أجل...', namePlaceholder: 'هاتف جديد', noName: 'ادخار فقط',
  often: 'سأدّخر كل...',
  daily: ['يوم', 'فكّة بسيطة، يومًا بعد يوم.'], weekly: ['أسبوع', 'مرة في الأسبوع.'], biweekly: ['راتب', 'فور وصول الراتب، قبل أن ينتهي.'], monthly: ['شهر', 'مع الفواتير الشهرية.'],
  daily365: 'تحدّي الادخار لمدة 365 يومًا.',
  payday: 'متى يصل الراتب؟', semi: 'يوم 15 وآخر الشهر', every2: 'كل أسبوعين',
  amount: 'في كل مرة سأودع...', least: 'أصغر مبلغ سأودعه...', leastHint: 'ويزيد كل إيداع بهذا المقدار أيضًا.',
  quick: 'اختيار سريع', get amountError() { return `من ${peso(money().least)} إلى ${peso(money().most)} فقط.` },
  order: 'أريد أن أبدأ بـ...', small: 'الأصغر', big: 'الأكبر', mix: 'بلا ترتيب',
  ends: (c) => [c.circles[0], c.circles.at(-1)].map((x) => `${isa(c, x.n)}: ${peso(x.amount)}.`).join(' '),
  mixed: (c) => `مفاجأة في كل مرة: من ${peso(c.amount)} إلى ${peso(Math.max(...c.circles.map((x) => x.amount)))}، بلا أي ترتيب.`,
  bill: 'أي ورقة نقدية ستخبّئ؟',
  start: 'سأبدأ في...', startError: 'اختر اليوم أو يومًا بعده.',
  plan: 'وعدي', full: 'سأدّخر', reason: 'من أجل',
  firstDrop: 'أول يوم', lastDrop: 'آخر يوم', count: 'الإيداعات',
  countOf: (n, often) => `${n}، ${often}`, countBoard: '100 رقم، بلا مواعيد تفوت', countBill: (a) => `100 ورقة من فئة ${peso(a)}`,
  go: 'لنبدأ!', sum: 'هو ما سأدّخره',
}
export const HOW_OFTEN = { daily: 'كل يوم', weekly: 'كل أسبوع', biweekly: 'كل أسبوعين', semi: 'يوم 15 وآخر يوم في الشهر', monthly: 'كل شهر' }
const UNIT = { daily: 'اليوم', weekly: 'الأسبوع', biweekly: 'الراتب', semi: 'الراتب', monthly: 'الشهر' }
const unitOf = (c) => ({ board: 'الرقم', bill: 'الورقة' }[c.kind] ?? UNIT[c.freq])
export const isa = isaOf((c, n) => `${unitOf(c)} ${n}`)

export const HOME = {
  region: 'حصّالتك', goal: 'الهدف', meter: 'المدّخر حتى الآن',
  drop: (a) => `إيداع ${peso(a)}`, hide: (a) => `تخبئة ${peso(a)}`,
  today: 'اليوم', on: (d) => day(d), bill: 'متى وصلتك ورقة',
  finishWith: (a) => `إنهاء بمبلغ ${peso(a)}`,
  allIn: 'اكتملت كل الإيداعات', allInLine: 'سُحب بعض المال، لذلك لم تمتلئ بعد. أضف المزيد أو أنهِها هنا.',
  pick: 'اختر رقمًا', pickLine: 'أودع هذا المبلغ، ثم اضغط على الرقم هنا.', picked: (list) => `أُودع اليوم: ${list}`, pickedLine: 'ما زال هناك مكان لرقم آخر إن أردت.',
  missed: (n, a) => `إيداعات فائتة (${n}): ${peso(a)}`, missedLine: 'لا فوائد ولا لوم. أودعها متى استطعت.', dropOld: (c, x) => `إيداع ${isa(c, x.n)}، ${peso(x.amount)}`,
  drops: 'إيداعاتك', count: (done, all) => `${done} من ${all}`, each: (a) => `${peso(a)} في كل مرة`, get board() { return `من ${laki(1)} إلى ${laki(100)}` },
  page: (c, a, b, all) => `${unitOf(c)} ${a} - ${b}${all ? ` من ${all}` : ''}`, loose: (a) => `إضافي: ${peso(a)}`,
  cell: (what, done, due) => `${what}، ${done ? 'تم الإيداع' : `ليس بعد${due ? `، ${day(due)}` : ''}`}`,
  more: 'إضافة أو سحب', streak: (n) => `${n} على التوالي!`, rest: (n, d) => `${n} على التوالي! الموعد القادم: ${day(d)}.`,
}
export const PAANO = {
  title: 'كيف تعمل؟', open: 'طريقة استخدام الحصّالة',
  steps: (c, paged) => [
    ['alkansya', 'الإيداع', c.kind === 'board' ? 'اضغط على رقم بعد أن تضع المبلغ نفسه جانبًا.' : 'اضغط على الزر الأصفر بعد أن تضع المال جانبًا. ويمكنك الضغط على الرقم نفسه أيضًا.'],
    paged && ['swipe', 'التمرير', 'يمينًا أو يسارًا لرؤية بقية الإيداعات.'],
    ['dagdag', 'الإضافة', 'لديك فكّة زائدة؟ تسقط إلى القاع تحت الأرقام.'],
    ['listahan', 'حصّالات أخرى', 'اضغط على الاسم في الأعلى للتبديل أو لإضافة حصّالة، حتى ثلاث.'],
    ['magnet', 'السحب', 'إذا سحبت مالًا يُخصم الإضافي أولًا. وإن لم يكفِ، تُخصم آخر الإيداعات وتُفتح أرقامها من جديد.'],
  ].filter(Boolean),
}
export const shake = shakeOf(
  [[0, 'هزّة، هزّة… لا صوت بعد.'], [1e-9, 'رنّة! هناك شيء في الداخل.'], [10, 'رنّة ورنّة! بدأت تُصدر صوتًا.'], [25, 'صوتها يعلو. لا تدع إخوتك يسمعون.'],
    [50, 'نصف الطريق! ثقيلة كجفونك بعد الغداء.'], [75, 'ممتلئة جدًا. بالكاد يُسمع لها صوت.'], [92, 'بقي القليل فقط!']],
  [[0, 'هزّة، هزّة… الحصّالة ما زالت جائعة.'], [1e-9, 'خشخشة! هناك أوراق نقدية في الداخل.'], [10, 'خشخشة وخشخشة. وزنها يزيد.'], [25, 'تمتلئ شيئًا فشيئًا.'],
    [50, 'نصف الطريق! ما أثقلها.'], [75, 'ممتلئة جدًا. بالكاد تقف.'], [92, 'لقمة واحدة بعد!']],
)

const PASOK = [' في الحصّالة!', ' في الحصّالة! في مكان ما كوب شاي بالحليب زعلان.', ' في الحصّالة! ما أجمل هذا الصوت.', ' في الحصّالة! لا شراء متسرّع اليوم.', ' في الحصّالة! ستشكر نفسك في المستقبل.', ' في الحصّالة! خسرت سلة التسوّق.',
  ' في الحصّالة! خطوات صغيرة وأحلام كبيرة!', ' في الحصّالة! إرادتك قوية فعلًا!', ' في الحصّالة! خطوة أقرب إلى الهدف!', ' في الحصّالة! وضع التوفير: يعمل!', ' في الحصّالة! لا رجوع الآن!',
  ' في الحصّالة! محفظتك تقول شكرًا!', ' في الحصّالة! ليس كل تخفيض يستحق الشراء!', ' في الحصّالة! ما أجمل الالتزام!', ' في الحصّالة! شيئًا فشيئًا ستصل!', ' في الحصّالة! قليل دائم خير من كثير منقطع!']
export const dropped = droppedOf(PASOK, (row) => HOME.streak(row))

export const reached = reachedOf(
  [[100, 'هذا تقدّم جميل!'], [500, 'صار الأمر جدّيًا!'], [1000, 'أول ألف!', 'مستوى جديد!'], [2000, 'انظر كيف تكبر!'], [5000, 'لا شيء يوقفك!'], [10000, 'ستفرح بهذا كثيرًا في المستقبل!']],
  [[25, 'واصل!'], [50, 'نصف الطريق إلى حلمك!'], [75, 'بقي القليل!'], [100, 'ادخار أسطوري!']],
  (a, line) => `وصلت إلى ${a}! ${line}`, (percent, line) => `اكتمل ${percent}%! ${line}`,
)

export const TANSAN = {
  title: 'أغطية الزجاجات', line: 'كان الأطفال في الفلبين يجمعونها من الشارع. أما أنت فتحصل عليها بالادخار.', count: (n, all) => `لديك ${n} من ${all}`,
  next: 'الغطاء التالي:', got: 'حصلت عليه', not: 'ليس بعد',
  row: (n) => `${n} على التوالي`, rowLine: 'لم يفتك أي إيداع. واصل!',
}
const drops = (n) => `الإيداعات المتبقية: ${n}`, left = (a) => `يتبقى ${peso(a)}`
export const BADGES = {
  buena: { name: 'البداية', how: 'أول إيداع لك', left: drops },
  pito: { name: 'سبعة متتالية', how: '7 إيداعات دون انقطاع', left: drops },
  tipid: { name: 'موفّر ماهر', how: '3 إضافات من مال لم تصرفه', left: (n) => `الإضافات المتبقية من مال لم تصرفه: ${n}` },
  bawi: { name: 'عودة قوية', how: 'تعويض إيداع فائت' },
  dosena: { name: 'دزينة', how: '12 إيداعًا دون انقطاع', left: drops },
  libo: { get name() { return ilan(1000, 'ألف') }, get how() { return `الوصول إلى ${laki(1000)}` }, left },
  sandaan: { name: 'مئة', how: '100 إيداع في المجموع', left: drops },
  kalahati: { name: 'نصف الطريق', how: 'الوصول إلى نصف الهدف', left },
  tibay: { name: 'محكمة الإغلاق', how: 'نصف الطريق دون أي سحب' },
  sampu: { get name() { return ilan(10000, 'عشرة آلاف') }, get how() { return `الوصول إلى ${laki(10000)}` }, left },
  puno: { name: 'ممتلئة تمامًا', how: 'ملء حصّالة كاملة', left },
  isapa: { name: 'واحدة أخرى', how: 'الإيداع في حصّالة ثانية' },
}

export const FULL = {
  title: 'امتلأت!', line: (name) => `لم يعد يُسمع لها صوت. من أجل ${sipi(name)}.`, open: 'بعض الإيداعات ما زالت مفتوحة، لكنك بلغت الهدف.',
  title2: 'ها هي!', line2: (c) => `منذ ${fullDay(c.start)} وأنت تودع مرة بعد مرة. حان وقت أخذها.`, warn: (name) => `تذكير: هذا من أجل ${sipi(name)}، لا لعزومة الحيّ كله.`,
  finish: 'إنهاء التحدّي', got: 'أخذتها', closedAlt: 'حصّالة ممتلئة يبرز منها آخر إيداع', openAlt: 'حصّالة مفتوحة تفيض بالمال',
}

export const BUKAS = {
  silip: 'لنلقِ نظرة على الداخل أولًا…', laktaw: 'تخطٍّ', saya: 'امرأة ترفع ذراعيها فرحًا',
  gamit: { same: 'فتّاحة العلب من فضلك!', growing: 'حان دور السكين! ابتعد قليلًا.', board: 'المطرقة! طرقة خفيفة على الجانب.', bill: 'عذرًا أيتها الحصّالة. من أجل الحلم.' },
}
const forName = (name) => (name === SETUP.noName ? '' : ` من أجل ${sipi(name)}`)
export const KARD = {
  open: 'اصنع بطاقة للمشاركة', titleStart: 'انطلقنا!', titleFull: 'هيّا، شاركها!', lineStart: 'شارك يومك الأول، فقد يدّخر معك أحدهم.', lineFull: 'قد تنتقل العدوى ويبدأ غيرك بالادخار.',
  selfie: 'التقط صورة ذاتية', again: 'إعادة الالتقاط', remove: 'إزالة الصورة', share: 'مشاركة', save: 'حفظ في الهاتف', later: 'ربما لاحقًا', saved: 'حُفظت البطاقة.',
  note: 'صُنعت هذه البطاقة على هاتفك. لا يحتفظ Punô بأي صور، ولا يظهر فيها أي مبلغ.',
  start: ['بدأتُ', 'الادخار اليوم!'], startLine: (name) => `أدّخر${forName(name)}. لا تراجع!`, first: (c) => [`${c.kind === 'board' ? 'الإيداع' : unitOf(c)} 1`, `من ${c.circles.length}`],
  full: ['حصّالتي', 'امتلأت!'], fullLine: (name) => `ادّخرت${forName(name)}. قطعة بعد قطعة، وصلت!`,
  early: ['فتحتُ', 'حصّالتي!'], alt: 'بطاقتك للمشاركة',
  invite: 'دورك الآن! ابدأ الادخار على', text: 'دورك الآن! ابدأ الادخار مع Punô: https://puno-iponchallenge.vercel.app',
}

export const COMMON = { cancel: 'إلغاء', close: 'إغلاق', save: 'حفظ', back: 'رجوع', dot: '.' }
export const MONEY = {
  title: 'إضافة أو سحب', what: 'ماذا حدث؟', extra: 'إضافة مبلغ', out: 'سحبت بعض المال', amount: 'كم المبلغ؟',
  extraHint: 'هذا زيادة على إيداعاتك، ويُضاف مباشرة إلى المجموع.',
  from: 'وفّرت هذا لأنني...', choose: 'اختر واحدًا', skipped: ['مشيت بدل الركوب', 'أحضرت غدائي معي', 'حصلت على مكافأة', 'عملت عملًا إضافيًا', 'أتّبع حمية، حسنًا', 'ربما نسيت فاتورة'],
  other: 'سبب آخر', otherHint: 'اكتبه هنا', otherBack: 'الاختيار من القائمة',
  outHint: 'لا تقلق، سنعوّضه. يُخصم الإضافي أولًا، ثم آخر الإيداعات.',
  spent: 'سُحب جزء من هذا المال من قبل، ولن يبقى ما يكفي.',
  tooMuch: (a) => `في الحصّالة ${peso(a)} فقط.`, extraDone: (a, note) => `${note ? `${kusa(note)}: ${peso(a)}` : `إضافة ${peso(a)}`}، في الحصّالة!`, outDone: (a) => `سُحب ${peso(a)}. نواصل الادخار.`,
}
export const ENTRY = {
  title: (c, e) => (e.n || e.was ? isa(c, e.n ?? e.was) : e.type === 'extra' ? e.note ?? 'إضافي' : 'سحب'), date: 'أي يوم؟', time: 'أي ساعة؟',
  when: (e) => `${day(e.date)}${e.time ? `، ${clock(e.time)}` : ''}`,
  dateError: 'اليوم أو قبله فقط.', changed: 'تم التغيير.', change: 'تغيير', delete: 'حذف', deleted: 'تم الحذف.',
}
export const MOVE = {
  title: 'تأجيل المواعيد', act: 'تأجيل', done: 'تم التأجيل. نواصل من جديد.', row: 'للإيداعات الفائتة',
  first: (c, x) => `ينتقل ${isa(c, x.n)}، ${peso(x.amount)}، إلى`, rest: 'وتتبعه البقية كما في طابور المحطة.', last: 'آخر إيداع سيكون في', goal: (a) => `الهدف لا يتغيّر: ${peso(a)}.`,
}
export const REMIND = {
  title: 'تذكير', row: (time) => (time ? `مضبوط على ${clock(time)}` : 'لا يوجد بعد. لنضبط واحدًا.'), time: 'أي ساعة؟',
  line: (c, first) => `لنضف تذكيرًا إلى تقويم هاتفك بإيداعات ${sipi(c.name)}، بدءًا من ${fullDay(first)}.`,
  google: 'إضافة إلى تقويم Google', mine: 'إضافة إلى تقويمي', other: 'تطبيق تقويم آخر',
  note: 'يتبع إعدادات التنبيه في تقويم Google لديك (عادة قبل كل إيداع بـ 30 دقيقة). يمكنك تغييرها قبل إضافة التذكير.', moveFirst: 'أجّل المواعيد أولًا ليكون هناك إيداع قادم نذكّرك به.',
  ask: 'هل حفظته في تقويمك؟', askText: 'كل حصّالة تحتاج إلى تذكير ليصبح الادخار عادة.', yes: 'نعم، تم ضبطه', have: 'لديّ تذكير لهذا من قبل',
  event: (c) => `إيداع: ${c.name}`, details: (url) => `ضع المال في حصّالتك أو البنك أو محفظتك الإلكترونية، ثم اضغط على إيداع في Punô: ${url}`,
}
export const TIPS = {
  title: 'إضافة إلى الشاشة الرئيسية', text: 'ضع الأيقونة على الشاشة الرئيسية لتفتحه أسرع', add: 'إضافة الأيقونة', later: 'ربما لاحقًا',
  iphone: 'في Safari اضغط على «مشاركة» ثم «إضافة إلى الشاشة الرئيسية».', android: 'في قائمة المتصفح اضغط على «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».',
}

export const LIST = {
  title: 'السجلّ', line: 'لا ديون هنا. مدّخرات فقط.', slide: 'اسحب إلى اليسار للتغيير، وإلى اليمين للحذف.', saved: (a) => `المدّخر: ${peso(a)}`, empty: 'لا شيء هنا بعد. ابدأ بأول إيداع!',
  earlier: 'حصّالات سابقة', status: { finished: 'منتهية', stopped: 'متوقفة مؤقتًا' }, of: (a, goal) => `${peso(a)} من ${peso(goal)}`,
  each: 'المدّخر كل شهر', resume: 'متابعة', busy: 'لديك ثلاث حصّالات جارية. أنهِ واحدة أو أوقفها مؤقتًا لمتابعة هذه.', delete: 'حذف التحدّي',
}
export const SETTINGS = {
  title: 'الإعدادات', stop: 'إيقاف هذه الحصّالة مؤقتًا', stopSub: 'استراحة من الادخار', early: 'فتح الحصّالة الآن', earlySub: 'حتى لو لم تمتلئ بعد',
  sound: 'الموسيقى والأصوات', soundOn: 'مفعّلة، مع كل الأصوات', soundOff: 'مغلقة. هس، الادخار سرّ.',
  record: 'سجلّك في Punô', backup: 'نسخة احتياطية', backupSub: 'لا توجد نسخة بعد. احفظها كملف.', lastBackup: (d) => `آخر نسخة: ${fullDay(d)}`, restore: 'استعادة نسخة احتياطية', restoreSub: 'فتح ملف نسخة احتياطية',
  note: 'سجلّك كله محفوظ على هذا الهاتف فقط. خذ نسخة احتياطية من حين لآخر حتى لا تفقده!',
  privacy: 'الخصوصية (بالإنجليزية)',
}
export const WIKA = {
  title: 'اللغة والعملة', both: 'Language and currency', wika: 'اللغة (Language)', pera: 'العملة (Currency)',
  note: 'العملة التي تختارها لحصّالتك القادمة. أما التي بدأتها فتبقى بعملتها.',
}
export const DONE = { finished: 'انتهى التحدّي!', stopped: (name) => `${sipi(name)} في استراحة.`, resumed: 'عدنا إلى الادخار!', restored: 'استُعيدت نسختك الاحتياطية.', backup: 'حُفظت النسخة الاحتياطية.' }
const ringing = 'سيستمر التذكير في الرنين، فاحذفه من تقويمك.'
export const WARN = {
  stop: (name) => `إيقاف ${sipi(name)} مؤقتًا؟`, stopText: `يبقى المجموع والسجلّ محفوظين، ويمكنك المتابعة في أي وقت. ${ringing}`, stopKeep: 'مواصلة الادخار', stopAct: 'إيقاف مؤقت',
  early: (name) => `فتح ${sipi(name)} الآن؟`, earlyText: (c, a) => `${a ? `فيها ${peso(a)} فقط` : 'لا شيء فيها بعد'}، والهدف ${peso(c.goal)}. فتحها ينهي التحدّي وينقله إلى السجلّ. ${ringing}`, earlyKeep: 'ليس بعد', earlyAct: 'فتح',
  backup: 'هل حُفظت النسخة الاحتياطية؟', backupText: (file) => `ابحث عن ${kusa(file)} في التنزيلات على هاتفك.`, backupKeep: 'لا', backupAct: 'نعم، حُفظت',
  entry: (title, a) => `حذف ${kusa(title)}، ${a}؟`, entryText: (e) => (e.type === 'out' ? `يعود ${peso(e.amount)} إلى مدّخراتك.` : `تنقص مدّخراتك بمقدار ${peso(e.amount)}${e.n ? '، ويُفتح رقمه من جديد' : ''}.`),
  delete: (name) => `حذف ${sipi(name)}؟`, deleteText: 'يُحذف سجلّها كله معها. لا يمكن التراجع عن هذا.', deleteKeep: 'إبقاء', deleteAct: 'حذف',
  replace: 'استبدال ما على هذا الهاتف؟', replaceText: (c, a) => `في النسخة الاحتياطية: ${c ? `${kusa(c.name)}، المدّخر ${peso(a)}` : 'لا يوجد تحدٍّ جارٍ'}. ستحلّ محل كل ما هو هنا الآن، ولا يمكن التراجع عن ذلك.`, replaceKeep: 'إبقاء ما هنا', replaceAct: 'استبدال',
  finish: (name) => `إنهاء ${sipi(name)}؟`, finishText: 'ينتقل إلى السجلّ، ولا يمكن الإيداع فيه بعد ذلك.', finishKeep: 'ليس بعد', finishAct: 'إنهاء',
  notSaved: 'لم يُحفظ', notSavedText: 'مساحة هاتفك ممتلئة، أو الحفظ محظور.', notSavedAct: 'نسخة احتياطية الآن',
  badFile: 'لا يمكن فتح هذا الملف', badFileText: 'ليس نسخة احتياطية من Punô، أو أنه تالف.', unchanged: 'لم يتغيّر شيء.',
}
