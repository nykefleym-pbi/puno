// Every caption in German, in the order of words-en.js. Checked by no native speaker yet.
import { clock, day, fullDay, money, peso } from '../format.js'
import { droppedOf, ilan, isaOf, laki, reachedOf, shakeOf, tapos } from '../sabi.js'

const s = (n, one, many) => `${n} ${n === 1 ? one : many}`
const drops = (n) => s(n, 'Einwurf', 'Einwürfe')

export const APP = {
  name: 'Punô, die Spar-Challenge',
  title: ['Meine digitale', 'Alkansya'],
  pitch: ['Sparen war noch nie so leicht!', 'Eine Alkansya ist eine philippinische Spardose. Diese passt in deine Hand!'],
  start: 'Jetzt sparen',
  restore: 'Schon gespart? Hol es zurück.',
  again: 'Sparen wir wieder?',
  againOld: 'Eine alte weiterführen', againNew: 'Diesmal eine neue Alkansya',
  moved: 'Punô ist umgezogen.', movedText: (url) => `Du findest es jetzt unter ${url}. Dein Erspartes zieht mit um, solange du Empfang hast.`, movedAct: 'Das neue Punô öffnen',
  heroAlt: 'Eine Frau wirft eine Münze in eine Spardose aus Blech',
  lolaAlt: 'Eine Großmutter umarmt ihre volle Alkansya',
}
export const TABS = [['home', 'Alkansya', 'alkansya'], ['tansan', 'Deckel', 'tansan'], ['history', 'Verlauf', 'listahan'], ['settings', 'Optionen', 'ayos']]

export const LIPAT = {
  title: 'Deine Alkansyas', now: 'gerade offen', add: 'Alkansya hinzufügen', full: 'Du hast schon drei am Laufen. Beende oder pausiere eine, bevor du eine neue anfängst.',
  old: 'Eine alte weiterführen?',
}

