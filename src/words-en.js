// Every caption in the app in English. words.js has the same ones in Tagalog, with what each group is for.
// It keeps the teasing voice, and the words that make Punô what it is: ipon (savings), alkansya (coin bank), tansan (bottle cap).
import { clock, day, fullDay, money, peso } from './format.js'
import { droppedOf, ilan, isaOf, laki, reachedOf, shakeOf } from './sabi.js'

const s = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

export const APP = {
  name: 'Punô, savings challenge',
  title: ['My digital', 'alkansya'],
  pitch: ['Saving up just got easier!', 'An alkansya is a Filipino coin bank. This one fits in your hand!'],
  start: 'Start saving',
  restore: 'Saved here before? Bring it back.',
  again: 'Shall we save again?',
  againOld: 'Go on with an old one', againNew: 'A new alkansya this time',
  moved: 'Punô has moved.', movedText: (url) => `It now lives at ${url}. Your savings move along with you, as long as you have signal.`, movedAct: 'Open the new Punô',
  heroAlt: 'A woman dropping a coin into a tin can alkansya',
  lolaAlt: 'A grandmother hugging her full alkansya',
}
export const TABS = [['home', 'Alkansya', 'alkansya'], ['tansan', 'Caps', 'tansan'], ['history', 'History', 'listahan'], ['settings', 'Settings', 'ayos']]

export const LIPAT = {
  title: 'Your alkansyas', now: 'open now', add: 'Add an alkansya', full: 'You already have three going. Finish or pause one before you add another.',
  old: 'Go on with an old one?',
}

// ---------- Punô Unlimited ----------
export const UNLIMITED = {
  title: 'Punô Unlimited', what: 'As many alkansyas as you like', once: 'One payment. Charged in Philippine pesos.',
  soon: 'Coming soon', isa: 'One payment only', more: 'Learn more',
  full: 'All three of your free alkansyas are in use.',
  why: [
    ['alkansya', 'Any number of alkansyas', 'All at the same time, one for every dream. The first three stay free.'],
    ['salo', 'Salò: Pinoy Paluwagan', 'Saving in turns with people you know, right here in Punô. We are still making it. Once it is out, only the host needs Unlimited, at no extra cost. Invited friends join free.'],
    ['pahinga', 'No monthly subscription', 'You pay now, and that is it. Nothing is charged later.'],
    ['listahan', 'Your savings stay as they are', 'Every drop, total and record is still here.'],
  ],
  buy: (a) => `Pay ${peso(a)}`, opening: 'Opening the payment page…', again: 'Go on with the payment',
  how: 'By GCash, Maya, QR Ph or card, on PayMongo’s page. Punô never sees your card or e-wallet. This pays for the app and is not a drop into your savings.',
  have: 'I have a recovery code',
  waiting: 'Waiting for your payment', waitingText: 'It opens as soon as the payment is confirmed. You can close this and keep saving.', unpaid: 'I have not paid yet',
  elsewhere: 'That payment is not here', elsewhereText: 'If you have paid, go back to the Punô where you tapped Pay. It opens there.',
  failed: 'The payment did not go through', failedText: 'You can try again, or pay another way.',
  cancelled: 'The payment was not finished', cancelledText: 'That is fine. It is here whenever you are ready.', cancel: 'Cancel the payment',
  refunded: 'Your payment was refunded', refundedText: 'Nothing was deleted, and all your alkansyas go on. To add one, you can have up to three going again.',
  lost: 'Let’s bring back your Unlimited', lostText: 'This phone is not recognized anymore. Put in your recovery code to open it again.',
  stale: 'It has been a while without a signal', staleText: 'Go online for a moment so we can check your Unlimited again. Your alkansyas still work.', retry: 'Try again',
  done: 'You have Unlimited!', doneText: 'Thank you! Add as many alkansyas as you like.', add: 'Add an alkansya',
  doneToast: 'Punô Unlimited is open!',
  row: (a) => `${peso(a)}, one payment only`, rowOwned: 'It’s open. Thank you!',
  problem: { slow: 'That was a lot of tries. Take a break for an hour.', other: 'The server can’t be reached. Check your signal and try again.' },
}
export const CODE = {
  title: 'Recovery code', make: 'Make a recovery code', makeAgain: 'Make a new recovery code',
  why: 'This is your only key if you change phones or the app gets deleted. Punô has no email or password.',
  row: 'For a new phone', rowNone: 'You don’t have one yet. Make it now.',
  replace: 'Once you make a new one, the old one stops working.', act: 'Make the code', making: 'Making it…',
  once: 'It is shown only once. Keep it where only you can see it: whoever has it, has your Unlimited.',
  copy: 'Copy', copied: 'Copied!', save: 'Save as a file', kept: 'I have put it away',
  fileText: (code) => `Punô Unlimited recovery code\n\n${code}\n\nOn a new phone: open Punô, ${SETTINGS.title}, ${UNLIMITED.have}.\nDo not give it to anyone.\n`,
  enter: 'Put in your recovery code', label: 'Your recovery code', hint: 'It starts with PUNO. Small letters are fine, and so is leaving out the dashes.', restore: 'Bring back Unlimited', restoring: 'Checking…',
  notRecord: 'This brings back Unlimited only. For your savings, use your backup file.',
  wrong: 'That code does not match. Please check it again.', refunded: 'The Unlimited of this code was refunded.', slow: 'Too many wrong tries. Try again after an hour.',
}

