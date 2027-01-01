// Every caption in Malay, in the order of words-en.js. Checked by no native speaker yet.
// The ceramic bank is a pig in the picture, but it is not called one here: many who read this keep away from pigs.
import { clock, day, fullDay, money, peso } from '../format.js'
import { droppedOf, ilan, isaOf, laki, reachedOf, shakeOf } from '../sabi.js'

export const APP = {
  name: 'Punô, cabaran menabung',
  title: ['Alkansya', 'digital saya'],
  pitch: ['Menabung kini lebih mudah!', 'Alkansya ialah tabung orang Filipina. Yang ini muat di tapak tangan anda!'],
  start: 'Mula menabung',
  restore: 'Pernah menabung di sini? Pulihkan.',
  again: 'Mahu menabung lagi?',
  againOld: 'Sambung yang lama', againNew: 'Alkansya baharu kali ini',
  moved: 'Punô sudah berpindah.', movedText: (url) => `Alamat baharunya ${url}. Simpanan anda ikut berpindah selagi ada talian.`, movedAct: 'Buka Punô baharu',
  heroAlt: 'Seorang wanita memasukkan syiling ke dalam tabung tin',
  lolaAlt: 'Seorang nenek memeluk alkansyanya yang penuh',
}
export const TABS = [['home', 'Alkansya', 'alkansya'], ['tansan', 'Penutup', 'tansan'], ['history', 'Sejarah', 'listahan'], ['settings', 'Tetapan', 'ayos']]

export const LIPAT = {
  title: 'Alkansya anda', now: 'sedang dibuka', add: 'Tambah alkansya', full: 'Sudah ada tiga yang berjalan. Tamatkan atau jeda satu sebelum menambah yang lain.',
  old: 'Sambung yang lama?',
}

