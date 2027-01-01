// Nagdurugtong ng talaan, mga screen at mga pindot.
import * as E from "./estado.js";
import { screen, sheet, subok } from "./tanaw.js";
import { guhit as ikonNg, mukha, TAO } from "./tao.js";
import { suriin } from "./ayos.js";
import { kasunduanPDF, pangalanNgFile, akingKopya } from "./pdf.js";
import { dagdag } from "./petsa.js";

const SUSI = "salo-subok-2", $ = (i) => document.getElementById(i), app = $("app"), patong = $("patong"), sabi = $("sabi"), abot = $("abot");
let bukasNa = null, huli = "", abala = false;

const itabi = () => { try { localStorage.setItem(SUSI, JSON.stringify(E.S)); } catch { /* walang imbakan: gagana pa rin hanggang bukas ang pahina */ } };
const tunog = (n, lakas = 0.7) => {
  if (!E.S.tunog) return;
  const f = { barya: ["barya-1", "barya-3"], papel: ["papel-1", "papel-2"], dami: ["barya-dami"], saya: ["saya"] }[n];
  try { const a = new Audio(`tunog/${f[Math.floor(Math.random() * f.length)]}.mp3`); a.volume = lakas; a.play().catch(() => {}); } catch { /* walang tunog */ }
};
let oras, orasAbot;
const bulong = (t) => { sabi.textContent = t; clearTimeout(oras); oras = setTimeout(() => { sabi.textContent = ""; }, 3200); };
/** Kunwaring notification ng phone. Sa totoong app, web push ito. */
function notipika() {
  abot.innerHTML = ""; clearTimeout(orasAbot);
  for (const g of E.S.grupo) { const p = g.kasali.includes(E.S.ako) && E.paalalaNgayon(g, E.S.ako); if (!p) continue;
    abot.innerHTML = `<button type="button" class="abot" data-do="abot" data-x="${g.id}">${mukha(p.m)}<span><b>${p.t}</b>${p.g}</span></button>`; orasAbot = setTimeout(() => { abot.innerHTML = ""; }, 7000); return; }
}

/** Iguhit ulit. Sa agawan base, tatakbo ang mga lumipat ng puwesto. */
function guhit() {
  const S = E.S, dati = {};
  app.querySelectorAll(".tao-b").forEach((b) => { dati[b.id] = [b.style.left, b.style.top]; });
  const susi = [S.tanaw, S.gid, S.tab, S.ako, S.porma?.h, S.hakbang].join(), bago = susi !== huli, y = scrollY, nasa = document.activeElement?.id, dulo = document.activeElement?.selectionStart;
  app.innerHTML = subok() + screen();
  huli = susi;
  if (bago) { scrollTo(0, 0); app.querySelector("h1")?.focus({ preventScroll: true }); } else {
    scrollTo(0, y);
    const f = nasa && $(nasa);
    if (f) { f.focus({ preventScroll: true }); if (f.tagName === "INPUT" && dulo != null) try { f.setSelectionRange(dulo, dulo); } catch { /* petsa */ } }
  }
  if (!bago) app.querySelectorAll(".tao-b").forEach((b) => {
    const d = dati[b.id], na = [b.style.left, b.style.top];
    if (!d || d.join() === na.join()) return;
    [b.style.left, b.style.top] = d; b.classList.add("is-takbo"); b.classList.toggle("is-balik", parseFloat(d[0]) > parseFloat(na[0]) && b.classList.contains("is-hindi")); b.getBoundingClientRect();
    [b.style.left, b.style.top] = na; setTimeout(() => b.classList.remove("is-takbo", "is-balik"), 980);
  });
  itabi();
}
let galing;
function iangat(html) {
  if (!bukasNa) { const a = document.activeElement?.dataset; galing = a?.do && { d: a.do, x: a.x }; }
  bukasNa = true;
  patong.innerHTML = `<div class="takip" data-do="sara"><div class="sheet" role="dialog" aria-modal="true"><button type="button" class="ikon isara" data-do="sara" aria-label="Isara">${ikonNg("sara")}</button>${html}</div></div>`;
  app.inert = true;
  patong.querySelector("h2")?.focus({ preventScroll: true });
}
function sara() {
  patong.innerHTML = ""; app.inert = false; E.S.sinuri = null;
  if (bukasNa && galing) [...app.querySelectorAll(`[data-do="${galing.d}"]`)].find((b) => b.dataset.x === galing.x)?.focus({ preventScroll: true });
  bukasNa = null;
}
const punta = (o) => { Object.assign(E.S, { mali: null }, o); sara(); guhit(); };
const G = () => E.grupo(), ako = () => E.S.ako, n = (i) => E.ngalan(i);
const tapos = (t, tg) => { sara(); guhit(); if (tg) tunog(tg); if (t) bulong(t); };
const hanapQ = (x) => { const [u, s] = x.split(":"); return G().tanong.find((q) => q.uri === u && q.sino === s); };
const buksan = (x) => punta({ gid: x, tanaw: "grupo", tab: "ngayon", hakbang: 0, tsek: {} });
const sagot = (x, oo) => { const r = E.sumagot(G(), hanapQ(x), oo); tapos(r === true ? "Ayos na! Oo ang barkada." : r === false ? "Hindi natuloy." : "Salamat sa sagot."); };

