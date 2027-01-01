// Every caption in Turkish, in the order of words-en.js. Checked by no native speaker yet.
import { clock, day, fullDay, money, peso } from '../format.js'
import { droppedOf, ilan, isaOf, laki, reachedOf, shakeOf } from '../sabi.js'

export const APP = {
  name: 'Punô, birikim yarışı',
  title: ['Benim dijital', 'alkansya’m'],
  pitch: ['Para biriktirmek artık daha kolay!', 'Alkansya, Filipinler’in kumbarasıdır. Bu, avucuna sığar!'],
  start: 'Biriktirmeye başla',
  restore: 'Daha önce biriktirdin mi? Geri al.',
  again: 'Yine biriktirelim mi?',
  againOld: 'Eskisine devam et', againNew: 'Bu kez yeni bir alkansya',
  moved: 'Punô taşındı.', movedText: (url) => `Yeni adresi: ${url}. Bağlantın olduğu sürece birikimin de seninle taşınır.`, movedAct: 'Yeni Punô’yu aç',
  heroAlt: 'Teneke kumbaraya bozuk para atan bir kadın',
  lolaAlt: 'Dolu alkansya’sına sarılan bir büyükanne',
}
export const TABS = [['home', 'Alkansya', 'alkansya'], ['tansan', 'Kapaklar', 'tansan'], ['history', 'Geçmiş', 'listahan'], ['settings', 'Ayarlar', 'ayos']]

export const LIPAT = {
  title: 'Alkansya’ların', now: 'şimdi açık', add: 'Alkansya ekle', full: 'Zaten üç tane sürüyor. Yenisini eklemeden önce birini bitir ya da duraklat.',
  old: 'Eskisine devam edelim mi?',
}

