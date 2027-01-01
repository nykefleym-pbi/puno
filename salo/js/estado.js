// Ang talaan ng Salò. Lahat ng pagbabago ay dumadaan dito, para pareho ang tinitingnan ng lahat ng kasali.
import { TAO } from "./tao.js";
import { lihim, sha256, hanay, bilangin } from "./ayos.js";
import { mgaPetsa, dagdag, ngayon as talagangNgayon, pagitan, piso } from "./petsa.js";
import { PARAAN } from "./hulugan.js";
import { ikulong, WAY, PRIBADO_B } from "./kasunduan.js";

export const MAX = 12, MIN = 3, RESIBO_ARAW = 7, TAGO_ARAW = 365;
export let S;
export const ilagay = (s) => { S = s; };
export const araw = () => dagdag(talagangNgayon(), S.talon);
const oras = () => { const d = new Date(), z = -d.getTimezoneOffset() / 60; return `${araw()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} (UTC${z < 0 ? "" : "+"}${z})`; };
export const grupo = (id = S.gid) => S.grupo.find((g) => g.id === id);

/** Host lang ang kailangang may Punô Unlimited. Libre ang mga inimbita. */
export const makakagawa = () => S.unlimited.includes(S.ako);
export const bukas = () => makakagawa() || S.grupo.some((g) => g.kasali.includes(S.ako));

/** Pangalan sa loob ng grupo. Pagkatapos ng huling salo, wala na ito rito: nasa tinanggap na kasunduan na lang. */
export const ngalan = (id, g = grupo()) => (g?.yugto === "tapos" ? `Kasali ${g.bilangKo[id] ?? "?"}` : TAO[id]?.n || id);
const tala = (g, t) => g.tala.unshift({ p: araw(), t }); // {id} ang nakalagay, hindi pangalan, para mawala rin ito sa history
export const basahin = (g, t) => t.replace(/\{(\w+)\}/g, (_, i) => ngalan(i, g));

// ---------- ikot at bayad
export const saan = (g, t = g.ikot) => g.pila[t]; // kung sino ang sasalo
export const buo = (g) => g.halaga * g.kasali.length;
export const bayad = (g, id, t = g.ikot) => (id === g.pila[t] ? { s: "sasalo" } : g.bayad[t]?.[id] || { s: "hindi" }); // hindi, sabi, gulo, ok
export const magbabayad = (g) => g.kasali.filter((i) => i !== saan(g));
export const may = (g, ...s) => magbabayad(g).filter((i) => s.includes(bayad(g, i).s));
export const kumpleto = (g) => g.yugto === "takbo" && may(g, "ok").length === g.kasali.length - 1;
export const qrNi = (g) => (g.qr?.id === saan(g) ? g.qr : null);
export const ilan = (g) => pagitan(araw(), g.petsa[g.ikot]); // ilang araw pa bago ang salo
export const late = (g, id) => g.yugto === "takbo" && ilan(g) < 0 && ["hindi", "gulo"].includes(bayad(g, id).s);

export const acct = (g, id) => "SL-" + sha256(`${id}:${g.phone[id] || 0}`).slice(0, 8).toUpperCase();