export const UNLIMITED = {
  title: 'Punô Unlimited', what: 'So viele Alkansyas, wie du willst', once: 'Einmal zahlen. Abgerechnet in philippinischen Pesos.',
  soon: 'Bald', isa: 'Nur einmal zahlen', more: 'Mehr erfahren',
  full: 'Deine drei kostenlosen Alkansyas sind alle im Einsatz.',
  why: [
    ['alkansya', 'Beliebig viele Alkansyas', 'Alle gleichzeitig, eine für jeden Traum. Die ersten drei bleiben kostenlos.'],
    ['salo', 'Salò: Pinoy Paluwagan', 'Reihum sparen mit Leuten, die du kennst, direkt hier in Punô. Daran arbeiten wir noch. Sobald es da ist, braucht nur der Host Unlimited, ohne Aufpreis. Eingeladene machen kostenlos mit.'],
    ['pahinga', 'Kein Monatsabo', 'Du zahlst jetzt, und das war’s. Später wird nichts abgebucht.'],
    ['listahan', 'Dein Erspartes bleibt, wie es ist', 'Alle Einwürfe, Summen und Einträge sind weiter da.'],
  ],
  buy: (a) => `${peso(a)} bezahlen`, opening: 'Zahlungsseite wird geöffnet…', again: 'Zahlung fortsetzen',
  how: 'Mit GCash, Maya, QR Ph oder Karte, auf der Seite von PayMongo. Punô sieht deine Karte oder dein E-Wallet nie. Das ist der Preis für die App, kein Einwurf in dein Erspartes.',
  have: 'Ich habe einen Code',
  waiting: 'Wir warten auf deine Zahlung', waitingText: 'Sobald sie bestätigt ist, geht es auf. Du kannst das hier schließen und weitersparen.', unpaid: 'Ich habe noch nicht bezahlt',
  elsewhere: 'Diese Zahlung ist nicht hier', elsewhereText: 'Wenn du bezahlt hast, geh zurück zu dem Punô, in dem du auf Bezahlen getippt hast. Dort geht es auf.',
  failed: 'Die Zahlung hat nicht geklappt', failedText: 'Du kannst es noch einmal versuchen oder anders bezahlen.',
  cancelled: 'Die Zahlung wurde nicht abgeschlossen', cancelledText: 'Kein Problem. Es wartet hier, bis du so weit bist.', cancel: 'Zahlung abbrechen',
  refunded: 'Deine Zahlung wurde erstattet', refundedText: 'Nichts wurde gelöscht, alle deine Alkansyas laufen weiter. Neue gehen wieder nur, solange weniger als drei laufen.',
  lost: 'Holen wir dein Unlimited zurück', lostText: 'Dieses Handy wird nicht mehr erkannt. Gib deinen Wiederherstellungscode ein, um es wieder zu öffnen.',
  stale: 'Schon lange kein Netz', staleText: 'Geh kurz online, damit wir dein Unlimited wieder prüfen können. Deine Alkansyas funktionieren weiter.', retry: 'Noch einmal versuchen',
  done: 'Du hast Unlimited!', doneText: 'Danke! Leg so viele Alkansyas an, wie du willst.', add: 'Alkansya hinzufügen',
  doneToast: 'Punô Unlimited ist offen!',
  row: (a) => `${peso(a)}, nur einmal zahlen`, rowOwned: 'Ist offen. Danke!',
  problem: { slow: 'Das waren viele Versuche. Mach eine Stunde Pause.', other: 'Der Server ist nicht erreichbar. Prüf dein Netz und versuch es noch einmal.' },
}
export const CODE = {
  title: 'Wiederherstellungscode', make: 'Code zum Wiederherstellen erstellen', makeAgain: 'Neuen Code erstellen',
  why: 'Das ist dein einziger Schlüssel, wenn du das Handy wechselst oder die App gelöscht wird. Punô hat keine E-Mail und kein Passwort.',
  row: 'Für ein neues Handy', rowNone: 'Du hast noch keinen. Erstell ihn jetzt.',
  replace: 'Wenn du einen neuen erstellst, gilt der alte nicht mehr.', act: 'Code erstellen', making: 'Wird erstellt…',
  once: 'Er wird nur einmal gezeigt. Bewahr ihn dort auf, wo nur du ihn siehst: Wer ihn hat, hat dein Unlimited.',
  copy: 'Kopieren', copied: 'Kopiert!', save: 'Als Datei speichern', kept: 'Ich habe ihn aufbewahrt',
  fileText: (code) => `Punô Unlimited: Wiederherstellungscode\n\n${code}\n\nAuf einem neuen Handy: Punô öffnen, ${SETTINGS.title}, ${UNLIMITED.have}.\nGib ihn niemandem.\n`,
  enter: 'Code eingeben', label: 'Dein Wiederherstellungscode', hint: 'Er beginnt mit PUNO. Kleinbuchstaben gehen auch, die Striche kannst du weglassen.', restore: 'Unlimited zurückholen', restoring: 'Wird geprüft…',
  notRecord: 'Damit kommt nur Unlimited zurück. Für dein Erspartes nimm deine Sicherungsdatei.',
  wrong: 'Dieser Code passt nicht. Bitte prüf ihn noch einmal.', refunded: 'Das Unlimited zu diesem Code wurde erstattet.', slow: 'Zu viele falsche Versuche. Versuch es in einer Stunde wieder.',
}

export const PICK = 'Wähle eine Alkansya'
export const KINDS = {
  same: { title: 'Blechdose', what: 'Jedes Mal der gleiche Betrag.', open: 'Dose öffnen!' },
  growing: { title: 'Bambus', what: 'Immer mehr, immer weniger oder bunt gemischt.', open: 'Bambus spalten!' },
  board: { title: 'Holzkiste', get what() { return `Wähle eine Zahl, genau so viel wirfst du ein. ${laki(1)} bis ${laki(100)}, jede nur einmal.` }, open: 'Kiste öffnen!' },
  bill: { title: 'Sparschwein', get what() { return this.whatOf(money().first.bill) }, whatOf: (a) => `Leg jeden Schein über ${peso(a)} weg, der dir begegnet. Das Schwein wird dick, du wirst reich.`, open: 'Schwein schlachten!' },
  dates: { title: 'Alter Wandkalender', what: 'Ein gefalteter Schein auf jedes Datum, bis der ganze Monat bedeckt ist.', whatOf: (a) => `Ein gefalteter Schein über ${peso(a)} auf jedes Datum, bis der ganze Monat bedeckt ist.`, open: 'Alle einsammeln!' },
  bottle: { title: 'Plastikflasche', what: 'Beliebige Münzen, an jedem Tag. Füll sie bis zum Hals.', open: 'Flasche aufschneiden!' },
}