export const PICK = 'Pick an alkansya'
export const KINDS = {
  same: { title: 'Tin can', what: 'The same amount, every single time.', open: 'Open the can!' },
  growing: { title: 'Bamboo', what: 'Bigger and bigger, smaller and smaller, or all mixed\u00a0up.', open: 'Split the bamboo!' },
  board: { title: 'Wooden box', get what() { return `Pick a number, and that is what you\u00a0drop. ${laki(1)}\u00a0to\u00a0${laki(100)}, no\u00a0repeats.` }, open: 'Open the box!' },
  bill: { title: 'Piggy bank', get what() { return this.whatOf(money().first.bill) }, whatOf: (a) => `Stash every ${peso(a)} bill that comes your way. The pig gets fat, you get rich.`, open: 'Smash the pig!' },
  dates: { title: 'Old wall calendar', what: 'A folded bill on every date, until the whole month is covered.', whatOf: (a) => `A folded ${peso(a)} on every date, until the whole month is covered.`, open: 'Collect them all!' },
  bottle: { title: 'Plastic bottle', what: 'Any coins, any day. Fill it up to the neck.', open: 'Cut the bottle!' },
}

export const SETUP = {
  name: 'I am saving for...', namePlaceholder: 'A new phone', noName: 'Just saving',
  often: 'I will save every...',
  daily: ['Day', 'Spare change, day after day.'], weekly: ['Week', 'Once a week.'], biweekly: ['Payday', 'Right on payday, before it is gone.'], monthly: ['Month', 'Together with the bills.'],
  daily365: 'The 365-day savings challenge.',
  payday: 'When is payday?', semi: '15th and last day', every2: 'Every 2 weeks',
  amount: 'Each time, I will drop...', least: 'The smallest amount I will drop is...', leastHint: 'Each drop also goes up by this much.',
  quick: 'Quick picks', get amountError() { return `From ${peso(money().least)} to ${peso(money().most)} only.` },
  order: 'I want to start with the...', small: 'Smallest', big: 'Biggest', mix: 'Mixed up',
  ends: (c) => [c.circles[0], c.circles.at(-1)].map((x) => `${isa(c, x.n)}: ${peso(x.amount)}.`).join(' '),
  mixed: (c) => `Like a lucky draw: ${peso(c.amount)} to ${peso(Math.max(...c.circles.map((x) => x.amount)))}, in no order at all.`,
  bill: 'Which bill will you stash?',
  months: 'I will cover every date for...', monthsOf: { 1: '1 month', 3: '3 months', 6: '6 months', 12: '1 year' }, monthsHint: (n, a) => `${n} dates, ${peso(a)} each.`,
  goal: 'I want to fill it up to...', goalHint: 'Drop in as much as you like each time, until you get there.',
  start: 'I will start on...', startError: 'Pick a date from today on.',
  plan: 'My promise', full: 'I will save up', reason: 'To spend on',
  firstDrop: 'I start on', lastDrop: 'And finish on', count: 'My drops',
  countOf: (n, often) => `${n}, ${often}`, countBoard: '100 numbers, never late', countBill: (a) => `100 bills of ${peso(a)}`, countBottle: 'Any coins, any day',
  go: 'Let’s start!', sum: 'is what I will save',
}
export const HOW_OFTEN = { daily: 'every day', weekly: 'every week', biweekly: 'every 2 weeks', semi: 'on the 15th and last day', monthly: 'every month' }
const UNIT = { daily: 'Day', weekly: 'Week', biweekly: 'Payday', semi: 'Payday', monthly: 'Month' }
const unitOf = (c) => ({ board: 'Number', bill: 'Stash' }[c.kind] ?? UNIT[c.freq])
export const isa = isaOf((c, n) => `${unitOf(c)} ${n}`)