export const UNLIMITED = {
  title: 'Punô Unlimited', what: 'Seberapa banyak alkansya pun boleh', once: 'Bayar sekali. Dicaj dalam peso Filipina.',
  soon: 'Akan datang', isa: 'Bayar sekali sahaja', more: 'Ketahui lagi',
  full: 'Ketiga-tiga alkansya percuma anda sedang digunakan.',
  why: [
    ['alkansya', 'Bilangan alkansya tanpa had', 'Semuanya serentak, satu untuk setiap impian. Tiga yang pertama kekal percuma.'],
    ['salo', 'Salò: Pinoy Paluwagan', 'Main kutu dengan orang yang anda kenal, di sini juga dalam Punô. Kami masih membuatnya. Apabila siap, hanya hos perlu ada Unlimited, tanpa bayaran tambahan. Kawan yang dijemput menyertai secara percuma.'],
    ['pahinga', 'Tiada langganan bulanan', 'Bayar sekarang, selesai. Tiada caj selepas ini.'],
    ['listahan', 'Tabungan anda tidak berubah', 'Semua simpanan, jumlah dan rekod anda masih di sini.'],
  ],
  buy: (a) => `Bayar ${peso(a)}`, opening: 'Membuka halaman bayaran…', again: 'Teruskan bayaran',
  how: 'Dengan GCash, Maya, QR Ph atau kad, di halaman PayMongo. Punô tidak pernah melihat kad atau e-dompet anda. Ini bayaran untuk aplikasi, bukan simpanan dalam tabungan anda.',
  have: 'Saya ada kod pemulihan',
  waiting: 'Menunggu bayaran anda', waitingText: 'Ia terbuka sebaik sahaja bayaran disahkan. Anda boleh tutup ini dan terus menabung.', unpaid: 'Saya belum bayar',
  elsewhere: 'Bayaran itu tiada di sini', elsewhereText: 'Jika sudah bayar, kembali ke Punô tempat anda mengetik Bayar. Ia akan terbuka di sana.',
  failed: 'Bayaran tidak berjaya', failedText: 'Anda boleh cuba lagi, atau bayar dengan cara lain.',
  cancelled: 'Bayaran tidak diselesaikan', cancelledText: 'Tidak mengapa. Ia ada di sini apabila anda bersedia.', cancel: 'Batalkan bayaran',
  refunded: 'Bayaran anda telah dipulangkan', refundedText: 'Tiada apa yang dipadam, dan semua alkansya anda diteruskan. Untuk menambah, hadnya kembali kepada tiga serentak.',
  lost: 'Mari pulihkan Unlimited anda', lostText: 'Telefon ini tidak lagi dikenali. Masukkan kod pemulihan anda untuk membukanya semula.',
  stale: 'Sudah lama tiada isyarat', staleText: 'Sambung ke internet sebentar supaya kami dapat menyemak Unlimited anda. Alkansya anda masih berfungsi.', retry: 'Cuba lagi',
  done: 'Anda ada Unlimited!', doneText: 'Terima kasih! Tambah seberapa banyak alkansya yang anda mahu.', add: 'Tambah alkansya',
  doneToast: 'Punô Unlimited sudah dibuka!',
  row: (a) => `${peso(a)}, bayar sekali sahaja`, rowOwned: 'Sudah dibuka. Terima kasih!',
  problem: { slow: 'Sudah banyak kali cuba. Berehat sejam dahulu.', other: 'Pelayan tidak dapat dihubungi. Semak isyarat dan cuba lagi.' },
}
export const CODE = {
  title: 'Kod pemulihan', make: 'Buat kod pemulihan', makeAgain: 'Buat kod pemulihan baharu',
  why: 'Inilah satu-satunya kunci anda jika menukar telefon atau aplikasi dipadam. Punô tiada e-mel atau kata laluan.',
  row: 'Untuk telefon baharu', rowNone: 'Anda belum ada. Buat sekarang.',
  replace: 'Apabila anda membuat yang baharu, yang lama tidak lagi berfungsi.', act: 'Buat kod', making: 'Sedang dibuat…',
  once: 'Ia ditunjukkan sekali sahaja. Simpan di tempat yang hanya anda nampak: sesiapa yang memegangnya memegang Unlimited anda.',
  copy: 'Salin', copied: 'Sudah disalin!', save: 'Simpan sebagai fail', kept: 'Sudah saya simpan',
  fileText: (code) => `Kod pemulihan Punô Unlimited\n\n${code}\n\nPada telefon baharu: buka Punô, ${SETTINGS.title}, ${UNLIMITED.have}.\nJangan beri kepada sesiapa.\n`,
  enter: 'Masukkan kod pemulihan', label: 'Kod pemulihan anda', hint: 'Bermula dengan PUNO. Huruf kecil atau tanpa sengkang pun boleh.', restore: 'Pulihkan Unlimited', restoring: 'Menyemak…',
  notRecord: 'Ini hanya memulihkan Unlimited. Untuk tabungan anda, gunakan fail sandaran.',
  wrong: 'Kod itu tidak sepadan. Sila semak semula.', refunded: 'Bayaran Unlimited untuk kod ini telah dipulangkan.', slow: 'Terlalu banyak cubaan yang salah. Cuba lagi selepas sejam.',
}

export const PICK = 'Pilih alkansya'
export const KINDS = {
  same: { title: 'Tin', what: 'Jumlah yang sama setiap kali.', open: 'Buka tin!' },
  growing: { title: 'Buluh', what: 'Makin besar, makin kecil, atau bercampur-campur.', open: 'Belah buluh!' },
  board: { title: 'Kotak kayu', get what() { return `Pilih satu nombor, itulah yang anda simpan. ${laki(1)} hingga ${laki(100)}, tiada ulangan.` }, open: 'Buka kotak!' },
  bill: { title: 'Tabung seramik', get what() { return this.whatOf(money().first.bill) }, whatOf: (a) => `Simpan setiap wang kertas ${peso(a)} yang anda dapat. Tabung makin penuh, anda makin kaya.`, open: 'Pecahkan tabung!' },
  dates: { title: 'Kalendar dinding lama', what: 'Sekeping wang kertas berlipat pada setiap tarikh, sampai sebulan tertutup.', whatOf: (a) => `Sekeping ${peso(a)} berlipat pada setiap tarikh, sampai sebulan tertutup.`, open: 'Kutip semuanya!' },
  bottle: { title: 'Botol plastik', what: 'Apa-apa syiling, bila-bila masa. Isi sampai ke leher.', open: 'Gunting botol!' },
}

