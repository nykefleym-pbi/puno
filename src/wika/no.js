// Every caption in Norwegian (bokmål), in the order of words-en.js. Checked by no native speaker yet.
import { clock, day, fullDay, money, peso } from '../format.js'
import { droppedOf, ilan, isaOf, laki, reachedOf, shakeOf, tapos } from '../sabi.js'

export const APP = {
  name: 'Punô, spareutfordringen',
  title: ['Min digitale', 'alkansya'],
  pitch: ['Nå ble det enklere å spare!', 'En alkansya er en filippinsk sparebøsse. Denne får plass i hånden din!'],
  start: 'Begynn å spare',
  restore: 'Spart her før? Hent det tilbake.',
  again: 'Skal vi spare igjen?',
  againOld: 'Fortsett med en gammel', againNew: 'En ny alkansya denne gangen',
  moved: 'Punô har flyttet.', movedText: (url) => `Den nye adressen er ${url}. Sparepengene flytter med deg så lenge du har dekning.`, movedAct: 'Åpne nye Punô',
  heroAlt: 'En kvinne slipper en mynt i en sparebøsse av blikk',
  lolaAlt: 'En bestemor klemmer den fulle alkansyaen sin',
}
export const TABS = [['home', 'Alkansya', 'alkansya'], ['tansan', 'Korker', 'tansan'], ['history', 'Historikk', 'listahan'], ['settings', 'Innstillinger', 'ayos']]

export const LIPAT = {
  title: 'Dine alkansyaer', now: 'åpen nå', add: 'Legg til en alkansya', full: 'Du har allerede tre i gang. Fullfør eller sett en på pause før du legger til en ny.',
  old: 'Fortsette med en gammel?',
}

