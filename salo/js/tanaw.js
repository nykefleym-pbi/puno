// Mga screen, bilang salita. Walang hinahawakang DOM dito. Larawan muna, kaunting salita, at nasa "i" ang iba pa.
import { S, grupo, araw, ngalan, saan, buo, bayad, magbabayad, may as sinoAng, kumpleto, qrNi, ilan, late, bukas, makakagawa, bisa, tinanggap, lahatTanggap, handaNa, puwedeQR, puwedeKumpirma, puwedePalit, puwedeUmalis, puwedeKapalit, naihulog, puwedeUlitPila, akingTanong, kailangan, GUSTO, gusto, basahin } from "./estado.js";
import { TAO, tao, kilos, mukha, bayong, logo, larawan, banderitas, guhit } from "./tao.js";
import { PARAAN, HAKBANG, qr, resibo, larawanNg } from "./hulugan.js";
import { NOTICE, PATAKARAN, buoPa } from "./kasunduan.js";
import { akingKopya } from "./pdf.js";
import { piso, maikli, may, SKED, mgaPetsa, araw as arawNg } from "./petsa.js";

export const ligtas = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const btn = (d, t, k = "", x = "") => `<button type="button" class="btn ${k}" data-do="${d}"${x === "" ? "" : ` data-x="${x}"`}>${t}</button>`;
const pera = (d, t, x) => btn(d, `<img src="pics/piso.webp" alt="">${t}`, "btn--buo btn--pera", x);
const ikot = (d, g, l, x = "") => `<button type="button" class="ikon" data-do="${d}"${x ? ` data-x="${x}"` : ""} aria-label="${l}">${guhit(g)}</button>`;
const info = (x) => `<button type="button" class="ikon ikon--i" data-do="info" data-x="${x}" aria-label="Alamin pa">i</button>`;
const itaas = (t, d = "bahay", dulo = "") => `<header class="itaas">${ikot(d, "balik", "Bumalik")}<h1 tabindex="-1">${t}</h1>${dulo}</header>`;
const ikaw = (id, g) => (id === S.ako ? "Ikaw" : ngalan(id, g));
const mga = (ids, k = "") => `<span class="mga-mukha ${k}">${ids.map(mukha).join("")}</span>`;
/** "3 tulog na lang" */
export const tulog = (n) => (n > 1 ? `${n} tulog na lang` : n === 1 ? "Bukas na" : n === 0 ? "Ngayon na!" : n === -1 ? "Kahapon pa" : `${-n} araw nang late`);

export const subok = () => `<div class="subok"><span><b>Subok lang.</b> Hindi totoong tao at pera.</span>${btn("kontrol", `${TAO[S.ako].n} ▾`, "btn--pill")}</div>`;

// ---------- bahay
const bungad = (t) => `<section class="bungad">${banderitas()}${logo()}${larawan("barkada", "barkada")}</section>${t ? `<p class="sigaw">${t}</p>` : ""}`;
export function bahay() {
  const sakin = S.grupo.filter((g) => g.kasali.includes(S.ako)), paanyaya = S.grupo.filter((g) => g.alis?.kapalit === S.ako);
  return `<main>${bungad()}<section class="loob"><h1 class="h2 may-i" tabindex="-1">${sakin.length ? "Mga barkada mo" : "Tara, paluwagan!"}${info("salo")}</h1>
${paanyaya.map((g) => `<button type="button" class="kard kard--imbita" data-do="buksan" data-x="${g.id}">${mukha(g.alis.sino)}<span><b class="pangalan">${ligtas(g.pangalan)}</b>Ikaw raw ang kapalit ni ${ngalan(g.alis.sino, g)}</span></button>`).join("")}
${sakin.map(kard).join("")}
${makakagawa() ? btn("likha", `${guhit("dagdag")}Bagong paluwagan`, "btn--buo btn--ikon") : ""}
<div class="dalawa dalawa--isa">${btn("code", "May code ako", "btn--dalawa")}${makakagawa() ? "" : btn("alok", "Maging host", "btn--dalawa")}</div></section></main>`;
}
function kard(g) {
  const n = g.kasali.length; let t, l;
  if (g.yugto === "sali") [t, l] = [`${g.kasali.filter((i) => tinanggap(g, i)).length} sa ${n} ang game na`, larawan("kasulatan", "kard__lar")];
  else if (g.yugto === "tapos") [t, l] = ["Tapos na! Nakasalo lahat.", bayong(1, "kard__lar")];
  else [t, l] = [`<b>${saan(g) === S.ako ? "Ikaw ang sasalo" : ngalan(saan(g), g)}</b> · ${tulog(ilan(g))}`, bayong(sinoAng(g, "ok").length / (n - 1), "kard__lar")];
  return `<button type="button" class="kard" data-do="buksan" data-x="${g.id}">${l}<span><b class="pangalan">${ligtas(g.pangalan)}</b><b class="kard__pera">${piso(buo(g))}</b><span>${t}</span></span></button>`;
}
export const pinto = () => `<main>${bungad()}<section class="loob gitna"><h1 class="h2" tabindex="-1">Ikaw ang mag-host!</h1><p>Libre kapag inimbita ka.</p>${btn("code", "May code ako", "btn--buo")}${btn("alok", "Maging host", "btn--buo btn--dalawa")}</section></main>`;
export const code = () => `<main class="pahina">${itaas("May code ako")}<section class="loob gitna">${larawan("telepono", "malaking-lar")}<label class="lbl" for="code">Code ng grupo</label><input id="code" class="code" data-p="code" autocapitalize="characters" autocomplete="off" maxlength="9" placeholder="SALO-7K2M" value="${ligtas(S.code || "")}"><p class="mali" role="alert">${S.mali || ""}</p>${btn("hanapin", "Hanapin", "btn--buo")}<p class="maliit">Subok: SALO-7K2M</p></section></main>`;
/** Bagong phone: sino ka sa grupo? */
export const sinoKa = (g) => `<main class="pahina">${itaas(ligtas(g.pangalan), "code")}<section class="loob gitna"><h2 class="h2">Bagong phone? Sino ka rito?</h2><div class="mga-tao">${g.kasali.map((i) => `<button type="button" class="tao-pili" data-do="akoIto" data-x="${i}">${mukha(i)}<span>${ngalan(i, g)}</span></button>`).join("")}</div><p class="maliit">Tatanungin namin ang barkada kung ikaw nga.</p></section></main>`;

