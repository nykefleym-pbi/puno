// Ang talaan ng Salò. Lahat ng pagbabago ay dumadaan dito, para pareho ang tinitingnan ng lahat ng kasali.
import { TAO } from "./tao.js";
import { lihim, sha256, hanay, bilangin, ayon } from "./ayos.js";
import { mgaPetsa, dagdag, ngayon as talagangNgayon, pagitan, piso, maikli } from "./petsa.js";

export const MAX = 12, MIN = 3;
export const WAY = { bunutan: "Bunutan", boto: "Botohan", laro: "Saluhan" };
export const ngalan = (id) => TAO[id]?.n || id;

export let S;
export const ilagay = (s) => { S = s; };
export const araw = () => dagdag(talagangNgayon(), S.talon);
export const grupo = (id = S.gid) => S.grupo.find((g) => g.id === id);

/** Pribado ang Salò sa may Punô Unlimited: host lang, o lahat, ayon sa `unlimited.sino`. */
export const bukas = () => S.unlimited.meron.includes(S.ako) || (S.unlimited.sino === "host" && S.grupo.some((g) => g.kasali.includes(S.ako) && g.host !== S.ako));
export const makakagawa = () => S.unlimited.meron.includes(S.ako);

export const saan = (g, t = g.ikot) => g.pila[t]; // kung sino ang sasalo
export const buo = (g) => g.halaga * g.kasali.length;
export const padala = (g) => g.halaga * (g.kasali.length - 1);
export const bayad = (g, id, t = g.ikot) => (id === g.pila[t] ? { s: "sasalo" } : g.bayad[t]?.[id] || { s: "hindi" });
export const magbabayad = (g) => g.kasali.filter((i) => i !== saan(g));
export const bilang = (g, s) => magbabayad(g).filter((i) => bayad(g, i).s === s).length;
export const kumpleto = (g) => bilang(g, "ok") === g.kasali.length - 1;
export const kumpirmador = (g, id = S.ako) => id === g.host || id === saan(g);
const tala = (g, t) => g.tala.unshift({ p: araw(), t });

const gawaGrupo = (o) => ({
  id: "g" + lihim().slice(0, 8), palugit: 2, host2: null, yugto: "sali", pumayag: {}, pila: [], petsa: [], ikot: 0, bayad: [], tala: [], patunay: null, palit: null, paalala: {}, mahuhuli: {}, sara: {}, ...o,
});

/** Pumili ng pagkakasunod. Nakaselyo ang bunutan bago pa ang lahat, dahil ito rin ang pumuputol sa tabla. */
export function selyuhan(g) { const seed = lihim(); g.patunay = { paraan: g.paraan, seed, selyo: sha256(seed), taps: {}, hanay: null }; }
export function tapik(g, id) { g.patunay.taps[id] ||= lihim().slice(0, 8); }
export function bunutin(g) { g.kasali.forEach((i) => tapik(g, i)); g.patunay.hanay = hanay(g.patunay.seed, g.patunay.taps); return g.patunay.hanay; }
export function tapusin(g, { balota, puntos, binhi, galaw } = {}) {
  const b = bunutin(g), p = g.patunay;
  let pila = b;
  if (g.paraan === "boto") { const r = bilangin(balota, b); p.puntos = r.pts; pila = r.pila; }
  if (g.paraan === "laro") { p.puntos = puntos; p.binhi = binhi; p.galaw = galaw; pila = ayon(puntos, b); }
  g.pila = pila.slice(); g.unangPila = pila.slice();
  g.petsa = mgaPetsa(g.sked, g.simula, pila.length);
  g.bayad = pila.map(() => ({})); g.yugto = "takbo";
  tala(g, `Napagpasyahan ang pila sa ${WAY[g.paraan].toLowerCase()}. Si ${ngalan(pila[0])} ang unang sasalo.`);
}

