// Every caption in French, in the order of words-en.js. Checked by no native speaker yet.
import { clock, day, fullDay, money, peso } from '../format.js'
import { droppedOf, ilan, isaOf, laki, reachedOf, shakeOf, tapos } from '../sabi.js'

const s = (n, one, many = `${one}s`) => `${n} ${n < 2 ? one : many}`

export const APP = {
  name: 'Punô, le défi épargne',
  title: ['Mon alkansya', 'numérique'],
  pitch: ['Épargner devient plus facile\u00a0!', 'Une alkansya est une tirelire philippine. Celle-ci tient dans ta main\u00a0!'],
  start: 'Commencer',
  restore: 'Déjà commencé\u00a0? Récupère tout.',
  again: 'On épargne encore\u00a0?',
  againOld: 'Reprendre une ancienne', againNew: 'Une nouvelle alkansya cette fois',
  moved: 'Punô a déménagé.', movedText: (url) => `L’adresse est maintenant ${url}. Ton épargne te suit, tant que tu as du réseau.`, movedAct: 'Ouvrir le nouveau Punô',
  heroAlt: 'Une femme glisse une pièce dans une tirelire en fer-blanc',
  lolaAlt: 'Une grand-mère serre dans ses bras son alkansya pleine',
}
export const TABS = [['home', 'Alkansya', 'alkansya'], ['tansan', 'Capsules', 'tansan'], ['history', 'Historique', 'listahan'], ['settings', 'Réglages', 'ayos']]

export const LIPAT = {
  title: 'Tes alkansyas', now: 'ouverte', add: 'Ajouter une alkansya', full: 'Tu en as déjà trois en cours. Termine ou mets en pause l’une d’elles avant d’en ajouter une.',
  old: 'Reprendre une ancienne\u00a0?',
}