export const SETUP = {
  name: 'Saya menabung untuk...', namePlaceholder: 'Telefon baharu', noName: 'Menabung sahaja',
  often: 'Saya menabung setiap...',
  daily: ['Hari', 'Duit kecil, hari demi hari.'], weekly: ['Minggu', 'Sekali seminggu.'], biweekly: ['Gaji', 'Sebaik sahaja gaji masuk, sebelum habis.'], monthly: ['Bulan', 'Bersama bil bulanan.'],
  daily365: 'Cabaran menabung 365 hari.',
  payday: 'Bila hari gaji?', semi: '15 hb dan akhir bulan', every2: 'Setiap 2 minggu',
  amount: 'Setiap kali, saya simpan...', least: 'Jumlah paling kecil saya simpan...', leastHint: 'Setiap simpanan juga naik sebanyak ini.',
  quick: 'Pilihan pantas', get amountError() { return `Dari ${peso(money().least)} hingga ${peso(money().most)} sahaja.` },
  order: 'Saya mahu bermula dengan...', small: 'Paling kecil', big: 'Paling besar', mix: 'Campur',
  ends: (c) => [c.circles[0], c.circles.at(-1)].map((x) => `${isa(c, x.n)}: ${peso(x.amount)}.`).join(' '),
  mixed: (c) => `Penuh kejutan: ${peso(c.amount)} hingga ${peso(Math.max(...c.circles.map((x) => x.amount)))}, tanpa susunan.`,
  bill: 'Wang kertas mana yang akan disimpan?',
  months: 'Saya akan menutup setiap tarikh selama...', monthsOf: { 1: '1 bulan', 3: '3 bulan', 6: '6 bulan', 12: '1 tahun' }, monthsHint: (n, a) => `${n} tarikh, ${peso(a)} setiap satu.`,
  goal: 'Saya mahu mengisinya sampai...', goalHint: 'Masukkan berapa sahaja setiap kali, sampai cukup.',
  start: 'Saya mula pada...', startError: 'Pilih hari ini atau hari selepasnya.',
  plan: 'Janji saya', full: 'Saya akan simpan', reason: 'Untuk',
  firstDrop: 'Hari pertama', lastDrop: 'Hari terakhir', count: 'Simpanan',
  countOf: (n, often) => `${n} kali, ${often}`, countBoard: '100 nombor, tiada yang lewat', countBill: (a) => `100 keping ${peso(a)}`, countBottle: 'Apa-apa syiling, bila-bila masa',
  go: 'Jom mula!', sum: 'akan saya kumpul',
}
export const HOW_OFTEN = { daily: 'setiap hari', weekly: 'setiap minggu', biweekly: 'setiap 2 minggu', semi: '15 & akhir bulan', monthly: 'setiap bulan' }
const UNIT = { daily: 'Hari', weekly: 'Minggu', biweekly: 'Gaji', semi: 'Gaji', monthly: 'Bulan' }
const unitOf = (c) => ({ board: 'Nombor', bill: 'Keping' }[c.kind] ?? UNIT[c.freq])
export const isa = isaOf((c, n) => `${unitOf(c)} ${n}`)