const GAWA = {
  bahay: () => punta({ tanaw: "bahay", gid: null, porma: null }),
  buksan, buksanMuli: () => buksan(E.S.gid), abot: (x) => { abot.innerHTML = ""; buksan(x); },
  tab: (x) => punta({ tab: x }), sara,
  kontrol: () => iangat(sheet.kontrol()), info: (x) => iangat(sheet.info(x, G())),
  // ---- code at bagong phone
  code: () => punta({ tanaw: "code", gid: null, code: "" }),
  hanapin: () => { const c = (E.S.code || "").toUpperCase().trim(), g = E.S.grupo.find((x) => x.code === c); if (!g || g.yugto === "tapos") { E.S.mali = "Walang ganyang code. Pakitingnan ulit."; return guhit(); } if (g.kasali.includes(ako()) && g.yugto === "sali") return buksan(g.id); punta({ gid: g.id, tanaw: "sinoKa" }); },
  akoIto: (x) => { E.S.ako = x; E.magtanong(G(), "phone", x); buksan(E.S.gid); },
  oo: (x) => sagot(x, true), hindi: (x) => sagot(x, false),
  // ---- paggawa
  likha: () => punta({ tanaw: "likha", gid: null, porma: { h: 0, pangalan: "", halaga: 500, sked: "lingguhan", simula: dagdag(E.araw(), 7), kasali: [ako()], paraan: "bunutan", palugit: 2 } }),
  pili: (x) => { const [k, v] = x.split(":"); E.S.porma[k] = k === "halaga" || k === "palugit" ? +v : v; E.S.mali = null; guhit(); if (k === "halaga") tunog("papel", 0.4); },
  kasali: (x) => { const k = E.S.porma.kasali, i = k.indexOf(x); if (i >= 0) k.splice(i, 1); else if (k.length < E.MAX) k.push(x); E.S.mali = null; guhit(); },
  atras: () => { E.S.porma.h--; punta({}); },
  sulong: () => {
    const f = E.S.porma;
    E.S.mali = [() => !(f.halaga >= 20 && f.halaga <= 100000) && "Mula ₱20 hanggang ₱100,000 lang.", () => !(f.simula >= E.araw()) && "Pumili ng araw na hindi pa tapos.", () => f.kasali.length < E.MIN && `Kulang pa ng ${E.MIN - f.kasali.length}.`, () => false, () => !f.pangalan.trim() && "Bigyan mo ng pangalan!"][f.h]() || null;
    if (E.S.mali) return guhit();
    if (f.h < 4) { f.h++; return guhit(); }
    const { h, ...o } = f, g = E.bagongGrupo({ ...o, pangalan: f.pangalan.trim() });
    E.S.porma = null; buksan(g.id);
  },
  // ---- pagsali
  sunodSali: () => { E.S.hakbang = 1; guhit(); }, atrasSali: () => { E.S.hakbang = 0; guhit(); }, hindiKilala: () => iangat(sheet.hindiKilala(G())),
  tsekPribado: () => { (E.S.tsek ||= {}).pribado = !E.S.tsek.pribado; E.S.mali = null; guhit(); }, tsekResibo: () => { (E.S.tsek ||= {}).resibo = !E.S.tsek.resibo; guhit(); },
  payagPribado: () => { if (!E.S.tsek?.pribado) { E.S.mali = "I-tsek muna ang Privacy Policy."; return guhit(); } E.basaPribado(G(), ako(), E.S.tsek.resibo); punta({ hakbang: 2 }); },
  tanggap: () => { const g = G(); if (g.alis?.kapalit === ako()) { if (E.pumasok(g)) { buksan(g.id); bulong("Kasama ka na!"); tunog("saya", 0.5); } return; } E.tanggapin(g, ako()); punta({ hakbang: 3 }); bulong("Game ka na!"); tunog("barya"); },
  lahatOo: () => { const g = G(); g.kasali.forEach((i) => { if (!g.pribado[i]) E.basaPribado(g, i, i !== "ben"); E.tanggapin(g, i); if (g.susog) E.tanggapin(g, i, g.susog); }); guhit(); },
  kopya: () => magsave(), resiboOo: () => { const g = G(); g.resibo[ako()] = g.resibo[ako()] ? null : { p: E.araw() }; tapos(g.resibo[ako()] ? "Sige, puwede ka nang mag-QR." : "Binawi na. Cash muna ang bayad mo."); },
  baguhin: () => iangat(sheet.baguhin(G())), imungkahi: (x) => tapos(E.imungkahi(G(), +x) && "Hihingin namin ang oo ng lahat."),
  tingnanSusog: () => iangat(sheet.susog(G())), tanggapSusog: () => { E.tanggapin(G(), ako(), G().susog); tapos("Tinanggap mo na."); }, ayawSusog: () => { E.ayaw(G(), ako()); tapos("Dating kasunduan pa rin."); },
  // ---- pila
  ayos: () => { const g = G(); if (!E.handaNa(g)) return; if (!g.patunay) E.selyuhan(g); punta({ tanaw: "ayos", balota: [] }); },
  bunot: () => { const g = G(); if (abala) return; abala = true; app.querySelector(".bunot").classList.add("is-halo"); tunog("papel"); setTimeout(() => { abala = false; if (E.tapusin(g)) { punta({ tanaw: "resulta" }); tunog("dami"); } }, 1650); },
  boto: (x) => { const b = E.S.balota, i = b.indexOf(x); if (i >= 0) b.splice(i, 1); else if (b.length < 3) b.push(x); else bulong("Tatlo lang!"); guhit(); },
  ihulogBoto: () => {
    const g = G(); if (!E.S.balota.length) return bulong("Pumili muna ng kahit isa.");
    const balota = { [ako()]: E.S.balota };
    for (const i of g.kasali) if (i !== ako()) balota[i] = g.kasali.filter((k) => k !== i).map((k) => [Math.random(), k]).sort((a, b) => a[0] - b[0]).slice(0, 3).map((k) => k[1]); // subok: kunwaring boto ng iba
    if (E.tapusin(g, balota)) { punta({ tanaw: "resulta" }); tunog("dami"); }
  },
  patunay: () => iangat(sheet.patunay(G())),
  suriin: () => { const ok = suriin(G().patunay); E.S.sinuri = { ok, t: ok ? "Patas! Pareho ang lumabas." : "Hindi tugma! Huwag munang maghulog." }; iangat(sheet.patunay(G())); },
  ulitPila: () => tapos(E.magtanong(G(), "pila", ako()) && "Tatanungin namin ang lahat."),
  // ---- hulog
  tao: (x) => iangat(sheet.tao(G(), x)), magbayad: () => iangat(sheet.magbayad(G())),
  paraan: (x) => iangat(sheet[x](G())), isama: () => iangat(sheet.resibo(G())),
  nagpadala: () => tapos(E.sabihin(G(), ako(), "qr", true) && `Nasabihan na si ${n(E.saan(G()))}!`, "papel"),
  nagcash: () => tapos(E.sabihin(G(), ako(), "cash") && `Nasabihan na si ${n(E.saan(G()))}!`, "barya"),
  late: () => { E.maglate(G()); tapos("Alam na nila. Habol ka lang!"); },
  kumpirma: (x) => tapos(E.kumpirmahin(G(), x) && `Nasa base na si ${n(x)}!`, "barya"), cashNa: (x) => tapos(E.kumpirmahin(G(), x, true) && `Nasa base na si ${n(x)}!`, "barya"),
  bawi: (x) => { E.bawiin(G(), x); tapos(); }, gulo: (x) => { E.magreklamo(G(), x); tapos(`Sinabihan na si ${n(x)}. Mag-usap muna kayo.`); },
  kalabitin: (x) => { E.kalabitin(G(), [x]); tapos(`Kinalabit na si ${n(x)}!`); }, kalabitLahat: () => { const g = G(), m = E.may(g, "hindi", "gulo"); E.kalabitin(g, m); tapos(`Kinalabit na silang ${m.length}!`); },
  qrKo: () => iangat(sheet.qrKo(G())), lagyanQR: () => iangat(sheet.lagyan()), qrOk: () => { E.lagyanQR(G()); tapos("Nakita na ng barkada ang QR mo."); },
  isara: () => { const g = G(), sino = TAO[E.saan(g)].n, i = g.ikot; if (!E.isara(g)) return; guhit(); iangat(sheet.saya(g, sino, g.ikot > i ? `Susunod na si ${n(E.saan(g))}!` : "Nakasalo na kayong lahat!")); tunog("saya"); },
  // ---- palit, alis, paalala
  palit: () => iangat(sheet.palit(G())), hilingPalit: (x) => { G().palit = { a: ako(), b: x }; tapos(`Tinanong na si ${n(x)}.`); },
  palitOo: () => tapos(E.pumalit(G(), true) ? "Nagpalit na kayo!" : "Hindi na puwede ang palit na ito."), palitHindi: () => { E.pumalit(G(), false); tapos(); },
  alis: () => iangat(sheet.alis(G())), kapalit: (x) => tapos(E.umalis(G(), x) && `Inimbita na si ${n(x)}.`), bawiAlis: () => { G().alis = null; tapos("Kasama ka pa rin!"); },
  paalala: () => iangat(sheet.paalala(G())), history: () => iangat(sheet.history(G())), gusto: (x) => { const w = E.gusto(); w[x] = !w[x]; itabi(); iangat(sheet.paalala(G())); },
  ulit: () => { const g = G(), k = g.kasali; E.S.porma = { h: 0, pangalan: g.pangalan, halaga: g.halaga, sked: g.sked, simula: dagdag(E.araw(), 7), kasali: [...k], paraan: g.paraan, palugit: g.palugit }; punta({ tanaw: "likha", gid: null }); },
  // ---- Unlimited at subok
  alok: () => iangat(sheet.alok()), bili: () => { if (!E.makakagawa()) E.S.unlimited.push(ako()); tapos("Host ka na! Subok lang."); },
  bilang: (x) => { Object.assign(E.S, { ako: x, hakbang: 0, tsek: {}, mali: null, tanaw: E.S.gid ? "grupo" : "bahay" }); sara(); guhit(); notipika(); bulong(`Ikaw na si ${TAO[x].n}.`); },
  kumilos: () => tapos(E.kumilos(G()) || "Ikaw na lang ang hinihintay."),
  bukas: () => { E.S.talon++; E.linis(); sara(); guhit(); notipika(); bulong("Bukas na!"); },
  tunog: () => { E.S.tunog = !E.S.tunog; itabi(); iangat(sheet.kontrol()); }, base: () => { E.S.base = !E.S.base; guhit(); iangat(sheet.kontrol()); },
  umpisa: () => { E.simula(); punta({}); bulong("Umpisa ulit."); },
};