export const UNLIMITED = {
  title: 'Punô Unlimited', what: 'Så mange alkansyaer du vil', once: 'Betal én gang, i filippinske pesos.',
  soon: 'Kommer snart', isa: 'Betal bare én gang', more: 'Les mer',
  full: 'Alle de tre gratis alkansyaene dine er i bruk.',
  why: [
    ['alkansya', 'Ubegrenset antall alkansyaer', 'Alle på én gang, én for hver drøm. De tre første er fortsatt gratis.'],
    ['salo', 'Salò: Pinoy Paluwagan', 'Spar på omgang med folk du kjenner, rett her i Punô. Vi holder fortsatt på å lage den. Når den er klar, trenger bare verten Unlimited, uten ekstra kostnad. De inviterte blir med gratis.'],
    ['pahinga', 'Ikke noe månedsabonnement', 'Du betaler nå, og så er det gjort. Ingenting trekkes senere.'],
    ['listahan', 'Sparingen din er som før', 'Alle innskudd, summer og oppføringer er fortsatt her.'],
  ],
  buy: (a) => `Betal ${peso(a)}`, opening: 'Åpner betalingssiden…', again: 'Fortsett betalingen',
  how: 'Med GCash, Maya, QR Ph eller kort, på siden til PayMongo. Punô ser aldri kortet eller e-lommeboken din. Dette er betaling for appen, ikke et innskudd i sparingen din.',
  have: 'Jeg har en gjenopprettingskode',
  waiting: 'Venter på betalingen din', waitingText: 'Det åpner seg så snart betalingen er bekreftet. Du kan lukke dette og spare videre.', unpaid: 'Jeg har ikke betalt ennå',
  elsewhere: 'Den betalingen er ikke her', elsewhereText: 'Hvis du har betalt, gå tilbake til den Punô der du trykket på Betal. Der åpner det seg.',
  failed: 'Betalingen gikk ikke gjennom', failedText: 'Du kan prøve igjen, eller betale på en annen måte.',
  cancelled: 'Betalingen ble ikke fullført', cancelledText: 'Det er helt greit. Den er her når du er klar.', cancel: 'Avbryt betalingen',
  refunded: 'Betalingen er refundert', refundedText: 'Ingenting er slettet, og alle alkansyaene dine fortsetter. Skal du legge til en ny, er grensen igjen tre samtidig.',
  lost: 'La oss hente tilbake Unlimited', lostText: 'Denne telefonen blir ikke gjenkjent lenger. Skriv inn gjenopprettingskoden for å åpne igjen.',
  stale: 'Lenge siden sist på nett', staleText: 'Gå på nett et øyeblikk, så vi kan sjekke Unlimited igjen. Alkansyaene dine virker fortsatt.', retry: 'Prøv igjen',
  done: 'Du har Unlimited!', doneText: 'Takk! Legg til så mange alkansyaer du vil.', add: 'Legg til en alkansya',
  doneToast: 'Punô Unlimited er åpnet!',
  row: (a) => `${peso(a)}, bare én betaling`, rowOwned: 'Den er åpen. Takk!',
  problem: { slow: 'Det var mange forsøk. Ta en times pause.', other: 'Får ikke kontakt med serveren. Sjekk nettet og prøv igjen.' },
}
export const CODE = {
  title: 'Gjenopprettingskode', make: 'Lag en gjenopprettingskode', makeAgain: 'Lag en ny gjenopprettingskode',
  why: 'Dette er den eneste nøkkelen din hvis du bytter telefon eller appen blir slettet. Punô har verken e-post eller passord.',
  row: 'Til en ny telefon', rowNone: 'Du har ingen ennå. Lag den nå.',
  replace: 'Når du lager en ny, slutter den gamle å virke.', act: 'Lag koden', making: 'Lager den…',
  once: 'Den vises bare én gang. Ta vare på den et sted bare du ser: Den som har koden, har Unlimited.',
  copy: 'Kopier', copied: 'Kopiert!', save: 'Lagre som fil', kept: 'Jeg har tatt vare på den',
  fileText: (code) => `Gjenopprettingskode for Punô Unlimited\n\n${code}\n\nPå en ny telefon: åpne Punô, ${SETTINGS.title}, ${UNLIMITED.have}.\nIkke gi den til noen.\n`,
  enter: 'Skriv inn koden', label: 'Gjenopprettingskoden din', hint: 'Den begynner med PUNO. Små bokstaver går fint, og du kan droppe bindestrekene.', restore: 'Hent tilbake Unlimited', restoring: 'Sjekker…',
  notRecord: 'Dette henter bare tilbake Unlimited. Til sparingen din bruker du sikkerhetskopien.',
  wrong: 'Koden stemmer ikke. Sjekk den en gang til.', refunded: 'Betalingen for denne koden er refundert.', slow: 'For mange feil forsøk. Prøv igjen om en time.',
}

export const PICK = 'Velg en alkansya'
export const KINDS = {
  same: { title: 'Blikkboks', what: 'Samme beløp hver eneste gang.', open: 'Åpne boksen!' },
  growing: { title: 'Bambus', what: 'Mer og mer, mindre og mindre, eller helt blandet.', open: 'Kløyv bambusen!' },
  board: { title: 'Trekasse', get what() { return `Velg et tall, så legger du i akkurat det. ${laki(1)} til ${laki(100)}, hvert tall bare én gang.` }, open: 'Åpne kassen!' },
  bill: { title: 'Sparegris', get what() { return this.whatOf(money().first.bill) }, whatOf: (a) => `Gjem hver seddel på ${peso(a)} som dukker opp. Grisen blir feit, du blir rik.`, open: 'Knus grisen!' },
  dates: { title: 'Gammel veggkalender', what: 'En brettet seddel på hver dato, til hele måneden er dekket.', whatOf: (a) => `En brettet seddel på ${peso(a)} på hver dato, til hele måneden er dekket.`, open: 'Samle inn alle!' },
  bottle: { title: 'Plastflaske', what: 'Alle slags mynter, når som helst. Fyll den helt til halsen.', open: 'Klipp flasken!' },
}