export const HOME = {
  region: 'Alkansya anda', goal: 'Sasaran', meter: 'Terkumpul setakat ini',
  drop: (a) => `Masukkan ${peso(a)}`, hide: (a) => `Simpan ${peso(a)}`, stick: (a) => `Tampal ${peso(a)}`,
  today: 'hari ini', on: (d) => day(d), bill: 'bila-bila dapat sekeping', coins: 'Masukkan syiling', coinsLine: 'berapa sahaja, bila-bila masa',
  finishWith: (a) => `Tamatkan dengan ${peso(a)}`,
  allIn: 'Semua simpanan sudah masuk', allInLine: 'Ada wang yang dikeluarkan, jadi belum penuh. Tambah lagi, atau tamatkan di sini.',
  pick: 'Pilih satu nombor', pickLine: 'Simpan sebanyak itu, kemudian ketik di sini.', picked: (list) => `Disimpan hari ini: ${list}`, pickedLine: 'Masih muat satu lagi kalau mahu.',
  missed: (n, a) => `${n} simpanan tertinggal: ${peso(a)}`, missedLine: 'Tiada faedah, tiada leteran. Simpan bila mampu.', dropOld: (c, x) => `Masukkan ${isa(c, x.n)}, ${peso(x.amount)}`,
  drops: 'Simpanan anda', count: (done, all) => (all ? `${done} daripada ${all} simpanan` : done ? `${done} simpanan setakat ini` : 'Belum ada simpanan'), each: (a) => `${peso(a)} setiap satu`, get board() { return `${laki(1)} hingga ${laki(100)}` }, bottle: 'apa-apa syiling, bila-bila masa',
  page: (c, a, b, all) => `${unitOf(c)} ${a} - ${b}${all ? ` daripada ${all}` : ''}`, loose: (a) => `Tambahan: ${peso(a)}`,
  cell: (what, done, due) => `${what}, ${done ? 'sudah' : `belum${due ? `, ${day(due)}` : ''}`}`,
  more: 'Tambah / ambil', streak: (n) => `${n} berturut-turut!`, rest: (n, d) => `${n} berturut-turut! Jumpa lagi ${day(d)}.`,
}
export const PAANO = {
  title: 'Bagaimana caranya?', open: 'Cara guna alkansya',
  steps: (c, paged, many) => [
    ['alkansya', 'Simpan', {
      board: 'Ketik satu nombor selepas anda mengasingkan jumlah itu.',
      dates: 'Ketik butang kuning selepas anda mengasingkan wang, dan wang kertas itu ditampal pada tarikhnya. Anda juga boleh ketik tarikh itu sendiri.',
      bottle: 'Kira syiling anda, ketik butang kuning, dan isi berapa keping setiap satu. Botol akan makin penuh.',
    }[c.kind] ?? 'Ketik butang kuning selepas anda mengasingkan wang. Anda juga boleh ketik nombor itu sendiri.'],
    paged && (c.kind === 'dates' ? ['buklat', 'Selak', 'Ke atas untuk bulan seterusnya, ke bawah untuk kembali.'] : ['swipe', 'Leret', 'Ke kiri atau kanan untuk melihat simpanan yang lain.']),
    ['dagdag', 'Tambah', { dates: 'Ada duit lebih? Ia jatuh ke bawah, di bawah tarikh.', bottle: 'Ada wang kertas, atau wang yang dijimatkan? Tambah di sini, botol pun ikut terisi.' }[c.kind] ?? 'Ada duit lebih? Ia jatuh ke bawah, di bawah nombor.'],
    ['listahan', 'Alkansya lain', 'Ketik nama di atas untuk bertukar atau ' + (many ? 'menambah, seberapa banyak pun.' : 'menambah, sehingga tiga.')],
    ['magnet', 'Keluarkan', { dates: 'Kalau anda keluarkan wang, tambahan diambil dahulu. Kalau tidak cukup, simpanan terakhir pula, dan tarikhnya dibuka semula.', bottle: 'Kalau anda keluarkan wang, isi botol berkurang.' }[c.kind] ?? 'Kalau anda keluarkan wang, tambahan diambil dahulu. Kalau tidak cukup, simpanan terakhir pula, dan nombornya dibuka semula.'],
  ].filter(Boolean),
}
export const shake = shakeOf(
  [[0, 'Goncang, goncang… belum ada bunyi.'], [1e-9, 'Ting! Ada sesuatu di dalam.'], [10, 'Ting, ting! Sudah mula berbunyi.'], [25, 'Makin bising. Jangan sampai adik-beradik dengar.'],
    [50, 'Separuh penuh! Berat macam mata selepas makan tengah hari.'], [75, 'Padat. Hampir tidak berbunyi lagi.'], [92, 'Sumbat sedikit saja lagi!']],
  [[0, 'Goncang, goncang… tabung masih lapar.'], [1e-9, 'Sus! Ada kertas di dalam.'], [10, 'Sus, sus. Makin berisi.'], [25, 'Makin bulat.'],
    [50, 'Separuh penuh! Kenyangnya.'], [75, 'Padat. Susah hendak berdiri.'], [92, 'Sesuap saja lagi!']],
  [[0, 'Kibas, kibas… baru ada tarikh sahaja.'], [1e-9, 'Sus! Sudah ada tarikh yang tertutup.'], [10, 'Sus, sus. Makin tebal.'], [25, 'Sudah tebal, macam kalendar kedai roti.'],
    [50, 'Separuh jalan! Tarikhnya hampir tidak nampak.'], [75, 'Sudah padat. Tahan ya, paku!'], [92, 'Tinggal beberapa tarikh lagi!']],
)