export const UNLIMITED = {
  title: 'Punô Unlimited', what: 'İstediğin kadar alkansya', once: 'Tek ödeme. Filipin pesosu olarak alınır.',
  soon: 'Yakında', isa: 'Tek ödeme', more: 'Daha fazla bilgi',
  full: 'Ücretsiz üç alkansya’nın hepsi kullanımda.',
  why: [
    ['alkansya', 'Sınırsız sayıda alkansya', 'Hepsi aynı anda, her hayale bir tane. İlk üçü hep ücretsiz.'],
    ['salo', 'Salò: Pinoy Paluwagan', 'Tanıdıklarınla altın günü gibi sırayla biriktirme, hem de burada, Punô’da. Hâlâ hazırlıyoruz. Çıktığında yalnızca ev sahibinin Unlimited’ı olması yeterli, ek ücret yok. Davet edilenler ücretsiz katılır.'],
    ['pahinga', 'Aylık abonelik yok', 'Şimdi ödersin, biter. Sonradan hiçbir şey çekilmez.'],
    ['listahan', 'Birikimin olduğu gibi kalır', 'Attığın her para, toplamın ve geçmişin burada.'],
  ],
  buy: (a) => `${peso(a)} öde`, opening: 'Ödeme sayfası açılıyor…', again: 'Ödemeye devam et',
  how: 'GCash, Maya, QR Ph ya da kartla, PayMongo’nun sayfasında. Punô kartını ya da e-cüzdanını hiç görmez. Bu ödeme uygulama içindir, birikimine eklenmez.',
  have: 'Kurtarma kodum var',
  waiting: 'Ödemen bekleniyor', waitingText: 'Ödeme onaylanır onaylanmaz açılır. Burayı kapatıp biriktirmeye devam edebilirsin.', unpaid: 'Henüz ödemedim',
  elsewhere: 'O ödeme burada değil', elsewhereText: 'Ödediysen, ödemeye dokunduğun Punô’ya geri dön. Orada açılacak.',
  failed: 'Ödeme geçmedi', failedText: 'Yeniden deneyebilir ya da başka bir yolla ödeyebilirsin.',
  cancelled: 'Ödeme tamamlanmadı', cancelledText: 'Sorun değil. Hazır olduğunda burada.', cancel: 'Ödemeyi iptal et',
  refunded: 'Ödemen iade edildi', refundedText: 'Hiçbir şey silinmedi, bütün alkansya’ların sürüyor. Yenisini eklemek için sınır yine aynı anda üç.',
  lost: 'Unlimited’ını geri getirelim', lostText: 'Bu telefon artık tanınmıyor. Yeniden açmak için kurtarma kodunu gir.',
  stale: 'Uzun süredir internet yok', staleText: 'Unlimited’ını yeniden denetleyebilmemiz için bir anlığına bağlan. Alkansya’ların çalışmaya devam ediyor.', retry: 'Yeniden dene',
  done: 'Unlimited artık senin!', doneText: 'Teşekkürler! İstediğin kadar alkansya ekle.', add: 'Alkansya ekle',
  doneToast: 'Punô Unlimited açıldı!',
  row: (a) => `${peso(a)}, tek ödeme`, rowOwned: 'Açık. Teşekkürler!',
  problem: { slow: 'Çok fazla deneme oldu. Bir saat ara ver.', other: 'Sunucuya ulaşılamıyor. Bağlantını kontrol edip yeniden dene.' },
}
export const CODE = {
  title: 'Kurtarma kodu', make: 'Kurtarma kodu oluştur', makeAgain: 'Yeni kurtarma kodu oluştur',
  why: 'Telefon değiştirirsen ya da uygulama silinirse tek anahtarın bu. Punô’da e-posta ya da şifre yok.',
  row: 'Yeni telefon için', rowNone: 'Henüz yok. Şimdi oluştur.',
  replace: 'Yenisini oluşturunca eskisi çalışmaz.', act: 'Kodu oluştur', making: 'Oluşturuluyor…',
  once: 'Yalnızca bir kez gösterilir. Yalnız senin gördüğün bir yerde sakla: kod kimdeyse Unlimited onda.',
  copy: 'Kopyala', copied: 'Kopyalandı!', save: 'Dosya olarak kaydet', kept: 'Sakladım',
  fileText: (code) => `Punô Unlimited kurtarma kodu\n\n${code}\n\nYeni telefonda: Punô’yu aç, ${SETTINGS.title}, ${UNLIMITED.have}.\nKimseye verme.\n`,
  enter: 'Kurtarma kodunu gir', label: 'Kurtarma kodun', hint: 'PUNO ile başlar. Küçük harf olur, tireleri yazmasan da olur.', restore: 'Unlimited’ı geri getir', restoring: 'Kontrol ediliyor…',
  notRecord: 'Bu yalnızca Unlimited’ı geri getirir. Birikimin için yedek dosyanı kullan.',
  wrong: 'Kod uyuşmuyor. Lütfen yeniden kontrol et.', refunded: 'Bu kodun Unlimited ödemesi iade edildi.', slow: 'Çok fazla yanlış deneme. Bir saat sonra yeniden dene.',
}

export const PICK = 'Bir alkansya seç'
export const KINDS = {
  same: { title: 'Teneke kutu', what: 'Her seferinde aynı tutar.', open: 'Kutuyu aç!' },
  growing: { title: 'Bambu', what: 'Gittikçe artan, gittikçe azalan ya da karışık.', open: 'Bambuyu yar!' },
  board: { title: 'Tahta sandık', get what() { return `Bir sayı seç, o kadar at. En az ${laki(1)}, en çok ${laki(100)}, her biri bir kez.` }, open: 'Sandığı aç!' },
  bill: { title: 'Domuz kumbara', get what() { return this.whatOf(money().first.bill) }, whatOf: (a) => `Eline geçen her ${peso(a)} banknotu sakla. Kumbara şişsin, sen zenginleş.`, open: 'Kumbarayı kır!' },
  dates: { title: 'Eski duvar takvimi', what: 'Bütün ay kapanana kadar her güne katlanmış bir banknot.', whatOf: (a) => `Bütün ay kapanana kadar her güne katlanmış bir ${peso(a)} banknot.`, open: 'Hepsini topla!' },
  bottle: { title: 'Plastik şişe', what: 'Hangi bozukluk olursa, ne zaman olursa. Boğazına kadar doldur.', open: 'Şişeyi kes!' },
}