export const SETUP = {
  name: 'Jeg sparer til...', namePlaceholder: 'Ny telefon', noName: 'Bare sparer',
  often: 'Jeg sparer hver...',
  daily: ['Dag', 'Småpenger, dag etter dag.'], weekly: ['Uke', 'Én gang i uken.'], biweekly: ['Lønning', 'Rett på lønningsdagen, før det er brukt opp.'], monthly: ['Måned', 'Sammen med regningene.'],
  daily365: 'Spareutfordringen på 365 dager.',
  payday: 'Når er det lønning?', semi: '15. og månedsslutt', every2: 'Annenhver uke',
  amount: 'Hver gang legger jeg i...', least: 'Det minste jeg legger i er...', leastHint: 'Hvert innskudd øker også med så mye.',
  quick: 'Hurtigvalg', get amountError() { return `Bare fra ${peso(money().least)} til ${peso(money().most)}.` },
  order: 'Jeg vil begynne med...', small: 'Minst', big: 'Størst', mix: 'Blandet',
  ends: (c) => [c.circles[0], c.circles.at(-1)].map((x) => `${isa(c, x.n)}: ${peso(x.amount)}.`).join(' '),
  mixed: (c) => `Som en loddtrekning: ${peso(c.amount)} til ${peso(Math.max(...c.circles.map((x) => x.amount)))}, helt hulter til bulter.`,
  bill: 'Hvilken seddel vil du gjemme?',
  months: 'Jeg skal dekke hver dato i...', monthsOf: { 1: '1 måned', 3: '3 måneder', 6: '6 måneder', 12: '1 år' }, monthsHint: (n, a) => `${n} datoer, ${peso(a)} hver.`,
  goal: 'Jeg vil fylle den til...', goalHint: 'Legg i så mye du vil hver gang, til du er der.',
  start: 'Jeg begynner...', startError: 'Velg i dag eller en senere dag.',
  plan: 'Løftet mitt', full: 'Jeg sparer opp', reason: 'Til',
  firstDrop: 'Første dag', lastDrop: 'Siste dag', count: 'Innskudd',
  countOf: (n, often) => `${n}, ${often}`, countBoard: '100 tall, aldri for sent', countBill: (a) => `100 sedler på ${peso(a)}`, countBottle: 'Alle slags mynter, når som helst',
  go: 'Da begynner vi!', sum: 'skal jeg spare',
}
export const HOW_OFTEN = { daily: 'hver dag', weekly: 'hver uke', biweekly: 'annenhver uke', semi: 'den 15. og siste dag', monthly: 'hver måned' }
const UNIT = { daily: 'Dag', weekly: 'Uke', biweekly: 'Lønning', semi: 'Lønning', monthly: 'Måned' }
const unitOf = (c) => ({ board: 'Tall', bill: 'Seddel' }[c.kind] ?? UNIT[c.freq])
export const isa = isaOf((c, n) => `${unitOf(c)} ${n}`)