export const HOME = {
  region: 'Your alkansya', goal: 'Target', meter: 'Saved so far',
  drop: (a) => `Drop ${peso(a)}`, hide: (a) => `Stash ${peso(a)}`, stick: (a) => `Stick on ${peso(a)}`,
  today: 'today', on: (d) => day(d), bill: 'whenever one comes by', coins: 'Drop some coins', coinsLine: 'any amount, any day',
  finishWith: (a) => `Finish with ${peso(a)}`,
  allIn: 'Every drop is in', allInLine: 'Some money was fished out, so it is not full yet. Add more, or finish it here.',
  pick: 'Pick a number', pickLine: 'Drop that amount, then tap it here.', picked: (list) => `Dropped today: ${list}`, pickedLine: 'Room for one more, if you like.',
  missed: (n, a) => `${s(n, 'drop')} left behind: ${peso(a)}`, missedLine: 'No interest, no scolding. Drop it when you can.', dropOld: (c, x) => `Drop ${isa(c, x.n)}, ${peso(x.amount)}`,
  drops: 'Your drops', count: (done, all) => (all ? `${done} of ${s(all, 'drop')}` : done ? `${s(done, 'drop')} so far` : 'No drops yet'), each: (a) => `${peso(a)} each`, get board() { return `${laki(1)} to ${laki(100)}` }, bottle: 'any coins, any day',
  page: (c, a, b, all) => `${unitOf(c)} ${a} - ${b}${all ? ` of ${all}` : ''}`, loose: (a) => `Extra: ${peso(a)}`,
  cell: (what, done, due) => `${what}, ${done ? 'dropped' : `not yet${due ? `, ${day(due)}` : ''}`}`,
  more: 'Add or fish out', streak: (n) => `${n} in a row!`, rest: (n, d) => `${n} in a row! See you on ${day(d)}.`,
}
export const PAANO = {
  title: 'How does this work?', open: 'How to use the alkansya',
  steps: (c, paged, many) => [
    ['alkansya', 'Drop', {
      board: 'Tap a number once you have put away that amount.',
      dates: 'Tap the yellow button once you have put the money away, and the bill gets stuck on its date. Tapping the date itself works too.',
      bottle: 'Count your coins, tap the yellow button, and put in how many you have of each. The bottle fills up.',
    }[c.kind] ?? 'Tap the yellow button once you have put the money away. Tapping the number itself works too.'],
    paged && (c.kind === 'dates' ? ['buklat', 'Turn the page', 'Up for the next month, down to go back.'] : ['swipe', 'Swipe', 'Left or right, to see the rest of your drops.']),
    ['dagdag', 'Add', { dates: 'Got spare change? It falls to the bottom, under the dates.', bottle: 'Got a bill, or money you didn’t spend? Put it here, and it fills the bottle too.' }[c.kind] ?? 'Got spare change? It falls to the bottom, under the numbers.'],
    ['listahan', 'Other alkansyas', 'Tap the name at the top to switch or ' + (many ? 'add one, as many as you like.' : 'add one, up to three.')],
    ['magnet', 'Fish out', { dates: 'If you take some out, the extras go first. If that is not enough, your latest drops go next, and their dates open up again.', bottle: 'If you take some out, the bottle goes down.' }[c.kind] ?? 'If you take some out, the extras go first. If that is not enough, your latest drops go next, and their numbers open up again.'],
  ].filter(Boolean),
}
export const shake = shakeOf(
  [[0, 'Shake, shake… not a sound yet.'], [1e-9, 'Clink! There is something in there.'], [10, 'Clink-clink! It is starting to rattle.'], [25, 'Getting noisy. Don’t let your siblings hear.'],
    [50, 'Halfway! It is getting heavy, like your eyes after lunch.'], [75, 'Packed. It hardly rattles anymore.'], [92, 'Just squeeze in a little more!']],
  [[0, 'Shake, shake… the pig is still hungry.'], [1e-9, 'Rustle! There is paper in there.'], [10, 'Rustle, rustle. It is putting on weight.'], [25, 'Getting round. Keep it away from the barbecue.'],
    [50, 'Halfway! That is one full belly.'], [75, 'Packed. It can hardly stand up.'], [92, 'Just one more bite!']],
  [[0, 'Flap, flap… nothing but dates so far.'], [1e-9, 'Rustle! There is a date covered.'], [10, 'Rustle, rustle. It is getting thicker.'], [25, 'Nice and thick, like the calendar from the bakery.'],
    [50, 'Halfway! You can hardly read the dates.'], [75, 'Packed. Hold on, little nail!'], [92, 'Only a few dates to go!']],
)