export const SETUP = {
  name: 'Şunun için biriktiriyorum...', namePlaceholder: 'Yeni telefon', noName: 'Öylesine birikim',
  often: 'Ne sıklıkla biriktireceğim...',
  daily: ['Her gün', 'Her gün biraz bozukluk.'], weekly: ['Haftalık', 'Haftada bir.'], biweekly: ['Maaş günü', 'Maaş günü, bitmeden önce.'], monthly: ['Aylık', 'Faturalarla birlikte.'],
  daily365: '365 günlük birikim yarışı.',
  payday: 'Maaş günün ne zaman?', semi: 'Ayın 15’i ve sonu', every2: '2 haftada bir',
  amount: 'Her seferinde atacağım...', least: 'Atacağım en küçük tutar...', leastHint: 'Her atış da bu kadar artar.',
  quick: 'Hızlı seçim', get amountError() { return `En az ${peso(money().least)}, en çok ${peso(money().most)}.` },
  order: 'Şununla başlamak istiyorum...', small: 'En küçük', big: 'En büyük', mix: 'Karışık',
  ends: (c) => [c.circles[0], c.circles.at(-1)].map((x) => `${isa(c, x.n)}: ${peso(x.amount)}.`).join(' '),
  mixed: (c) => `Kura çeker gibi, karışık sırayla: en az ${peso(c.amount)}, en çok ${peso(Math.max(...c.circles.map((x) => x.amount)))}.`,
  bill: 'Hangi banknotu saklayacaksın?',
  months: 'Her günü şu kadar süre kapatacağım:', monthsOf: { 1: '1 ay', 3: '3 ay', 6: '6 ay', 12: '1 yıl' }, monthsHint: (n, a) => `${n} gün, her biri ${peso(a)}.`,
  goal: 'Şuraya kadar doldurmak istiyorum:', goalHint: 'Hedefe varana kadar her seferinde istediğin kadar at.',
  start: 'Başlayacağım gün...', startError: 'Bugünü ya da sonraki bir günü seç.',
  plan: 'Sözüm', full: 'Biriktireceğim', reason: 'Ne için',
  firstDrop: 'İlk gün', lastDrop: 'Son gün', count: 'Atışlar',
  countOf: (n, often) => `${n}, ${often}`, countBoard: '100 sayı, asla geç değil', countBill: (a) => `100 adet ${peso(a)} banknot`, countBottle: 'Her bozukluk olur, her gün olur',
  go: 'Başlayalım!', sum: 'biriktireceğim',
}
export const HOW_OFTEN = { daily: 'her gün', weekly: 'her hafta', biweekly: '2 haftada bir', semi: 'ayın 15’i ve son günü', monthly: 'her ay' }
const UNIT = { daily: 'gün', weekly: 'hafta', biweekly: 'maaş günü', semi: 'maaş günü', monthly: 'ay' }
const unitOf = (c) => ({ board: 'sayı', bill: 'banknot' }[c.kind] ?? UNIT[c.freq])
export const isa = isaOf((c, n) => (c.kind === 'board' ? `Sayı: ${n}` : `${n}. ${unitOf(c)}`))