export const HOME = {
  region: 'Alkansyaen din', goal: 'Mål', meter: 'Spart så langt',
  drop: (a) => `Legg i ${peso(a)}`, hide: (a) => `Gjem ${peso(a)}`, stick: (a) => `Fest ${peso(a)}`,
  today: 'i dag', on: (d) => day(d), bill: 'når det dukker opp en', coins: 'Legg i mynter', coinsLine: 'så mye du vil, når du vil',
  finishWith: (a) => `Fullfør med ${peso(a)}`,
  allIn: 'Alle innskudd er på plass', allInLine: 'Noe er tatt ut, så den er ikke full ennå. Legg i mer, eller fullfør her.',
  pick: 'Velg et tall', pickLine: 'Legg i så mye, og trykk på tallet her.', picked: (list) => `Lagt i i dag: ${list}`, pickedLine: 'Det er plass til ett til, om du vil.',
  missed: (n, a) => `${n} innskudd gjenstår: ${peso(a)}`, missedLine: 'Ingen renter, ingen kjeft. Legg det i når du kan.', dropOld: (c, x) => `Legg i ${isa(c, x.n)}, ${peso(x.amount)}`,
  drops: 'Innskuddene dine', count: (done, all) => (all ? `${done} av ${all} innskudd` : done ? `${done} innskudd så langt` : 'Ingen innskudd ennå'), each: (a) => `${peso(a)} hver gang`, get board() { return `${laki(1)} til ${laki(100)}` }, bottle: 'alle slags mynter, når som helst',
  page: (c, a, b, all) => `${unitOf(c)} ${a} - ${b}${all ? ` av ${all}` : ''}`, loose: (a) => `Ekstra: ${peso(a)}`,
  cell: (what, done, due) => `${what}, ${done ? 'lagt i' : `ikke ennå${due ? `, ${day(due)}` : ''}`}`,
  more: 'Inn eller ut', streak: (n) => `${n} på rad!`, rest: (n, d) => `${n} på rad! ${tapos(`Vi ses ${day(d)}`)}`,
}
export const PAANO = {
  title: 'Hvordan virker det?', open: 'Slik bruker du alkansyaen',
  steps: (c, paged, many) => [
    ['alkansya', 'Legg i', {
      board: 'Trykk på et tall når du har lagt til side så mye.',
      dates: 'Trykk på den gule knappen når du har lagt pengene til side, så festes seddelen på datoen. Du kan også trykke på selve datoen.',
      bottle: 'Tell myntene, trykk på den gule knappen, og skriv hvor mange du har av hver. Flasken blir fullere.',
    }[c.kind] ?? 'Trykk på den gule knappen når du har lagt pengene til side. Du kan også trykke på selve tallet.'],
    paged && (c.kind === 'dates' ? ['buklat', 'Bla om', 'Opp for neste måned, ned for å gå tilbake.'] : ['swipe', 'Sveip', 'Til venstre eller høyre for å se resten av innskuddene.']),
    ['dagdag', 'Legg til', { dates: 'Småpenger til overs? De faller til bunns, under datoene.', bottle: 'En seddel, eller penger du sparte? Legg dem til her, så fyller de flasken også.' }[c.kind] ?? 'Småpenger til overs? De faller til bunns, under tallene.'],
    ['listahan', 'Andre alkansyaer', 'Trykk på navnet øverst for å bytte eller legge til en ny. ' + (many ? 'Du kan ha så mange du vil.' : 'Du kan ha opptil tre.')],
    ['magnet', 'Ta ut', { dates: 'Tar du ut noe, går det ekstra først. Er det ikke nok, går de siste innskuddene, og datoene deres åpnes igjen.', bottle: 'Tar du ut noe, synker nivået i flasken.' }[c.kind] ?? 'Tar du ut noe, går det ekstra først. Er det ikke nok, går de siste innskuddene, og tallene deres åpnes igjen.'],
  ].filter(Boolean),
}
export const shake = shakeOf(
  [[0, 'Rist, rist… ikke en lyd ennå.'], [1e-9, 'Kling! Det er noe der inne.'], [10, 'Kling, klang! Det begynner å rasle.'], [25, 'Nå bråker det. Ikke la søsknene dine høre det.'],
    [50, 'Halvfull! Tung som øyelokkene dine etter lunsj.'], [75, 'Stappfull. Den rasler nesten ikke lenger.'], [92, 'Bare klem inn litt til!']],
  [[0, 'Rist, rist… grisen er fortsatt sulten.'], [1e-9, 'Knitr! Det er papir der inne.'], [10, 'Knitr, knitr. Den legger på seg.'], [25, 'Den blir rund. Hold den unna grillen.'],
    [50, 'Halvfull! For en mage.'], [75, 'Stappfull. Den kan nesten ikke stå.'], [92, 'Bare én munnfull til!']],
  [[0, 'Flagre, flagre… bare datoer så langt.'], [1e-9, 'Knitr! En dato er dekket.'], [10, 'Knitr, knitr. Den blir tykkere.'], [25, 'Fin og tykk, som kalenderen fra bakeriet.'],
    [50, 'Halvveis! Du kan knapt lese datoene.'], [75, 'Stappfull. Hold ut, lille spiker!'], [92, 'Bare noen få datoer igjen!']],
)