const PASOK = [' sudah masuk!', ' sudah masuk! Entah di mana, teh susu sedang merajuk.', ' sudah masuk! Sedapnya bunyi itu.', ' sudah masuk! Tiada beli ikut hati hari ini.', ' sudah masuk! Diri anda di masa depan sayang anda.', ' sudah masuk! Troli dalam talian sudah kalah.',
  ' sudah masuk! Langkah kecil, impian besar!', ' sudah masuk! Rupanya boleh tahan diri!', ' sudah masuk! Selangkah lagi ke sasaran!', ' sudah masuk! Mod jimat: HIDUP!', ' sudah masuk! Tiada undur lagi!',
  ' sudah masuk! Dompet anda ucap terima kasih!', ' sudah masuk! Tidak perlu beli hanya kerana ada jualan murah!', ' sudah masuk! Kaya dengan disiplin!', ' sudah masuk! Sedikit demi sedikit, lama-lama jadi bukit!', ' sudah masuk! Terima kasih, diri saya yang dahulu!']
export const dropped = droppedOf(PASOK, (row) => HOME.streak(row))

export const reached = reachedOf(
  [[100, 'Wah, ada kemajuan!'], [500, 'Ini bukan main-main lagi!'], [1000, 'Seribu yang pertama sudah dicapai!', 'Satu lagi tahap sudah dicapai!'], [2000, 'Tengok, makin banyak!'], [5000, 'Memang tidak boleh dihalang!'], [10000, 'Diri anda di masa depan menangis gembira!']],
  [[25, 'Teruskan usaha!'], [50, 'Separuh jalan ke impian!'], [75, 'Sedikit saja lagi!'], [100, 'SIMPANAN LEGENDA!']],
  (a, line) => `Sudah ${a}! ${line}`, (percent, line) => `${percent}% siap! ${line}`,
)

export const TANSAN = {
  title: 'Penutup botol', line: 'Dahulu kanak-kanak di Filipina mengutipnya di jalan. Anda mendapatnya dengan menabung.', count: (n, all) => `Anda ada ${n} daripada ${all}`,
  next: 'Penutup seterusnya:', got: 'Sudah dapat', not: 'Belum',
  row: (n) => `${n} berturut-turut`, rowLine: 'Tiada yang tertinggal. Teruskan!',
}
const drops = (n) => `${n} simpanan lagi`, left = (a) => `${peso(a)} lagi`
export const BADGES = {
  buena: { name: 'Yang pertama', how: 'Simpanan pertama anda', left: drops },
  pito: { name: 'Tujuh berturut', how: '7 simpanan tanpa tertinggal', left: drops },
  tipid: { name: 'Si jimat', how: '3 tambahan daripada wang yang tidak dibelanjakan', left: (n) => `${n} tambahan lagi daripada wang yang tidak dibelanjakan` },
  bawi: { name: 'Bangkit semula', how: 'Menyimpan semula yang tertinggal' },
  dosena: { name: 'Satu dozen', how: '12 simpanan tanpa tertinggal', left: drops },
  libo: { get name() { return ilan(1000, 'Seribu') }, get how() { return `Mencapai ${laki(1000)}` }, left },
  sandaan: { name: 'Seratus', how: '100 simpanan kesemuanya', left: drops },
  kalahati: { name: 'Separuh jalan', how: 'Mencapai separuh sasaran', left },
  tibay: { name: 'Tahan lasak', how: 'Separuh jalan tanpa mengeluarkan wang' },
  sampu: { get name() { return ilan(10000, 'Sepuluh ribu') }, get how() { return `Mencapai ${laki(10000)}` }, left },
  puno: { name: 'Penuh melimpah', how: 'Memenuhkan satu alkansya', left },
  isapa: { name: 'Satu lagi', how: 'Menyimpan dalam alkansya kedua' },
}