export const HOME = {
  region: 'Alkansya’n', goal: 'Hedef', meter: 'Şimdiye kadar biriken',
  drop: (a) => `At: ${peso(a)}`, hide: (a) => `Sakla: ${peso(a)}`, stick: (a) => `Yapıştır: ${peso(a)}`,
  today: 'bugün', on: (d) => day(d), bill: 'eline geçince', coins: 'Bozukluk at', coinsLine: 'istediğin kadar, istediğin gün',
  finishWith: (a) => `Bitir: ${peso(a)}`,
  allIn: 'Bütün atışlar tamam', allInLine: 'İçinden para alındı, o yüzden daha dolmadı. Ekle ya da burada bitir.',
  pick: 'Bir sayı seç', pickLine: 'O kadar at, sonra buradan dokun.', picked: (list) => `Bugün atılan: ${list}`, pickedLine: 'İstersen bir tane daha sığar.',
  missed: (n, a) => `${n} atış geride kaldı: ${peso(a)}`, missedLine: 'Faiz yok, azar yok. Atabildiğinde at.', dropOld: (c, x) => `At: ${isa(c, x.n)}, ${peso(x.amount)}`,
  drops: 'Atışların', count: (done, all) => (all ? `${done} / ${all} atış` : done ? `Şimdiye kadar ${done} atış` : 'Henüz atış yok'), each: (a) => `her biri ${peso(a)}`, get board() { return `${laki(1)} - ${laki(100)}` }, bottle: 'her bozukluk olur, her gün olur',
  page: (c, a, b, all) => `${a} - ${b}. ${unitOf(c)}${all ? `, toplam ${all}` : ''}`, loose: (a) => `Ek: ${peso(a)}`,
  cell: (what, done, due) => `${what}, ${done ? 'atıldı' : `henüz değil${due ? `, ${day(due)}` : ''}`}`,
  more: 'Ekle ya da al', streak: (n) => `Art arda ${n}!`, rest: (n, d) => `Art arda ${n}! Sıradaki: ${day(d)}.`,
}
export const PAANO = {
  title: 'Nasıl çalışır?', open: 'Alkansya nasıl kullanılır',
  steps: (c, paged, many) => [
    ['alkansya', 'At', {
      board: 'O kadar parayı kenara koyduktan sonra sayıya dokun.',
      dates: 'Parayı kenara koyduktan sonra sarı düğmeye dokun, banknot gününe yapışsın. Doğrudan güne de dokunabilirsin.',
      bottle: 'Bozukluklarını say, sarı düğmeye dokun ve her birinden kaç tane olduğunu yaz. Şişe doldukça dolar.',
    }[c.kind] ?? 'Parayı kenara koyduktan sonra sarı düğmeye dokun. Doğrudan sayıya da dokunabilirsin.'],
    paged && (c.kind === 'dates' ? ['buklat', 'Sayfayı çevir', 'Sonraki ay için yukarı, geri dönmek için aşağı.'] : ['swipe', 'Kaydır', 'Öteki atışları görmek için sola ya da sağa.']),
    ['dagdag', 'Ekle', { dates: 'Fazla bozukluğun mu var? Dibe, günlerin altına düşer.', bottle: 'Banknotun ya da harcamadığın para mı var? Buradan ekle, şişeyi o da doldurur.' }[c.kind] ?? 'Fazla bozukluğun mu var? Dibe, sayıların altına düşer.'],
    ['listahan', 'Öteki alkansya’lar', 'Değiştirmek ya da yenisini eklemek için üstteki ada dokun. ' + (many ? 'İstediğin kadar olabilir.' : 'En çok üç tane olabilir.')],
    ['magnet', 'Al', { dates: 'İçinden para alırsan önce ekler gider. Yetmezse sıra son atışlarına gelir ve günleri yeniden açılır.', bottle: 'İçinden para alırsan şişenin seviyesi düşer.' }[c.kind] ?? 'İçinden para alırsan önce ekler gider. Yetmezse sıra son atışlarına gelir ve sayıları yeniden açılır.'],
  ].filter(Boolean),
}
export const shake = shakeOf(
  [[0, 'Salla, salla… daha ses yok.'], [1e-9, 'Çın! İçinde bir şey var.'], [10, 'Çın çın! Şıngırdamaya başladı.'], [25, 'Sesi artıyor. Kardeşlerin duymasın.'],
    [50, 'Yarısı doldu! Öğle yemeğinden sonraki göz kapakların gibi ağır.'], [75, 'Tıka basa. Artık zor şıngırdıyor.'], [92, 'Azıcık daha sıkıştır!']],
  [[0, 'Salla, salla… kumbara hâlâ aç.'], [1e-9, 'Hışır! İçinde kâğıt var.'], [10, 'Hışır hışır. Kilo alıyor.'], [25, 'Yuvarlanıyor. Mangaldan uzak tut.'],
    [50, 'Yarısı doldu! Ne göbek ama.'], [75, 'Tıka basa. Ayakta zor duruyor.'], [92, 'Bir lokma daha!']],
  [[0, 'Pır pır… şimdilik sadece günler var.'], [1e-9, 'Hışır! Bir gün kapandı bile.'], [10, 'Hışır hışır. Kalınlaşıyor.'], [25, 'İyice kalınlaştı, fırının takvimi gibi.'],
    [50, 'Yarısı tamam! Günler artık zor okunuyor.'], [75, 'Tıklım tıklım. Dayan küçük çivi!'], [92, 'Sadece birkaç gün kaldı!']],
)