const PASOK = [' er lagt i!', ' er lagt i! Et sted sitter en melkete og surmuler.', ' er lagt i! For en herlig lyd.', ' er lagt i! Ingen impulskjøp i dag.', ' er lagt i! Fremtidens deg er glad i deg.', ' er lagt i! Handlekurven tapte.',
  ' er lagt i! Små steg, store drømmer!', ' er lagt i! Så du har selvkontroll likevel!', ' er lagt i! Ett steg nærmere målet!', ' er lagt i! Sparemodus: PÅ!', ' er lagt i! Ingen vei tilbake nå!',
  ' er lagt i! Lommeboken takker!', ' er lagt i! Du må ikke kjøpe det bare fordi det er på salg!', ' er lagt i! Rik på disiplin!', ' er lagt i! Litt etter litt kommer du dit!', ' er lagt i! Takk, fortidens meg!']
export const dropped = droppedOf(PASOK, (row) => HOME.streak(row))

export const reached = reachedOf(
  [[100, 'Hei, det går fremover!'], [500, 'Nå er det ikke tull lenger!'], [1000, 'Den første tusenlappen er i boks!', 'Et nytt nivå er i boks!'], [2000, 'Se som det vokser!'], [5000, 'Du er ikke til å stoppe!'], [10000, 'Fremtidens deg gråter av glede!']],
  [[25, 'Fortsett sånn!'], [50, 'Halvveis til drømmen!'], [75, 'Bare litt til!'], [100, 'LEGENDARISK SPART!']],
  (a, line) => `Allerede ${a}! ${line}`, (percent, line) => `${percent} % fullført! ${line}`,
)

export const TANSAN = {
  title: 'Flaskekorker', line: 'Barn på Filippinene samlet disse på gaten. Du får dine ved å spare.', count: (n, all) => `Du har ${n} av ${all}`,
  next: 'Neste kork:', got: 'Fått', not: 'Ikke ennå',
  row: (n) => `${n} på rad`, rowLine: 'Ikke ett hoppet over. Fortsett sånn!',
}
const drops = (n) => `${n} innskudd igjen`, left = (a) => `${peso(a)} igjen`
export const BADGES = {
  buena: { name: 'Den første', how: 'Ditt første innskudd', left: drops },
  pito: { name: 'Sju på rad', how: '7 innskudd uten å hoppe over', left: drops },
  tipid: { name: 'Sparsommelig', how: '3 ekstra fra penger du ikke brukte', left: (n) => `${n} ekstra igjen fra penger du ikke brukte` },
  bawi: { name: 'Comeback', how: 'Tok igjen et innskudd som ble glemt' },
  dosena: { name: 'Et dusin', how: '12 innskudd uten å hoppe over', left: drops },
  libo: { get name() { return ilan(1000, 'Ett tusen') }, get how() { return `Nådde ${laki(1000)}` }, left },
  sandaan: { name: 'Ett hundre', how: '100 innskudd til sammen', left: drops },
  kalahati: { name: 'Halvveis', how: 'Kom halvveis til et mål', left },
  tibay: { name: 'Forseglet', how: 'Halvveis uten å ta ut noe' },
  sampu: { get name() { return ilan(10000, 'Ti tusen') }, get how() { return `Nådde ${laki(10000)}` }, left },
  puno: { name: 'Full til randen', how: 'Fylte en alkansya', left },
  isapa: { name: 'En til', how: 'La noe i en alkansya nummer to' },
}