// ---------- paggawa, isang tanong bawat screen
const HK = ["halaga", "kailan", "sino", "pila", "pangalan"];
const TN = { halaga: "Magkano bawat isa?", kailan: "Kailan ang hulog?", sino: "Sino ang kasama?", pila: "Sino ang mauuna?", pangalan: "Anong tawag sa inyo?" };
export const KALENDARYO = (n, t) => `<span class="kal"><i>${t}</i><b>${n}</b></span>`;
export function likha() {
  const f = S.porma, h = HK[f.h], n = f.kasali.length, d = mgaPetsa(f.sked, f.simula, n);
  const laman = {
    halaga: () => `<p class="halaga">${piso(f.halaga || 0)}</p><div class="mga-papel">${[100, 200, 500, 1000, 2000].map((x) => `<button type="button" class="papel" data-do="pili" data-x="halaga:${x}" aria-pressed="${f.halaga === x}"><i class="p${x}"></i><b>${piso(x)}</b></button>`).join("")}<label class="papel papel--iba"><b>Iba</b><input id="iba" data-p="halaga" inputmode="numeric" maxlength="6" aria-label="Ibang halaga" value="${f.halaga || ""}"></label></div>`,
    kailan: () => `<div class="tatlo">${[["lingguhan", KALENDARYO(7, "araw"), "Linggo-linggo"], ["kinsenas", KALENDARYO(15, "araw"), "Kinsenas"], ["buwanan", KALENDARYO(30, "araw"), "Buwan-buwan"]].map(([k, l, t]) => `<button type="button" class="tile" data-do="pili" data-x="sked:${k}" aria-pressed="${f.sked === k}">${l}<b>${t}</b></button>`).join("")}</div><label class="lbl" for="simula">Unang hulog</label><input id="simula" type="date" data-p="simula" min="${araw()}" value="${f.simula}">`,
    sino: () => `<p class="bilang-tao"><b>${n}</b> kasama · ${piso(f.halaga * n)} bawat salo</p><div class="mga-tao">${Object.keys(TAO).map((i) => `<button type="button" class="tao-pili" data-do="kasali" data-x="${i}" aria-pressed="${f.kasali.includes(i)}"${i === S.ako ? " disabled" : ""}>${mukha(i)}<span>${i === S.ako ? "Ikaw" : TAO[i].n}</span></button>`).join("")}</div><p class="paalala-kilala">${larawan("kandado")}<b>Kakilala lang, ha?</b></p>`,
    pila: () => `<div class="dalawa">${[["bunutan", bayong(1, "lar"), "Bunutan"], ["boto", larawan("boto", "lar"), "Botohan"]].map(([k, l, t]) => `<button type="button" class="tile tile--laki" data-do="pili" data-x="paraan:${k}" aria-pressed="${f.paraan === k}">${l}<b>${t}</b></button>`).join("")}</div><p class="lbl">Palugit kapag na-late</p><div class="pilian">${[0, 1, 2, 3].map((x) => `<button type="button" class="pili" data-do="pili" data-x="palugit:${x}" aria-pressed="${f.palugit === x}">${x ? `${x} araw` : "Wala"}</button>`).join("")}</div>`,
    pangalan: () => `<input id="pangalan" aria-label="Pangalan ng grupo" data-p="pangalan" maxlength="24" autocomplete="off" value="${ligtas(f.pangalan)}" placeholder="Barkada Biyernes"><div class="buod">${mga(f.kasali)}<p class="halaga">${piso(f.halaga * n)}</p><p>${n} kasama · ${piso(f.halaga)} ${SKED[f.sked].ngalan.toLowerCase()}<br>${maikli(d[0])} hanggang ${may(d.at(-1))}</p></div>`,
  }[h]();
  return `<main class="pahina likha">${itaas(TN[h], f.h ? "atras" : "bahay", h === "pila" ? info("pila") : "")}<div class="hakbang" aria-label="Hakbang ${f.h + 1} sa ${HK.length}">${HK.map((_, i) => `<i class="${i <= f.h ? "is-ok" : ""}"></i>`).join("")}</div><section class="loob">${laman}<p class="mali" role="alert">${S.mali || ""}</p></section><div class="ilalim">${btn("sulong", h === "pangalan" ? "Gawin na!" : "Sunod", "btn--buo")}</div></main>`;
}