// ---------- kasunduan
export const bisa = (g) => g.kasunduan.at(-1);
export const tinanggap = (g, id, k = bisa(g)) => g.tanggap.find((t) => t.id === id && t.b === k.b && t.hash === k.hash);
export const lahatTanggap = (g, k = bisa(g)) => g.kasali.every((i) => tinanggap(g, i, k));
export const handaNa = (g) => g.yugto === "sali" && lahatTanggap(g) && !g.susog;
export const basaPribado = (g, id, resibo) => { g.pribado[id] = { b: PRIBADO_B, p: oras() }; g.resibo[id] = resibo ? { p: oras() } : null; };
export function tanggapin(g, id, k = bisa(g)) {
  if (!g.pribado[id] || tinanggap(g, id, k)) return false;
  g.tanggap.push({ id, acct: acct(g, id), n: TAO[id].n, b: k.b, hash: k.hash, p: oras(), g: "Tinanggap" });
  tala(g, `Tinanggap ni {${id}} ang kasunduan${k.b > 1 ? `, bersyon ${k.b}` : ""}.`);
  if (g.susog === k && lahatTanggap(g, k)) { g.kasunduan.push(k); g.palugit = k.palugit; g.susog = null; tala(g, `May bisa na ang bersyon ${k.b} ng kasunduan. Oo ang lahat.`); }
  return true;
}
/** Anumang babaguhin: bagong bersyon, at kailangan ulit ang oo ng lahat. Ang dati ang susundin hangga't hindi kumpleto. */
export function imungkahi(g, palugit) {
  if (S.ako !== g.host || g.susog || palugit === g.palugit || !lahatTanggap(g) || g.yugto === "tapos") return false;
  g.susog = ikulong({ ...g, palugit }, TAO[g.host].n, bisa(g).b + 1, araw());
  tala(g, `Gusto ni {${g.host}} na gawing ${palugit ? palugit + " araw" : "wala"} ang palugit.`);
  return tanggapin(g, S.ako, g.susog);
}
export function ayaw(g, id) { if (!g.susog) return; g.tanggap = g.tanggap.filter((t) => t.b !== g.susog.b); g.susog = null; tala(g, `Hindi pumayag si {${id}}. Dating kasunduan pa rin.`); }

// ---------- paggawa at pila
const gawaGrupo = (o) => {
  const g = { id: "g" + lihim().slice(0, 8), palugit: 2, yugto: "sali", pribado: {}, resibo: {}, kasunduan: [], tanggap: [], susog: null, phone: {}, pila: [], petsa: [], ikot: 0, bayad: [], qr: null, tala: [], patunay: null, palit: null, alis: null, tanong: [], kalabit: {}, late: {}, sara: {}, bilangKo: {}, ...o };
  g.code = o.code || "SALO-" + sha256(g.id).slice(0, 4).toUpperCase();
  g.kasunduan = [ikulong(g, TAO[g.host].n, 1, araw())];
  return g;
};
export function bagongGrupo(f) { const g = gawaGrupo({ ...f, host: S.ako }); tala(g, `Ginawa ni {${S.ako}} ang paluwagan.`); S.grupo.unshift(g); return g; }
/** Nakaselyo ang bunutan bago pa ang lahat, dahil ito rin ang pumuputol sa tabla. */
export function selyuhan(g) { const seed = lihim(); g.patunay = { paraan: g.paraan, seed, selyo: sha256(seed), taps: {}, hanay: null }; }
export function bunutin(g) { g.kasali.forEach((i) => { g.patunay.taps[i] ||= lihim().slice(0, 8); }); g.patunay.hanay = hanay(g.patunay.seed, g.patunay.taps); return g.patunay.hanay; }
export function tapusin(g, balota) {
  if (!handaNa(g)) return false;
  const b = bunutin(g);
  let pila = b;
  if (g.paraan === "boto") { const r = bilangin(balota, b); g.patunay.puntos = r.pts; pila = r.pila; }
  g.pila = pila.slice(); g.petsa = mgaPetsa(g.sked, g.simula, pila.length); g.bayad = pila.map(() => ({})); g.yugto = "takbo";
  tala(g, `Ayos na ang pila sa ${WAY[g.paraan]}. Si {${pila[0]}} ang una.`);
  return true;
}

