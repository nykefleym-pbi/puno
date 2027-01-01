// Nagdurugtong ng talaan, mga screen at mga pindot.
import * as E from "./estado.js";
import { screen, sheet, subok } from "./tanaw.js";
import { suriin, lihim } from "./ayos.js";
import { ulitin } from "./laro.js";
import { maglaro, iba, hiramin } from "./laro-tanaw.js";
import { dagdag, piso, SKED } from "./petsa.js";

const SUSI = "salo-subok-1", app = document.getElementById("app"), patong = document.getElementById("patong"), sabi = document.getElementById("sabi");
let bukasNa = null, huli = "", abala = false;

const itabi = () => { try { localStorage.setItem(SUSI, JSON.stringify(E.S)); } catch { /* walang imbakan: gagana pa rin hanggang bukas ang pahina */ } };
const tunog = (n, lakas = 0.7) => {
  if (!E.S.tunog) return;
  const f = { barya: ["barya-1", "barya-3"], papel: ["papel-1", "papel-2"], dami: ["barya-dami"], saya: ["saya"] }[n];
  try { const a = new Audio(`tunog/${f[Math.floor(Math.random() * f.length)]}.mp3`); a.volume = Math.min(1, lakas); a.play().catch(() => {}); } catch { /* walang tunog */ }
};
let oras;
const bulong = (t) => { sabi.textContent = t; clearTimeout(oras); oras = setTimeout(() => { sabi.textContent = ""; }, 3200); };

/** Iguhit ulit. Sa agawan base, tatakbo ang mga lumipat ng puwesto. */
function guhit() {
  const S = E.S, dati = {};
  app.querySelectorAll(".tao-b").forEach((b) => { dati[b.id] = [b.style.left, b.style.top]; });
  const susi = [S.tanaw, S.gid, S.tab, S.ako].join(), bago = susi !== huli, y = scrollY, nasa = document.activeElement?.id, dulo = document.activeElement?.selectionStart;
  app.innerHTML = subok() + screen();
  huli = susi;
  if (bago) { scrollTo(0, 0); app.querySelector("h1")?.focus({ preventScroll: true }); } else {
    scrollTo(0, y);
    const f = nasa && document.getElementById(nasa);
    if (f) { f.focus({ preventScroll: true }); if (f.tagName === "INPUT" && dulo != null) try { f.setSelectionRange(dulo, dulo); } catch { /* petsa */ } }
  }
  if (!bago) app.querySelectorAll(".tao-b").forEach((b) => {
    const d = dati[b.id], na = [b.style.left, b.style.top];
    if (!d || d.join() === na.join()) return;
    [b.style.left, b.style.top] = d; b.classList.add("is-takbo"); b.getBoundingClientRect();
    [b.style.left, b.style.top] = na; setTimeout(() => b.classList.remove("is-takbo"), 880);
  });
  itabi();
}
let pinanggalingan;
function iangat(html) {
  if (!bukasNa) pinanggalingan = document.activeElement?.dataset?.do && { d: document.activeElement.dataset.do, x: document.activeElement.dataset.x };
  bukasNa = true;
  patong.innerHTML = `<div class="takip" data-do="sara"><div class="sheet" role="dialog" aria-modal="true"><button type="button" class="isara" data-do="sara" aria-label="Isara"><svg viewBox="0 0 24 24"><path d="M5 5L19 19M19 5L5 19" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/></svg></button>${html}</div></div>`;
  app.inert = true;
  patong.querySelector("h2")?.focus({ preventScroll: true });
}
function sara() {
  patong.innerHTML = ""; app.inert = false; E.S.sinuri = null;
  if (bukasNa && pinanggalingan) [...app.querySelectorAll(`[data-do="${pinanggalingan.d}"]`)].find((b) => b.dataset.x === pinanggalingan.x)?.focus({ preventScroll: true });
  bukasNa = null;
}
const punta = (o) => { Object.assign(E.S, o); sara(); guhit(); };
const kasalukuyan = () => E.grupo();
const resulta = (g) => { punta({ tanaw: "resulta" }); tunog("dami"); return g; };