const PASOK = [' içeride!', ' içeride! Bir yerlerde bir sütlü çay küstü.', ' içeride! Ne güzel ses.', ' içeride! Bugün ani alışveriş yok.', ' içeride! Gelecekteki sen seni çok seviyor.', ' içeride! Alışveriş sepeti kaybetti.',
  ' içeride! Küçük adımlar, büyük hayaller!', ' içeride! Demek iraden varmış!', ' içeride! Hedefine bir adım daha yakınsın!', ' içeride! Birikim modu: AÇIK!', ' içeride! Artık geri dönüş yok!',
  ' içeride! Cüzdanın teşekkür ediyor!', ' içeride! İndirimde diye almak zorunda değilsin!', ' içeride! Disiplin zengini!', ' içeride! Yavaş yavaş varacaksın!', ' içeride! Teşekkürler, geçmişteki ben!']
export const dropped = droppedOf(PASOK, (row) => HOME.streak(row))

export const reached = reachedOf(
  [[100, 'Bak, ilerliyorsun!'], [500, 'Bu artık şaka değil!'], [1000, 'İlk bin tamam!', 'Yeni seviye açıldı!'], [2000, 'Bak nasıl büyüyor!'], [5000, 'Seni kimse tutamaz!'], [10000, 'Gelecekteki sen sevinçten ağlıyor!']],
  [[25, 'Böyle devam!'], [50, 'Hayaline yarı yol kaldı!'], [75, 'Azıcık daha gayret!'], [100, 'EFSANE BİRİKİM!']],
  (a, line) => `${a} oldu bile! ${line}`, (percent, line) => `%${percent} tamam! ${line}`,
)

export const TANSAN = {
  title: 'Kapaklar', line: 'Filipinler’de çocuklar bunları sokaktan toplardı. Sen biriktirerek kazanıyorsun.', count: (n, all) => `Sende ${n} / ${all}`,
  next: 'Sıradaki kapak:', got: 'Kazandın', not: 'Henüz değil',
  row: (n) => `Art arda ${n}`, rowLine: 'Hiç atlamadın. Böyle devam!',
}
const drops = (n) => `${n} atış kaldı`, left = (a) => `${peso(a)} kaldı`
export const BADGES = {
  buena: { name: 'İlk adım', how: 'İlk atışın', left: drops },
  pito: { name: 'Art arda yedi', how: 'Hiç atlamadan 7 atış', left: drops },
  tipid: { name: 'Tutumlu', how: 'Harcamadığın paradan 3 ek', left: (n) => `Harcamadığın paradan ${n} ek kaldı` },
  bawi: { name: 'Geri dönüş', how: 'Kaçırdığın bir atışı sonradan attın' },
  dosena: { name: 'Bir düzine', how: 'Hiç atlamadan 12 atış', left: drops },
  libo: { get name() { return ilan(1000, 'Bin') }, get how() { return `Biriken: ${laki(1000)}` }, left },
  sandaan: { name: 'Yüz', how: 'Toplam 100 atış', left: drops },
  kalahati: { name: 'Yarı yol', how: 'Bir hedefin yarısına vardın', left },
  tibay: { name: 'Mühürlü', how: 'Hiç para almadan yarıya vardın' },
  sampu: { get name() { return ilan(10000, 'On bin') }, get how() { return `Biriken: ${laki(10000)}` }, left },
  puno: { name: 'Ağzına kadar', how: 'Bir alkansya doldurdun', left },
  isapa: { name: 'Bir tane daha', how: 'İkinci bir alkansya’ya attın' },
}