// ---------- hulog
export const puwedeQR = (g, id) => !!(qrNi(g) && g.resibo[id]);
export function lagyanQR(g) { if (S.ako !== saan(g) || g.yugto !== "takbo") return; g.qr = { id: S.ako, p: araw(), bago: !!g.phone[S.ako] }; tala(g, `Naglagay ng QR si {${S.ako}}.`); }
export function sabihin(g, id, paano, resibo = false) { // "Bayad po!"
  if (id === saan(g) || bayad(g, id).s === "ok") return false;
  if (PARAAN[paano].resibo && (!resibo || !g.resibo[id])) return false;
  if (PARAAN[paano].galing && !qrNi(g)) return false;
  g.bayad[g.ikot][id] = { s: "sabi", paano, resibo: resibo ? "meron" : null, p: araw() };
  delete g.kalabit[id]; delete g.late[id];
  tala(g, `Nagbayad si {${id}}, ${PARAAN[paano].ngalan}.`);
  return true;
}
export const puwedeKumpirma = (g, id) => { const b = bayad(g, id); return S.ako === saan(g) && ["sabi", "gulo"].includes(b.s) && !(PARAAN[b.paano].resibo && b.resibo !== "meron"); };
/** Ang sasalo lang. Walang kumpirmasyon ang QR kapag walang resibo. Ang cash ay puwedeng markahan agad. */
export function kumpirmahin(g, id, cash = false) {
  if (S.ako !== saan(g) || id === S.ako || bayad(g, id).s === "ok") return false;
  if (!(cash && bayad(g, id).s === "hindi") && !puwedeKumpirma(g, id)) return false;
  const b = bayad(g, id);
  g.bayad[g.ikot][id] = { ...b, paano: b.paano || "cash", s: "ok", p: araw() };
  delete g.kalabit[id]; delete g.late[id];
  tala(g, `Nakuha ni {${S.ako}} ang bayad ni {${id}}.`);
  return true;
}
export function bawiin(g, id) { if (S.ako !== saan(g) || bayad(g, id).s !== "ok") return; g.bayad[g.ikot][id].s = "sabi"; tala(g, `Binawi ni {${S.ako}} ang kumpirmasyon kay {${id}}.`); }
export function magreklamo(g, id) { if (S.ako !== saan(g) || bayad(g, id).s !== "sabi") return; g.bayad[g.ikot][id].s = "gulo"; tala(g, `Hindi pa raw nakuha ni {${S.ako}} ang bayad ni {${id}}. Pag-uusapan.`); }
export function kalabitin(g, ids) { ids.forEach((i) => { g.kalabit[i] = { mula: S.ako, p: araw() }; }); }
export function maglate(g) { g.late[S.ako] = 1; tala(g, `Mala-late lang daw si {${S.ako}}.`); }
export function isara(g, kusa = false) {
  if (!kumpleto(g) || (!kusa && S.ako !== saan(g))) return false;
  tala(g, `Sumalo si {${saan(g)}} ng ${piso(buo(g))}!`);
  g.sara[g.ikot] = araw(); g.kalabit = {}; g.late = {}; g.palit = null; g.qr = null; // burado na ang QR
  if (g.ikot < g.pila.length - 1) { g.ikot++; if (g.alis?.sino === saan(g)) g.alis = null; return true; }
  g.alis = null; g.tanong = []; g.susog = null;
  tala(g, "Tapos na! Nakasalo ang lahat.");
  [...new Set([...g.kasali, ...g.tanggap.map((t) => t.id)])].forEach((i, n) => { g.bilangKo[i] = n + 1; });
  g.yugto = "tapos";
  return true;
}