export const FULL = {
  title: 'Den er full!', line: (name) => `Den rasler ikke engang lenger. Til «${name}».`, open: 'Noen innskudd er fortsatt åpne, men målet er nådd.',
  title2: 'Her er det!', line2: (c) => `Siden ${fullDay(c.start)} har du lagt i og lagt i. Nå er det noe å hente.`, warn: (name) => `Påminnelse: dette er til «${name}», ikke til å spandere på hele nabolaget.`,
  finish: 'Fullfør utfordringen', got: 'Jeg har det', closedAlt: 'En full alkansya der ett innskudd stikker opp', openAlt: 'En åpen alkansya som renner over',
}

export const BUKAS = {
  silip: 'La oss først ta en titt…', laktaw: 'Hopp over', saya: 'En kvinne med begge armene i været av glede',
  gamit: { same: 'Bokseåpner, takk!', growing: 'Frem med kniven! Gå litt unna.', board: 'Hammer! Bare bank på siden.', bill: 'Beklager, lille gris. Det er for drømmen.', dates: 'Tid for å samle inn! Hver side, ingen skal bli igjen.', bottle: 'Saks! Rett gjennom midten.' },
}
const forName = (name) => (name === SETUP.noName ? '' : ` til «${name}»`)
export const KARD = {
  open: 'Lag et kort å dele', titleStart: 'Da er vi i gang!', titleFull: 'Kom igjen, vis det frem!', lineStart: 'Del den første dagen din, så er det kanskje noen som sparer sammen med deg.', lineFull: 'Kanskje det smitter, så andre begynner å spare også.',
  selfie: 'Ta en selfie', again: 'Ta selfien på nytt', remove: 'Fjern selfien', share: 'Del', save: 'Lagre på telefonen', later: 'Kanskje senere', saved: 'Kortet er lagret.',
  note: 'Dette kortet ble laget her på telefonen din. Punô tar ikke vare på bilder, og kortet viser ikke noe beløp.',
  start: ['Sparingen min', 'er i gang!'], startLine: (name) => `Jeg sparer${forName(name)}. Ingen vei tilbake!`, first: (c) => (c.kind === 'bottle' ? ['Mine første', 'mynter'] : [`${c.kind === 'board' ? 'Innskudd' : unitOf(c)} 1`, `av ${c.circles.length}`]),
  full: ['Alkansyaen', 'min er full!'], fullLine: (name) => `Jeg sparte${forName(name)}. Mynt for mynt kom jeg i mål!`,
  early: ['Jeg åpnet', 'alkansyaen min!'], alt: 'Kortet ditt å dele',
  invite: 'Din tur! Begynn å spare på', text: 'Din tur! Begynn å spare med Punô: https://puno-iponchallenge.vercel.app',
}