export const UNLIMITED = {
  title: 'Punô Unlimited', what: 'Autant d’alkansyas que tu veux', once: 'Un seul paiement, débité en pesos philippins.',
  soon: 'Bientôt', isa: 'Un seul paiement', more: 'En savoir plus',
  full: 'Tes trois alkansyas gratuites sont toutes en cours.',
  why: [
    ['alkansya', 'Un nombre illimité d’alkansyas', 'Toutes en même temps, une pour chaque rêve. Les trois premières restent gratuites.'],
    ['salo', 'Salò\u00a0: Pinoy Paluwagan', 'Épargner à tour de rôle avec des gens que tu connais, ici même dans Punô. Nous y travaillons encore. Dès sa sortie, seul l’hôte aura besoin d’Unlimited, sans supplément. Les invités participent gratuitement.'],
    ['pahinga', 'Pas d’abonnement mensuel', 'Tu paies maintenant, et c’est tout. Rien ne sera débité ensuite.'],
    ['listahan', 'Ton épargne ne change pas', 'Tous tes dépôts, tes totaux et ton historique restent là.'],
  ],
  buy: (a) => `Payer ${peso(a)}`, opening: 'Ouverture du paiement…', again: 'Continuer le paiement',
  how: 'Par GCash, Maya, QR Ph ou carte, sur la page de PayMongo. Punô ne voit jamais ta carte ni ton portefeuille électronique. Tu paies l’application, ce n’est pas un dépôt dans ton épargne.',
  have: 'J’ai un code de récupération',
  waiting: 'En attente de ton paiement', waitingText: 'Tout s’ouvre dès que le paiement est confirmé. Tu peux fermer ceci et continuer à épargner.', unpaid: 'Je n’ai pas encore payé',
  elsewhere: 'Ce paiement n’est pas ici', elsewhereText: 'Si tu as payé, retourne dans le Punô où tu as touché Payer. C’est là que tout s’ouvre.',
  failed: 'Le paiement n’est pas passé', failedText: 'Tu peux réessayer, ou payer autrement.',
  cancelled: 'Le paiement n’a pas été terminé', cancelledText: 'Pas de souci. Tout reste ici pour quand tu voudras.', cancel: 'Annuler le paiement',
  refunded: 'Ton paiement a été remboursé', refundedText: 'Rien n’a été supprimé, et toutes tes alkansyas continuent. Pour en ajouter, la limite est de nouveau de trois en cours.',
  lost: 'Récupérons ton Unlimited', lostText: 'Ce téléphone n’est plus reconnu. Entre ton code de récupération pour le rouvrir.',
  stale: 'Longtemps sans connexion', staleText: 'Connecte-toi un instant pour que nous vérifiions ton Unlimited. Tes alkansyas fonctionnent toujours.', retry: 'Réessayer',
  done: 'Tu as Unlimited\u00a0!', doneText: 'Merci\u00a0! Ajoute autant d’alkansyas que tu veux.', add: 'Ajouter une alkansya',
  doneToast: 'Punô Unlimited est ouvert\u00a0!',
  row: (a) => `${peso(a)}, un seul paiement`, rowOwned: 'C’est ouvert. Merci\u00a0!',
  problem: { slow: 'Ça fait beaucoup d’essais. Fais une pause d’une heure.', other: 'Le serveur ne répond pas. Vérifie ta connexion et réessaie.' },
}
export const CODE = {
  title: 'Code de récupération', make: 'Créer un code de récupération', makeAgain: 'Créer un nouveau code',
  why: 'C’est ta seule clé si tu changes de téléphone ou si l’application est supprimée. Punô n’a ni e-mail ni mot de passe.',
  row: 'Pour un nouveau téléphone', rowNone: 'Tu n’en as pas encore. Crée-le maintenant.',
  replace: 'Dès que tu en crées un nouveau, l’ancien ne marche plus.', act: 'Créer le code', making: 'Création…',
  once: 'Il ne s’affiche qu’une fois. Garde-le dans un endroit que personne d’autre ne voit\u00a0: qui a le code a ton Unlimited.',
  copy: 'Copier', copied: 'Copié\u00a0!', save: 'Enregistrer un fichier', kept: 'Je l’ai mis de côté',
  fileText: (code) => `Code de récupération Punô Unlimited\n\n${code}\n\nSur un nouveau téléphone\u00a0: ouvre Punô, ${SETTINGS.title}, ${UNLIMITED.have}.\nNe le donne à personne.\n`,
  enter: 'Entrer le code', label: 'Ton code de récupération', hint: 'Il commence par PUNO. Les minuscules passent, et les tirets sont facultatifs.', restore: 'Récupérer Unlimited', restoring: 'Vérification…',
  notRecord: 'Ceci ne récupère qu’Unlimited. Pour ton épargne, utilise ton fichier de sauvegarde.',
  wrong: 'Ce code ne correspond pas. Vérifie-le encore une fois.', refunded: 'L’Unlimited de ce code a été remboursé.', slow: 'Trop d’essais ratés. Réessaie dans une heure.',
}

export const PICK = 'Choisis une alkansya'
export const KINDS = {
  same: { title: 'Boîte de conserve', what: 'La même somme à chaque fois.', open: 'Ouvrir la boîte\u00a0!' },
  growing: { title: 'Bambou', what: 'De plus en plus, de moins en moins, ou tout mélangé.', open: 'Fendre le bambou\u00a0!' },
  board: { title: 'Caisse en bois', get what() { return `Choisis un nombre, c’est ce que tu mets. De ${laki(1)} à ${laki(100)}, une seule fois chacun.` }, open: 'Ouvrir la caisse\u00a0!' },
  bill: { title: 'Cochon-tirelire', get what() { return this.whatOf(money().first.bill) }, whatOf: (a) => `Garde chaque billet de ${peso(a)} qui passe. Le cochon grossit, toi tu t’enrichis.`, open: 'Casser le cochon\u00a0!' },
  dates: { title: 'Vieux calendrier mural', what: 'Un billet plié sur chaque date, jusqu’à couvrir tout le mois.', whatOf: (a) => `Un billet de ${peso(a)} plié sur chaque date, jusqu’à couvrir tout le mois.`, open: 'Tout ramasser\u00a0!' },
  bottle: { title: 'Bouteille plastique', what: 'Toutes les pièces, n’importe quand. Jusqu’au col.', open: 'Couper la bouteille\u00a0!' },
}