const PASOK = [', in it goes!', ', in it goes! Somewhere, a milk tea is sulking.', ', in it goes! Love that sound.', ', in it goes! No impulse buys today.', ', in it goes! Your future self loves you.', ', in it goes! You beat the add to cart.',
  ...`Certified impulse-proof!
Not today, online shopping!
You deserve to be rich!
Not every craving gets a yes!
So you do have self-control!
One checkout, dodged!
Your future self earned this!
Look who didn’t give in!
Your future self is so proud!
Little steps, big dreams!
You have a dream to protect!
One step closer to your goals!
Thank you, past self!
You’re doing great!
Your future is in good hands!
Bit by bit, you’ll get there!
Small savings, big achievement!
Let’s freaking go!
No backing out now!
Consistency is the key!
Savings mode: ON!
That dream keeps getting bigger!
Another win unlocked!
Spending: 0. You: 1.
Future millionaire in progress!
You’ve so got this!
Payday can’t break you!
No fried chicken tonight!
Sorry, cravings!
Your wish list can wait!
You don’t have to buy it just because it’s on sale!
Rich in discipline!
No falling for 11.11!
Impulse buying lost this round!
That’s saving, not suffering!
Proof of being responsible!
Your wallet says thank you!`.split('\n').map((x) => ` in! ${x}`)]
export const dropped = droppedOf(PASOK, (row) => HOME.streak(row))

export const reached = reachedOf(
  [[100, 'Hey, that’s progress!'], [500, 'This is no joke anymore!'], [1000, 'First thousand unlocked!', 'Another level unlocked!'], [2000, 'Look at it grow!'], [5000, 'Look at you go!'], [10000, 'Your future self is crying happy tears!']],
  [[25, 'Keep on fighting!'], [50, 'Halfway to your dreams!'], [75, 'Just a little more wiggle!'], [100, 'LEGENDARY SAVINGS ACHIEVED!']],
  (a, line) => `${a} already! ${line}`, (percent, line) => `${percent}% complete! ${line}`,
)

