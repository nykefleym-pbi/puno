// Mga screen, bilang salita. Walang hinahawakang DOM dito.
import { S, grupo, araw, ngalan, WAY, MAX, MIN, saan, buo, padala, bayad, magbabayad, bilang, kumpleto, kumpirmador, lahatPayag, puwedePalit, payo, bukas, makakagawa } from "./estado.js";
import { TAO, tao, mukha, bayong, logo, qr } from "./tao.js";
import { piso, maikli, mahaba, may, kailan, SKED, mgaPetsa, pagitan } from "./petsa.js";

export const ligtas = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const btn = (d, t, k = "", x = "") => `<button type="button" class="btn ${k}" data-do="${d}"${x === "" ? "" : ` data-x="${x}"`}>${t}</button>`;
const ako = (id) => (id === S.ako ? " <small>(ikaw)</small>" : "");
const KILALA = "Sa kakilala lang mag-paluwagan. Huwag sumali kung hindi mo kilala nang personal ang host at ang mga kasama.";
const paalala = (t = KILALA) => `<p class="abiso"><b>Kilala mo ba silang lahat?</b> ${t}</p>`;
const balik = (t, d = "bahay") => `<header class="itaas"><button type="button" class="balik" data-do="${d}" aria-label="Bumalik"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4L7 12L15 20" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h1 tabindex="-1">${t}</h1></header>`;

export const subok = () => `<div class="subok"><span><b>Subok lang.</b> Gawa-gawa ang mga kasali at walang totoong pera.</span>${btn("kontrol", `Bilang ${ngalan(S.ako)}`, "btn--pill")}</div>`;

export function bahay() {
  const sakin = S.grupo.filter((g) => g.kasali.includes(S.ako));
  return `<main class="bahay"><section class="bungad">${logo("#fff6e6")}<div class="bungad__sining" aria-hidden="true"><img class="lg lg1" src="pics/piso.webp" alt=""><img class="lg lg2" src="pics/piso.webp" alt=""><i class="pp pp1" style="--ika:50%"></i><i class="pp pp2" style="--ika:0%"></i><i class="pp pp3" style="--ika:75%"></i>${bayong()}</div><p>Sama-samang hulog,<br>isa-isang sasalo.</p></section>
<section class="loob"><h1 class="h2" tabindex="-1">${sakin.length ? "Mga paluwagan mo" : "Wala ka pang paluwagan"}</h1>
<ul class="mga-grupo">${sakin.map(kard).join("")}</ul>
${makakagawa() ? btn("likha", "Gumawa ng paluwagan", "btn--buo") : `<p class="maliit">Kasali ka nang libre. Kung gusto mong ikaw naman ang host, kailangan mo ng Punô Unlimited.</p>${btn("alok", "Gusto kong maging host", "btn--buo btn--dalawa")}`}
${paalala()}</section></main>`;
}
function kard(g) {
  const n = g.kasali.length;
  let a, b;
  if (g.yugto === "sali") [a, b] = [`${Object.keys(g.pumayag).length} sa ${n} ang pumayag na`, "Hinihintay ang lahat"];
  else if (g.yugto === "tapos") [a, b] = ["Tapos na. Nakasalo ang lahat.", "Buo ang paluwagan"];
  else [a, b] = [`${bilang(g, "ok")} sa ${n - 1} ang nasa base na`, `Sasalo si ${ngalan(saan(g))}, ${kailan(g.petsa[g.ikot], araw())}`];
  return `<li><button type="button" class="kard" data-do="buksan" data-x="${g.id}"><span class="kard__mukha">${g.kasali.slice(0, 4).map(mukha).join("")}</span><b class="pangalan">${ligtas(g.pangalan)}</b><span>${piso(g.halaga)} ${SKED[g.sked].ngalan.toLowerCase()} · ${piso(buo(g))} bawat salo</span><span class="kard__ngayon"><b>${b}</b><br>${a}</span></button></li>`;
}

export const pinto = () => `<main class="pinto"><section class="bungad bungad--maliit">${logo("#fff6e6")}<div class="bungad__sining" aria-hidden="true"><img class="lg lg1" src="pics/piso.webp" alt=""><i class="pp pp1" style="--ika:50%"></i>${bayong()}</div></section><section class="loob"><h1 class="h2" tabindex="-1">Binubuksan ito ng Punô Unlimited</h1><p>Isang bili, dalawa ang bukas: walang limit na alkansya sa Punô, at ang Salò.</p>${btn("bili", "Kunin ang Punô Unlimited", "btn--buo")}<p class="maliit">Sa subok na ito, bubukas lang at walang sisingilin.</p></section></main>`;