export const SETUP = {
  name: 'J’épargne pour...', namePlaceholder: 'Un nouveau téléphone', noName: 'Épargner, tout simplement',
  often: 'J’épargne chaque...',
  daily: ['Jour', 'De la monnaie, jour après jour.'], weekly: ['Semaine', 'Une fois par semaine.'], biweekly: ['Paie', 'Dès la paie, avant que tout parte.'], monthly: ['Mois', 'En même temps que les factures.'],
  daily365: 'Le défi épargne de 365 jours.',
  payday: 'Quand tombe la paie\u00a0?', semi: 'Le 15 et fin de mois', every2: 'Toutes les 2 sem.',
  amount: 'À chaque fois, je mets...', least: 'La plus petite somme que je mets est...', leastHint: 'Chaque dépôt augmente aussi de cette somme.',
  quick: 'Choix rapides', get amountError() { return `De ${peso(money().least)} à ${peso(money().most)} seulement.` },
  order: 'Je veux commencer par...', small: 'Le plus petit', big: 'Le plus gros', mix: 'Mélangé',
  ends: (c) => [c.circles[0], c.circles.at(-1)].map((x) => `${isa(c, x.n)}\u00a0: ${peso(x.amount)}.`).join(' '),
  mixed: (c) => `Comme un tirage au sort\u00a0: de ${peso(c.amount)} à ${peso(Math.max(...c.circles.map((x) => x.amount)))}, dans le désordre.`,
  bill: 'Quel billet vas-tu garder\u00a0?',
  months: 'Je vais couvrir chaque date pendant...', monthsOf: { 1: '1 mois', 3: '3 mois', 6: '6 mois', 12: '1 an' }, monthsHint: (n, a) => `${n} dates, ${peso(a)} chacune.`,
  goal: 'Je veux la remplir jusqu’à...', goalHint: 'Mets ce que tu veux à chaque fois, jusqu’à y arriver.',
  start: 'Je commence le...', startError: 'Choisis aujourd’hui ou un jour à venir.',
  plan: 'Ma promesse', full: 'J’aurai épargné', reason: 'Pour',
  firstDrop: 'Premier jour', lastDrop: 'Dernier jour', count: 'Dépôts',
  countOf: (n, often) => `${n}, ${often}`, countBoard: '100 nombres, sans retard', countBill: (a) => `100 billets de ${peso(a)}`, countBottle: 'Toutes les pièces, n’importe quand',
  go: 'C’est parti\u00a0!', sum: 'à la fin',
}
export const HOW_OFTEN = { daily: 'chaque jour', weekly: 'chaque semaine', biweekly: 'toutes les 2 semaines', semi: 'le 15 et en fin de mois', monthly: 'chaque mois' }
const UNIT = { daily: 'Jour', weekly: 'Semaine', biweekly: 'Paie', semi: 'Paie', monthly: 'Mois' }
const unitOf = (c) => ({ board: 'Nombre', bill: 'Billet' }[c.kind] ?? UNIT[c.freq])
export const isa = isaOf((c, n) => `${unitOf(c)} ${n}`)