export const TANSAN = {
  title: 'Bottle caps', line: 'Kids in the Philippines used to pick these up off the street. You get yours from saving.', count: (n, all) => `You have ${n} of ${all}`,
  next: 'Next cap:', got: 'Got it', not: 'Not yet',
  row: (n) => `${n} in a row`, rowLine: 'Not one skipped. Keep going!',
}
const drops = (n) => `${s(n, 'drop')} to go`, left = (a) => `${peso(a)} to go`
export const BADGES = {
  buena: { name: 'First of many', how: 'Your first drop', left: drops },
  pito: { name: 'Seven in a row', how: '7 drops without a skip', left: drops },
  tipid: { name: 'Spend dodger', how: '3 extras from money you didn’t spend', left: (n) => `${s(n, 'more extra', 'more extras')} from money you didn’t spend` },
  bawi: { name: 'Comeback', how: 'Dropped a missed one after all' },
  dosena: { name: 'One dozen', how: '12 drops without a skip', left: drops },
  libo: { get name() { return ilan(1000, 'One thousand') }, get how() { return `Reached ${laki(1000)}` }, left },
  sandaan: { name: 'One hundred', how: '100 drops, all in all', left: drops },
  kalahati: { name: 'Halfway', how: 'Got to half of a target', left },
  tibay: { name: 'Sealed', how: 'Got halfway with nothing fished out' },
  sampu: { get name() { return ilan(10000, 'Ten thousand') }, get how() { return `Reached ${laki(10000)}` }, left },
  puno: { name: 'Full to the brim', how: 'Filled an alkansya', left },
  isapa: { name: 'One more', how: 'Dropped into a second alkansya' },
}

export const FULL = {
  title: 'It’s full!', line: (name) => `It doesn’t even rattle anymore. For “${name}”.`, open: 'Some drops are still open, but you made the target.',
  title2: 'Here it is!', line2: (c) => `Since ${fullDay(c.start)} you kept dropping and dropping. Now there is something to grab.`, warn: (name) => `Reminder: this is for “${name}”, not for treating the whole neighborhood.`,
  finish: 'Finish the challenge', got: 'I have it', closedAlt: 'A full alkansya, with one drop sticking out', openAlt: 'An open alkansya, spilling over',
}

export const BUKAS = {
  silip: 'Let’s have a peek inside first…', laktaw: 'Skip', saya: 'A woman with both arms up in joy',
  gamit: { same: 'Can opener, please!', growing: 'Blade time! Step back.', board: 'Hammer! Just tap the side.', bill: 'Sorry, piggy. It’s for the dream.', dates: 'Time to collect! Every page, leave none behind.', bottle: 'Scissors! Right through the middle.' },
}
const forName = (name) => (name === SETUP.noName ? '' : ` for “${name}”`)
export const KARD = {
  open: 'Make a share card', titleStart: 'And we’re off!', titleFull: 'Go on, show it off!', lineStart: 'Share your first day, so someone can save along with you.', lineFull: 'They might catch it and start saving too.',
  selfie: 'Take a selfie', again: 'Retake the selfie', remove: 'Remove the selfie', share: 'Share', save: 'Save to phone', later: 'Maybe later', saved: 'Card saved.',
  note: 'This card was made right here on your phone. Punô keeps no pictures, and no amount is shown.',
  start: ['My savings', 'start today!'], startLine: (name) => `I’m saving up${forName(name)}. No backing out!`, first: (c) => (c.kind === 'bottle' ? ['My first', 'coins'] : [`${c.kind === 'board' ? 'Drop' : unitOf(c)} 1`, `of ${c.circles.length}`]),
  full: ['My alkansya', 'is full!'], fullLine: (name) => `I saved up${forName(name)}. Coin by coin, I got there!`,
  early: ['I opened', 'my alkansya!'], alt: 'Your share card',
  invite: 'Your turn! Start saving at', url: 'puno-iponchallenge.vercel.app', text: 'Your turn! Start saving with Punô: https://puno-iponchallenge.vercel.app', file: 'puno-ipon-challenge.jpg',
}