export function likha() {
  const f = S.porma, n = f.kasali.length, ok = n >= MIN && f.halaga >= 20;
  const d = ok ? mgaPetsa(f.sked, f.simula, n) : [];
  return `<main class="pahina">${balik("Bagong paluwagan")}<form id="likha" class="loob porma">
<label class="lbl" for="pangalan">Anong tawag sa grupo?</label><input id="pangalan" data-p="pangalan" maxlength="28" autocomplete="off" value="${ligtas(f.pangalan)}" placeholder="Halimbawa: Opisina Biyernes">
<fieldset><legend class="lbl">Magkano ang hulog ng bawat isa?</legend><div class="pilian">${[100, 200, 500, 1000, 2000].map((h) => pili("halaga", h, piso(h), f.halaga === h)).join("")}</div><label class="maliit" for="iba">O ibang halaga, mula ₱20</label><input id="iba" data-p="halaga" inputmode="numeric" maxlength="6" value="${f.halaga || ""}"></fieldset>
<fieldset><legend class="lbl">Gaano kadalas?</legend><div class="pilian">${Object.entries(SKED).map(([k, v]) => pili("sked", k, v.ngalan, f.sked === k)).join("")}</div></fieldset>
<label class="lbl" for="simula">Unang hulog</label><input id="simula" type="date" data-p="simula" min="${araw()}" value="${f.simula}">
<fieldset><legend class="lbl">Sino ang kasali? <small>${n} sa ${MAX}</small></legend><p class="maliit">Gawa-gawang tao muna. Sa totoong app, imbitasyon ang ipapadala mo sa mga kakilala.</p><div class="mga-tao">${Object.keys(TAO).map((i) => `<button type="button" class="tao-pili" data-do="kasali" data-x="${i}" aria-pressed="${f.kasali.includes(i)}"${i === S.ako ? " disabled" : ""}>${mukha(i)}<span>${ngalan(i)}</span></button>`).join("")}</div></fieldset>
<fieldset><legend class="lbl">Paano pipiliin kung sino ang mauuna?</legend>${[["bunutan", "Bunutan", "Pinakamabilis. Pantay ang lahat at masusuri ng bawat isa."], ["boto", "Botohan", "Kayo ang pipili kung sino ang mas nangangailangan."], ["laro", "Saluhan", "Laro: saluhin ang barya at papel. Mas marami, mas mauuna."]].map(([k, t, p]) => `<button type="button" class="paraan" data-do="pili" data-x="paraan:${k}" aria-pressed="${f.paraan === k}"><b>${t}</b><span>${p}</span></button>`).join("")}</fieldset>
<fieldset><legend class="lbl">Palugit kapag mahuhuli</legend><div class="pilian">${[0, 1, 2, 3].map((h) => pili("palugit", h, h ? `${h} araw` : "Wala", f.palugit === h)).join("")}</div></fieldset>
<button type="button" class="tsek" data-do="kilala" role="checkbox" aria-checked="${f.kilala}"><i></i><span>Kilala ko nang personal ang lahat ng isasali ko.</span></button>
<div class="buod" aria-live="polite">${ok ? `<p class="halaga">${piso(f.halaga * n)}</p><p><b>ang sasaluhin ng bawat isa.</b> ${n} kasali, ${piso(f.halaga)} bawat hulog, ${SKED[f.sked].tuwing(f.simula)}.</p><p>Mula ${may(d[0])} hanggang ${may(d.at(-1))}.</p>` : `<p><b>${n < MIN ? `Kulang pa ng ${MIN - n} kasali.` : "Ilagay kung magkano ang hulog."}</b></p>`}</div>
${btn("gawin", "Gawin ang paluwagan", "btn--buo")}<p class="mali" role="alert">${S.mali || ""}</p></form></main>`;
}
const pili = (k, v, t, on) => `<button type="button" class="pili" data-do="pili" data-x="${k}:${v}" aria-pressed="${on}">${t}</button>`;