export const SETUP = {
  name: 'Ich spare für...', namePlaceholder: 'Ein neues Handy', noName: 'Einfach sparen',
  often: 'Ich spare...',
  daily: ['Täglich', 'Kleingeld, Tag für Tag.'], weekly: ['Wöchentl.', 'Einmal pro Woche.'], biweekly: ['Zahltag', 'Gleich am Zahltag, bevor es weg ist.'], monthly: ['Monatlich', 'Zusammen mit den Rechnungen.'],
  daily365: 'Die 365-Tage-Spar-Challenge.',
  payday: 'Wann ist Zahltag?', semi: '15. und Monatsende', every2: 'Alle 2 Wochen',
  amount: 'Jedes Mal werfe ich ein...', least: 'Mein kleinster Einwurf ist...', leastHint: 'Um diesen Betrag steigt auch jeder Einwurf.',
  quick: 'Schnellauswahl', get amountError() { return `Nur von ${peso(money().least)} bis ${peso(money().most)}.` },
  order: 'Ich fange an mit...', small: 'Klein', big: 'Groß', mix: 'Gemischt',
  ends: (c) => [c.circles[0], c.circles.at(-1)].map((x) => `${isa(c, x.n)}: ${peso(x.amount)}.`).join(' '),
  mixed: (c) => `Wie aus der Lostrommel: ${peso(c.amount)} bis ${peso(Math.max(...c.circles.map((x) => x.amount)))}, in bunter Reihenfolge.`,
  bill: 'Welchen Schein legst du weg?',
  months: 'Ich beklebe jedes Datum für...', monthsOf: { 1: '1 Monat', 3: '3 Monate', 6: '6 Monate', 12: '1 Jahr' }, monthsHint: (n, a) => `${n} Tage, je ${peso(a)}.`,
  goal: 'Ich will sie füllen bis...', goalHint: 'Wirf jedes Mal so viel ein, wie du magst, bis du dort bist.',
  start: 'Ich fange an am...', startError: 'Wähle heute oder einen späteren Tag.',
  plan: 'Mein Versprechen', full: 'Ich spare', reason: 'Für',
  firstDrop: 'Erster Tag', lastDrop: 'Letzter Tag', count: 'Einwürfe',
  countOf: (n, often) => `${n}, ${often}`, countBoard: '100 Zahlen, nie zu spät', countBill: (a) => `100 Scheine über ${peso(a)}`, countBottle: 'Beliebige Münzen, an jedem Tag',
  go: 'Los geht’s!', sum: 'werde ich sparen',
}
export const HOW_OFTEN = { daily: 'jeden Tag', weekly: 'jede Woche', biweekly: 'alle 2 Wochen', semi: 'am 15. und am Monatsende', monthly: 'jeden Monat' }
const UNIT = { daily: 'Tag', weekly: 'Woche', biweekly: 'Zahltag', semi: 'Zahltag', monthly: 'Monat' }
const unitOf = (c) => ({ board: 'Zahl', bill: 'Schein' }[c.kind] ?? UNIT[c.freq])
export const isa = isaOf((c, n) => `${unitOf(c)} ${n}`)