export const COMMON = { cancel: 'Cancel', close: 'Close', save: 'Save', back: 'Back', dot: '.' }
export const MONEY = {
  title: 'Add or fish out', what: 'What happened?', extra: 'Add extra', out: 'Fished some out', amount: 'How much?',
  extraHint: 'This is on top of your drops. It goes straight into the total.',
  from: 'I saved this because...', choose: 'Pick one', skipped: ['I walked instead', 'I packed lunch', 'I got a bonus', 'I did a side job', 'I’m on a diet, okay', 'I may have forgotten a bill'],
  other: 'Something else', otherHint: 'Write it here', otherBack: 'Pick from the list',
  outHint: 'Don’t worry, we’ll make up for it. The extras get fished out first, then your latest drops.',
  coins: 'How many coins?', coinsLine: 'Tap a coin to add one, or write how many.', coin: (a) => `Add ${peso(a)}`, less: (a) => `Take away ${peso(a)}`, many: (a) => `How many of ${peso(a)}?`, drop: 'Drop', noCoins: 'Put in at least one coin.',
  spent: 'Part of this money was already fished out, so there would not be enough left.',
  tooMuch: (a) => `There is only ${peso(a)} in the alkansya.`, extraDone: (a, note) => `${note ? `${note}: ${peso(a)}` : `${peso(a)} extra`}, in it goes!`, outDone: (a) => `${peso(a)} fished out. We keep on saving.`,
}
export const ENTRY = {
  title: (c, e) => (e.n || e.was ? isa(c, e.n ?? e.was) : e.type === 'extra' ? e.note ?? (c.kind === 'bottle' ? 'Coins' : 'Extra') : 'Fished out'), date: 'Which day?', time: 'What time?',
  when: (e) => `${day(e.date)}${e.time ? `, ${clock(e.time)}` : ''}`,
  dateError: 'Today or earlier only.', changed: 'Changed.', change: 'Change', delete: 'Delete', deleted: 'Deleted.',
}
export const MOVE = {
  title: 'Move the dates', act: 'Move', done: 'Moved. The line goes on.', row: 'For the drops left behind',
  first: (c, x) => `${isa(c, x.n)}, ${peso(x.amount)}, moves to`, rest: 'The others follow, like a line at the train station.', last: 'The last drop will be on', goal: (a) => `The target stays the same: ${peso(a)}.`,
}
export const REMIND = {
  title: 'Reminder', row: (time) => (time ? `Set for ${clock(time)}` : 'None yet. Let’s set one.'), time: 'What time?',
  line: (c, first) => `Let’s add a reminder to your phone’s calendar for your drops for ${c.name}, starting ${fullDay(first)}.`,
  google: 'Add to Google Calendar', mine: 'Add to my calendar', other: 'Another calendar app',
  note: 'It follows the alert settings of your Google Calendar (usually 30 minutes before each drop). You can change that before you add the reminder.', moveFirst: 'Move the dates first, so there is a next drop to remind you of.',
  ask: 'Did you save it in your calendar?', askText: 'Every alkansya needs a reminder, so saving becomes a habit.', yes: 'Yes, it’s set', have: 'I already have a reminder for this',
  event: (c) => `Drop for ${c.name}`, details: (url) => `Put it in your alkansya, bank or e-wallet, then tap Drop in Punô: ${url}`,
}
export const TIPS = {
  title: 'Add to home screen', text: 'Put the icon on your home screen to open it faster', add: 'Add the icon', later: 'Maybe later',
  iphone: 'In Safari, tap Share, then Add to Home Screen.', android: 'In the browser menu, tap Add to home screen or Install app.',
}