// ---------- pagsali: imbitasyon, privacy, kasunduan, hintayan
const buodKasunduan = (g) => `<ul class="buod-k"><li>${larawan("sobre")}<b>${piso(g.halaga)}</b><span>${SKED[g.sked].ngalan}</span></li><li>${bayong(1, "")}<b>${piso(g.halaga * g.kasali.length)}</b><span>isang beses kang sasalo</span></li><li>${KALENDARYO(g.palugit, "araw")}<b>Palugit</b><span>kapag na-late</span></li><li>${larawan(g.paraan === "boto" ? "boto" : "bayong-3")}<b>${g.paraan === "boto" ? "Botohan" : "Bunutan"}</b><span>sa pila</span></li></ul>`;
const buongK = (k) => `<div class="kasulatan"><p class="maliit">Bersyon ${k.b} · ${may(k.p)}</p><ol>${k.teksto.split("\n").slice(2).map((l) => { const [, a, t] = l.match(/^\d+\. ([^.]+)\. (.*)$/); return `<li><b>${ligtas(a)}</b>${ligtas(t)}</li>`; }).join("")}</ol><p class="hash">${k.hash}</p></div>`;
const tsek = (d, t, on, g = "") => `<button type="button" class="tsek" data-do="${d}" role="checkbox" aria-checked="${!!on}"><i></i><span><b>${t}</b>${g}</span></button>`;
export function sali(g) {
  const kapalit = g.alis?.kapalit === S.ako, h = g.pribado[S.ako] ? 2 : g.host === S.ako ? Math.max(1, S.hakbang || 0) : S.hakbang || 0;
  if (h === 0) return `<main class="pahina">${itaas(ligtas(g.pangalan))}<section class="loob gitna"><h2 class="h2">Inimbita ka ni ${ngalan(kapalit ? g.alis.sino : g.host, g)}!</h2><div class="hanay-tao">${g.kasali.slice(0, 5).map(tao).join("")}</div><p class="halaga">${piso(g.halaga)}</p><p>${SKED[g.sked].ngalan.toLowerCase()} · ${g.kasali.length} kayo</p>${kapalit ? `<p class="abiso">Huli ka sa pila. Bayaran mo muna si ${ngalan(g.alis.sino, g)} ng <b>${piso(g.alis.halaga)}</b> na naihulog na niya.</p>` : ""}<h3 class="h3">Kilala mo ba silang lahat?</h3><div class="mga-tao mga-tao--liit">${g.kasali.map((i) => `<span class="tao-pili">${mukha(i)}<span>${ikaw(i, g)}</span></span>`).join("")}</div>${btn("sunodSali", "Oo, kilala ko sila", "btn--buo")}${btn("hindiKilala", "Hindi lahat", "btn--link")}</section></main>`;
  if (h === 1) return `<main class="pahina">${itaas("Privacy mo muna", g.host === S.ako ? "bahay" : "atrasSali", info("patakaran"))}<section class="loob"><ul class="notice">${NOTICE.map(([l, a, b]) => `<li>${larawan(l)}<span><b>${a}</b>${b}</span></li>`).join("")}</ul><p class="maliit gitna">Barkada mo lang ang makakakita.</p>${tsek("tsekPribado", "Nabasa ko ang Privacy Policy", S.tsek?.pribado)}${tsek("tsekResibo", "Puwede akong mag-upload ng resibo", S.tsek?.resibo, "Ikaw ang bahala. Kung hindi, cash ang bayad mo.")}<p class="mali" role="alert">${S.mali || ""}</p>${btn("payagPribado", "Sunod", "btn--buo")}</section></main>`;
  if (!tinanggap(g, S.ako)) return `<main class="pahina">${itaas("Ang kasunduan", "bahay", info("kasunduan"))}<section class="loob">${buodKasunduan(g)}<h2 class="h3">Ang buong kasunduan</h2>${buongK(bisa(g))}<p class="selyo-draft">Burador pa. Babasahin muna ng abogado bago gamitin sa totoo.</p></section><div class="ilalim">${btn("tanggap", "Tinatanggap ko ang Kasunduan", "btn--buo")}</div></main>`;
  const ok = g.kasali.filter((i) => tinanggap(g, i));
  return `<main class="pahina">${itaas(ligtas(g.pangalan))}<section class="loob gitna"><p class="halaga">${ok.length} / ${g.kasali.length}</p><h2 class="h2">${lahatTanggap(g) ? "Game na lahat!" : "Hintayin natin sila"}</h2>${tanongKard(g)}<div class="mga-tao">${g.kasali.map((i) => `<span class="tao-pili ${tinanggap(g, i) ? "is-ok" : "is-hindi"}">${mukha(i)}<span>${ikaw(i, g)}</span></span>`).join("")}</div>
${handaNa(g) ? (g.host === S.ako ? btn("ayos", g.paraan === "boto" ? "Simulan ang botohan" : "Simulan ang bunutan", "btn--buo") : `<p>Si ${ngalan(g.host, g)} ang magsisimula ng ${g.paraan === "boto" ? "botohan" : "bunutan"}.</p>`) : btn("lahatOo", "Subok: game na silang lahat", "btn--buo btn--dalawa")}
<div class="dalawa">${btn("kopya", "I-save ang PDF", "btn--dalawa")}${btn("info", "Basahin ulit", "btn--dalawa", "kasunduan")}</div>${g.host === S.ako && lahatTanggap(g) && !g.susog ? btn("baguhin", "May babaguhin ako", "btn--link") : ""}</section></main>`;
}

// ---------- pila
export function ayos(g) {
  const boto = g.paraan === "boto";
  return `<main class="pahina hugis">${itaas(boto ? "Sino ang mauuna?" : "Bunutan na!", "buksanMuli", info("bunutan"))}<section class="ayos">${boto
    ? `<p class="gitna">Pumili ng tatlo, sunod-sunod.</p><div class="boto">${g.kasali.filter((i) => i !== S.ako).map((i) => { const k = S.balota.indexOf(i); return `<button type="button" class="tao-pili" data-do="boto" data-x="${i}" aria-pressed="${k >= 0}">${mukha(i)}<span>${ngalan(i, g)}</span>${k >= 0 ? `<i class="ika">${k + 1}</i>` : ""}</button>`; }).join("")}</div>${btn("ihulogBoto", "Ihulog ang boto", "btn--buo btn--krema")}`
    : `<div class="bunot">${g.kasali.slice(0, 8).map((i, k) => `<i class="lipad" style="--k:${k};left:${[12, 88, 31, 69, 50, 14, 86, 50][k]}%;top:${[64, 62, 14, 16, 84, 160, 158, 2][k]}px">${mukha(i)}</i>`).join("")}${bayong(1, "bayong")}</div>${btn("bunot", "Alugin ang bayong!", "btn--buo btn--krema")}`}</section></main>`;
}
export const resulta = (g) => `<main class="pahina hugis">${itaas("Ito ang pila!", "buksanMuli", ikot("patunay", "tsek", "Suriin kung patas"))}<section class="ayos"><ol class="resulta">${g.pila.map((i, k) => `<li style="--k:${k}"><i class="ika">${k + 1}</i>${mukha(i)}<b>${ikaw(i, g)}</b><small>${maikli(g.petsa[k])}</small></li>`).join("")}</ol>${btn("buksanMuli", "Tara na!", "btn--buo btn--krema")}${btn("patunay", "Patas ba? Tingnan", "btn--link")}</section></main>`;