export function bagongGrupo(f) {
  const g = gawaGrupo({ ...f, host: S.ako });
  g.pumayag[S.ako] = araw();
  tala(g, `Ginawa ni ${ngalan(S.ako)} ang paluwagan.`);
  S.grupo.unshift(g);
  return g;
}
export function pumayag(g, id) { if (!g.pumayag[id]) { g.pumayag[id] = araw(); tala(g, `Sumali at pumayag sa kasunduan si ${ngalan(id)}.`); } }
export const lahatPayag = (g) => g.kasali.every((i) => g.pumayag[i]);

export function sabihin(g, id, paano, resibo = false) { // "Nagpadala na ako"
  if (bayad(g, id).s === "ok" || id === saan(g)) return;
  g.bayad[g.ikot][id] = { s: "sabi", paano, resibo, p: araw() };
  delete g.paalala[id]; delete g.mahuhuli[id];
  tala(g, `Sabi ni ${ngalan(id)}, naibigay na ang hulog${paano === "cash" ? " nang cash" : ""}.`);
}
export function kumpirmahin(g, id, paano) {
  const b = bayad(g, id);
  if (!kumpirmador(g) || id === S.ako || b.s === "ok" || id === saan(g)) return false; // walang nagkukumpirma ng sarili
  g.bayad[g.ikot][id] = { ...b, s: "ok", paano: paano || b.paano || "qr", p: araw(), kanino: S.ako, hingi: false };
  delete g.paalala[id]; delete g.mahuhuli[id];
  tala(g, `Kinumpirma ni ${ngalan(S.ako)} ang hulog ni ${ngalan(id)}.`);
  return true;
}
export function bawiin(g, id) { // nakikita ng lahat kapag binawi
  if (!kumpirmador(g) || bayad(g, id).s !== "ok") return;
  g.bayad[g.ikot][id] = { ...bayad(g, id), s: "sabi" };
  tala(g, `Binawi ni ${ngalan(S.ako)} ang kumpirmasyon sa hulog ni ${ngalan(id)}.`);
}
export function isara(g) {
  if (!kumpleto(g) || !kumpirmador(g)) return;
  tala(g, `Nasalo ni ${ngalan(saan(g))} ang ${piso(buo(g))}.`);
  g.sara[g.ikot] = araw(); g.paalala = {}; g.mahuhuli = {}; g.palit = null;
  if (g.ikot === g.pila.length - 1) { g.yugto = "tapos"; tala(g, "Tapos na ang paluwagan. Nakasalo ang lahat."); } else g.ikot++;
}
/** Palit ng puwesto: dalawang hindi pa sumasalo, at pareho silang papayag. */
export const puwedePalit = (g, a) => g.pila.slice(g.ikot + 1).includes(a) ? g.pila.slice(g.ikot + 1).filter((i) => i !== a) : [];
export function pumalit(g, oo) {
  const p = g.palit; g.palit = null;
  if (!p || !oo) return;
  const i = g.pila.indexOf(p.a), j = g.pila.indexOf(p.b);
  if (Math.min(i, j) <= g.ikot) return;
  [g.pila[i], g.pila[j]] = [g.pila[j], g.pila[i]];
  tala(g, `Nagpalit ng puwesto sina ${ngalan(p.a)} at ${ngalan(p.b)}. Pumayag silang dalawa.`);
}