export const FULL = {
  title: 'Doldu!', line: (name) => `Artık şıngırdamıyor bile. Hedef: “${name}”.`, open: 'Bazı atışlar hâlâ açık ama hedefe ulaştın.',
  title2: 'İşte burada!', line2: (c) => `Başlangıç: ${fullDay(c.start)}. O günden beri attın da attın. Artık alacak bir şey var.`, warn: (name) => `Hatırlatma: bu “${name}” için, bütün mahalleye ısmarlamak için değil.`,
  finish: 'Yarışı bitir', got: 'Aldım', closedAlt: 'Bir atışı dışarı taşan dolu bir alkansya', openAlt: 'Taşan, açık bir alkansya',
}

export const BUKAS = {
  silip: 'Önce içine bir bakalım…', laktaw: 'Atla', saya: 'Sevinçle iki kolunu kaldıran bir kadın',
  gamit: { same: 'Konserve açacağı lütfen!', growing: 'Bıçak geliyor! Geri çekil.', board: 'Çekiç! Sadece kenarına vur.', bill: 'Kusura bakma kumbaracık. Hayalimiz için.', dates: 'Toplama zamanı! Her sayfadan, hiçbiri kalmasın.', bottle: 'Makas! Tam ortasından.' },
}
const forName = (name) => (name === SETUP.noName ? '' : ` Hedef: “${name}”.`)
export const KARD = {
  open: 'Paylaşım kartı yap', titleStart: 'Başladık!', titleFull: 'Hadi, göster!', lineStart: 'İlk gününü paylaş, belki biri seninle biriktirir.', lineFull: 'Belki başkalarına da bulaşır.',
  selfie: 'Selfie çek', again: 'Yeniden çek', remove: 'Selfie’yi kaldır', share: 'Paylaş', save: 'Telefona kaydet', later: 'Belki sonra', saved: 'Kart kaydedildi.',
  note: 'Bu kart burada, telefonunda yapıldı. Punô hiçbir fotoğrafı saklamaz ve kartta tutar görünmez.',
  start: ['Birikimim', 'başladı!'], startLine: (name) => `Biriktiriyorum, vazgeçmek yok!${forName(name)}`, first: (c) => (c.kind === 'bottle' ? ['İlk', 'bozukluklarım'] : [`1. ${c.kind === 'board' ? 'atış' : unitOf(c)}`, `toplam ${c.circles.length}`]),
  full: ['Alkansya’m', 'doldu!'], fullLine: (name) => `Kuruş kuruş biriktirdim, başardım!${forName(name)}`,
  early: ['Alkansya’mı', 'açtım!'], alt: 'Paylaşım kartın',
  invite: 'Sıra sende! Buradan başla:', text: 'Sıra sende! Punô ile biriktir: https://puno-iponchallenge.vercel.app',
}