// ---------- mga tanong na kailangang sagutin
function tanongKard(g) {
  const q = akingTanong(g), nasa = g.tanong.find((x) => x.sino === S.ako), k = g.susog;
  const kahon = (l, t, s, b) => `<section class="tanong">${l}<div><b class="malaki">${t}</b>${s ? `<p>${s}</p>` : ""}</div>${b ? `<div class="dalawa">${b}</div>` : ""}</section>`;
  const bilang = (x) => `${x.oo.length} sa ${kailangan(g, x)} na oo`;
  if (q) return q.uri === "phone" ? kahon(mukha(q.sino), `Nagpalit ng phone si ${ngalan(q.sino, g)}?`, `Tawagan mo muna. ${bilang(q)}.`, btn("oo", "Siya nga", "", "phone:" + q.sino) + btn("hindi", "Hindi siya", "btn--dalawa", "phone:" + q.sino)) : kahon(mukha(q.sino), "Ulitin ang pila?", `Hiling ni ${ngalan(q.sino, g)}. Kailangan ang oo ng lahat.`, btn("oo", "Sige", "", "pila:" + q.sino) + btn("hindi", "Huwag na", "btn--dalawa", "pila:" + q.sino));
  if (k && !tinanggap(g, S.ako, k)) return kahon(larawan("kasulatan"), "May bago sa kasunduan", `Palugit: ${g.palugit} araw, magiging <b>${k.palugit}</b>.`, btn("tingnanSusog", "Basahin", "") + btn("ayawSusog", "Ayoko", "btn--dalawa"));
  if (g.palit?.b === S.ako) return kahon(larawan("palit"), `Palit kayo ni ${ngalan(g.palit.a, g)}?`, `Ikaw sa ${maikli(g.petsa[g.pila.indexOf(g.palit.a)])}, siya sa ${maikli(g.petsa[g.pila.indexOf(S.ako)])}.`, btn("palitOo", "Sige!", "") + btn("palitHindi", "Huwag na", "btn--dalawa"));
  if (k) return kahon(larawan("kasulatan"), "Hinihintay ang oo ng lahat", `${g.kasali.filter((i) => tinanggap(g, i, k)).length} sa ${g.kasali.length} ang tumanggap sa bagong kasunduan.`);
  if (nasa) return kahon(mukha(S.ako), nasa.uri === "phone" ? "Kinukumpirma ka ng barkada" : "Hinihintay ang sagot nila", bilang(nasa) + ".");
  if (g.alis?.sino === S.ako) return kahon(mukha(g.alis.kapalit), `Hinihintay si ${ngalan(g.alis.kapalit, g)}`, "Kapalit mo siya kapag tinanggap niya ang kasunduan.", btn("bawiAlis", "Hindi na ako aalis", "btn--dalawa"));
  if (g.palit?.a === S.ako) return kahon(larawan("palit"), `Hinihintay si ${ngalan(g.palit.b, g)}`, "");
  return "";
}

// ---------- Ngayon
function gagawin(g) { // iisa lang ang dapat gawin, kaya iisa ang malaking pindutan
  const n = saan(g), t = ilan(g), b = bayad(g, S.ako), sabi = sinoAng(g, "sabi"), wala = sinoAng(g, "hindi", "gulo");
  if (n === S.ako) {
    if (kumpleto(g)) return { a: "Kumpleto na!", h: piso(buo(g)), b: pera("isara", "Salo na!"), l: bayong(1, "ngayon__lar") };
    const q = qrNi(g) ? btn("qrKo", "QR mo", "btn--dalawa") : "";
    if (sabi.length) return { a: `Nakuha mo na ba?`, h: piso(buo(g)), s: `May bayad si ${ngalan(sabi[0], g)}${sabi.length > 1 ? ` +${sabi.length - 1}` : ""}`, b: `<div class="dalawa">${btn("tao", "Tingnan", "", sabi[0])}${qrNi(g) ? q : btn("lagyanQR", "Ilagay ang QR")}</div>`, l: tao(S.ako) };
    return { a: "Ikaw na ang sasalo!", h: piso(buo(g)), s: tulog(t), b: qrNi(g) ? `<div class="dalawa">${btn("kalabitLahat", "Kalabitin sila")}${q}</div>` : btn("lagyanQR", "Ilagay ang QR ko", "btn--buo") + `<p class="maliit gitna">Puwede ring cash lang.</p>`, l: tao(S.ako) };
  }
  const sino = ngalan(n, g);
  if (b.s === "ok") return { a: "Bayad ka na!", h: "Chill muna", s: kumpleto(g) ? `Kumpleto na ang kay ${sino}` : `${wala.length + sabi.length} na lang ang hinihintay`, b: "", l: tao(S.ako), ok: 1 };
  if (b.s === "sabi") return { a: `Titingnan pa ni ${sino}`, h: piso(g.halaga), s: b.paano === "qr" ? "May resibo ka na" : "Cash", b: btn("kalabitin", `Kalabitin si ${sino}`, "btn--buo btn--dalawa", n), l: mukha(n) };
  if (b.s === "gulo") return { a: `Hindi pa raw nakuha ni ${sino}`, h: piso(g.halaga), s: "Pag-usapan n'yo muna", b: btn("magbayad", "Ayusin", "btn--buo"), l: mukha(n), late: 1 };
  return { a: t < 0 ? "Habol pa!" : `Para kay ${sino}`, h: piso(g.halaga), s: tulog(t), b: pera("magbayad", `Ihulog ang ${piso(g.halaga)}`) + (g.late[S.ako] ? `<p class="maliit gitna">Alam na nilang mala-late ka.</p>` : t <= 1 ? btn("late", "Mala-late ako", "btn--link") : ""), l: mukha(n), late: t < 0 };
}
const mukhaHanay = (g) => `<div class="simple">${bayong(sinoAng(g, "ok").length / (g.kasali.length - 1), "simple__bag")}<ul>${magbabayad(g).map((i) => `<li class="is-${bayad(g, i).s}"><button type="button" data-do="tao" data-x="${i}">${mukha(i)}<span>${ikaw(i, g)}</span></button></li>`).join("")}</ul></div>`;
/** Agawan base: dalawang poste at malawak na gitna. Bayad na: nasa base ng sasalo. Nagsabing bayad na: tumatakbo. Ang iba: nakahanda sa kabila. */
export function korte(g) {
  const mg = magbabayad(g), ok = mg.filter((i) => bayad(g, i).s === "ok"), takbo = mg.filter((i) => ["sabi", "gulo"].includes(bayad(g, i).s)), iba = mg.filter((i) => bayad(g, i).s === "hindi"), n = saan(g);
  const malaki = mg.length <= 7, H = malaki ? 110 : 102, Y = malaki ? 84 : 100;
  const TAAS = malaki ? [[39, 14], [84, 60, 36, 12]] : [[37, 14], [87, 63, 39, 15], [76, 52, 28]], BABA = malaki ? [[28, 54, 80], [41, 67, 90]] : [[26, 48, 70, 91], [14, 37, 60, 82]], GITNA = [[52, 27, 77], [40, 15, 65, 90]];
  const lagay = (ids, hanay, y0) => { const o = []; let r = 0, k = 0; while (k < ids.length) { const h = hanay[r % hanay.length]; for (const x of h) { if (k >= ids.length) break; o.push([ids[k++], x, y0 + r * H]); } r++; } return [o, r]; };
  const [a, ra] = lagay(ok, TAAS, Y), yg = Y + Math.max(1, ra) * H + (malaki ? 0 : 18), [c, rc] = lagay(takbo, GITNA, yg), yb = yg + (rc ? rc * H - 12 : 46), [d, rd] = lagay(iba, BABA, yb), h = yb + (rd || (rc ? 1 : 0.5)) * H + 10;
  const s = (i) => bayad(g, i).s, isa = (k) => ([i, x, y]) => `<button type="button" class="tao-b is-${s(i)}" id="b-${i}" data-do="tao" data-x="${i}" style="left:${x}%;top:${y}px" aria-label="${ikaw(i, g)}, ${ESTADO[s(i)]}">${kilos(i, k(i))}<span>${ikaw(i, g)}</span>${g.late[i] && s(i) === "hindi" ? "<em>late lang</em>" : s(i) === "sabi" ? "<em>Bayad po!</em>" : s(i) === "gulo" ? "<em>teka</em>" : ""}</button>`;
  return `<section class="korte${malaki ? " korte--laki" : ""}" style="height:${h}px" aria-label="Agawan base: ${ok.length} sa ${mg.length} ang nasa base na">${banderitas()}<svg class="korte__lupa" viewBox="0 0 390 ${h}" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="270" cy="${(yg + 60) / 2}" rx="280" ry="${yg / 2 + 6}" fill="#cdeed8"/><ellipse cx="110" cy="${h - 20}" rx="330" ry="${h - yb + 6}" fill="#f9d8a8"/><path d="M70 ${yb + 20}C150 ${yb - 40} 210 ${yg + 30} 330 ${yg - 50}" fill="none" stroke="#fff6e6" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 16"/></svg>
${larawan("k-poste-a", "poste poste--a")}<img class="poste poste--b" src="pics/k-poste-b.webp" alt="" style="top:${yb - 50}px"><b class="korte__t">${iba.length || takbo.length ? `${ok.length} sa ${mg.length}<small>nasa base na</small>` : "Kumpleto!"}</b>
<button type="button" class="tao-b is-sasalo" id="b-${n}" data-do="tao" data-x="${n}" style="left:66%;top:64px" aria-label="${ikaw(n, g)}, sasalo">${kilos(n, "saya")}<span>${ikaw(n, g)}</span></button>${bayong(ok.length / mg.length, "korte__bag")}${a.map(isa((i) => (ok.indexOf(i) % 3 === 2 ? "saya" : "abot"))).join("")}${c.map(isa(() => "takbo")).join("")}${d.map(isa(() => "handa")).join("")}</section>`;
}
export const ESTADO = { hindi: "hinihintay pa", sabi: "nagbayad, hindi pa kumpirmado", ok: "nasa base na", gulo: "pag-uusapan pa", sasalo: "sasalo" };