/** I-save ang PDF ng tinanggap na kasunduan. */
let bahayPdf = null;
if (window.claude?.use) window.claude.use("downloads").then((d) => { bahayPdf = d; }).catch(() => {});
function magsave() {
  const g = G(), k = akingKopya(g, ako());
  if (!k) return bulong("Tanggapin mo muna ang kasunduan.");
  const data = new Blob([kasunduanPDF(g, k)], { type: "application/pdf" }), filename = pangalanNgFile(g, k);
  if (bahayPdf) return void bahayPdf.save({ filename, data }).then(() => bulong("Nasa downloads mo na!")).catch(() => bulong("Hindi na-save. Subukan ulit."));
  if (window.claude) return bulong("Hindi puwedeng mag-save rito.");
  const a = document.createElement("a"); a.href = URL.createObjectURL(data); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-do]");
  if (!b || b.disabled || (b.classList.contains("takip") && e.target !== b)) return;
  GAWA[b.dataset.do]?.(b.dataset.x);
});
document.addEventListener("keydown", (e) => {
  if (!bukasNa) return;
  if (e.key === "Escape") return sara();
  if (e.key !== "Tab") return;
  const m = [...patong.querySelectorAll("button:not(:disabled), summary")], u = m[0], d = m.at(-1);
  if (e.shiftKey && document.activeElement === u) { d.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === d) { u.focus(); e.preventDefault(); }
});
app.addEventListener("input", (e) => {
  const k = e.target.dataset.p; if (!k) return;
  if (k === "code") { E.S.code = e.target.value; return; }
  E.S.porma[k] = k === "halaga" ? +e.target.value.replace(/\D/g, "") : e.target.value;
  if (k === "halaga") guhit(); else itabi();
});

function umpisahan(dati) {
  let s = dati;
  if (!s) try { s = JSON.parse(localStorage.getItem(SUSI)); } catch { /* wala pa */ }
  if (s?.v === 2 && Array.isArray(s.grupo)) { E.ilagay(s); E.linis(); } else E.simula();
  guhit();
}
const init = window.claude?.hot;
init?.snapshot?.(() => E.S);
if (init?.ready) init.ready((d) => umpisahan(d?.v ? d : null)); else umpisahan(init?.data?.v ? init.data : null);