// ---------- palit, alis, tanong sa grupo
export const puwedePalit = (g, a = S.ako) => (g.yugto === "takbo" && g.pila.indexOf(a) > g.ikot ? g.pila.slice(g.ikot + 1).filter((i) => i !== a) : []);
export function pumalit(g, oo) {
  const p = g.palit; g.palit = null;
  if (!p || S.ako !== p.b || !oo || !puwedePalit(g, p.a).includes(p.b)) return false;
  const i = g.pila.indexOf(p.a), j = g.pila.indexOf(p.b);
  [g.pila[i], g.pila[j]] = [g.pila[j], g.pila[i]];
  tala(g, `Nagpalit ng puwesto sina {${p.a}} at {${p.b}}.`);
  return true;
}
/** Hindi pa sumasalo, hindi siya ang sasalo ngayon, at hindi host. */
export const puwedeUmalis = (g, id = S.ako) => g.yugto === "takbo" && id !== g.host && g.pila.indexOf(id) > g.ikot;
export const naihulog = (g, id) => g.halaga * g.bayad.filter((t) => ["sabi", "gulo", "ok"].includes(t[id]?.s)).length;
export const puwedeKapalit = (g) => Object.keys(TAO).filter((i) => !g.kasali.includes(i) && !g.tanggap.some((t) => t.id === i));
export function umalis(g, kapalit) { if (!puwedeUmalis(g) || !puwedeKapalit(g).includes(kapalit) || g.alis) return false; g.alis = { sino: S.ako, kapalit, halaga: naihulog(g, S.ako) }; tala(g, `Aalis si {${S.ako}}. Si {${kapalit}} ang gusto niyang kapalit.`); return true; }
/** Pagtanggap ng kapalit sa kasunduan, doon lang nangyayari ang lipat: huli siya sa pila, aabante ang iba. */
export function pumasok(g) {
  const a = g.alis;
  if (!a || S.ako !== a.kapalit || !puwedeUmalis(g, a.sino) || !tanggapin(g, a.kapalit)) return false;
  g.kasali[g.kasali.indexOf(a.sino)] = a.kapalit;
  g.pila = [...g.pila.filter((i) => i !== a.sino), a.kapalit];
  const b = g.bayad[g.ikot]; if (b[a.sino]) { b[a.kapalit] = b[a.sino]; delete b[a.sino]; }
  if (g.susog) { g.tanggap = g.tanggap.filter((t) => t.b !== g.susog.b); g.susog = null; }
  g.palit = null; g.alis = null; g.tanong = g.tanong.filter((q) => q.sino !== a.sino);
  delete g.kalabit[a.sino]; delete g.late[a.sino]; delete g.resibo[a.sino];
  tala(g, `Pumasok si {${a.kapalit}} kapalit ni {${a.sino}}. Huli siya sa pila, at umabante ang mga kasunod.`);
  return true;
}
/** Mga tanong na binobotohan: "phone" kailangan ng higit sa kalahati ng IBANG kasali; "pila" kailangan ang lahat. */
export const kailangan = (g, q) => (q.uri === "pila" ? g.kasali.length : Math.floor((g.kasali.length - 1) / 2) + 1);
export const puwedeUlitPila = (g) => g.yugto === "takbo" && g.ikot === 0 && !Object.keys(g.bayad[0]).length && !g.tanong.some((q) => q.uri === "pila");
export function magtanong(g, uri, sino) {
  if (g.yugto === "tapos" || !g.kasali.includes(sino) || g.tanong.some((q) => q.uri === uri && q.sino === sino) || (uri === "pila" && !puwedeUlitPila(g))) return false;
  g.tanong.push({ uri, sino, oo: uri === "pila" ? [sino] : [], hindi: [] });
  tala(g, uri === "pila" ? `May reklamo si {${sino}} sa pila. Uulitin kung oo ang lahat.` : `May bagong phone na nagsasabing siya si {${sino}}.`);
  return true;
}
export const akingTanong = (g, id = S.ako) => g.tanong.find((q) => q.sino !== id && !q.oo.includes(id) && !q.hindi.includes(id));
export function sumagot(g, q, oo, id = S.ako) {
  if (id === q.sino || q.oo.includes(id) || q.hindi.includes(id)) return null;
  q[oo ? "oo" : "hindi"].push(id);
  const k = kailangan(g, q), lahat = q.uri === "pila" ? g.kasali.length : g.kasali.length - 1;
  if (q.oo.length >= k) {
    g.tanong = g.tanong.filter((x) => x !== q);
    if (q.uri === "phone") { const dati = acct(g, q.sino); g.phone[q.sino] = (g.phone[q.sino] || 0) + 1; if (g.qr?.id === q.sino) g.qr = null; tala(g, `Nakabalik si {${q.sino}}. ${q.oo.length} ang nagsabing siya nga. Account ${dati}, ${acct(g, q.sino)} na ngayon.`); }
    else if (puwedePila(g)) { Object.assign(g, { yugto: "sali", patunay: null, pila: [], petsa: [], bayad: [], qr: null, palit: null, alis: null }); tala(g, "Oo ang lahat. Uulitin ang pila."); }
    return true;
  }
  if (q.hindi.length > lahat - k) { g.tanong = g.tanong.filter((x) => x !== q); tala(g, q.uri === "phone" ? `Hindi pinapasok ang bagong phone na nagsabing siya si {${q.sino}}.` : "Mananatili ang pila."); return false; }
  return null;
}
const puwedePila = (g) => g.ikot === 0 && !Object.keys(g.bayad[0] || {}).length;