export const HOME = {
  region: 'Deine Alkansya', goal: 'Ziel', meter: 'Bisher gespart',
  drop: (a) => `${peso(a)} einwerfen`, hide: (a) => `${peso(a)} weglegen`, stick: (a) => `${peso(a)} aufkleben`,
  today: 'heute', on: (d) => day(d), bill: 'sobald einer kommt', coins: 'Münzen einwerfen', coinsLine: 'egal wie viel, egal wann',
  finishWith: (a) => `Mit ${peso(a)} abschließen`,
  allIn: 'Alles eingeworfen', allInLine: 'Etwas wurde herausgenommen, darum ist sie noch nicht voll. Leg etwas dazu oder schließ sie hier ab.',
  pick: 'Wähle eine Zahl', pickLine: 'Wirf so viel ein und tippe sie dann hier an.', picked: (list) => `Heute eingeworfen: ${list}`, pickedLine: 'Eine geht noch, wenn du magst.',
  missed: (n, a) => `${drops(n)} offen: ${peso(a)}`, missedLine: 'Keine Zinsen, kein Schimpfen. Hol es nach, wenn du kannst.', dropOld: (c, x) => `${isa(c, x.n)} einwerfen, ${peso(x.amount)}`,
  drops: 'Deine Einwürfe', count: (done, all) => (all ? `${done} von ${all} Einwürfen` : done ? `Bisher ${drops(done)}` : 'Noch kein Einwurf'), each: (a) => `je ${peso(a)}`, get board() { return `${laki(1)} bis ${laki(100)}` }, bottle: 'beliebige Münzen, an jedem Tag',
  page: (c, a, b, all) => `${unitOf(c)} ${a} - ${b}${all ? ` von ${all}` : ''}`, loose: (a) => `Extra: ${peso(a)}`,
  cell: (what, done, due) => `${what}, ${done ? 'eingeworfen' : `noch offen${due ? `, ${day(due)}` : ''}`}`,
  more: 'Rein oder raus', streak: (n) => `${n} in Folge!`, rest: (n, d) => `${n} in Folge! ${tapos(`Bis ${day(d)}`)}`,
}
export const PAANO = {
  title: 'Wie geht das?', open: 'So funktioniert die Alkansya',
  steps: (c, paged, many) => [
    ['alkansya', 'Einwerfen', {
      board: 'Tippe eine Zahl an, sobald du so viel weggelegt hast.',
      dates: 'Tippe auf den gelben Knopf, sobald du das Geld weggelegt hast. Dann klebt der Schein auf seinem Datum. Du kannst auch direkt das Datum antippen.',
      bottle: 'Zähl deine Münzen, tippe auf den gelben Knopf und gib an, wie viele es von jeder sind. Die Flasche wird voller.',
    }[c.kind] ?? 'Tippe auf den gelben Knopf, sobald du das Geld weggelegt hast. Du kannst auch direkt die Zahl antippen.'],
    paged && (c.kind === 'dates' ? ['buklat', 'Umblättern', 'Nach oben zum nächsten Monat, nach unten zurück.'] : ['swipe', 'Wischen', 'Nach links oder rechts, um die übrigen Einwürfe zu sehen.']),
    ['dagdag', 'Dazulegen', { dates: 'Kleingeld übrig? Es fällt nach unten, unter die Tage.', bottle: 'Ein Schein, oder etwas gespart? Leg es hier dazu, dann füllt es auch die Flasche.' }[c.kind] ?? 'Kleingeld übrig? Es fällt nach unten, unter die Zahlen.'],
    ['listahan', 'Weitere Alkansyas', 'Tippe oben auf den Namen, um zu wechseln oder eine neue anzulegen. ' + (many ? 'So viele, wie du willst.' : 'Bis zu drei gehen.')],
    ['magnet', 'Herausnehmen', { dates: 'Wenn du etwas herausnimmst, gehen zuerst die Extras weg. Reicht das nicht, folgen die letzten Einwürfe, und ihre Tage sind wieder offen.', bottle: 'Wenn du etwas herausnimmst, sinkt der Stand in der Flasche.' }[c.kind] ?? 'Wenn du etwas herausnimmst, gehen zuerst die Extras weg. Reicht das nicht, folgen die letzten Einwürfe, und ihre Zahlen sind wieder offen.'],
  ].filter(Boolean),
}
export const shake = shakeOf(
  [[0, 'Schüttel, schüttel… noch kein Ton.'], [1e-9, 'Kling! Da ist was drin.'], [10, 'Kling, kling! Es fängt an zu klappern.'], [25, 'Ganz schön laut. Nicht vor den Geschwistern!'],
    [50, 'Halb voll! Schwer wie deine Augen nach dem Mittagessen.'], [75, 'Vollgepackt. Es klappert kaum noch.'], [92, 'Nur noch ein bisschen quetschen!']],
  [[0, 'Schüttel, schüttel… das Schwein hat Hunger.'], [1e-9, 'Raschel! Da ist Papier drin.'], [10, 'Raschel, raschel. Es nimmt zu.'], [25, 'Schön rund. Halt es vom Grill fern.'],
    [50, 'Halb voll! Was für ein Bauch.'], [75, 'Vollgepackt. Es kann kaum noch stehen.'], [92, 'Nur noch ein Happen!']],
  [[0, 'Flatter, flatter… bisher nur Tage.'], [1e-9, 'Raschel! Ein Tag ist schon bedeckt.'], [10, 'Raschel, raschel. Er wird dicker.'], [25, 'Schön dick, wie der Kalender vom Bäcker.'],
    [50, 'Halbzeit! Die Tage sind kaum noch zu lesen.'], [75, 'Ganz voll. Halt durch, kleiner Nagel!'], [92, 'Nur noch ein paar Tage!']],
)