/** Ang iisang dapat gawin ng host ngayon. */
export function payo(g) {
  const n = saan(g), t = pagitan(araw(), g.petsa[g.ikot]), iba = magbabayad(g).filter((i) => i !== S.ako && bayad(g, i).s === "sabi").length, s = bilang(g, "sabi"), h = bilang(g, "hindi"), sunod = g.pila[g.ikot + 1];
  if (kumpleto(g)) return { u: `Kumpleto na ang hulog para kay ${ngalan(n)}.`, g: sunod ? `Isara ang salong ito. Susunod si ${ngalan(sunod)} sa ${maikli(g.petsa[g.ikot + 1])}.` : "Isara ang huling salo. Tapos na kayong lahat!", do: "isara", b: "Isara ang salo" };
  if (iba) return { u: `${iba} ang nagsabing nakapagpadala na.`, g: `Itanong kay ${ngalan(n)} kung pumasok na, saka kumpirmahin.`, do: "unangSabi", b: "Tingnan" };
  if (!h) return { u: "Ang hulog mo na lang ang kukumpirmahin.", g: `Si ${ngalan(n)} ang magkukumpirma nito, dahil hindi puwedeng kumpirmahin ng host ang sarili niya.` };
  if (t < 0) return { u: `${h} ang hinihintay pa.`, g: t < -g.palugit ? "Lampas na sa palugit. Kausapin nang sarilinan at pagkasunduan kung kailan." : `May palugit hanggang ${maikli(dagdag(g.petsa[g.ikot], g.palugit))}. Mag-paalala nang mahinahon.`, do: "paalalaLahat", b: "Paalalahanan sila" };
  if (t <= 3) return { u: `Si ${ngalan(n)} ang sasalo ${t === 0 ? "ngayon" : t === 1 ? "bukas" : `sa loob ng ${t} araw`}.`, g: `Itanong kung tama pa ang QR niya, at paalalahanan ang ${h} na magpapadala pa.`, do: "paalalaLahat", b: "Paalalahanan sila" };
  return { u: `Si ${ngalan(n)} ang susunod na sasalo.`, g: `Sa ${maikli(g.petsa[g.ikot])} pa. Wala ka munang gagawin.` };
}

export function simula() {
  ilagay({ v: 1, ako: "luz", talon: 0, tunog: true, gid: null, tanaw: "bahay", tab: "base", porma: null, unlimited: { sino: "host", meron: ["luz"] }, grupo: [], sabi: null });
  const biyernes = (12 - new Date(araw() + "T12:00").getDay()) % 7; // ilang araw bago mag-Biyernes
  const g = gawaGrupo({ id: "opis", pangalan: "Opisina Biyernes", halaga: 500, sked: "lingguhan", simula: dagdag(araw(), biyernes - 14), paraan: "bunutan", kasali: ["luz", "dodong", "fe", "jun", "baby", "ben", "inday", "carlo"], host: "luz", host2: "fe", tala: [] });
  const totoo = S.talon;
  S.grupo.push(g);
  S.talon = biyernes - 20; g.kasali.forEach((i) => pumayag(g, i));
  S.talon = biyernes - 18; selyuhan(g); tapusin(g);
  // Para may mapanood: ang host ay sasalo sa bandang huli, at si Inday ang sasalo ngayon.
  while (g.pila.indexOf("luz") < 4 || g.pila[2] !== "inday") { selyuhan(g); g.pila = bunutin(g).slice(); g.unangPila = g.pila.slice(); }
  g.tala[0].t = `Napagpasyahan ang pila sa bunutan. Si ${ngalan(g.pila[0])} ang unang sasalo.`;
  for (const t of [0, 1]) {
    S.talon = biyernes - 14 + 7 * t;
    magbabayad(g).forEach((i) => { sabihin(g, i, i === "ben" ? "cash" : "qr", i !== "ben"); S.ako = i === "luz" ? saan(g) : "luz"; kumpirmahin(g, i); S.ako = "luz"; });
    isara(g);
  }
  S.talon = totoo;
  const iba = magbabayad(g).filter((i) => i !== "luz");
  iba.slice(0, 3).forEach((i) => { sabihin(g, i, "qr", true); kumpirmahin(g, i); });
  sabihin(g, iba[3], "qr", true);
  return S;
}

/** Subok: may isang kasaling kikilos. */
export function kumilos(g) {
  if (g.yugto === "sali") { const i = g.kasali.find((k) => !g.pumayag[k]); if (i) pumayag(g, i); return i; }
  if (g.yugto !== "takbo") return null;
  const i = magbabayad(g).find((k) => bayad(g, k).s === "hindi" && k !== S.ako);
  if (i) sabihin(g, i, i === "ben" ? "cash" : "qr", i !== "ben");
  return i;
}