export const COMMON = { cancel: 'Avbryt', close: 'Lukk', save: 'Lagre', back: 'Tilbake', dot: '.' }
export const MONEY = {
  title: 'Inn eller ut', what: 'Hva skjedde?', extra: 'Legge til ekstra', out: 'Tok ut noe', amount: 'Hvor mye?',
  extraHint: 'Dette kommer i tillegg til innskuddene. Det legges rett til summen.',
  from: 'Jeg sparte dette fordi...', choose: 'Velg', skipped: ['Jeg gikk i stedet', 'Jeg hadde med matpakke', 'Jeg fikk en bonus', 'Jeg tok en ekstrajobb', 'Jeg er på diett, ok', 'Jeg har kanskje glemt en regning'],
  other: 'Noe annet', otherHint: 'Skriv det her', otherBack: 'Velg fra listen',
  outHint: 'Slapp av, vi tar det igjen. Det ekstra går først, så de siste innskuddene.',
  coins: 'Hvor mange mynter?', coinsLine: 'Trykk på en mynt for å legge til én, eller skriv hvor mange.', coin: (a) => `Legg til ${peso(a)}`, less: (a) => `Ta bort ${peso(a)}`, many: (a) => `Hvor mange på ${peso(a)}?`, drop: 'Legg i', noCoins: 'Legg i minst én mynt.',
  spent: 'En del av disse pengene er allerede tatt ut, så det ville ikke vært nok igjen.',
  tooMuch: (a) => `Det er bare ${peso(a)} i alkansyaen.`, extraDone: (a, note) => `${note ? `${note}: ${peso(a)}` : `${peso(a)} ekstra`}, lagt i!`, outDone: (a) => `${peso(a)} tatt ut. Vi sparer videre.`,
}
export const ENTRY = {
  title: (c, e) => (e.n || e.was ? isa(c, e.n ?? e.was) : e.type === 'extra' ? e.note ?? (c.kind === 'bottle' ? 'Mynter' : 'Ekstra') : 'Tatt ut'), date: 'Hvilken dag?', time: 'Når på dagen?',
  when: (e) => `${day(e.date)}${e.time ? `, ${clock(e.time)}` : ''}`,
  dateError: 'Bare i dag eller tidligere.', changed: 'Endret.', change: 'Endre', delete: 'Slett', deleted: 'Slettet.',
}
export const MOVE = {
  title: 'Flytt datoene', act: 'Flytt', done: 'Flyttet. Køen går videre.', row: 'For innskuddene som gjenstår',
  first: (c, x) => `${isa(c, x.n)}, ${peso(x.amount)}, flyttes til`, rest: 'De andre følger etter, som en kø på stasjonen.', last: 'Det siste innskuddet blir', goal: (a) => `Målet er det samme: ${peso(a)}.`,
}
export const REMIND = {
  title: 'Påminnelse', row: (time) => (time ? `Satt til ${clock(time)}` : 'Ingen ennå. La oss sette en.'), time: 'Hvilket klokkeslett?',
  line: (c, first) => `La oss legge en påminnelse i telefonens kalender for innskuddene dine til ${c.name}, fra ${fullDay(first)}.`,
  google: 'Legg til i Google Kalender', mine: 'Legg til i kalenderen min', other: 'En annen kalenderapp',
  note: 'Den følger varslene i Google Kalender (vanligvis 30 minutter før hvert innskudd). Du kan endre det før du legger til påminnelsen.', moveFirst: 'Flytt datoene først, så det finnes et neste innskudd å minne deg på.',
  ask: 'Lagret du den i kalenderen?', askText: 'Hver alkansya trenger en påminnelse, så sparing blir en vane.', yes: 'Ja, den er satt', have: 'Jeg har allerede en påminnelse for dette',
  event: (c) => `Innskudd til ${c.name}`, details: (url) => `Legg pengene i sparebøssen, banken eller e-lommeboken, og trykk så Legg i i Punô: ${url}`,
}
export const TIPS = {
  title: 'Legg til på Hjem-skjermen', text: 'Legg ikonet på Hjem-skjermen, så åpner du den raskere', add: 'Legg til ikonet', later: 'Kanskje senere',
  iphone: 'I Safari trykker du på Del og så på «Legg til på Hjem-skjerm».', android: 'I nettlesermenyen trykker du på «Legg til på startskjermen» eller «Installer appen».',
}