export function kasunduan(g) {
  const n = g.kasali.length, h = ligtas(ngalan(g.host));
  return [
    ["Magkakakilala tayo.", "Kilala ng bawat isa ang host at ang mga kasali. Hindi kami mag-aalok ng puwesto sa hindi namin kilala."],
    ["Ang hulog.", `Maghuhulog ang bawat isa ng ${piso(g.halaga)} ${SKED[g.sked].tuwing(g.simula)}, sa loob ng ${n} hulugan.`],
    ["Ang salo.", `Isang beses sasalo ang bawat isa, at pare-pareho ang halaga: ${piso(buo(g))}, kasama ang sarili niyang hulog. Walang tubo, walang bawas at walang bayad sa host.`],
    ["Diretso ang padala.", "Ipapadala ang hulog sa sasalo, hindi sa host at hindi sa Salò."],
    ["Ang pagkakasunod.", `Pagpapasyahan ito sa pamamagitan ng ${WAY[g.paraan].toLowerCase()} kapag tinanggap na ng lahat ang kasunduang ito. Pagkatapos, magbabago lang ito kung papayag ang dalawang magpapalit.`],
    ["Kapag mahuhuli.", g.palugit ? `Magsasabi agad sa host at maghuhulog sa loob ng ${g.palugit} araw.` : "Magsasabi agad sa host bago ang araw ng hulog. Walang palugit ang grupong ito."],
    ["Kapag nakasalo na.", "Itutuloy ang lahat ng natitirang hulog hanggang sa huling sasalo. Utang ito sa mga kasamang hindi pa sumasalo."],
    ["Kapag aalis.", "Kung hindi pa sumasalo, maghahanap ng kapalit na kukuha ng parehong puwesto. Kung walang kapalit, ibabalik ang naihulog niya sa petsa ng dapat sana ay salo niya."],
    ["Ang host.", `Si ${h} ang nagtatala, nagpapaalala at nagkukumpirma. Hindi niya hawak ang pera at hindi niya sagot ang hulog ng iba.`],
    ["Ang Salò.", "Talaan lang ito. Hindi ito humahawak ng pera, hindi naniningil at hindi nangangako na magbabayad ang lahat."],
    ["Ang detalye namin.", "Ang grupo lang ang makakakita ng pangalan at QR. Buburahin ang QR pagkatapos ng huling salo, at ang resibo 7 araw matapos makumpirma. Ang pangalan, petsa ng hulog at kasunduang ito ay itatago nang 1 taon pagkatapos ng huling salo, para may mababalikan."],
    ["Kapag may hindi pagkakasundo.", "Mag-uusap muna kami. Kung hindi maayos, dadalhin sa barangay, at saka sa small claims."],
  ];
}
const tuntunin = (g) => `<p class="selyo-draft"><b>Burador pa ito.</b> Babasahin muna ng abogado bago gamitin sa totoong paluwagan.</p><ol class="tuntunin">${kasunduan(g).map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join("")}</ol>`;

export function sali(g) {
  const pumayag = Object.keys(g.pumayag).length, akoOk = g.pumayag[S.ako], host = g.host === S.ako;
  return `<main class="pahina">${balik(ligtas(g.pangalan))}<section class="loob"><p class="malaki">${pumayag} sa ${g.kasali.length} ang pumayag na.</p><p>Kapag pumayag ang lahat, pipiliin na ang pagkakasunod.</p>
<ul class="mga-sali">${g.kasali.map((i) => `<li class="${g.pumayag[i] ? "is-ok" : ""}">${mukha(i)}<span>${ngalan(i)}${ako(i)}</span><small>${g.pumayag[i] ? "Pumayag na" : "Hinihintay"}</small></li>`).join("")}</ul>
${!akoOk ? `${paalala("Basahin ang kasunduan bago pumayag.")}` : ""}
${host ? (lahatPayag(g) ? btn("ayos", `Simulan ang ${WAY[g.paraan].toLowerCase()}`, "btn--buo") : btn("payagLahat", "Subok: papayagin silang lahat", "btn--buo btn--dalawa")) : akoOk ? '<p class="maliit">Ang host ang magsisimula ng pagpili.</p>' : ""}
<h2 class="h3">Kasunduan</h2>${tuntunin(g)}${akoOk ? "" : btn("payagAko", "Nabasa ko at pumapayag ako", "btn--buo")}</section></main>`;
}