const GAWA = {
  bahay: () => punta({ tanaw: "bahay", gid: null }),
  buksan: (x) => punta({ gid: x, tanaw: "grupo", tab: "base" }),
  sali: () => punta({ tanaw: "grupo" }),
  pasok: () => punta({ tanaw: "grupo", tab: "base" }),
  tab: (x) => punta({ tab: x }),
  sara, kontrol: () => iangat(sheet.kontrol()),
  // ---- paggawa
  likha: () => punta({ tanaw: "likha", gid: null, mali: null, porma: { pangalan: "", halaga: 500, sked: "lingguhan", simula: dagdag(E.araw(), 7), kasali: [E.S.ako], paraan: "bunutan", palugit: 2, kilala: false } }),
  pili: (x) => { const [k, v] = x.split(":"); E.S.porma[k] = k === "halaga" || k === "palugit" ? +v : v; guhit(); },
  kasali: (x) => { const k = E.S.porma.kasali, i = k.indexOf(x); if (i >= 0) k.splice(i, 1); else if (k.length < E.MAX) k.push(x); guhit(); },
  kilala: () => { E.S.porma.kilala = !E.S.porma.kilala; E.S.mali = null; guhit(); },
  gawin: () => {
    const f = E.S.porma;
    E.S.mali = !f.pangalan.trim() ? "Pangalanan muna ang grupo." : !(f.halaga >= 20 && f.halaga <= 100000) ? "Ang hulog ay mula ₱20 hanggang ₱100,000." : f.kasali.length < E.MIN ? `Kailangan ng hindi bababa sa ${E.MIN} kasali.` : !(f.simula >= E.araw()) ? "Pumili ng petsang hindi pa lumilipas." : !f.kilala ? "Lagyan ng tsek kung kilala mo silang lahat." : null;
    if (E.S.mali) return guhit();
    const { kilala, ...o } = f;
    const g = E.bagongGrupo({ ...o, pangalan: f.pangalan.trim() });
    punta({ gid: g.id, tanaw: "grupo", tab: "base", porma: null });
    bulong("Nagawa na. Hintaying pumayag ang lahat.");
  },
  payagLahat: () => { const g = kasalukuyan(); g.kasali.forEach((i) => E.pumayag(g, i)); guhit(); },
  payagAko: () => { E.pumayag(kasalukuyan(), E.S.ako); guhit(); scrollTo(0, 0); bulong("Kasali ka na!"); },
  ayos: () => { const g = kasalukuyan(); if (!g.patunay || g.patunay.paraan !== g.paraan) E.selyuhan(g); E.S.balota = []; punta({ tanaw: "ayos" }); hiramin(); },
  // ---- pagkakasunod
  bunot: () => { const g = kasalukuyan(); if (abala) return; abala = true; app.querySelector(".bunot").classList.add("is-halo"); tunog("papel"); setTimeout(() => { abala = false; if (g.yugto === "sali") { E.tapusin(g); resulta(g); } }, 1500); },
  boto: (x) => { const b = E.S.balota, i = b.indexOf(x); if (i >= 0) b.splice(i, 1); else if (b.length < 3) b.push(x); else bulong("Hanggang tatlo lang. Alisin muna ang isa."); guhit(); },
  ihulogBoto: () => {
    const g = kasalukuyan(); if (!E.S.balota.length) return;
    const balota = { [E.S.ako]: E.S.balota };
    for (const i of g.kasali) if (i !== E.S.ako) { const iba = g.kasali.filter((k) => k !== i).map((k) => [Math.random(), k]).sort((a, b) => a[0] - b[0]); balota[i] = iba.slice(0, 3).map((k) => k[1]); }
    E.tapusin(g, { balota }); resulta(g);
  },
  ensayo: () => maglaro(document.body, "ensayo-" + lihim(), { ensayo: true, tunog }),
  totoo: async () => {
    const g = kasalukuyan(), binhi = g.patunay.seed + "-laro"; if (abala) return; abala = true;
    const r = await maglaro(document.body, binhi, { ensayo: false, tunog });
    const puntos = { [E.S.ako]: r.puntos, ...(await iba(binhi, g.kasali.filter((i) => i !== E.S.ako), bulong)) };
    abala = false; sabi.textContent = "";
    g.patunay.naglaro = E.S.ako; E.tapusin(g, { puntos, binhi, galaw: r.galaw }); resulta(g);
  },
  bunutanNaLang: () => { const g = kasalukuyan(); g.paraan = "bunutan"; E.selyuhan(g); guhit(); bulong("Bunutan na ang gagamitin ng grupo."); },
  patunay: () => iangat(sheet.patunay(kasalukuyan())),
  suriin: () => {
    const p = kasalukuyan().patunay; let ok = suriin(p), t = ok ? "Tugma. Parehong selyo at parehong bunot ang lumabas dito sa phone mo." : "Hindi tugma! May nagbago sa resulta. Huwag munang maghulog.";
    if (ok && p.galaw) { const n = ulitin(p.binhi, p.galaw).puntos(); ok = n === p.puntos[p.naglaro]; t = ok ? `Tugma. Inulit ang laro mula sa naitalang galaw at ${n} puntos din ang lumabas.` : "Hindi tugma ang puntos sa naitalang galaw."; }
    E.S.sinuri = { ok, t }; iangat(sheet.patunay(kasalukuyan()));
  },
  // ---- base
  tao: (x) => iangat(sheet.tao(kasalukuyan(), x)),
  unangSabi: () => { const g = kasalukuyan(); GAWA.tao(E.magbabayad(g).find((i) => i !== E.S.ako && E.bayad(g, i).s === "sabi")); },
  magbayad: () => iangat(sheet.magbayad(kasalukuyan())),
  nagpadala: () => iangat(sheet.resibo(kasalukuyan())),
  isama: () => { E.sabihin(kasalukuyan(), E.S.ako, "qr", true); sara(); guhit(); tunog("papel"); bulong("Naisabi na. Hinihintay ang kumpirmasyon."); },
  walangResibo: () => { E.sabihin(kasalukuyan(), E.S.ako, "qr"); sara(); guhit(); tunog("papel"); bulong("Naisabi na. Hinihintay ang kumpirmasyon."); },
  nagcash: () => { E.sabihin(kasalukuyan(), E.S.ako, "cash"); sara(); guhit(); tunog("barya"); bulong("Naisabi na. Ang tumanggap ang magkukumpirma."); },
  resiboKo: () => iangat(sheet.resibo(kasalukuyan())),
  mahuhuli: () => { kasalukuyan().mahuhuli[E.S.ako] = 1; sara(); guhit(); bulong("Nasabi na sa grupo na mahuhuli ka lang."); },
  kumpirma: (x) => { const g = kasalukuyan(); if (E.kumpirmahin(g, x)) { sara(); guhit(); tunog("barya"); bulong(`Nasa base na si ${E.ngalan(x)}!`); } },
  cash: (x) => { const g = kasalukuyan(); if (E.kumpirmahin(g, x, "cash")) { sara(); guhit(); tunog("barya"); bulong(`Nasa base na si ${E.ngalan(x)}!`); } },
  bawi: (x) => { E.bawiin(kasalukuyan(), x); sara(); guhit(); },
  hingi: (x) => { const g = kasalukuyan(); g.bayad[g.ikot][x].hingi = true; sara(); guhit(); bulong(`Sinabihan na si ${E.ngalan(x)}, sarilinan.`); },
  paalala: (x) => iangat(sheet.paalala(kasalukuyan(), [x])),
  paalalaLahat: () => { const g = kasalukuyan(), m = E.magbabayad(g).filter((i) => i !== E.S.ako && E.bayad(g, i).s === "hindi"); if (m.length) iangat(sheet.paalala(g, m)); else bulong("Ikaw na lang ang hindi pa naghuhulog."); },
  ipadala: (x) => { const g = kasalukuyan(); x.split(",").forEach((i) => { g.paalala[i] = 1; }); sara(); guhit(); bulong("Naipadala na, sarilinan."); },
  qrKo: () => iangat(sheet.qrKo(kasalukuyan())),
  isara: () => { const g = kasalukuyan(), s = E.saan(g), t = `${s === E.S.ako ? "Nasa iyo" : `Nasa kay ${E.ngalan(s)}`} na ang ${piso(E.buo(g))}.`, n = g.ikot; E.isara(g); guhit(); const sunod = g.ikot > n ? ` Susunod si ${E.ngalan(E.saan(g))}.` : " Tapos na ang buong paluwagan!"; iangat(sheet.saya(g, t + sunod)); tunog("saya"); },
  palit: () => iangat(sheet.palit(kasalukuyan())),
  hilingPalit: (x) => { const g = kasalukuyan(); g.palit = { a: E.S.ako, b: x }; sara(); guhit(); bulong(`Tinanong na si ${E.ngalan(x)}. Lumipat bilang siya para sumagot.`); },
  palitOo: () => { E.pumalit(kasalukuyan(), true); guhit(); bulong("Nagpalit na kayo ng puwesto."); },
  palitHindi: () => { E.pumalit(kasalukuyan(), false); guhit(); },
  ulit: () => { const g = kasalukuyan(); E.S.porma = { pangalan: g.pangalan, halaga: g.halaga, sked: g.sked, simula: dagdag(E.araw(), 7), kasali: [E.S.ako, ...g.kasali.filter((i) => i !== E.S.ako)], paraan: g.paraan, palugit: g.palugit, kilala: false }; if (E.makakagawa()) punta({ tanaw: "likha", gid: null, mali: null }); else GAWA.alok(); },
  // ---- Unlimited at subok
  alok: () => iangat(sheet.alok()),
  bili: () => { if (!E.S.unlimited.meron.includes(E.S.ako)) E.S.unlimited.meron.push(E.S.ako); sara(); guhit(); bulong("Bukas na ang Punô Unlimited, subok lang."); },
  bilang: (x) => { E.S.ako = x; E.S.tanaw = E.S.gid ? "grupo" : "bahay"; sara(); guhit(); bulong(`Nakatingin ka bilang ${E.ngalan(x)}.`); },
  kumilos: () => { const i = E.kumilos(kasalukuyan()); sara(); guhit(); bulong(i ? `Kumilos si ${E.ngalan(i)}.` : "Wala nang ibang kikilos ngayon."); },
  bukas: () => { E.S.talon++; guhit(); iangat(sheet.kontrol()); },
  sino: (x) => { E.S.unlimited.sino = x; guhit(); iangat(sheet.kontrol()); },
  tunog: () => { E.S.tunog = !E.S.tunog; guhit(); iangat(sheet.kontrol()); },
  umpisa: () => { E.simula(); punta({ gid: "opis", tanaw: "grupo" }); bulong("Balik sa simula."); },
};

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-do]");
  if (!b || b.disabled || (b.classList.contains("takip") && e.target !== b)) return;
  GAWA[b.dataset.do]?.(b.dataset.x);
});
document.addEventListener("keydown", (e) => {
  if (!bukasNa) return;
  if (e.key === "Escape") return sara();
  if (e.key !== "Tab") return;
  const m = [...patong.querySelectorAll("button:not(:disabled)")], u = m[0], d = m.at(-1);
  if (e.shiftKey && document.activeElement === u) { d.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === d) { u.focus(); e.preventDefault(); }
});
document.addEventListener("submit", (e) => e.preventDefault());
app.addEventListener("input", (e) => {
  const k = e.target.dataset.p; if (!k) return;
  E.S.porma[k] = k === "halaga" ? +e.target.value.replace(/\D/g, "") : e.target.value;
  if (k === "pangalan") itabi(); else if (k === "halaga" || SKED[E.S.porma.sked]) guhit();
});

function umpisahan(dati) {
  let s = dati;
  if (!s) try { s = JSON.parse(localStorage.getItem(SUSI)); } catch { /* wala pa */ }
  if (s?.v === 1 && Array.isArray(s.grupo)) E.ilagay(s); else { E.simula(); E.S.gid = "opis"; E.S.tanaw = "bahay"; }
  guhit();
}
const init = window.claude?.hot;
init?.snapshot?.(() => E.S);
if (init?.ready) init.ready((d) => umpisahan(d?.v ? d : null)); else umpisahan(init?.data?.v ? init.data : null);