// ---------- paalala at paglilinis
export const GUSTO = { dalawa: "2 araw bago", ngayon: "Sa araw mismo", late: "Kapag late na", ikaw: "Kapag ikaw na ang sasalo" };
export const gusto = (id = S.ako) => (S.gusto[id] ||= { dalawa: true, ngayon: true, late: true, ikaw: true });
/** Ang notification ng isang kasali ngayong araw, o wala. */
export function paalalaNgayon(g, id) {
  if (g.yugto !== "takbo") return null;
  const t = ilan(g), n = saan(g), w = gusto(id), b = bayad(g, id).s;
  if (id === n) return w.ikaw && t === 2 && !qrNi(g) ? { m: id, t: "Malapit ka nang sumalo!", g: "Ilagay na ang QR mo." } : w.ikaw && t === 0 ? { m: id, t: "Ikaw na!", g: `${piso(buo(g))} ang sasaluhin mo.` } : null;
  if (!["hindi", "gulo"].includes(b)) return null;
  const sino = TAO[n].n;
  if (w.dalawa && t === 2) return { m: n, t: `2 tulog na lang, si ${sino} na!`, g: `Ihanda ang ${piso(g.halaga)}.` };
  if (w.ngayon && t === 0) return { m: n, t: `Ngayon na! Si ${sino} ang sasalo.`, g: `${piso(g.halaga)} lang. Bayad po!` };
  if (w.late && t < 0) return { m: n, t: -t > g.palugit ? "Hinihintay ka na ng grupo." : "Habol pa!", g: -t > g.palugit ? "Kausapin mo sila ngayon." : `May ${g.palugit + t + 1} araw ka pa para sa ${piso(g.halaga)}.` };
  return null;
}
/** Ginagawa tuwing nagbabago ang araw: kusang pagsasara at pagbubura ayon sa Privacy Policy. */
export function linis() {
  for (const g of [...S.grupo]) {
    if (kumpleto(g) && pagitan(magbabayad(g).map((i) => bayad(g, i).p).sort().at(-1), araw()) >= 1) isara(g, true);
    g.bayad.forEach((t) => Object.values(t).forEach((b) => { if (b.s === "ok" && b.resibo === "meron" && pagitan(b.p, araw()) >= RESIBO_ARAW) b.resibo = "bura"; }));
    if (g.yugto === "tapos" && pagitan(g.sara[g.ikot], araw()) > TAGO_ARAW && !g.bayad.some((t) => Object.values(t).some((b) => b.s === "gulo"))) { S.grupo = S.grupo.filter((x) => x !== g); if (S.gid === g.id) Object.assign(S, { gid: null, tanaw: "bahay" }); }
  }
}