export function ayos(g) {
  const p = g.patunay;
  if (g.paraan === "bunutan") return `<main class="pahina hugis"><section class="ayos">${balik("Bunutan", "sali")}<p>Nakaselyo na ang bunutan bago pa bumunot. Kapag binago ng kahit sino, hindi na tutugma ang selyo.</p><p class="selyo"><small>Selyo ng bunutan</small><b>${p.selyo.slice(0, 16).match(/.{4}/g).join(" ")}</b></p><div class="bunot" aria-hidden="true">${bayong()}<i class="rolyo r1"></i><i class="rolyo r2"></i><i class="rolyo r3"></i><i class="rolyo r4"></i></div>${btn("bunot", "Bumunot", "btn--pera btn--buo")}<p class="maliit">Isang bunot lang at walang ulitan.</p></section></main>`;
  if (g.paraan === "boto") { const b = S.balota || []; return `<main class="pahina">${balik("Botohan", "sali")}<section class="loob"><p class="malaki">Sino ang dapat mauna?</p><p>Pumili ng hanggang tatlo, ang una muna. Hindi mo maiboboto ang sarili mo.</p><div class="boto">${g.kasali.filter((i) => i !== S.ako).map((i) => { const k = b.indexOf(i); return `<button type="button" class="tao-pili" data-do="boto" data-x="${i}" aria-pressed="${k >= 0}">${mukha(i)}<span>${ngalan(i)}</span>${k >= 0 ? `<b class="ika">${k + 1}</b>` : ""}</button>`; }).join("")}</div><p class="maliit">3 puntos ang una, 2 ang pangalawa, 1 ang pangatlo. Lihim ang boto at kabuuan lang ang ipapakita. Bunutan ang pumuputol sa tabla.</p>${btn("ihulogBoto", b.length ? "Ihulog ang boto" : "Pumili muna ng isa", "btn--buo")}</section></main>`; }
  return `<main class="pahina hugis"><section class="ayos">${balik("Saluhan", "sali")}<p class="malaki">Saluhin ang barya at papel gamit ang bayong.</p><ul class="tuntunin-laro"><li><b>20 segundo.</b> Isang ensayo, tapos isang bilang.</li><li><b>Barya, 1 puntos. Papel, 3.</b> Ang nasa bayong lang sa huli ang bibilangin, kaya huwag patapunin.</li><li><b>Pare-pareho ang mahuhulog</b> sa lahat ng kasali, pati bilis at laki ng bayong.</li><li><b>Puwesto lang ang nakataya.</b> Pare-pareho pa rin ang sasaluhin ng lahat.</li></ul>${btn("ensayo", "Mag-ensayo muna", "btn--buo btn--krema")}${btn("totoo", "Laro na", "btn--buo btn--pera")}${btn("bunutanNaLang", "Bunutan na lang", "btn--link")}</section></main>`;
}

export function resulta(g) {
  const p = g.patunay, mx = p.puntos ? Math.max(1, ...Object.values(p.puntos)) : 0;
  return `<main class="pahina hugis"><section class="ayos">${balik("Ito ang pila", "pasok")}<ol class="resulta">${g.pila.map((i, k) => `<li style="--k:${k}">${mukha(i)}<b>${ngalan(i)}${ako(i)}</b><span>${maikli(g.petsa[k])}</span>${p.puntos ? `<i class="bar"><u style="width:${(100 * p.puntos[i]) / mx}%"></u></i><small>${p.puntos[i]} pts</small>` : ""}</li>`).join("")}</ol>${btn("pasok", "Pumunta sa base", "btn--buo btn--krema")}${btn("patunay", "Paano napagpasyahan?", "btn--link")}</section></main>`;
}

const TABS = [["base", "Base"], ["pila", "Pila"], ["tala", "Talaan"], ["kasunduan", "Kasunduan"]];
export function loob(g) {
  const t = g.yugto === "tapos" && S.tab === "base" ? tapos(g) : { base, pila, tala, kasunduan: (x) => `<section class="loob"><h2 class="h2">Kasunduan natin</h2>${tuntunin(x)}<h3 class="h3">Pumayag</h3><ul class="listahan">${x.kasali.map((i) => `<li><span>${ngalan(i)}</span><span>${may(x.pumayag[i])}</span></li>`).join("")}</ul></section>` }[S.tab](g);
  return `<main class="grupo">${balik(ligtas(g.pangalan))}${t}</main><nav class="tabs" aria-label="Mga bahagi">${TABS.map(([k, n]) => `<button type="button" data-do="tab" data-x="${k}"${S.tab === k ? ' aria-current="page"' : ""}>${n}</button>`).join("")}</nav>`;
}