export const LIST = {
  title: 'History', line: 'Hey, no debts in here. Savings only.', slide: 'Slide left to change, right to delete.', saved: (a) => `${peso(a)} saved`, empty: 'Nothing here yet. Go make the first drop!',
  earlier: 'Earlier alkansyas', status: { finished: 'finished', stopped: 'paused' }, of: (a, goal) => `${peso(a)} of ${peso(goal)}`,
  each: 'Saved each month', resume: 'Go on with it', busy: 'You already have three going. Finish or pause one to go on with this one.', delete: 'Delete the challenge',
}
export const SETTINGS = {
  title: 'Settings', stop: 'Pause this alkansya', stopSub: 'Take a break from saving', early: 'Open the alkansya now', earlySub: 'Even if it is not full yet',
  sound: 'Music and sounds', soundOn: 'On, pig’s oink included', soundOff: 'Off. Shh, the savings are a secret.',
  record: 'Your Punô record', backup: 'Back up', backupSub: 'No backup yet. Save it as a file.', lastBackup: (d) => `Last backup: ${fullDay(d)}`, restore: 'Restore a backup', restoreSub: 'Open a backup file',
  note: 'Your whole record is saved on this phone only. Back it up now and then, so you never lose your savings record!',
  privacy: 'Privacy Policy',
}
export const WIKA = {
  title: 'Language and currency', both: 'Wika at pera', wika: 'Language (Wika)', pera: 'Currency (Pera)',
  note: 'The currency you pick is for your next alkansya. The ones you already started stay in their own currency.',
}
export const DONE = { finished: 'Challenge finished!', stopped: (name) => `“${name}” is on a break.`, resumed: 'Back to saving!', restored: 'Your backup is back.', backup: 'Backup saved.' }
const ringing = 'Its reminder will keep ringing, so delete that from your calendar.'
export const WARN = {
  stop: (name) => `Pause “${name}”?`, stopText: `Your total and history stay saved, and you can go on any time. ${ringing}`, stopKeep: 'Keep saving', stopAct: 'Pause it',
  early: (name) => `Open “${name}” now?`, earlyText: (c, a) => `${a ? `There is only ${peso(a)} in it` : 'There is nothing in it yet'}, and the target is ${peso(c.goal)}. Opening it ends the challenge and moves it to History. ${ringing}`, earlyKeep: 'Not yet', earlyAct: 'Open it',
  backup: 'Was the backup saved?', backupText: (file) => `Look for ${file} in your phone’s Downloads.`, backupKeep: 'No', backupAct: 'Yes, it’s saved',
  entry: (title, a) => `Delete ${title}, ${a}?`, entryText: (e) => (e.type === 'out' ? `${peso(e.amount)} goes back into your savings.` : `Your savings go down by ${peso(e.amount)}${e.n ? ', and its number opens up again' : ''}.`),
  delete: (name) => `Delete “${name}”?`, deleteText: 'Its whole history goes with it. This cannot be undone.', deleteKeep: 'Keep it', deleteAct: 'Delete',
  replace: 'Replace what is on this phone?', replaceText: (c, a) => `In the backup: ${c ? `${c.name}, ${peso(a)} saved` : 'no challenge under way'}. It replaces everything that is here now, and that cannot be undone.`, replaceKeep: 'Keep what is here', replaceAct: 'Replace',
  finish: (name) => `Finish “${name}”?`, finishText: 'It moves to History, and nothing more can be dropped into it.', finishKeep: 'Not yet', finishAct: 'Finish it',
  notSaved: 'Not saved', notSavedText: 'Your phone is out of storage, or saving is blocked.', notSavedAct: 'Back up now',
  badFile: 'This file won’t open', badFileText: 'It is not a Punô backup, or it is damaged.', unchanged: 'Nothing was changed.',
}