const PASOK = [' sind drin!', ' sind drin! Irgendwo schmollt ein Milchkaffee.', ' sind drin! Was für ein schöner Klang.', ' sind drin! Heute kein Spontankauf.', ' sind drin! Dein Zukunfts-Ich liebt dich.', ' sind drin! Der Warenkorb hat verloren.',
  ' sind drin! Kleine Schritte, große Träume!', ' sind drin! Du hast ja doch Selbstbeherrschung!', ' sind drin! Wieder ein Schritt näher am Ziel!', ' sind drin! Sparmodus: AN!', ' sind drin! Jetzt gibt es kein Zurück!',
  ' sind drin! Dein Portemonnaie sagt danke!', ' sind drin! Nicht jedes Angebot muss man kaufen!', ' sind drin! Reich an Disziplin!', ' sind drin! Stück für Stück kommst du an!', ' sind drin! Danke, Vergangenheits-Ich!']
export const dropped = droppedOf(PASOK, (row) => HOME.streak(row))

export const reached = reachedOf(
  [[100, 'Hey, es geht voran!'], [500, 'Das ist kein Spaß mehr!'], [1000, 'Der erste Tausender ist geschafft!', 'Nächstes Level geschafft!'], [2000, 'Schau, wie es wächst!'], [5000, 'Du bist ja nicht zu bremsen!'], [10000, 'Dein Zukunfts-Ich weint vor Freude!']],
  [[25, 'Weiter so!'], [50, 'Halber Weg zu deinem Traum!'], [75, 'Nur noch ein kleines Stück!'], [100, 'LEGENDÄR GESPART!']],
  (a, line) => `Schon ${a}! ${line}`, (percent, line) => `${percent} % geschafft! ${line}`,
)

export const TANSAN = {
  title: 'Kronkorken', line: 'Kinder auf den Philippinen haben sie früher auf der Straße gesammelt. Du bekommst sie fürs Sparen.', count: (n, all) => `Du hast ${n} von ${all}`,
  next: 'Nächster Deckel:', got: 'Geschafft', not: 'Noch nicht',
  row: (n) => `${n} in Folge`, rowLine: 'Keinen ausgelassen. Weiter so!',
}
const more = (n) => `Noch ${drops(n)}`, left = (a) => `Noch ${peso(a)}`
export const BADGES = {
  buena: { name: 'Der Anfang', how: 'Dein erster Einwurf', left: more },
  pito: { name: 'Sieben in Folge', how: '7 Einwürfe ohne Lücke', left: more },
  tipid: { name: 'Sparfuchs', how: '3 Extras aus nicht ausgegebenem Geld', left: (n) => `Noch ${s(n, 'Extra', 'Extras')} aus nicht ausgegebenem Geld` },
  bawi: { name: 'Comeback', how: 'Einen verpassten doch noch eingeworfen' },
  dosena: { name: 'Ein Dutzend', how: '12 Einwürfe ohne Lücke', left: more },
  libo: { get name() { return ilan(1000, 'Eintausend') }, get how() { return `${laki(1000)} erreicht` }, left },
  sandaan: { name: 'Hundert', how: '100 Einwürfe, alle zusammen', left: more },
  kalahati: { name: 'Halbzeit', how: 'Die Hälfte eines Ziels erreicht', left },
  tibay: { name: 'Versiegelt', how: 'Bis zur Hälfte, ohne etwas herauszunehmen' },
  sampu: { get name() { return ilan(10000, 'Zehntausend') }, get how() { return `${laki(10000)} erreicht` }, left },
  puno: { name: 'Randvoll', how: 'Eine Alkansya gefüllt', left },
  isapa: { name: 'Noch eine', how: 'In eine zweite Alkansya eingeworfen' },
}