export const FULL = {
  title: 'Sudah penuh!', line: (name) => `Sudah tidak berbunyi lagi. Untuk “${name}”.`, open: 'Ada simpanan yang masih terbuka, tetapi sasaran sudah dicapai.',
  title2: 'Ini dia!', line2: (c) => `Sejak ${fullDay(c.start)}, anda menyimpan dan terus menyimpan. Kini ada hasilnya.`, warn: (name) => `Peringatan: ini untuk “${name}”, bukan untuk belanja satu kampung.`,
  finish: 'Tamatkan cabaran', got: 'Sudah saya ambil', closedAlt: 'Alkansya penuh dengan satu simpanan terjulur keluar', openAlt: 'Alkansya terbuka yang melimpah',
}

export const BUKAS = {
  silip: 'Jom jenguk ke dalam dahulu…', laktaw: 'Langkau', saya: 'Seorang wanita mengangkat kedua-dua tangan kegembiraan',
  gamit: { same: 'Pembuka tin, tolong!', growing: 'Parang keluar! Undur sikit.', board: 'Tukul! Ketuk tepinya saja.', bill: 'Maaf ya, tabung. Ini demi impian.', dates: 'Masa untuk mengutip! Setiap helai, jangan tertinggal.', bottle: 'Gunting! Betul-betul di tengah.' },
}
const forName = (name) => (name === SETUP.noName ? '' : ` untuk “${name}”`)
export const KARD = {
  open: 'Buat kad untuk dikongsi', titleStart: 'Kita bermula!', titleFull: 'Tunjukkanlah!', lineStart: 'Kongsi hari pertama anda, mungkin ada yang ikut menabung.', lineFull: 'Mungkin berjangkit, dan orang lain pun mula menabung.',
  selfie: 'Ambil swafoto', again: 'Ambil semula', remove: 'Buang swafoto', share: 'Kongsi', save: 'Simpan', later: 'Mungkin nanti', saved: 'Kad disimpan.',
  note: 'Kad ini dibuat di telefon anda sendiri. Punô tidak menyimpan gambar, dan tiada jumlah ditunjukkan.',
  start: ['Tabungan saya', 'bermula hari ini!'], startLine: (name) => `Saya menabung${forName(name)}. Tiada undur lagi!`, first: (c) => (c.kind === 'bottle' ? ['Syiling', 'pertama saya'] : [`${c.kind === 'board' ? 'Simpanan' : unitOf(c)} 1`, `daripada ${c.circles.length}`]),
  full: ['Alkansya saya', 'sudah penuh!'], fullLine: (name) => `Saya berjaya menabung${forName(name)}. Sekeping demi sekeping!`,
  early: ['Saya buka', 'alkansya saya!'], alt: 'Kad anda untuk dikongsi',
  invite: 'Giliran anda! Menabung di', text: 'Giliran anda! Mula menabung dengan Punô: https://puno-iponchallenge.vercel.app',
}