/** Kung nasaan ang bawat isa sa agawan base. Porsiyento ang x, px ang y. */
export function puwesto(g) {
  const kol = g.kasali.length > 8 ? 5 : 4, taas = kol > 4 ? 92 : 104, out = {};
  const ilagay = (ids, y0) => ids.forEach((id, i) => { const r = Math.floor(i / kol), sa = Math.min(kol, ids.length - r * kol); out[id] = { x: (100 * (i % kol + 0.5)) / sa, y: y0 + r * taas }; });
  const s = saan(g), taasBase = Math.ceil(g.kasali.length / kol) * taas, ibaba = Math.ceil((g.kasali.length - 1) / kol) * taas;
  const nasa = magbabayad(g).filter((i) => bayad(g, i).s === "ok"), sabi = magbabayad(g).filter((i) => bayad(g, i).s === "sabi"), hindi = magbabayad(g).filter((i) => bayad(g, i).s === "hindi");
  ilagay([s, ...nasa.sort((a, b) => (b === g.host) - (a === g.host))], 44);
  const linya = 44 + taasBase + 8, gitna = linya + 30;
  sabi.forEach((id, i) => { out[id] = { x: (100 * (i + 0.5)) / sabi.length, y: gitna }; });
  const tayaTaas = gitna + taas + 6;
  ilagay(hindi, tayaTaas + 30);
  return { out, linya, tayaTaas, kabuuan: tayaTaas + 30 + Math.max(taas, ibaba > taas && hindi.length > kol ? ibaba : taas) + 8, kol, sabi: sabi.length, hindi: hindi.length, nasa: nasa.length };
}

function base(g) {
  const s = saan(g), p = puwesto(g), b = bayad(g, S.ako), d = g.petsa[g.ikot], host = g.host === S.ako, py = payo(g);
  const sakin = s === S.ako ? `<div class="akin"><p><b>Ikaw ang sasalo!</b> ${piso(padala(g))} ang darating, at ${piso(g.halaga)} ang sarili mong hulog.</p>${btn("qrKo", "Tingnan ang QR ko", "btn--dalawa btn--buo")}</div>`
    : b.s === "ok" ? '<p class="akin akin--ok"><b>Nasa base ka na.</b> Kumpirmado ang hulog mo.</p>'
    : b.s === "sabi" ? `<div class="akin"><p><b>Malapit ka na sa base.</b> Hinihintay na lang ang kumpirmasyon.${b.hingi ? " Humihingi ng resibo ang host." : ""}</p>${b.hingi ? btn("resiboKo", "Magpakita ng resibo", "btn--buo") : ""}</div>`
    : `<div class="akin">${g.paalala[S.ako] ? `<p class="bulong"><b>Paalala para sa iyo lang:</b> ${ligtas(sulatPaalala(g, S.ako))}</p>` : ""}${btn("magbayad", `Maghulog ng ${piso(g.halaga)} kay ${ngalan(s)}`, "btn--pera btn--buo")}</div>`;
  return `<section class="ulo"><p>Ika-${g.ikot + 1} salo sa ${g.pila.length}</p><h2 class="pangalan">${s === S.ako ? "Ikaw ang sasalo" : `Sasalo si ${ngalan(s)}`}</h2><p class="halaga">${piso(buo(g))}</p><p>${mahaba(d)}, ${kailan(d, araw())}</p></section>
${host && py.do ? `<section class="payo"><p><b>${py.u}</b> ${py.g}</p>${btn(py.do, py.b, py.do === "isara" ? "btn--pera btn--buo" : "btn--buo")}</section>` : host ? `<section class="payo"><p><b>${py.u}</b> ${py.g}</p></section>` : ""}
<section class="korte kol${p.kol}" style="height:${p.kabuuan}px" aria-label="Agawan base"><div class="korte__base hugis" style="height:${p.linya}px"><h3>Base ni ${ngalan(g.host)}</h3><span>${p.nasa} sa ${g.kasali.length - 1} ang nasa base na</span><i class="bilog"></i></div><div class="korte__gitna" style="top:${p.linya}px;height:${p.tayaTaas - p.linya}px"><h3>${p.sabi ? "Sabi nila, bayad na" : p.hindi ? "Takbo na papunta sa base!" : "Nasa base na ang lahat!"}</h3></div><div class="korte__taya" style="top:${p.tayaTaas}px"><h3>${p.hindi ? "Papunta pa" : ""}</h3></div>
${g.kasali.map((i) => { const u = p.out[i], e = bayad(g, i).s; return `<button type="button" class="tao-b is-${e}" id="t-${i}" data-do="tao" data-x="${i}" style="left:${u.x}%;top:${u.y}px" aria-label="${ngalan(i)}, ${ESTADO[e]}">${tao(i, { bayong: e === "sasalo" })}<span>${i === S.ako ? "Ikaw" : ngalan(i)}</span>${g.mahuhuli[i] ? "<em>mahuhuli lang</em>" : ""}</button>`; }).join("")}</section>
<section class="loob loob--sakin">${sakin}</section>`;
}
export const ESTADO = { ok: "nasa base na", sabi: "sabi niya, bayad na", hindi: "papunta pa", sasalo: "siya ang sasalo" };
export const sulatPaalala = (g, id) => `Hi ${ngalan(id)}! Paalala lang sa hulog na ${piso(g.halaga)} para kay ${ngalan(saan(g))}, ${kailan(g.petsa[g.ikot], araw()).includes("nakalipas") || pagitan(araw(), g.petsa[g.ikot]) < 0 ? "noong" : "sa"} ${maikli(g.petsa[g.ikot])}. Kung mahuhuli, sabihan mo lang ako. Salamat!`;

