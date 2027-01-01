// Maliit na gumagawa ng PDF, walang hinihiram na library. Dito galing ang kopya ng tinanggap na kasunduan.
import { TITIK } from "./titik.js";
import { may, piso, SKED, mgaPetsa } from "./petsa.js";
import { bisa, tinanggap } from "./estado.js";

const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), txt = (s) => new TextEncoder().encode(s), hex = (n) => n.toString(16).padStart(4, "0");
const glyph = (f, c) => TITIK[f].m[c] || TITIK[f].m["?"];
const lapad = (f, z, t) => [...t].reduce((n, c) => n + glyph(f, c)[1], 0) * z / 1000;
const W = 595, H = 842, M = 50;

/** Buong kopya: teksto, bersyon, hash, at kung sino ang tumanggap at kailan. */
export function kasunduanPDF(g, k = bisa(g)) {
  const mga = []; let p, y;
  const kulay = (c) => c.match(/\w\w/g).map((x) => (parseInt(x, 16) / 255).toFixed(3)).join(" ");
  const sulat = (f, z, x, yy, t, c = "1d191b") => p.push(`BT /${f} ${z} Tf ${kulay(c)} rg ${x.toFixed(1)} ${yy.toFixed(1)} Td <${[...t].map((ch) => hex(glyph(f, ch)[0])).join("")}> Tj ET`);
  const kahon = (x, yy, w, h, c) => p.push(`${kulay(c)} rg ${x} ${yy.toFixed(1)} ${w} ${h} re f`);
  const pahina = () => { p = []; mga.push(p); y = H - M; };
  const lugar = (n) => { if (y - n < 60) pahina(); };
  const hati = (f, z, w, t) => { const o = [""]; for (const s of t.split(" ")) { const n = o.at(-1) ? o.at(-1) + " " + s : s; if (lapad(f, z, n) <= w || !o.at(-1)) o[o.length - 1] = n; else o.push(s); } return o; };
  const talata = (f, z, t, { x = M, w = W - M - x, c, taas = z * 1.35 } = {}) => hati(f, z, w, t).forEach((l) => { lugar(taas); y -= taas; sulat(f, z, x, y, l, c); });
  pahina();
  kahon(0, H - 92, W, 92, "5b2d91"); sulat("b", 34, M, H - 58, "Salò", "ffffff"); sulat("b", 10, M, H - 75, "PINOY PALUWAGAN", "ffc21c");
  const ur = "Kopya ng kasunduan"; sulat("b", 13, W - M - lapad("b", 13, ur), H - 58, ur, "ffffff");
  y = H - 108; talata("b", 22, g.pangalan);
  talata("r", 11, `${g.kasali.length} kasali, ${piso(g.halaga)} bawat hulog, ${SKED[g.sked].ngalan.toLowerCase()}, simula ${may(mgaPetsa(g.sked, g.simula, 1)[0])}.`, { c: "5b4d4d" });
  talata("r", 11, `Bersyon ${k.b}, ginawa ${may(k.p)}.`, { c: "5b4d4d" });
  y -= 8;
  for (const l of k.teksto.split("\n").slice(2)) { const [, n, a, t] = l.match(/^(\d+)\. ([^.]+)\. (.*)$/); lugar(46); y -= 7; talata("b", 11.5, `${n}. ${a}`); talata("r", 11, t, { x: M + 15 }); }
  lugar(130); y -= 20; talata("b", 16, "Mga tumanggap");
  const hanay = [[M, "Pangalan"], [170, "Account ID"], [262, "Bersyon"], [318, "Petsa at oras"], [470, "Ginawa"]];
  lugar(24); y -= 20; hanay.forEach(([x, t]) => sulat("b", 10, x, y, t, "5b4d4d"));
  for (const t of g.tanggap.filter((t) => t.b === k.b)) { lugar(18); y -= 17; kahon(M, y + 12, W - 2 * M, 0.5, "d9c9b4"); [t.n, t.acct, String(t.b), t.p, t.g].forEach((s, i) => sulat(i ? "r" : "b", 10.5, hanay[i][0], y, s)); }
  lugar(90); y -= 22; talata("b", 10, "Hash ng kasunduan (SHA-256)"); talata("r", 9.5, k.hash);
  y -= 4; talata("r", 9.5, "Kapag may nabago kahit isang letra sa teksto, mag-iiba ang hash. Record ito ng pagtanggap. Hindi ito garantiya ng bayad.", { c: "5b4d4d" });
  mga.forEach((q, i) => { p = q; sulat("r", 9, M, 32, `${g.code} · Bersyon ${k.b}`, "5b4d4d"); const s = `${i + 1} / ${mga.length}`; sulat("r", 9, W - M - lapad("r", 9, s), 32, s, "5b4d4d"); });

  // ---- isulat ang file
  const ob = [], dag = (...x) => ob.push(x.map((a) => (typeof a === "string" ? txt(a) : a))), tali = (o, d) => [`<< ${o} /Length ${d.length} >>\nstream\n`, d, "\nendstream"];
  const n = mga.length; // 1 katalogo, 2 mga pahina, 3-7 titik r, 8-12 titik b, saka pahina+laman
  dag("<< /Type /Catalog /Pages 2 0 R /Lang (fil) >>"); dag(`<< /Type /Pages /Count ${n} /Kids [${mga.map((_, i) => `${13 + 2 * i} 0 R`).join(" ")}] >>`);
  ["r", "b"].forEach((f, i) => {
    const t = TITIK[f], s = 3 + 5 * i, ng = `SALOAA+AlegreyaSans-${f === "r" ? "Medium" : "Bold"}`, m = Object.entries(t.m), file = b64(t.b64);
    dag(`<< /Type /Font /Subtype /Type0 /BaseFont /${ng} /Encoding /Identity-H /DescendantFonts [${s + 1} 0 R] /ToUnicode ${s + 4} 0 R >>`);
    dag(`<< /Type /Font /Subtype /CIDFontType2 /BaseFont /${ng} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor ${s + 2} 0 R /DW 500 /CIDToGIDMap /Identity /W [${m.map(([, [a, w]]) => `${a} [${w}]`).join(" ")}] >>`);
    dag(`<< /Type /FontDescriptor /FontName /${ng} /Flags 4 /FontBBox [${t.bb.join(" ")}] /ItalicAngle 0 /Ascent ${t.a} /Descent ${t.d} /CapHeight 650 /StemV 90 /FontFile2 ${s + 3} 0 R >>`);
    dag(...tali(`/Length1 ${file.length}`, file));
    const bf = m.map(([c, [a]]) => `<${hex(a)}> <${hex(c.charCodeAt(0))}>`), bahagi = []; for (let j = 0; j < bf.length; j += 100) bahagi.push(`${Math.min(100, bf.length - j)} beginbfchar\n${bf.slice(j, j + 100).join("\n")}\nendbfchar`);
    dag(...tali("", txt(`/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def /CMapName /X def /CMapType 2 def 1 begincodespacerange <0000> <FFFF> endcodespacerange\n${bahagi.join("\n")}\nendcmap CMapName currentdict /CMap defineresource pop end end`)));
  });
  mga.forEach((q, i) => { dag(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /r 3 0 R /b 8 0 R >> >> /Contents ${14 + 2 * i} 0 R >>`); dag(...tali("", txt(q.join("\n")))); });
  const out = [txt("%PDF-1.5\n%\u00e2\u00e3\n")]; let haba = out[0].length; const pos = [], lagay = (a) => { out.push(a); haba += a.length; };
  ob.forEach((o, i) => { pos.push(haba); lagay(txt(`${i + 1} 0 obj\n`)); o.forEach(lagay); lagay(txt("\nendobj\n")); });
  const x = haba; lagay(txt(`xref\n0 ${ob.length + 1}\n0000000000 65535 f \n${pos.map((q) => String(q).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<< /Size ${ob.length + 1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`));
  const buo = new Uint8Array(haba); let a = 0; out.forEach((o) => { buo.set(o, a); a += o.length; });
  return buo;
}
export const pangalanNgFile = (g, k = bisa(g)) => `Salo-${g.pangalan.normalize("NFD").replace(/[^\w]+/g, "-").replace(/^-|-$/g, "") || "grupo"}-v${k.b}.pdf`;
export const akingKopya = (g, id) => g.kasunduan.filter((k) => tinanggap(g, id, k)).at(-1);