export const FULL = {
  title: 'Sie ist voll!', line: (name) => `Da klappert nichts mehr. Für „${name}“.`, open: 'Einige Einwürfe sind noch offen, aber das Ziel ist erreicht.',
  title2: 'Hier ist es!', line2: (c) => `Seit ${fullDay(c.start)} hast du immer wieder eingeworfen. Jetzt gibt es etwas zu holen.`, warn: (name) => `Zur Erinnerung: Das ist für „${name}“ und nicht für eine Runde für alle.`,
  finish: 'Challenge abschließen', got: 'Ich habe es', closedAlt: 'Eine volle Alkansya, aus der noch ein Einwurf ragt', openAlt: 'Eine offene Alkansya, die überquillt',
}

export const BUKAS = {
  silip: 'Erst mal kurz hineinschauen…', laktaw: 'Überspringen', saya: 'Eine Frau, die vor Freude beide Arme hochreißt',
  gamit: { same: 'Dosenöffner, bitte!', growing: 'Klinge raus! Zurücktreten.', board: 'Hammer! Nur an die Seite klopfen.', bill: 'Sorry, Schweinchen. Es ist für den Traum.', dates: 'Einsammeln! Seite für Seite, keiner bleibt hängen.', bottle: 'Schere! Genau in der Mitte durch.' },
}
const forName = (name) => (name === SETUP.noName ? '' : ` für „${name}“`)
export const KARD = {
  open: 'Karte zum Teilen machen', titleStart: 'Es geht los!', titleFull: 'Zeig ruhig, was du hast!', lineStart: 'Teile deinen ersten Tag, dann spart vielleicht jemand mit.', lineFull: 'Vielleicht steckst du andere mit dem Sparen an.',
  selfie: 'Selfie machen', again: 'Selfie neu machen', remove: 'Selfie entfernen', share: 'Teilen', save: 'Speichern', later: 'Vielleicht später', saved: 'Karte gespeichert.',
  note: 'Diese Karte ist nur auf deinem Handy entstanden. Punô behält keine Bilder, und es steht kein Betrag darauf.',
  start: ['Ab heute', 'spare ich!'], startLine: (name) => `Ich spare${forName(name)}. Kein Zurück mehr!`, first: (c) => (c.kind === 'bottle' ? ['Die ersten', 'Münzen'] : [`${c.kind === 'board' ? 'Einwurf' : unitOf(c)} 1`, `von ${c.circles.length}`]),
  full: ['Meine Alkansya', 'ist voll!'], fullLine: (name) => `Ich habe gespart${forName(name)}. Münze für Münze, geschafft!`,
  early: ['Ich habe meine', 'Alkansya geöffnet!'], alt: 'Deine Karte zum Teilen',
  invite: 'Jetzt du! Spar mit auf', text: 'Jetzt du! Spar mit Punô: https://puno-iponchallenge.vercel.app',
}