const tapos = (g) => `<section class="wakas hugis"><img src="pics/saya.webp" alt=""><h2 class="h1">Nakasalo ang lahat!</h2><p>${g.pila.length} na salo, ${piso(buo(g))} bawat isa. Walang naiwan.</p></section><section class="loob">${btn("ulit", "Ulitin kasama ang parehong grupo", "btn--buo")}</section>`;

function pila(g) {
  const puwede = puwedePalit(g, S.ako);
  return `<section class="loob"><h2 class="h2">Kailan ka sasalo</h2><p>${may(g.petsa[0])} hanggang ${may(g.petsa.at(-1))}, ${SKED[g.sked].tuwing(g.simula)}.</p>
${g.palit && g.palit.b === S.ako ? `<div class="payo"><p><b>Gustong makipagpalit ni ${ngalan(g.palit.a)}.</b> Mapupunta ka sa ${maikli(g.petsa[g.pila.indexOf(g.palit.a)])}, at siya sa ${maikli(g.petsa[g.pila.indexOf(S.ako)])}. Ikaw ang bahala.</p><div class="dalawa">${btn("palitOo", "Payag ako")}${btn("palitHindi", "Hindi muna", "btn--dalawa")}</div></div>` : ""}
<ol class="pila">${g.pila.map((i, k) => `<li class="${g.sara[k] ? "is-tapos" : k === g.ikot ? "is-ngayon" : ""}${i === S.ako ? " is-ako" : ""}"><b class="ika">${k + 1}</b>${mukha(i)}<span><b>${ngalan(i)}${ako(i)}</b><small>${mahaba(g.petsa[k])}</small></span><span class="pila__s"><b>${piso(buo(g))}</b><small>${g.sara[k] ? "Nakasalo na" : k === g.ikot && g.yugto === "takbo" ? "Sasalo ngayon" : ""}</small></span></li>`).join("")}</ol>
${puwede.length ? (g.palit?.a === S.ako ? `<p class="abiso">Hinihintay ang sagot ni ${ngalan(g.palit.b)} sa palit.</p>` : btn("palit", "Makipagpalit ng puwesto", "btn--buo btn--dalawa")) : ""}${btn("patunay", "Paano napagpasyahan?", "btn--link")}</section>`;
}
const tala = (g) => `<section class="loob"><h2 class="h2">Talaan ng grupo</h2><p>Nakikita ito ng lahat, at walang puwedeng magbura.</p><ul class="tala">${g.tala.map((t) => `<li><small>${maikli(t.p)}</small><span>${ligtas(t.t)}</span></li>`).join("")}</ul></section>`;