export const HOME = {
  region: 'Ton alkansya', goal: 'Objectif', meter: 'Déjà épargné',
  drop: (a) => `Mettre ${peso(a)}`, hide: (a) => `Garder ${peso(a)}`, stick: (a) => `Coller ${peso(a)}`,
  today: 'aujourd’hui', on: (d) => day(d), bill: 'dès qu’il en passe un', coins: 'Mettre des pièces', coinsLine: 'la somme et le jour que tu veux',
  finishWith: (a) => `Terminer avec ${peso(a)}`,
  allIn: 'Tous les dépôts sont faits', allInLine: 'De l’argent a été retiré, elle n’est donc pas encore pleine. Ajoutes-en, ou termine ici.',
  pick: 'Choisis un nombre', pickLine: 'Mets cette somme, puis touche-le ici.', picked: (list) => `Mis aujourd’hui\u00a0: ${list}`, pickedLine: 'Il y a encore de la place, si tu veux.',
  missed: (n, a) => `${s(n, 'dépôt')} en attente\u00a0: ${peso(a)}`, missedLine: 'Pas d’intérêts, pas de reproches. Mets-le quand tu peux.', dropOld: (c, x) => `Mettre ${isa(c, x.n)}, ${peso(x.amount)}`,
  drops: 'Tes dépôts', count: (done, all) => (all ? `${done} sur ${s(all, 'dépôt')}` : done ? `${s(done, 'dépôt')} pour l’instant` : 'Aucun dépôt pour l’instant'), each: (a) => `${peso(a)} chacun`, get board() { return `de ${laki(1)} à ${laki(100)}` }, bottle: 'toutes les pièces, n’importe quand',
  page: (c, a, b, all) => `${unitOf(c)} ${a} - ${b}${all ? ` sur ${all}` : ''}`, loose: (a) => `En plus\u00a0: ${peso(a)}`,
  cell: (what, done, due) => `${what}, ${done ? 'fait' : `pas encore${due ? `, ${day(due)}` : ''}`}`,
  more: 'Ajouter, retirer', streak: (n) => `${n} d’affilée\u00a0!`, rest: (n, d) => `${n} d’affilée\u00a0! ${tapos(`Prochain\u00a0: ${day(d)}`)}`,
}
export const PAANO = {
  title: 'Comment ça marche\u00a0?', open: 'Comment utiliser l’alkansya',
  steps: (c, paged, many) => [
    ['alkansya', 'Mettre', {
      board: 'Touche un nombre une fois que tu as mis cette somme de côté.',
      dates: 'Touche le bouton jaune une fois que tu as mis l’argent de côté, et le billet se colle sur sa date. Tu peux aussi toucher la date elle-même.',
      bottle: 'Compte tes pièces, touche le bouton jaune et indique combien tu en as de chaque sorte. La bouteille se remplit.',
    }[c.kind] ?? 'Touche le bouton jaune une fois que tu as mis l’argent de côté. Tu peux aussi toucher le numéro lui-même.'],
    paged && (c.kind === 'dates' ? ['buklat', 'Tourner la page', 'Vers le haut pour le mois suivant, vers le bas pour revenir.'] : ['swipe', 'Glisser', 'Vers la gauche ou la droite, pour voir les autres dépôts.']),
    ['dagdag', 'Ajouter', { dates: 'De la monnaie en trop\u00a0? Elle tombe au fond, sous les dates.', bottle: 'Un billet, ou de l’argent non dépensé\u00a0? Ajoute-le ici, il remplit aussi la bouteille.' }[c.kind] ?? 'De la monnaie en trop ? Elle tombe au fond, sous les numéros.'],
    ['listahan', 'Autres alkansyas', 'Touche le nom en haut pour changer d’alkansya ou ' + (many ? 'en ajouter une, autant que tu veux.' : 'en ajouter une, jusqu’à trois.')],
    ['magnet', 'Retirer', { dates: 'Si tu en retires, les ajouts partent d’abord. Si ça ne suffit pas, ce sont tes derniers dépôts, et leurs dates s’ouvrent de nouveau.', bottle: 'Si tu en retires, le niveau de la bouteille baisse.' }[c.kind] ?? 'Si tu en retires, les ajouts partent d’abord. Si ça ne suffit pas, ce sont tes derniers dépôts, et leurs numéros s’ouvrent de nouveau.'],
  ].filter(Boolean),
}
export const shake = shakeOf(
  [[0, 'On secoue… pas encore un bruit.'], [1e-9, 'Cling\u00a0! Il y a quelque chose dedans.'], [10, 'Cling, cling\u00a0! Ça commence à tinter.'], [25, 'Ça fait du bruit. Que tes frères et sœurs n’entendent pas.'],
    [50, 'Moitié pleine\u00a0! Lourde comme tes paupières après le déjeuner.'], [75, 'Bien tassée. Ça ne tinte presque plus.'], [92, 'Encore un tout petit peu\u00a0!']],
  [[0, 'On secoue… le cochon a encore faim.'], [1e-9, 'Frou-frou\u00a0! Il y a du papier dedans.'], [10, 'Frou-frou. Il prend du poids.'], [25, 'Il s’arrondit. Loin du barbecue, s’il te plaît.'],
    [50, 'Moitié plein\u00a0! Quel ventre.'], [75, 'Bien tassé. Il tient à peine debout.'], [92, 'Encore une bouchée\u00a0!']],
  [[0, 'Flap, flap… rien que des dates pour l’instant.'], [1e-9, 'Frou-frou\u00a0! Une date est déjà couverte.'], [10, 'Frou-frou. Il s’épaissit.'], [25, 'Bien épais, comme le calendrier de la boulangerie.'],
    [50, 'La moitié\u00a0! On ne lit presque plus les dates.'], [75, 'Plein à craquer. Tiens bon, petit clou\u00a0!'], [92, 'Plus que quelques dates\u00a0!']],
)