export const COMMON = { cancel: 'Abbrechen', close: 'Schließen', save: 'Speichern', back: 'Zurück', dot: '.' }
export const MONEY = {
  title: 'Rein oder raus', what: 'Was ist passiert?', extra: 'Etwas dazulegen', out: 'Herausgenommen', amount: 'Wie viel?',
  extraHint: 'Das kommt zu deinen Einwürfen dazu und zählt sofort zur Summe.',
  from: 'Gespart, weil...', choose: 'Wähle etwas aus', skipped: ['Ich bin zu Fuß gegangen', 'Ich habe Essen mitgenommen', 'Ich habe einen Bonus bekommen', 'Ich hatte einen Nebenjob', 'Ich bin auf Diät, okay', 'Vielleicht habe ich eine Rechnung vergessen'],
  other: 'Etwas anderes', otherHint: 'Hier eintragen', otherBack: 'Aus der Liste wählen',
  outHint: 'Keine Sorge, das holen wir wieder auf. Zuerst gehen die Extras weg, dann deine letzten Einwürfe.',
  coins: 'Wie viele Münzen?', coinsLine: 'Tippe auf eine Münze, um eine dazuzulegen, oder schreib, wie viele es sind.', coin: (a) => `${peso(a)} dazulegen`, less: (a) => `${peso(a)} wegnehmen`, many: (a) => `Wie viele zu ${peso(a)}?`, drop: 'Einwerfen', noCoins: 'Leg mindestens eine Münze hinein.',
  spent: 'Ein Teil dieses Geldes wurde schon herausgenommen, deshalb wäre nicht mehr genug drin.',
  tooMuch: (a) => `In der Alkansya sind nur ${peso(a)}.`, extraDone: (a, note) => `${note ? `${note}: ${peso(a)}` : `${peso(a)} extra`}, ist drin!`, outDone: (a) => `${peso(a)} herausgenommen. Wir sparen weiter.`,
}
export const ENTRY = {
  title: (c, e) => (e.n || e.was ? isa(c, e.n ?? e.was) : e.type === 'extra' ? e.note ?? (c.kind === 'bottle' ? 'Münzen' : 'Extra') : 'Herausgenommen'), date: 'Welcher Tag?', time: 'Wann?',
  when: (e) => `${day(e.date)}${e.time ? `, ${clock(e.time)}` : ''}`,
  dateError: 'Nur heute oder früher.', changed: 'Geändert.', change: 'Ändern', delete: 'Löschen', deleted: 'Gelöscht.',
}
export const MOVE = {
  title: 'Termine verschieben', act: 'Verschieben', done: 'Verschoben. Weiter geht’s.', row: 'Für die offenen Einwürfe',
  first: (c, x) => `${isa(c, x.n)}, ${peso(x.amount)}, kommt auf`, rest: 'Die anderen rücken nach, wie in der Schlange am Bahnhof.', last: 'Der letzte Einwurf ist dann am', goal: (a) => `Das Ziel bleibt gleich: ${peso(a)}.`,
}
export const REMIND = {
  title: 'Erinnerung', row: (time) => (time ? `Eingestellt auf ${clock(time)}` : 'Noch keine. Stellen wir eine ein.'), time: 'Um wie viel Uhr?',
  line: (c, first) => `Wir tragen eine Erinnerung in deinen Handykalender ein, für deine Einwürfe für ${c.name}, ab ${fullDay(first)}.`,
  google: 'In Google Kalender eintragen', mine: 'In meinen Kalender eintragen', other: 'Andere Kalender-App',
  note: 'Es gelten die Benachrichtigungen aus deinem Google Kalender (meist 30 Minuten vor jedem Einwurf). Du kannst das ändern, bevor du die Erinnerung einträgst.', moveFirst: 'Verschiebe zuerst die Termine, damit es einen nächsten Einwurf zum Erinnern gibt.',
  ask: 'Hast du es im Kalender gespeichert?', askText: 'Jede Alkansya braucht eine Erinnerung, damit Sparen zur Gewohnheit wird.', yes: 'Ja, ist eingestellt', have: 'Dafür habe ich schon eine Erinnerung',
  event: (c) => `Einwurf für ${c.name}`, details: (url) => `Leg es in deine Spardose, auf dein Konto oder in dein E-Wallet und tippe dann in Punô auf Einwerfen: ${url}`,
}
export const TIPS = {
  title: 'Auf den Startbildschirm', text: 'Leg das Symbol auf den Startbildschirm, dann öffnest du es schneller', add: 'Symbol hinzufügen', later: 'Vielleicht später',
  iphone: 'Tippe in Safari auf Teilen und dann auf „Zum Home-Bildschirm“.', android: 'Tippe im Browsermenü auf „Zum Startbildschirm hinzufügen“ oder „App installieren“.',
}