export const COMMON = { cancel: 'Vazgeç', close: 'Kapat', save: 'Kaydet', back: 'Geri', dot: '.' }
export const MONEY = {
  title: 'Ekle ya da al', what: 'Ne oldu?', extra: 'Ek para atıyorum', out: 'İçinden aldım', amount: 'Ne kadar?',
  extraHint: 'Bu, atışlarına ek. Hemen toplama eklenir.',
  from: 'Cebimde kaldı çünkü...', choose: 'Birini seç', skipped: ['Yürüyerek gittim', 'Evden yemek götürdüm', 'İkramiye aldım', 'Ek iş yaptım', 'Diyetteyim, tamam mı', 'Bir faturayı unutmuş olabilirim'],
  other: 'Başka bir şey', otherHint: 'Buraya yaz', otherBack: 'Listeden seç',
  outHint: 'Merak etme, telafi ederiz. Önce ekler gider, sonra son atışların.',
  coins: 'Kaç bozukluk?', coinsLine: 'Bir tane eklemek için bozukluğa dokun ya da kaç tane olduğunu yaz.', coin: (a) => `Ekle: ${peso(a)}`, less: (a) => `Eksilt: ${peso(a)}`, many: (a) => `Kaç tane ${peso(a)}?`, drop: 'At', noCoins: 'En az bir bozukluk koy.',
  spent: 'Bu paranın bir kısmı zaten alınmıştı, o yüzden geriye yeterince kalmaz.',
  tooMuch: (a) => `Alkansya’da yalnızca ${peso(a)} var.`, extraDone: (a, note) => `${note ? `${note}: ${peso(a)}` : `${peso(a)} ek`}, içeride!`, outDone: (a) => `${peso(a)} alındı. Biriktirmeye devam.`,
}
export const ENTRY = {
  title: (c, e) => (e.n || e.was ? isa(c, e.n ?? e.was) : e.type === 'extra' ? e.note ?? (c.kind === 'bottle' ? 'Bozukluk' : 'Ek') : 'Alınan'), date: 'Hangi gün?', time: 'Saat kaçta?',
  when: (e) => `${day(e.date)}${e.time ? `, ${clock(e.time)}` : ''}`,
  dateError: 'Yalnızca bugün ya da öncesi.', changed: 'Değiştirildi.', change: 'Değiştir', delete: 'Sil', deleted: 'Silindi.',
}
export const MOVE = {
  title: 'Tarihleri kaydır', act: 'Kaydır', done: 'Kaydırıldı. Sıra ilerliyor.', row: 'Geride kalan atışlar için',
  first: (c, x) => `${isa(c, x.n)}, ${peso(x.amount)}, yeni günü:`, rest: 'Ötekiler de istasyondaki sıra gibi arkadan gelir.', last: 'Son atışın günü:', goal: (a) => `Hedef aynı kalır: ${peso(a)}.`,
}
export const REMIND = {
  title: 'Hatırlatıcı', row: (time) => (time ? `Ayarlı: ${clock(time)}` : 'Henüz yok. Bir tane kuralım.'), time: 'Saat kaçta?',
  line: (c, first) => `Telefonunun takvimine atışların için bir hatırlatıcı ekleyelim. Alkansya: ${c.name}. Başlangıç: ${fullDay(first)}.`,
  google: 'Google Takvim’e ekle', mine: 'Takvimime ekle', other: 'Başka bir takvim uygulaması',
  note: 'Google Takvim’indeki bildirim ayarlarına uyar (genelde her atıştan 30 dakika önce). Hatırlatıcıyı eklemeden önce bunu değiştirebilirsin.', moveFirst: 'Önce tarihleri kaydır, böylece hatırlatılacak bir sonraki atış olur.',
  ask: 'Takvimine kaydettin mi?', askText: 'Biriktirmek alışkanlık olsun diye her alkansya’ya bir hatırlatıcı gerekir.', yes: 'Evet, kurdum', have: 'Bunun için zaten hatırlatıcım var',
  event: (c) => `Atış: ${c.name}`, details: (url) => `Parayı kumbarana, bankana ya da e-cüzdanına koy, sonra Punô’da At düğmesine dokun: ${url}`,
}
export const TIPS = {
  title: 'Ana ekrana ekle', text: 'Daha hızlı açmak için simgeyi ana ekrana koy', add: 'Simgeyi ekle', later: 'Belki sonra',
  iphone: 'Safari’de Paylaş’a, sonra “Ana Ekrana Ekle”ye dokun.', android: 'Tarayıcı menüsünde “Ana ekrana ekle” ya da “Uygulamayı yükle”ye dokun.',
}