export const COMMON = { cancel: 'Batal', close: 'Tutup', save: 'Simpan', back: 'Kembali', dot: '.' }
export const MONEY = {
  title: 'Tambah atau ambil', what: 'Apa yang berlaku?', extra: 'Tambah lebihan', out: 'Keluarkan wang', amount: 'Berapa?',
  extraHint: 'Ini tambahan kepada simpanan biasa. Ia terus masuk ke dalam jumlah.',
  from: 'Dapat jimat kerana...', choose: 'Pilih satu', skipped: ['Saya berjalan kaki', 'Saya bawa bekal', 'Saya dapat bonus', 'Saya buat kerja sampingan', 'Saya sedang berdiet, okey', 'Mungkin saya terlupa satu bil'],
  other: 'Sebab lain', otherHint: 'Tulis di sini', otherBack: 'Pilih daripada senarai',
  outHint: 'Jangan risau, nanti kita ganti. Tambahan dikeluarkan dahulu, kemudian simpanan terakhir.',
  coins: 'Berapa syiling?', coinsLine: 'Ketik syiling untuk menambah satu, atau tulis berapa keping.', coin: (a) => `Tambah ${peso(a)}`, less: (a) => `Kurangkan ${peso(a)}`, many: (a) => `Berapa keping ${peso(a)}?`, drop: 'Masukkan', noCoins: 'Masukkan sekurang-kurangnya satu syiling.',
  spent: 'Sebahagian wang ini sudah dikeluarkan, jadi bakinya tidak akan cukup.',
  tooMuch: (a) => `Hanya ada ${peso(a)} dalam alkansya.`, extraDone: (a, note) => `${note ? `${note}: ${peso(a)}` : `Tambahan ${peso(a)}`}, sudah masuk!`, outDone: (a) => `${peso(a)} dikeluarkan. Kita terus menabung.`,
}
export const ENTRY = {
  title: (c, e) => (e.n || e.was ? isa(c, e.n ?? e.was) : e.type === 'extra' ? e.note ?? (c.kind === 'bottle' ? 'Syiling' : 'Tambahan') : 'Dikeluarkan'), date: 'Hari apa?', time: 'Pukul berapa?',
  when: (e) => `${day(e.date)}${e.time ? `, ${clock(e.time)}` : ''}`,
  dateError: 'Hari ini atau sebelumnya sahaja.', changed: 'Diubah.', change: 'Ubah', delete: 'Padam', deleted: 'Dipadam.',
}
export const MOVE = {
  title: 'Alihkan tarikh', act: 'Alihkan', done: 'Dialihkan. Barisan bergerak semula.', row: 'Untuk simpanan yang tertinggal',
  first: (c, x) => `${isa(c, x.n)}, ${peso(x.amount)}, beralih ke`, rest: 'Yang lain mengikut, macam barisan di stesen kereta api.', last: 'Simpanan terakhir pada', goal: (a) => `Sasaran tetap sama: ${peso(a)}.`,
}
export const REMIND = {
  title: 'Peringatan', row: (time) => (time ? `Ditetapkan pada ${clock(time)}` : 'Belum ada. Jom tetapkan satu.'), time: 'Pukul berapa?',
  line: (c, first) => `Jom tambah peringatan dalam kalendar telefon untuk simpanan ${c.name}, bermula ${fullDay(first)}.`,
  google: 'Tambah ke Google Calendar', mine: 'Tambah ke kalendar saya', other: 'Aplikasi kalendar lain',
  note: 'Ia mengikut tetapan pemberitahuan Google Calendar anda (biasanya 30 minit sebelum setiap simpanan). Anda boleh mengubahnya sebelum menambah peringatan.', moveFirst: 'Alihkan tarikh dahulu supaya ada simpanan seterusnya untuk diingatkan.',
  ask: 'Sudah disimpan dalam kalendar?', askText: 'Setiap alkansya perlukan peringatan supaya menabung menjadi tabiat.', yes: 'Ya, sudah', have: 'Saya sudah ada peringatan untuk ini',
  event: (c) => `Simpanan untuk ${c.name}`, details: (url) => `Masukkan ke dalam tabung, bank atau e-dompet, kemudian ketik Masukkan dalam Punô: ${url}`,
}
export const TIPS = {
  title: 'Tambah ke skrin utama', text: 'Letakkan ikon di skrin utama supaya lebih cepat dibuka', add: 'Tambah ikon', later: 'Mungkin nanti',
  iphone: 'Dalam Safari, ketik Kongsi, kemudian “Tambah ke Skrin Utama”.', android: 'Dalam menu pelayar, ketik “Tambah pada skrin utama” atau “Pasang apl”.',
}