// ---------- subok
export function simula() {
  ilagay({ v: 2, ako: "luz", talon: 0, tunog: true, base: true, gid: null, tanaw: "bahay", tab: "ngayon", porma: null, unlimited: ["luz"], gusto: {}, grupo: [] });
  const b = (12 - new Date(araw() + "T12:00").getDay()) % 7; // ilang araw bago mag-Biyernes
  S.talon = b - 20;
  const g = gawaGrupo({ id: "opis", code: "SALO-7K2M", pangalan: "Barkada Biyernes", halaga: 500, sked: "lingguhan", simula: dagdag(araw(), 6), paraan: "bunutan", kasali: ["luz", "dodong", "fe", "jun", "baby", "ben", "inday", "carlo"], host: "luz" });
  tala(g, "Ginawa ni {luz} ang paluwagan.");
  S.grupo.push(g);
  g.kasali.forEach((i) => { basaPribado(g, i, i !== "ben"); tanggapin(g, i); });
  S.talon = b - 18;
  // Para may mapanood: si Inday ang sasalo ngayon, at ang host sa bandang huli.
  do { selyuhan(g); bunutin(g); } while (g.patunay.hanay.indexOf("luz") < 4 || g.patunay.hanay[2] !== "inday");
  tapusin(g);
  const isa = (i) => { S.ako = saan(g); if (i === "ben") sabihin(g, i, "cash"); else { if (!qrNi(g)) lagyanQR(g); sabihin(g, i, "qr", true); } };
  for (const t of [0, 1]) { S.talon = b - 14 + 7 * t; magbabayad(g).forEach((i) => { isa(i); kumpirmahin(g, i); }); isara(g); }
  S.talon = 0;
  const iba = magbabayad(g).filter((i) => i !== "luz");
  iba.slice(0, 4).forEach((i, n) => { isa(i); if (n < 3) kumpirmahin(g, i); });
  S.ako = "luz"; linis();
  return S;
}
/** Subok: kikilos ang isa sa mga hinihintay, ayon sa lagay ng grupo. Ibinabalik kung ano ang nangyari. */
export function kumilos(g) {
  const ako = S.ako, bilang = (i, f) => { S.ako = i; const r = f(); S.ako = ako; return r; }, q = g.tanong[0];
  if (q) { const i = g.kasali.find((k) => k !== ako && k !== q.sino && !q.oo.includes(k) && !q.hindi.includes(k)); if (i) { sumagot(g, q, true, i); return `Oo ang sagot ni ${ngalan(i, g)}.`; } }
  if (g.susog) { const i = g.kasali.find((k) => k !== ako && !tinanggap(g, k, g.susog)); if (i) { tanggapin(g, i, g.susog); return `Tinanggap ni ${ngalan(i, g)} ang bagong kasunduan.`; } }
  if (g.alis && g.alis.kapalit !== ako) { const k = g.alis.kapalit; basaPribado(g, k, true); return bilang(k, () => pumasok(g)) ? `Pumasok na si ${ngalan(k, g)}.` : null; }
  if (g.palit && g.palit.b !== ako) { const k = g.palit.b; return bilang(k, () => pumalit(g, true)) ? `Pumayag si ${ngalan(k, g)}.` : null; }
  if (g.yugto === "sali") { const i = g.kasali.find((k) => k !== ako && !tinanggap(g, k)); if (!i) return null; if (!g.pribado[i]) basaPribado(g, i, true); tanggapin(g, i); return `Tinanggap ni ${ngalan(i, g)} ang kasunduan.`; }
  if (g.yugto !== "takbo") return null;
  const n = saan(g);
  if (n !== ako && may(g, "sabi").length) { const i = may(g, "sabi")[0]; bilang(n, () => kumpirmahin(g, i)); return `Nakuha na ni ${ngalan(n, g)} ang bayad ni ${ngalan(i, g)}.`; }
  if (n !== ako && !qrNi(g)) { bilang(n, () => lagyanQR(g)); return `Naglagay ng QR si ${ngalan(n, g)}.`; }
  const i = may(g, "hindi").find((k) => k !== ako);
  if (i) { sabihin(g, i, puwedeQR(g, i) ? "qr" : "cash", puwedeQR(g, i)); return `Nagbayad si ${ngalan(i, g)}.`; }
  if (n !== ako && kumpleto(g)) { bilang(n, () => isara(g)); return `Sumalo na si ${TAO[n].n}!`; }
  return null;
}