export const LIST = {
  title: 'Historikk', line: 'Hei, her er det ingen gjeld. Bare sparepenger.', slide: 'Dra til venstre for å endre, til høyre for å slette.', saved: (a) => `${peso(a)} spart`, empty: 'Ingenting her ennå. Gjør det første innskuddet!',
  earlier: 'Tidligere alkansyaer', status: { finished: 'fullført', stopped: 'på pause' }, of: (a, goal) => `${peso(a)} av ${peso(goal)}`,
  each: 'Spart hver måned', resume: 'Fortsett', busy: 'Du har allerede tre i gang. Fullfør eller sett en på pause for å fortsette med denne.', delete: 'Slett utfordringen',
}
export const SETTINGS = {
  title: 'Innstillinger', stop: 'Sett alkansyaen på pause', stopSub: 'Ta en pause fra sparingen', early: 'Åpne alkansyaen nå', earlySub: 'Selv om den ikke er full ennå',
  sound: 'Musikk og lyder', soundOn: 'På, med grisegrynt', soundOff: 'Av. Hysj, sparingen er hemmelig.',
  record: 'Punô-dataene dine', backup: 'Sikkerhetskopier', backupSub: 'Ingen kopi ennå. Lagre den som en fil.', lastBackup: (d) => `Siste kopi: ${fullDay(d)}`, restore: 'Hent tilbake en kopi', restoreSub: 'Åpne en fil med sikkerhetskopi',
  note: 'Alle dataene dine er bare lagret på denne telefonen. Ta en sikkerhetskopi av og til, så du aldri mister dem!',
  privacy: 'Personvern (på engelsk)',
}
export const WIKA = {
  title: 'Språk og valuta', both: 'Language and currency', wika: 'Språk (Language)', pera: 'Valuta (Currency)',
  note: 'Valutaen du velger, gjelder for den neste alkansyaen. De du allerede har startet, beholder sin egen valuta.',
}
export const DONE = { finished: 'Utfordringen er fullført!', stopped: (name) => `«${name}» har pause.`, resumed: 'Tilbake til sparingen!', restored: 'Sikkerhetskopien er tilbake.', backup: 'Sikkerhetskopien er lagret.' }
const ringing = 'Påminnelsen fortsetter å ringe, så slett den fra kalenderen din.'
export const WARN = {
  stop: (name) => `Sette «${name}» på pause?`, stopText: `Summen og historikken blir lagret, og du kan fortsette når som helst. ${ringing}`, stopKeep: 'Spar videre', stopAct: 'Sett på pause',
  early: (name) => `Åpne «${name}» nå?`, earlyText: (c, a) => `${a ? `Det er bare ${peso(a)} i den` : 'Det er ingenting i den ennå'}, og målet er ${peso(c.goal)}. Åpner du den, avsluttes utfordringen og flyttes til Historikk. ${ringing}`, earlyKeep: 'Ikke ennå', earlyAct: 'Åpne',
  backup: 'Ble sikkerhetskopien lagret?', backupText: (file) => `Se etter ${file} blant nedlastingene på telefonen.`, backupKeep: 'Nei', backupAct: 'Ja, den er lagret',
  entry: (title, a) => `Slette ${title}, ${a}?`, entryText: (e) => (e.type === 'out' ? `${peso(e.amount)} går tilbake til sparepengene.` : `Sparepengene går ned med ${peso(e.amount)}${e.n ? ', og tallet åpnes igjen' : ''}.`),
  delete: (name) => `Slette «${name}»?`, deleteText: 'Hele historikken forsvinner også. Dette kan ikke angres.', deleteKeep: 'Behold', deleteAct: 'Slett',
  replace: 'Erstatte det som er på denne telefonen?', replaceText: (c, a) => `I kopien: ${c ? `${c.name}, ${peso(a)} spart` : 'ingen utfordring i gang'}. Den erstatter alt som er her nå, og det kan ikke angres.`, replaceKeep: 'Behold det som er her', replaceAct: 'Erstatt',
  finish: (name) => `Fullføre «${name}»?`, finishText: 'Den flyttes til Historikk, og ingenting mer kan legges i.', finishKeep: 'Ikke ennå', finishAct: 'Fullfør',
  notSaved: 'Ikke lagret', notSavedText: 'Telefonen er full, eller lagring er blokkert.', notSavedAct: 'Sikkerhetskopier nå',
  badFile: 'Denne filen kan ikke åpnes', badFileText: 'Det er ikke en kopi fra Punô, eller den er skadet.', unchanged: 'Ingenting ble endret.',
}