// ---------- mga kahon na umaangat ----------
export const sheet = {
  tao(g, i) {
    const b = bayad(g, i), k = kumpirmador(g) && i !== S.ako, h = g.host === S.ako;
    const galing = b.s === "sasalo" ? `<p>${ngalan(i)} ang sasalo ng ${piso(buo(g))}. ${piso(padala(g))} ang ipapadala ng iba, at ${piso(g.halaga)} ang sarili niyang hulog.</p>` : b.s === "ok" ? `<p>Kumpirmado noong ${maikli(b.p)}, ${b.paano === "cash" ? "cash" : "sa QR"}.</p>` : b.s === "sabi" ? `<p>Sinabi noong ${maikli(b.p)} na naibigay na, ${b.paano === "cash" ? "cash" : "sa QR"}.</p>${b.resibo ? resibo(g, i) : ""}` : `<p>Papunta pa ang hulog para sa ${maikli(g.petsa[g.ikot])}.</p>`;
    let g1 = "";
    if (k && b.s === "sabi") g1 = btn("kumpirma", "Pumasok na, kumpirmahin", "btn--buo", i) + (b.resibo ? "" : b.hingi ? '<p class="maliit">Nahingan na ng resibo.</p>' : btn("hingi", "Humingi ng resibo", "btn--buo btn--dalawa", i)) + '<p class="maliit">Tingnan muna ang sariling account ng sasalo. Puwedeng dayain ang picture ng resibo.</p>';
    if (k && b.s === "hindi") g1 = (h ? btn("paalala", "Paalalahanan nang sarilinan", "btn--buo", i) : "") + btn("cash", "Natanggap nang cash", "btn--buo btn--dalawa", i);
    if (k && b.s === "ok") g1 = btn("bawi", "Bawiin ang kumpirmasyon", "btn--link", i);
    if (i === S.ako && g.host === i && b.s === "sabi") g1 = `<p class="maliit">Si ${ngalan(saan(g))} ang magkukumpirma ng hulog mo.</p>`;
    return `<div class="sheet__tao">${tao(i, { bayong: b.s === "sasalo" })}<div><h2 class="pangalan" tabindex="-1">${ngalan(i)}</h2><p class="estado is-${b.s}">${ESTADO[b.s]}</p></div></div>${galing}${g1}`;
  },
  magbayad(g) {
    const s = saan(g);
    return `<h2 class="pangalan" tabindex="-1">${piso(g.halaga)} para kay ${ngalan(s)}</h2><p>I-scan ito sa bank o e-wallet app mo. Diretso kay ${ngalan(s)} ang pera.</p>${qr(s)}<p class="maliit">Tingnan kung tama ang pangalan bago magpadala. Hindi hihingi ng PIN o OTP ang Salò.</p>${btn("nagpadala", "Nagpadala na ako", "btn--buo")}${btn("nagcash", "Nagbigay ako ng cash", "btn--buo btn--dalawa")}${g.mahuhuli[S.ako] ? '<p class="maliit">Nasabi mo nang mahuhuli ka.</p>' : btn("mahuhuli", "Mahuhuli ako", "btn--link")}`;
  },
  resibo: (g) => `<h2 class="pangalan" tabindex="-1">May resibo ka ba?</h2><p>Hindi kailangan, pero mas mabilis makumpirma. Takpan ang balanse at account number bago ipakita.</p>${resibo(g, S.ako)}<p class="maliit">Halimbawa lang ito. Sa totoong app, pipili ka ng picture, at buburahin ito 7 araw matapos makumpirma.</p>${btn("isama", "Isama ang resibo", "btn--buo")}${btn("walangResibo", "Wala, ituloy na lang", "btn--buo btn--dalawa")}`,
  qrKo: (g) => `<h2 class="pangalan" tabindex="-1">Ang QR mo</h2><p>Ito ang makikita ng grupo hanggang matapos ang salo mo. Siguraduhing nasa pangalan mo ang account.</p>${qr(S.ako)}<p class="maliit">Halimbawa lang ito at hindi gumagana.</p>`,
  paalala: (g, ids) => `<h2 class="pangalan" tabindex="-1">Paalala, sarilinan</h2><p>Siya lang ang makakakita nito. Hindi ito lalabas sa talaan ng grupo.</p>${ids.map((i) => `<div class="bula">${mukha(i)}<p>${ligtas(sulatPaalala(g, i))}</p></div>`).join("")}${btn("ipadala", ids.length > 1 ? `Ipadala sa ${ids.length}` : "Ipadala", "btn--buo", ids.join())}<p class="maliit">Kusa ring nagpapaalala ang Salò 2 araw bago, sa mismong araw, at 1 araw matapos.</p>`,
  palit: (g) => `<h2 class="pangalan" tabindex="-1">Kanino ka makikipagpalit?</h2><p>Magpapalit lang kayo kapag pumayag siya. Makikita ng grupo ang palit.</p><div class="mga-tao">${puwedePalit(g, S.ako).map((i) => `<button type="button" class="tao-pili" data-do="hilingPalit" data-x="${i}">${mukha(i)}<span>${ngalan(i)}<br><small>${maikli(g.petsa[g.pila.indexOf(i)])}</small></span></button>`).join("")}</div>`,
  patunay(g) {
    const p = g.patunay, palit = g.unangPila.join() !== g.pila.join();
    return `<h2 class="pangalan" tabindex="-1">Paano napagpasyahan</h2><p>${{ bunutan: "Sa bunutan. Nakaselyo ang lihim na numero bago bumunot, at hinaluan ng tapik ng bawat kasali.", boto: "Sa botohan. 3, 2 at 1 puntos ang tatlong pinili ng bawat isa. Bunutan ang pumutol sa tabla.", laro: "Sa saluhan. Pare-pareho ang nahulog sa lahat. Bunutan ang pumutol sa tabla." }[g.paraan]}</p><dl class="patunay"><dt>Selyo bago bumunot</dt><dd>${p.selyo.slice(0, 24)}…</dd><dt>Lihim na numero, binuksan pagkatapos</dt><dd>${p.seed}</dd></dl>${S.sinuri ? `<p class="sinuri ${S.sinuri.ok ? "is-ok" : ""}" role="status">${S.sinuri.t}</p>` : btn("suriin", "Ulitin at suriin dito sa phone ko", "btn--buo")}${palit ? '<p class="maliit">May nagpalit ng puwesto pagkatapos. Nasa talaan iyon.</p>' : ""}`;
  },
  saya: (g, t) => `<div class="saya"><img src="pics/saya.webp" alt=""><h2 class="h1" tabindex="-1">Nasalo na!</h2><p>${ligtas(t)}</p>${btn("sara", "Ayos!", "btn--buo btn--pera")}</div>`,
  alok: () => `<h2 class="pangalan" tabindex="-1">Maging host gamit ang Punô Unlimited</h2><p>Isang bili, dalawa ang bukas: walang limit na alkansya sa Punô, at paggawa ng paluwagan sa Salò.</p>${btn("bili", "Kunin ang Punô Unlimited", "btn--buo")}<p class="maliit">Sa subok na ito, bubukas lang at walang sisingilin.</p>`,
  kontrol() {
    const g = grupo();
    return `<h2 class="pangalan" tabindex="-1">Mga pang-subok</h2><p>Wala ito sa totoong app. Gamitin para makita ang lahat ng panig.</p>
<h3 class="lbl">Tingnan bilang</h3><div class="mga-tao">${(g ? g.kasali : Object.keys(TAO)).map((i) => `<button type="button" class="tao-pili" data-do="bilang" data-x="${i}" aria-pressed="${i === S.ako}">${mukha(i)}<span>${ngalan(i)}${g?.host === i ? "<br><small>host</small>" : ""}</span></button>`).join("")}</div>
${g ? btn("kumilos", "May isang kasaling kikilos", "btn--buo btn--dalawa") : ""}${btn("bukas", "Lumipat sa bukas", "btn--buo btn--dalawa")}<p class="maliit">Ngayon sa subok: ${mahaba(araw())}.</p>
<h3 class="lbl">Sino ang kailangan ng Punô Unlimited?</h3><div class="pilian">${[["host", "Host lang"], ["lahat", "Lahat ng kasali"]].map(([k, t]) => `<button type="button" class="pili" data-do="sino" data-x="${k}" aria-pressed="${S.unlimited.sino === k}">${t}</button>`).join("")}</div>
<button type="button" class="tsek" data-do="tunog" role="checkbox" aria-checked="${S.tunog}"><i></i><span>May tunog</span></button>${btn("umpisa", "Ibalik sa simula", "btn--link")}`;
  },
};
const resibo = (g, i) => `<div class="resibo" role="img" aria-label="Halimbawang resibo"><small>HALIMBAWANG RESIBO</small><b>${piso(g.halaga)}</b><span>Mula kay ${ngalan(i)}</span><span>Para kay ${ngalan(saan(g))}</span><span>${may(araw())}</span></div>`;

export function screen() {
  const g = grupo();
  if (!bukas()) return pinto();
  if (S.tanaw === "likha" && S.porma) return likha();
  if (!g || !g.kasali.includes(S.ako) || S.tanaw === "bahay") return bahay();
  if (S.tanaw === "resulta" && g.yugto !== "sali") return resulta(g);
  if (g.yugto === "sali") return S.tanaw === "ayos" && g.patunay && g.host === S.ako ? ayos(g) : sali(g);
  return loob(g);
}