const PASOK = [', c’est dedans\u00a0!', ', c’est dedans\u00a0! Quelque part, un thé au lait boude.', ', c’est dedans\u00a0! Quel joli bruit.', ', c’est dedans\u00a0! Pas d’achat impulsif aujourd’hui.', ', c’est dedans\u00a0! Ton futur toi t’adore.', ', c’est dedans\u00a0! Le panier en ligne a perdu.',
  ', c’est dedans\u00a0! Petits pas, grands rêves\u00a0!', ', c’est dedans\u00a0! Tu as donc de la volonté\u00a0!', ', c’est dedans\u00a0! Un pas de plus vers ton but\u00a0!', ', c’est dedans\u00a0! Mode épargne\u00a0: activé\u00a0!', ', c’est dedans\u00a0! Plus question de reculer\u00a0!',
  ', c’est dedans\u00a0! Ton portefeuille te dit merci\u00a0!', ', c’est dedans\u00a0! On n’achète pas tout ce qui est en promo\u00a0!', ', c’est dedans\u00a0! Riche en discipline\u00a0!', ', c’est dedans\u00a0! Petit à petit, tu y arriveras\u00a0!', ', c’est dedans\u00a0! Une envie de moins, un rêve de plus\u00a0!']
export const dropped = droppedOf(PASOK, (row) => HOME.streak(row))

export const reached = reachedOf(
  [[100, 'Eh, ça avance\u00a0!'], [500, 'Là, ça devient sérieux\u00a0!'], [1000, 'Premier millier débloqué\u00a0!', 'Nouveau niveau débloqué\u00a0!'], [2000, 'Regarde comme ça grandit\u00a0!'], [5000, 'Plus rien ne t’arrête\u00a0!'], [10000, 'Ton futur toi en pleure de joie\u00a0!']],
  [[25, 'On continue\u00a0!'], [50, 'À mi-chemin de ton rêve\u00a0!'], [75, 'Encore un petit effort\u00a0!'], [100, 'ÉPARGNE LÉGENDAIRE\u00a0!']],
  (a, line) => `Déjà ${a}\u00a0! ${line}`, (percent, line) => `${percent} % atteints\u00a0! ${line}`,
)

export const TANSAN = {
  title: 'Capsules', line: 'Aux Philippines, les enfants les ramassaient dans la rue. Toi, tu les gagnes en épargnant.', count: (n, all) => `Tu en as ${n} sur ${all}`,
  next: 'Prochaine capsule :', got: 'Obtenue', not: 'Pas encore',
  row: (n) => `${n} d’affilée`, rowLine: 'Pas un seul oubli. Continue\u00a0!',
}
const drops = (n) => `Encore ${s(n, 'dépôt')}`, left = (a) => `Encore ${peso(a)}`
export const BADGES = {
  buena: { name: 'Le tout premier', how: 'Ton premier dépôt', left: drops },
  pito: { name: 'Sept d’affilée', how: '7 dépôts sans en sauter un', left: drops },
  tipid: { name: 'Anti-dépense', how: '3 ajouts d’argent non dépensé', left: (n) => `Encore ${s(n, 'ajout')} d’argent non dépensé` },
  bawi: { name: 'Le retour', how: 'Un dépôt oublié, fait quand même' },
  dosena: { name: 'Une douzaine', how: '12 dépôts sans en sauter un', left: drops },
  libo: { get name() { return ilan(1000, 'Mille') }, get how() { return `${laki(1000)} atteints` }, left },
  sandaan: { name: 'Cent', how: '100 dépôts en tout', left: drops },
  kalahati: { name: 'Mi-chemin', how: 'La moitié d’un objectif atteinte', left },
  tibay: { name: 'Scellée', how: 'À la moitié sans rien retirer' },
  sampu: { get name() { return ilan(10000, 'Dix mille') }, get how() { return `${laki(10000)} atteints` }, left },
  puno: { name: 'Pleine à ras bord', how: 'Une alkansya remplie', left },
  isapa: { name: 'Encore une', how: 'Un dépôt dans une deuxième alkansya' },
}