const tabs = () => `<nav class="tabs">${[["ngayon", "Ngayon"], ["biyahe", "Biyahe"], ["grupo", "Grupo"]].map(([k, t]) => `<button type="button" data-do="tab" data-x="${k}"${S.tab === k ? ' aria-current="page"' : ""}>${guhit(k)}<span>${t}</span></button>`).join("")}</nav>`;
export function loobGrupo(g) {
  const u = itaas(ligtas(g.pangalan), "bahay", ikot("paalala", "kampana", "Mga paalala"));
  if (g.tanong.some((q) => q.uri === "phone" && q.sino === S.ako)) { const q = g.tanong.find((x) => x.sino === S.ako && x.uri === "phone"); return `<main class="pahina">${u}<section class="loob gitna">${larawan("kandado", "malaking-lar")}<h2 class="h2">Sandali lang, ${ngalan(S.ako, g)}</h2><p>Kinukumpirma ka pa ng barkada.</p><p class="halaga">${q.oo.length} / ${kailangan(g, q)}</p>${mga(g.kasali.filter((i) => i !== S.ako))}<p class="maliit">Tawagan o puntahan mo sila para mabilis.</p></section></main>`; }
  const t = S.tab === "biyahe" ? biyahe(g) : S.tab === "grupo" ? pangGrupo(g) : ngayon(g);
  return `<main class="grupo">${u}${t}</main>${tabs()}`;
}
function ngayon(g) {
  if (g.yugto === "tapos") return `<section class="loob gitna">${banderitas()}${larawan("barkada", "barkada--wakas")}<h2 class="h1">Nakasalo lahat!</h2><p>${piso(buo(g))} × ${g.kasali.length}. Ang galing n'yo!</p>${g.host === S.ako ? btn("ulit", "Isa pang ikot!", "btn--buo") : ""}${btn("kopya", "I-save ang kasunduan", "btn--buo btn--dalawa")}</section>`;
  const a = gagawin(g), k = g.kalabit[S.ako];
  return `<div class="loob loob--dikit">${k ? `<p class="bulong">${mukha(k.mula)}<span>${k.mula === saan(g) || bayad(g, S.ako).s !== "sasalo" ? `<b>${ngalan(k.mula, g)}:</b> Uy, hulog natin ha!` : `<b>${ngalan(k.mula, g)}:</b> Nakuha mo na ba?`}</span></p>` : ""}${tanongKard(g)}</div>
<section class="ngayon ${a.ok ? "is-ok" : a.late ? "is-late" : ""}">${a.l}<div><p>${a.a}</p><p class="halaga">${a.h}</p>${a.s ? `<p class="tulog">${a.s}</p>` : ""}</div>${a.b ? `<div class="ngayon__b">${a.b}</div>` : ""}</section>
${S.base ? korte(g) : mukhaHanay(g)}`;
}
/** Ang buong paluwagan bilang biyahe ng jeep: isang hinto bawat salo. */
export function biyahe(g) {
  const n = g.pila.length, H = 104, X = (i) => (i % 2 ? 262 : 98), Y = (i) => 62 + i * H, dulo = g.yugto === "tapos" ? n : g.ikot;
  let d = `M${X(0)} 0V${Y(0)}`; for (let i = 1; i < n; i++) d += `C${X(i - 1)} ${Y(i) - 30} ${X(i)} ${Y(i - 1) + 30} ${X(i)} ${Y(i)}`;
  d += `V${Y(n - 1) + 60}`;
  const lumpat = puwedePalit(g).length && !g.palit;
  return `<section class="biyahe"><div class="mapa" style="height:${Y(n - 1) + 74}px"><svg viewBox="0 0 360 ${Y(n - 1) + 74}" aria-hidden="true"><path d="${d}" fill="none" stroke="#5b4d4d" stroke-width="42"/><path d="${d}" fill="none" stroke="#fff6e6" stroke-width="3.500" stroke-dasharray="14 13"/></svg><ol>${g.pila.map((i, k) => { const s = k < dulo ? "tapos" : k === dulo ? "dito" : "susunod"; return `<li class="hinto is-${s} ${k % 2 ? "kanan" : ""}" style="top:${Y(k) - 31}px">${k === dulo ? larawan("jeep", "jeep") : ""}${mukha(i)}<span><b>${ikaw(i, g)}</b><small>${maikli(g.petsa[k])}${s === "tapos" ? " ✓" : ""}</small></span></li>`; }).join("")}</ol></div>${lumpat ? `<div class="loob">${btn("palit", "Makipagpalit ng puwesto", "btn--buo btn--dalawa")}</div>` : ""}</section>`;
}
function pangGrupo(g) {
  const tile = (d, l, t, x = "") => `<button type="button" class="tile" data-do="${d}"${x ? ` data-x="${x}"` : ""}>${l}<b>${t}</b></button>`;
  return `<section class="loob"><div class="code-kard"><span>Code ng grupo<b>${g.code}</b></span>${info("code")}</div><h2 class="h3">${g.kasali.length} magkakasama</h2><div class="mga-tao">${g.kasali.map((i) => `<button type="button" class="tao-pili" data-do="tao" data-x="${i}">${mukha(i)}<span>${ikaw(i, g)}</span></button>`).join("")}</div>
<div class="tatlo">${tile("info", larawan("kasulatan", "lar"), "Kasunduan", "kasunduan")}${tile("paalala", larawan("kampana", "lar"), "Paalala")}${tile("history", larawan("sobre", "lar"), "History")}${puwedePalit(g).length ? tile("palit", larawan("palit", "lar"), "Palit") : ""}${tile("info", larawan("kandado", "lar"), "Privacy", "patakaran")}${g.patunay ? tile("patunay", bayong(1, "lar"), "Patas ba?") : ""}</div>
${g.yugto === "takbo" ? `${g.host === S.ako && !g.susog ? btn("baguhin", "Baguhin ang kasunduan", "btn--link") : ""}${puwedeUlitPila(g) ? btn("ulitPila", "May reklamo ako sa pila", "btn--link") : ""}${g.host === S.ako ? "" : btn("alis", "Aalis ako", "btn--link")}` : ""}</section>`;
}