export const LIST = {
  title: 'Sejarah', line: 'Di sini tiada hutang. Simpanan sahaja.', slide: 'Leret ke kiri untuk ubah, ke kanan untuk padam.', saved: (a) => `${peso(a)} terkumpul`, empty: 'Belum ada apa-apa. Buatlah simpanan pertama!',
  earlier: 'Alkansya terdahulu', status: { finished: 'tamat', stopped: 'dijeda' }, of: (a, goal) => `${peso(a)} daripada ${peso(goal)}`,
  each: 'Terkumpul setiap bulan', resume: 'Sambung', busy: 'Sudah ada tiga yang berjalan. Tamatkan atau jeda satu untuk menyambung yang ini.', delete: 'Padam cabaran',
}
export const SETTINGS = {
  title: 'Tetapan', stop: 'Jeda alkansya ini', stopSub: 'Berehat sekejap daripada menabung', early: 'Buka alkansya sekarang', earlySub: 'Walaupun belum penuh',
  sound: 'Muzik dan bunyi', soundOn: 'Hidup, semua bunyi disertakan', soundOff: 'Mati. Syy, simpanan ini rahsia.',
  record: 'Rekod Punô anda', backup: 'Buat sandaran', backupSub: 'Belum ada sandaran. Simpan sebagai fail.', lastBackup: (d) => `Sandaran terakhir: ${fullDay(d)}`, restore: 'Pulihkan sandaran', restoreSub: 'Buka fail sandaran',
  note: 'Seluruh rekod anda disimpan di telefon ini sahaja. Buat sandaran sekali-sekala supaya rekod simpanan tidak hilang!',
  privacy: 'Privasi (dalam Inggeris)',
}
export const WIKA = {
  title: 'Bahasa dan mata wang', both: 'Language and currency', wika: 'Bahasa (Language)', pera: 'Mata wang (Currency)',
  note: 'Mata wang yang dipilih adalah untuk alkansya seterusnya. Yang sudah dimulakan kekal dalam mata wangnya sendiri.',
}
export const DONE = { finished: 'Cabaran tamat!', stopped: (name) => `“${name}” sedang berehat.`, resumed: 'Menabung semula!', restored: 'Sandaran anda sudah dipulihkan.', backup: 'Sandaran disimpan.' }
const ringing = 'Peringatannya akan terus berbunyi, jadi padamkannya daripada kalendar anda.'
export const WARN = {
  stop: (name) => `Jeda “${name}”?`, stopText: `Jumlah dan sejarah anda tetap disimpan, dan anda boleh menyambungnya bila-bila masa. ${ringing}`, stopKeep: 'Terus menabung', stopAct: 'Jeda',
  early: (name) => `Buka “${name}” sekarang?`, earlyText: (c, a) => `${a ? `Baru ada ${peso(a)} di dalamnya` : 'Belum ada apa-apa di dalamnya'}, dan sasarannya ${peso(c.goal)}. Membukanya akan menamatkan cabaran dan memindahkannya ke Sejarah. ${ringing}`, earlyKeep: 'Belum lagi', earlyAct: 'Buka',
  backup: 'Adakah sandaran sudah disimpan?', backupText: (file) => `Cari ${file} dalam Muat Turun di telefon anda.`, backupKeep: 'Belum', backupAct: 'Ya, sudah',
  entry: (title, a) => `Padam ${title}, ${a}?`, entryText: (e) => (e.type === 'out' ? `${peso(e.amount)} kembali ke dalam simpanan anda.` : `Simpanan anda berkurang ${peso(e.amount)}${e.n ? ', dan nombornya dibuka semula' : ''}.`),
  delete: (name) => `Padam “${name}”?`, deleteText: 'Seluruh sejarahnya turut dipadam. Ini tidak boleh dibatalkan.', deleteKeep: 'Kekalkan', deleteAct: 'Padam',
  replace: 'Ganti apa yang ada di telefon ini?', replaceText: (c, a) => `Dalam sandaran: ${c ? `${c.name}, ${peso(a)} terkumpul` : 'tiada cabaran yang berjalan'}. Ia menggantikan semua yang ada di sini sekarang, dan tidak boleh dibatalkan.`, replaceKeep: 'Kekalkan yang ada', replaceAct: 'Ganti',
  finish: (name) => `Tamatkan “${name}”?`, finishText: 'Ia berpindah ke Sejarah, dan tiada lagi simpanan boleh dimasukkan.', finishKeep: 'Belum lagi', finishAct: 'Tamatkan',
  notSaved: 'Tidak disimpan', notSavedText: 'Storan telefon anda penuh, atau penyimpanan disekat.', notSavedAct: 'Buat sandaran sekarang',
  badFile: 'Fail ini tidak boleh dibuka', badFileText: 'Ia bukan sandaran Punô, atau sudah rosak.', unchanged: 'Tiada apa-apa yang diubah.',
}