export const FULL = {
  title: 'Elle est pleine\u00a0!', line: (name) => `Plus rien ne tinte. Pour «\u00a0${name}\u00a0».`, open: 'Il reste des dépôts ouverts, mais l’objectif est atteint.',
  title2: 'Et voilà\u00a0!', line2: (c) => `Depuis le ${fullDay(c.start)}, tu as mis et remis de l’argent. Il y a enfin quelque chose à prendre.`, warn: (name) => `Rappel\u00a0: c’est pour «\u00a0${name}\u00a0», pas pour offrir une tournée générale.`,
  finish: 'Terminer le défi', got: 'Je l’ai', closedAlt: 'Une alkansya pleine, avec un dernier dépôt qui dépasse', openAlt: 'Une alkansya ouverte qui déborde',
}

export const BUKAS = {
  silip: 'Jetons d’abord un œil dedans…', laktaw: 'Passer', saya: 'Une femme lève les deux bras de joie',
  gamit: { same: 'L’ouvre-boîte, s’il te plaît\u00a0!', growing: 'La lame\u00a0! Recule un peu.', board: 'Le marteau\u00a0! Juste sur le côté.', bill: 'Désolé, petit cochon. C’est pour le rêve.', dates: 'On ramasse\u00a0! Page après page, sans rien oublier.', bottle: 'Les ciseaux\u00a0! En plein milieu.' },
}
const forName = (name) => (name === SETUP.noName ? '' : ` pour «\u00a0${name}\u00a0»`)
export const KARD = {
  open: 'Faire une carte à partager', titleStart: 'C’est parti\u00a0!', titleFull: 'Vas-y, montre-la\u00a0!', lineStart: 'Partage ton premier jour, quelqu’un épargnera peut-être avec toi.', lineFull: 'C’est peut-être contagieux, et d’autres s’y mettront.',
  selfie: 'Prendre un selfie', again: 'Refaire le selfie', remove: 'Enlever le selfie', share: 'Partager', save: 'Enregistrer', later: 'Plus tard', saved: 'Carte enregistrée.',
  note: 'Cette carte a été faite ici, sur ton téléphone. Punô ne garde aucune photo, et aucune somme n’est affichée.',
  start: ['Mon épargne', 'commence\u00a0!'], startLine: (name) => `J’épargne${forName(name)}. Pas question de reculer\u00a0!`, first: (c) => (c.kind === 'bottle' ? ['Mes premières', 'pièces'] : [`${c.kind === 'board' ? 'Dépôt' : unitOf(c)} 1`, `sur ${c.circles.length}`]),
  full: ['Mon alkansya', 'est pleine\u00a0!'], fullLine: (name) => `J’ai épargné${forName(name)}. Pièce après pièce, c’est fait\u00a0!`,
  early: ['J’ai ouvert', 'mon alkansya\u00a0!'], alt: 'Ta carte à partager',
  invite: 'À toi\u00a0! Épargne sur', text: 'À toi\u00a0! Épargne avec Punô\u00a0: https://puno-iponchallenge.vercel.app',
}