// ---------- kahong umaangat
const pam = (t) => `<h2 class="pangalan" tabindex="-1">${t}</h2>`;
const larGitna = (l) => `<div class="lar-gitna">${l}</div>`;
export const sheet = {
  info: (x, g) => ({
    salo: () => `${pam("Ano ang Salò?")}${larGitna(bayong())}<p><b>Sabay-sabay maghulog, isa-isang sumalo.</b> Pinapaalala ng Salò kung kailan, kanino, at sino ang susunod.</p><p>Hindi dumadaan dito ang pera. Diretso sa kaibigan mong sasalo.</p><p>Sumali lang kung kilala mo silang lahat.</p>`,
    pila: () => `${pam("Paano pipiliin?")}<p><b>Bunutan:</b> swertehan, pantay ang lahat.</p><p><b>Botohan:</b> kayo ang pipili kung sino ang mas nangangailangan. Kapag tabla, bunutan.</p><p>Pagkatapos, naka-lock na ang pila.</p>`,
    bunutan: () => `${pam("Walang dayaan")}${larGitna(larawan("kandado"))}<p>Naka-lock na ang resulta bago pa kayo bumunot. Kahit sino ay puwedeng tingnan pagkatapos kung may gumalaw.</p>`,
    code: () => `${pam("Para saan ang code?")}${larGitna(larawan("telepono"))}<p>Ibigay lang sa kasama sa grupo.</p><p><b>Nawala ang phone mo?</b> Ilagay ang code sa bagong phone. Papasok ka kapag higit sa kalahati ng iba ang nagsabing ikaw nga.</p>`,
    kasunduan: () => { const k = bisa(g), t = tinanggap(g, S.ako); return `${pam("Kasunduan")}${buodKasunduan({ ...g, palugit: k.palugit })}${t ? `<p class="abiso">Tinanggap mo noong <b>${t.p}</b>.</p>` : ""}${akingKopya(g, S.ako) ? btn("kopya", "I-save ang PDF", "btn--buo") : ""}${buongK(k)}<h3 class="h3">Mga tumanggap</h3><ul class="tala">${g.tanggap.filter((x) => x.b === k.b).map((x) => `<li><b>${x.n}</b><small>${x.acct} · v${x.b}<br>${x.p}</small></li>`).join("")}</ul><p class="maliit">${buoPa(k) ? "✓ Walang nabago sa teksto mula nang tanggapin." : "Iba na ang teksto sa tinanggap!"}</p>`; },
    patakaran: () => `${pam("Privacy Policy ng Salò")}${larGitna(larawan("kandado"))}<p class="selyo-draft">Burador pa. Babasahin muna ng abogado.</p>${PATAKARAN.map(([a, t]) => `<h3 class="lbl">${a}</h3><p>${t}</p>`).join("")}${g?.pribado[S.ako] && g.yugto !== "tapos" ? btn("resiboOo", g.resibo[S.ako] ? "Bawiin ang payag ko sa resibo" : "Payag na ako sa resibo", "btn--buo btn--dalawa") : ""}`,
  })[x](),
  magbayad(g) {
    const n = saan(g), q = puwedeQR(g, S.ako);
    return `${pam(`${piso(g.halaga)} kay ${ngalan(n, g)}`)}<div class="dalawa">${["qr", "cash"].map((p) => `<button type="button" class="tile tile--laki" data-do="paraan" data-x="${p}"${p === "qr" && !q ? " disabled" : ""}>${larawanNg(p)}<b>${PARAAN[p].ngalan}</b><small>${p === "qr" && !q ? (qrNi(g) ? "Naka-off ang resibo mo" : "Wala pang QR") : PARAAN[p].sabi}</small></button>`).join("")}</div>${!qrNi(g) ? btn("kalabitin", `Hingin ang QR ni ${ngalan(n, g)}`, "btn--link", n) : ""}`;
  },
  qr: (g) => `${pam(`QR ni ${ngalan(saan(g), g)}`)}${g.qr.bago ? `<p class="abiso"><b>Bago ang QR na ito.</b> Tawagan mo muna siya.</p>` : ""}${qr(saan(g) + g.qr.p)}<ol class="hk">${HAKBANG.map((t, i) => `<li><i class="ika">${i + 1}</i>${t}</li>`).join("")}</ol><p class="maliit gitna">Tingnan kung tama ang pangalan bago magpadala.</p>${btn("isama", "Ilagay ang resibo", "btn--buo")}`,
  resibo: (g) => `${pam("Ito ba ang resibo?")}${resibo(piso(g.halaga), TAO[S.ako].n, ngalan(saan(g), g), may(araw()))}<p class="maliit gitna">Takpan ang balanse mo. Mabubura ito 7 araw matapos makumpirma.</p>${pera("nagpadala", "Bayad po!")}`,
  cash: (g) => `${pam("Naabot mo na?")}${larGitna(larawan("sobre"))}<p class="gitna">${piso(g.halaga)} cash kay ${ngalan(saan(g), g)}</p>${pera("nagcash", "Bayad po!")}`,
  qrKo: (g) => `${pam("QR mo")}${qr(S.ako + g.qr.p)}<p class="maliit gitna">Barkada mo lang ang nakakakita. Mabubura pagkatapos ng salo mo.</p>${btn("lagyanQR", "Palitan", "btn--buo btn--dalawa")}`,
  lagyan: () => `${pam("Ilagay ang QR mo")}${larGitna(larawan("telepono"))}<p class="gitna">Galing sa bank o e-wallet mo. Habang ikaw lang ang sasalo ito makikita.</p>${btn("qrOk", "Gamitin ang halimbawang QR", "btn--buo")}${btn("sara", "Cash na lang muna", "btn--link")}`,
  tao(g, i) {
    const b = g.yugto === "takbo" ? bayad(g, i) : {}, n = saan(g), akoN = n === S.ako && i !== S.ako, k = g.pila.indexOf(i), p = b.s && b.s !== "sasalo";
    const e = { hindi: late(g, i) ? "Habol pa" : "Hindi pa bayad", sabi: `Nagbayad, ${PARAAN[b.paano]?.ngalan}`, gulo: "Pag-uusapan pa", ok: "Bayad na!", sasalo: "Siya ang sasalo" }[b.s] || "";
    let c = "";
    if (p && akoN) {
      if (["sabi", "gulo"].includes(b.s)) c = (b.resibo === "meron" ? resibo(piso(g.halaga), ngalan(i, g), TAO[n].n, may(b.p)) : "") + (puwedeKumpirma(g, i) ? pera("kumpirma", "Oo, nakuha ko", i) : `<p class="abiso">Wala pang resibo, kaya hindi pa makukumpirma.</p>${btn("kalabitin", "Hingin ang resibo", "btn--buo", i)}`) + (b.s === "sabi" ? btn("gulo", "Wala pa sa akin", "btn--link", i) : `<p class="maliit gitna">Pag-usapan n'yo muna. Kumpirmahin kapag nakita mo na.</p>`);
      if (b.s === "hindi") c = btn("kalabitin", "Kalabitin", "btn--buo", i) + btn("cashNa", "Inabot na niya, cash", "btn--link", i);
      if (b.s === "ok") c = btn("bawi", "Nagkamali ako, bawiin", "btn--link", i);
    } else if (p && i === S.ako) c = b.s === "ok" ? "" : b.s === "hindi" ? pera("magbayad", `Ihulog ang ${piso(g.halaga)}`) : "";
    else if (p && b.s === "hindi" && g.host === S.ako) c = btn("kalabitin", "Kalabitin", "btn--buo", i);
    if (p && i === S.ako && b.resibo) c += b.resibo === "meron" ? resibo(piso(g.halaga), TAO[i].n, ngalan(n, g), may(b.p)) : '<p class="maliit gitna">Nabura na ang resibo.</p>';
    return `<div class="sheet__tao">${tao(i)}<div>${pam(ikaw(i, g))}<p class="estado is-${b.s}">${e}</p>${k >= 0 ? `<p class="maliit">Ika-${k + 1} sa pila · ${maikli(g.petsa[k])}</p>` : ""}</div></div>${c}`;
  },
  paalala(g) {
    const w = gusto(), p = g.yugto === "takbo" ? g.petsa.map((d, k) => [d, g.pila[k]]).slice(g.ikot, g.ikot + 3) : [];
    return `${pam("Kami ang bahala sa paalala")}${larGitna(larawan("kampana"))}<ul class="susunod">${p.map(([d, i]) => `<li>${mukha(i)}<b>${i === S.ako ? "Ikaw na!" : ngalan(i, g)}</b><span>${maikli(d)}</span></li>`).join("")}</ul>${Object.entries(GUSTO).map(([k, t]) => `<button type="button" class="switch" role="switch" data-do="gusto" data-x="${k}" aria-checked="${w[k]}"><span>${t}</span><i></i></button>`).join("")}`;
  },
  palit: (g) => `${pam("Kanino ka makikipagpalit?")}<p class="maliit">Ikaw ngayon sa ${maikli(g.petsa[g.pila.indexOf(S.ako)])}.</p><div class="mga-tao">${puwedePalit(g).map((i) => `<button type="button" class="tao-pili" data-do="hilingPalit" data-x="${i}">${mukha(i)}<span>${ngalan(i, g)}<br><b>${maikli(g.petsa[g.pila.indexOf(i)])}</b></span></button>`).join("")}</div>`,
  alis(g) {
    if (g.alis) return `${pam("May aalis na")}<p>Hintayin munang makapasok ang kapalit ni ${ngalan(g.alis.sino, g)}.</p>`;
    if (!puwedeUmalis(g)) { const t = g.pila.slice(g.ikot + 1).length; return `${pam(saan(g) === S.ako ? "Ikaw na ang sasalo" : "Hindi na puwede")}${larGitna(larawan("kandado"))}<p class="gitna">${saan(g) === S.ako ? "Saluhin mo muna." : ""} Kapag nakasalo na, tuloy ang hulog hanggang dulo.</p>${saan(g) === S.ako ? "" : `<p class="gitna"><b>${piso(g.halaga * (t + 1))}</b> pa ang kabuuan ng ikot na ito at ng mga susunod.</p>`}`; }
    return `${pam("Sino ang kapalit mo?")}<div class="mga-tao">${puwedeKapalit(g).map((i) => `<button type="button" class="tao-pili" data-do="kapalit" data-x="${i}">${mukha(i)}<span>${TAO[i].n}</span></button>`).join("")}</div><p>Siya ang magiging huli sa pila. Babayaran ka niya ng <b>${piso(naihulog(g, S.ako))}</b> na naihulog mo na.</p>`;
  },
  baguhin: (g) => `${pam("Ilang araw ang palugit?")}<div class="pilian">${[0, 1, 2, 3].map((x) => `<button type="button" class="pili" data-do="imungkahi" data-x="${x}" aria-pressed="${g.palugit === x}"${g.palugit === x ? " disabled" : ""}>${x ? `${x} araw` : "Wala"}</button>`).join("")}</div><p>Kailangan ulit ang oo ng lahat. Hangga't kulang, dati muna.</p>`,
  susog: (g) => `${pam(`Kasunduan, bersyon ${g.susog.b}`)}<p class="abiso">Nabago: palugit, ${g.palugit} araw, magiging <b>${g.susog.palugit}</b>.</p>${buongK(g.susog)}${btn("tanggapSusog", "Tinatanggap ko ang Kasunduan", "btn--buo")}`,
  history: (g) => `${pam("History")}<ul class="tala">${g.tala.map((t) => `<li><span>${ligtas(basahin(g, t.t))}</span><small>${maikli(t.p)}</small></li>`).join("")}</ul>`,
  patunay(g) { const p = g.patunay, s = S.sinuri; return `${pam("Patas ba ang pila?")}${larGitna(larawan("kandado"))}<p class="gitna">Uulitin ng phone mo ang bunot mula sa naka-lock na resulta.</p>${s ? `<p class="sinuri ${s.ok ? "is-ok" : ""}">${s.t}</p>` : btn("suriin", "Suriin", "btn--buo")}<details><summary>Para sa mausisa</summary><p class="hash">Lock: ${p.selyo}</p><p class="hash">Susi: ${p.seed}</p></details>`; },
  saya: (g, sino, t) => `<div class="saya">${banderitas()}${larawan("saya")}${pam(`Salo na, ${sino}!`)}<p class="halaga">${piso(buo(g))}</p><p>${t}</p>${btn("sara", "Yey!", "btn--buo")}</div>`,
  alok: () => `${pam("Punô Unlimited")}${larGitna(bayong())}<p class="gitna"><b>Ikaw ang mag-host ng Salò.</b><br>Libre ang mga kaibigan mo.</p>${btn("bili", "Subukan", "btn--buo")}<p class="maliit gitna">Subok lang. Walang sisingilin.</p>`,
  hindiKilala: (g) => `${pam("Huwag muna")}${larGitna(larawan("kandado"))}<p class="gitna">Kausapin mo muna si ${ngalan(g.host, g)}. Sa paluwagan, tiwala ang puhunan.</p>`,
  kontrol() {
    const g = grupo();
    return `${pam("Subukan mo")}<p class="maliit">Lumipat ng tao para makita ang screen nila.</p><div class="mga-tao">${Object.keys(TAO).map((i) => `<button type="button" class="tao-pili" data-do="bilang" data-x="${i}" aria-pressed="${i === S.ako}">${mukha(i)}<span>${TAO[i].n}</span></button>`).join("")}</div>${g ? btn("kumilos", "May kikilos na iba", "btn--buo") : ""}<div class="dalawa">${btn("bukas", "Bukas na", "btn--dalawa")}${btn("umpisa", "Umpisa ulit", "btn--dalawa")}</div><p class="maliit gitna">Ngayon: ${arawNg(araw())}, ${maikli(araw())}</p>${[["tunog", "Tunog"], ["base", "Agawan base"]].map(([k, t]) => `<button type="button" class="switch" role="switch" data-do="${k}" aria-checked="${S[k]}"><span>${t}</span><i></i></button>`).join("")}`;
  },
};

export function screen() {
  const g = grupo();
  if (S.tanaw === "code") return code();
  if (S.tanaw === "sinoKa" && g) return sinoKa(g);
  if (S.tanaw === "likha" && S.porma) return likha();
  if (!g || S.tanaw === "bahay" || !(g.kasali.includes(S.ako) || g.alis?.kapalit === S.ako)) return bukas() || S.grupo.some((x) => x.alis?.kapalit === S.ako) ? bahay() : pinto();
  if (g.yugto === "sali" && S.tanaw === "ayos" && S.ako === g.host && handaNa(g)) return ayos(g);
  if (g.yugto === "takbo" && S.tanaw === "resulta") return resulta(g);
  return g.yugto === "sali" || g.alis?.kapalit === S.ako ? sali(g) : loobGrupo(g);
}