export const LIST = {
  title: 'Verlauf', line: 'Hey, hier gibt es keine Schulden. Nur Erspartes.', slide: 'Nach links ziehen zum Ändern, nach rechts zum Löschen.', saved: (a) => `${peso(a)} gespart`, empty: 'Noch nichts da. Mach den ersten Einwurf!',
  earlier: 'Frühere Alkansyas', status: { finished: 'abgeschlossen', stopped: 'pausiert' }, of: (a, goal) => `${peso(a)} von ${peso(goal)}`,
  each: 'Gespart pro Monat', resume: 'Weitersparen', busy: 'Du hast schon drei am Laufen. Beende oder pausiere eine, um mit dieser weiterzumachen.', delete: 'Challenge löschen',
}
export const SETTINGS = {
  title: 'Einstellungen', stop: 'Diese Alkansya pausieren', stopSub: 'Eine Pause vom Sparen machen', early: 'Alkansya jetzt öffnen', earlySub: 'Auch wenn sie noch nicht voll ist',
  sound: 'Musik und Töne', soundOn: 'An, mit Schweinegrunzen', soundOff: 'Aus. Psst, das Sparen ist geheim.',
  record: 'Deine Punô-Daten', backup: 'Sichern', backupSub: 'Noch keine Sicherung. Speichere sie als Datei.', lastBackup: (d) => `Letzte Sicherung: ${fullDay(d)}`, restore: 'Sicherung zurückholen', restoreSub: 'Eine Sicherungsdatei öffnen',
  note: 'Alle deine Daten sind nur auf diesem Handy gespeichert. Sichere sie ab und zu, damit dein Sparverlauf nie verloren geht!',
  privacy: 'Datenschutz (Englisch)',
}
export const WIKA = {
  title: 'Sprache und Währung', both: 'Language and currency', wika: 'Sprache (Language)', pera: 'Währung (Currency)',
  note: 'Die gewählte Währung gilt für deine nächste Alkansya. Die schon begonnenen behalten ihre eigene Währung.',
}
export const DONE = { finished: 'Challenge abgeschlossen!', stopped: (name) => `„${name}“ macht Pause.`, resumed: 'Weiter geht’s mit dem Sparen!', restored: 'Deine Sicherung ist wieder da.', backup: 'Sicherung gespeichert.' }
const ringing = 'Die Erinnerung kommt weiterhin, lösche sie also in deinem Kalender.'
export const WARN = {
  stop: (name) => `„${name}“ pausieren?`, stopText: `Summe und Verlauf bleiben gespeichert, und du kannst jederzeit weitermachen. ${ringing}`, stopKeep: 'Weitersparen', stopAct: 'Pausieren',
  early: (name) => `„${name}“ jetzt öffnen?`, earlyText: (c, a) => `${a ? `Es sind erst ${peso(a)} drin` : 'Es ist noch nichts drin'}, und das Ziel ist ${peso(c.goal)}. Wenn du sie öffnest, endet die Challenge und kommt in den Verlauf. ${ringing}`, earlyKeep: 'Noch nicht', earlyAct: 'Öffnen',
  backup: 'Wurde die Sicherung gespeichert?', backupText: (file) => `Such nach ${file} in den Downloads auf deinem Handy.`, backupKeep: 'Nein', backupAct: 'Ja, gespeichert',
  entry: (title, a) => `${title}, ${a}, löschen?`, entryText: (e) => (e.type === 'out' ? `${peso(e.amount)} kommen zurück zu deinem Ersparten.` : `Dein Erspartes sinkt um ${peso(e.amount)}${e.n ? ', und die Zahl ist wieder offen' : ''}.`),
  delete: (name) => `„${name}“ löschen?`, deleteText: 'Der ganze Verlauf wird mit gelöscht. Das lässt sich nicht rückgängig machen.', deleteKeep: 'Behalten', deleteAct: 'Löschen',
  replace: 'Ersetzen, was auf diesem Handy ist?', replaceText: (c, a) => `In der Sicherung: ${c ? `${c.name}, ${peso(a)} gespart` : 'keine laufende Challenge'}. Sie ersetzt alles, was jetzt hier ist, und das lässt sich nicht rückgängig machen.`, replaceKeep: 'Behalten, was hier ist', replaceAct: 'Ersetzen',
  finish: (name) => `„${name}“ abschließen?`, finishText: 'Sie kommt in den Verlauf, und es kann nichts mehr eingeworfen werden.', finishKeep: 'Noch nicht', finishAct: 'Abschließen',
  notSaved: 'Nicht gespeichert', notSavedText: 'Dein Handy hat keinen Speicherplatz mehr, oder das Speichern ist blockiert.', notSavedAct: 'Jetzt sichern',
  badFile: 'Diese Datei lässt sich nicht öffnen', badFileText: 'Sie ist keine Punô-Sicherung, oder sie ist beschädigt.', unchanged: 'Es wurde nichts geändert.',
}