export const COMMON = { cancel: 'Annuler', close: 'Fermer', save: 'Enregistrer', back: 'Retour', dot: '.' }
export const MONEY = {
  title: 'Ajouter ou retirer', what: 'Que s’est-il passé\u00a0?', extra: 'J’en ajoute', out: 'J’en ai retiré', amount: 'Combien\u00a0?',
  extraHint: 'C’est en plus de tes dépôts. La somme s’ajoute tout de suite au total.',
  from: 'Économisé parce que...', choose: 'Choisis', skipped: ['J’ai marché', 'J’ai préparé mon repas', 'J’ai eu une prime', 'J’ai fait un petit boulot', 'Je suis au régime, voilà', 'J’ai peut-être oublié une facture'],
  other: 'Autre chose', otherHint: 'Écris-le ici', otherBack: 'Choisir dans la liste',
  outHint: 'Pas d’inquiétude, on se rattrapera. Les ajouts partent d’abord, puis tes derniers dépôts.',
  coins: 'Combien de pièces\u00a0?', coinsLine: 'Touche une pièce pour en ajouter une, ou écris combien.', coin: (a) => `Ajouter ${peso(a)}`, less: (a) => `Enlever ${peso(a)}`, many: (a) => `Combien de ${peso(a)}\u00a0?`, drop: 'Mettre', noCoins: 'Mets au moins une pièce.',
  spent: 'Une partie de cet argent a déjà été retirée, il n’en resterait donc pas assez.',
  tooMuch: (a) => `Il n’y a que ${peso(a)} dans l’alkansya.`, extraDone: (a, note) => `${note ? `${note}\u00a0: ${peso(a)}` : `${peso(a)} en plus`}, c’est dedans\u00a0!`, outDone: (a) => `${peso(a)} de retirés. On continue d’épargner.`,
}
export const ENTRY = {
  title: (c, e) => (e.n || e.was ? isa(c, e.n ?? e.was) : e.type === 'extra' ? e.note ?? (c.kind === 'bottle' ? 'Pièces' : 'Ajout') : 'Retrait'), date: 'Quel jour\u00a0?', time: 'À quelle heure\u00a0?',
  when: (e) => `${day(e.date)}${e.time ? `, ${clock(e.time)}` : ''}`,
  dateError: 'Aujourd’hui ou avant seulement.', changed: 'Modifié.', change: 'Modifier', delete: 'Supprimer', deleted: 'Supprimé.',
}
export const MOVE = {
  title: 'Décaler les dates', act: 'Décaler', done: 'Décalé. La file avance.', row: 'Pour les dépôts en attente',
  first: (c, x) => `${isa(c, x.n)}, ${peso(x.amount)}, passe au`, rest: 'Les autres suivent, comme une file à la gare.', last: 'Le dernier dépôt sera le', goal: (a) => `L’objectif ne change pas\u00a0: ${peso(a)}.`,
}
export const REMIND = {
  title: 'Rappel', row: (time) => (time ? `Réglé à ${clock(time)}` : 'Aucun pour l’instant. Réglons-en un.'), time: 'À quelle heure\u00a0?',
  line: (c, first) => `Ajoutons un rappel à l’agenda de ton téléphone pour tes dépôts pour ${c.name}, à partir du ${fullDay(first)}.`,
  google: 'Ajouter à Google Agenda', mine: 'Ajouter à mon agenda', other: 'Une autre appli d’agenda',
  note: 'Il suit les réglages d’alerte de ton Google Agenda (souvent 30 minutes avant chaque dépôt). Tu peux les changer avant d’ajouter le rappel.', moveFirst: 'Décale d’abord les dates, pour qu’il y ait un prochain dépôt à te rappeler.',
  ask: 'L’as-tu enregistré dans ton agenda\u00a0?', askText: 'Chaque alkansya a besoin d’un rappel, pour qu’épargner devienne une habitude.', yes: 'Oui, c’est réglé', have: 'J’ai déjà un rappel pour ça',
  event: (c) => `Dépôt pour ${c.name}`, details: (url) => `Mets l’argent dans ta tirelire, à la banque ou sur ton portefeuille électronique, puis touche Mettre dans Punô\u00a0: ${url}`,
}
export const TIPS = {
  title: 'Sur l’écran d’accueil', text: 'Mets l’icône sur l’écran d’accueil pour l’ouvrir plus vite', add: 'Ajouter l’icône', later: 'Plus tard',
  iphone: 'Dans Safari, touche Partager, puis «\u00a0Sur l’écran d’accueil\u00a0».', android: 'Dans le menu du navigateur, touche «\u00a0Ajouter à l’écran d’accueil\u00a0» ou «\u00a0Installer l’application\u00a0».',
}