export const LIST = {
  title: 'Geçmiş', line: 'Burada borç yok. Yalnızca birikim.', slide: 'Değiştirmek için sola, silmek için sağa kaydır.', saved: (a) => `${peso(a)} birikti`, empty: 'Henüz bir şey yok. Hadi, ilk atışı yap!',
  earlier: 'Önceki alkansya’lar', status: { finished: 'bitti', stopped: 'duraklatıldı' }, of: (a, goal) => `${peso(a)} / ${peso(goal)}`,
  each: 'Aylık birikim', resume: 'Devam et', busy: 'Zaten üç tane sürüyor. Buna devam etmek için birini bitir ya da duraklat.', delete: 'Yarışı sil',
}
export const SETTINGS = {
  title: 'Ayarlar', stop: 'Bu alkansya’yı duraklat', stopSub: 'Biriktirmeye ara ver', early: 'Alkansya’yı şimdi aç', earlySub: 'Daha dolmamış olsa bile',
  sound: 'Müzik ve sesler', soundOn: 'Açık, kumbaranın sesi dâhil', soundOff: 'Kapalı. Şşt, birikim sır.',
  record: 'Punô kaydın', backup: 'Yedekle', backupSub: 'Henüz yedek yok. Dosya olarak kaydet.', lastBackup: (d) => `Son yedek: ${fullDay(d)}`, restore: 'Yedeği geri yükle', restoreSub: 'Bir yedek dosyası aç',
  note: 'Bütün kaydın yalnızca bu telefonda duruyor. Kaybolmasın diye ara sıra yedekle!',
  privacy: 'Gizlilik (İngilizce)',
}
export const WIKA = {
  title: 'Dil ve para birimi', both: 'Language and currency', wika: 'Dil (Language)', pera: 'Para birimi (Currency)',
  note: 'Seçtiğin para birimi bir sonraki alkansya’n için geçerli olur. Başladıkların kendi para biriminde kalır.',
}
export const DONE = { finished: 'Yarış bitti!', stopped: (name) => `“${name}” molada.`, resumed: 'Biriktirmeye devam!', restored: 'Yedeğin geri geldi.', backup: 'Yedek kaydedildi.' }
const ringing = 'Hatırlatıcısı çalmaya devam eder, bu yüzden onu takviminden sil.'
export const WARN = {
  stop: (name) => `“${name}” duraklatılsın mı?`, stopText: `Toplamın ve geçmişin kayıtlı kalır, istediğin zaman devam edebilirsin. ${ringing}`, stopKeep: 'Biriktirmeye devam', stopAct: 'Duraklat',
  early: (name) => `“${name}” şimdi açılsın mı?`, earlyText: (c, a) => `${a ? `İçinde yalnızca ${peso(a)} var` : 'İçinde henüz bir şey yok'}, hedef ise ${peso(c.goal)}. Açarsan yarış biter ve Geçmiş’e taşınır. ${ringing}`, earlyKeep: 'Henüz değil', earlyAct: 'Aç',
  backup: 'Yedek kaydedildi mi?', backupText: (file) => `Telefonunun İndirilenler klasöründe şu dosyayı ara: ${file}`, backupKeep: 'Hayır', backupAct: 'Evet, kaydedildi',
  entry: (title, a) => `Silinsin mi: ${title}, ${a}?`, entryText: (e) => (e.type === 'out' ? `${peso(e.amount)} birikimine geri döner.` : `Birikimin ${peso(e.amount)} azalır${e.n ? ' ve sayısı yeniden açılır' : ''}.`),
  delete: (name) => `“${name}” silinsin mi?`, deleteText: 'Bütün geçmişi de silinir. Bu geri alınamaz.', deleteKeep: 'Kalsın', deleteAct: 'Sil',
  replace: 'Bu telefondakilerin yerine geçsin mi?', replaceText: (c, a) => `Yedekte: ${c ? `${c.name}, ${peso(a)} birikmiş` : 'süren bir yarış yok'}. Şu an burada olan her şeyin yerine geçer ve bu geri alınamaz.`, replaceKeep: 'Buradakiler kalsın', replaceAct: 'Değiştir',
  finish: (name) => `“${name}” bitirilsin mi?`, finishText: 'Geçmiş’e taşınır ve artık içine para atılamaz.', finishKeep: 'Henüz değil', finishAct: 'Bitir',
  notSaved: 'Kaydedilmedi', notSavedText: 'Telefonunda yer kalmadı ya da kaydetme engellendi.', notSavedAct: 'Şimdi yedekle',
  badFile: 'Bu dosya açılmıyor', badFileText: 'Punô yedeği değil ya da bozulmuş.', unchanged: 'Hiçbir şey değişmedi.',
}