export const LIST = {
  title: 'Historique', line: 'Eh, pas de dettes ici. Que de l’épargne.', slide: 'Glisse à gauche pour modifier, à droite pour supprimer.', saved: (a) => `${peso(a)} épargnés`, empty: 'Rien pour l’instant. Va faire le premier dépôt\u00a0!',
  earlier: 'Alkansyas précédentes', status: { finished: 'terminée', stopped: 'en pause' }, of: (a, goal) => `${peso(a)} sur ${peso(goal)}`,
  each: 'Épargné chaque mois', resume: 'La reprendre', busy: 'Tu en as déjà trois en cours. Termine ou mets en pause l’une d’elles pour reprendre celle-ci.', delete: 'Supprimer le défi',
}
export const SETTINGS = {
  title: 'Réglages', stop: 'Mettre cette alkansya en pause', stopSub: 'Faire une pause dans l’épargne', early: 'Ouvrir l’alkansya maintenant', earlySub: 'Même si elle n’est pas encore pleine',
  sound: 'Musique et sons', soundOn: 'Activés, grognement du cochon compris', soundOff: 'Coupés. Chut, l’épargne est un secret.',
  record: 'Tes données Punô', backup: 'Sauvegarder', backupSub: 'Pas encore de sauvegarde. Enregistre un fichier.', lastBackup: (d) => `Dernière sauvegarde\u00a0: ${fullDay(d)}`, restore: 'Restaurer une sauvegarde', restoreSub: 'Ouvrir un fichier de sauvegarde',
  note: 'Toutes tes données sont enregistrées sur ce téléphone seulement. Sauvegarde-les de temps en temps pour ne jamais perdre ton historique\u00a0!',
  privacy: 'Confidentialité (en anglais)',
}
export const WIKA = {
  title: 'Langue et devise', both: 'Language and currency', wika: 'Langue (Language)', pera: 'Devise (Currency)',
  note: 'La devise choisie vaut pour ta prochaine alkansya. Celles déjà commencées gardent leur propre devise.',
}
export const DONE = { finished: 'Défi terminé\u00a0!', stopped: (name) => `«\u00a0${name}\u00a0» fait une pause.`, resumed: 'On épargne de nouveau\u00a0!', restored: 'Ta sauvegarde est revenue.', backup: 'Sauvegarde enregistrée.' }
const ringing = 'Son rappel continuera de sonner, alors supprime-le de ton agenda.'
export const WARN = {
  stop: (name) => `Mettre «\u00a0${name}\u00a0» en pause\u00a0?`, stopText: `Ton total et ton historique restent enregistrés, et tu peux reprendre quand tu veux. ${ringing}`, stopKeep: 'Continuer d’épargner', stopAct: 'Mettre en pause',
  early: (name) => `Ouvrir «\u00a0${name}\u00a0» maintenant\u00a0?`, earlyText: (c, a) => `${a ? `Il n’y a que ${peso(a)} dedans` : 'Il n’y a encore rien dedans'}, et l’objectif est de ${peso(c.goal)}. L’ouvrir met fin au défi et le range dans l’Historique. ${ringing}`, earlyKeep: 'Pas encore', earlyAct: 'L’ouvrir',
  backup: 'La sauvegarde est-elle enregistrée\u00a0?', backupText: (file) => `Cherche ${file} dans les téléchargements de ton téléphone.`, backupKeep: 'Non', backupAct: 'Oui, c’est fait',
  entry: (title, a) => `Supprimer ${title}, ${a}\u00a0?`, entryText: (e) => (e.type === 'out' ? `${peso(e.amount)} reviennent dans ton épargne.` : `Ton épargne baisse de ${peso(e.amount)}${e.n ? ', et son numéro s’ouvre de nouveau' : ''}.`),
  delete: (name) => `Supprimer «\u00a0${name}\u00a0»\u00a0?`, deleteText: 'Tout son historique part avec. C’est irréversible.', deleteKeep: 'Garder', deleteAct: 'Supprimer',
  replace: 'Remplacer ce qui est sur ce téléphone\u00a0?', replaceText: (c, a) => `Dans la sauvegarde\u00a0: ${c ? `${c.name}, ${peso(a)} épargnés` : 'aucun défi en cours'}. Elle remplace tout ce qui est ici maintenant, et c’est irréversible.`, replaceKeep: 'Garder ce qui est ici', replaceAct: 'Remplacer',
  finish: (name) => `Terminer «\u00a0${name}\u00a0»\u00a0?`, finishText: 'Le défi passe dans l’Historique, et on ne peut plus rien y mettre.', finishKeep: 'Pas encore', finishAct: 'Terminer',
  notSaved: 'Non enregistré', notSavedText: 'Ton téléphone n’a plus de place, ou l’enregistrement est bloqué.', notSavedAct: 'Sauvegarder maintenant',
  badFile: 'Impossible d’ouvrir ce fichier', badFileText: 'Ce n’est pas une sauvegarde de Punô, ou elle est abîmée.', unchanged: 'Rien n’a été modifié.',
}
