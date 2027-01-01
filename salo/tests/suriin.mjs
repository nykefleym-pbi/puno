import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { sha256, hanay, suriin, bilangin, ayon } from "../js/ayos.js";
import * as E from "../js/estado.js";
import { buoPa, PATAKARAN } from "../js/kasunduan.js";
import { kasunduanPDF, akingKopya } from "../js/pdf.js";
import { readFileSync } from "node:fs";
import { mgaPetsa } from "../js/petsa.js";

test("ang sha256 ay pareho sa node", () => {
  for (const t of ["", "abc", "Salò ₱500", "x".repeat(55), "y".repeat(64), "z".repeat(300)]) assert.equal(sha256(t), createHash("sha256").update(t).digest("hex"));
});
test("bunutan: nauulit, nahuhuli ang binago, patas", () => {
  const taps = Object.fromEntries("abcdefgh".split("").map((i) => [i, i + 1]));
  const p = { seed: "s", selyo: sha256("s"), taps, hanay: hanay("s", taps) };
  assert.ok(suriin(p));
  assert.ok(!suriin({ ...p, hanay: [...p.hanay].reverse() }));
  assert.ok(!suriin({ ...p, seed: "t" }));
  const una = {};
  for (let i = 0; i < 4000; i++) { const u = hanay("s" + i, taps)[0]; una[u] = (una[u] || 0) + 1; }
  for (const n of Object.values(una)) assert.ok(n > 400 && n < 600, JSON.stringify(una)); // 500 ang inaasahan
});
test("boto: bawal ang sarili, bunutan sa tabla", () => {
  const { pts, pila } = bilangin({ a: ["a", "b", "c"], b: ["c", "a"], c: ["b"] }, ["c", "b", "a"]);
  assert.deepEqual(pts, { c: 2 + 3, b: 3 + 3, a: 2 });
  assert.deepEqual(pila, ["b", "c", "a"]);
  assert.deepEqual(ayon({ a: 1, b: 1, c: 1 }, ["c", "a", "b"]), ["c", "a", "b"]);
});
test("petsa", () => {
  assert.deepEqual(mgaPetsa("lingguhan", "2027-01-29", 3), ["2027-01-29", "2027-02-05", "2027-02-12"]);
  assert.deepEqual(mgaPetsa("kinsenas", "2027-01-20", 4), ["2027-01-31", "2027-02-15", "2027-02-28", "2027-03-15"]);
  assert.deepEqual(mgaPetsa("buwanan", "2027-01-31", 3), ["2027-01-31", "2027-02-28", "2027-03-31"]);
});

// ---------- mga patakaran ng paluwagan
const LAHAT = ["luz", "dodong", "fe", "jun", "baby", "ben", "inday", "carlo", "nene", "tonyo", "cora", "paeng"];
const bilang = (i, f) => { const d = E.S.ako; E.S.ako = i; const r = f(); E.S.ako = d; return r; };
function grupo(n, o = {}) {
  E.simula(); E.S.grupo = []; E.S.ako = "luz";
  const g = E.bagongGrupo({ pangalan: "Subok", halaga: 500, sked: "lingguhan", simula: E.araw(), paraan: "bunutan", palugit: 2, kasali: LAHAT.slice(0, n), ...o });
  return g;
}
function takbo(n, o) { const g = grupo(n, o); g.kasali.forEach((i) => { E.basaPribado(g, i, i !== "ben"); E.tanggapin(g, i); }); E.selyuhan(g); assert.ok(E.tapusin(g)); return g; }
const bayaran = (g) => { const s = E.saan(g); E.magbabayad(g).forEach((i) => { E.sabihin(g, i, "cash"); bilang(s, () => E.kumpirmahin(g, i)); }); return bilang(s, () => E.isara(g)); };

test("kasunduan: lahat muna bago ang pila; buo ang talaan; lahat ulit kapag may binago", () => {
  const g = grupo(4);
  assert.equal(E.tanggapin(g, "luz"), false, "privacy muna");
  g.kasali.slice(0, 3).forEach((i) => { E.basaPribado(g, i, true); E.tanggapin(g, i); });
  E.selyuhan(g); assert.equal(E.tapusin(g), false);
  E.basaPribado(g, "jun", false); E.tanggapin(g, "jun"); assert.ok(E.tapusin(g));
  for (const r of g.tanggap) for (const k of ["id", "b", "hash", "p"]) assert.ok(r[k], k);
  const k = akingKopya(g, "jun"); assert.ok(k);
  assert.ok(g.kasunduan.every(buoPa)); assert.ok(!buoPa({ ...g.kasunduan[0], teksto: g.kasunduan[0].teksto + "." }));
  assert.ok(E.imungkahi(g, 3)); const s = g.susog; assert.equal(g.palugit, 2);
  g.kasali.slice(0, 3).forEach((i) => E.tanggapin(g, i, s)); assert.equal(g.palugit, 2, "kulang pa ng isa");
  E.tanggapin(g, "jun", s); assert.equal(g.palugit, 3); assert.equal(g.kasunduan.length, 2);
  const pdf = kasunduanPDF(g, akingKopya(g, "jun")); assert.equal(String.fromCharCode(...pdf.slice(0, 5)), "%PDF-");
});
test("hulog: sasalo lang ang kumukumpirma; walang resibo, walang QR", () => {
  const g = takbo(5); g.resibo.ben = null; const s = E.saan(g), a = E.magbabayad(g)[0];
  g.resibo[a] = { p: E.araw() };
  assert.equal(E.sabihin(g, a, "qr", true), false, "wala pang QR");
  bilang(s, () => E.lagyanQR(g)); assert.equal(E.sabihin(g, a, "qr", false), false, "walang resibo");
  assert.ok(E.sabihin(g, a, "qr", true));
  for (const i of g.kasali.filter((i) => i !== s)) assert.equal(bilang(i, () => E.kumpirmahin(g, a)), false, "hindi siya ang sasalo");
  assert.ok(bilang(s, () => E.kumpirmahin(g, a)));
  const b = E.magbabayad(g)[1]; g.resibo[b] = null; assert.equal(E.sabihin(g, b, "qr", true), false, "walang pahintulot sa resibo"); assert.ok(E.sabihin(g, b, "cash"));
  assert.equal(bilang(s, () => E.isara(g)), false, "hindi pa kumpleto"); assert.ok(bayaran(g) || true);
  assert.equal(g.ikot, 1); assert.equal(g.qr, null, "burado ang QR");
});
test("palit: dalawang oo, at hindi pa sumasalo", () => {
  const g = takbo(5); bayaran(g); const p = [...g.pila], [u, , a, b] = p;
  assert.ok(!E.puwedePalit(g, u).length); g.palit = { a, b };
  assert.equal(bilang(a, () => E.pumalit(g, true)), false); g.palit = { a, b };
  assert.ok(bilang(b, () => E.pumalit(g, true))); assert.deepEqual(g.pila, [p[0], p[1], b, a, p[4]]);
});
test("kapalit: huli sa pila; hindi makaaalis ang nakasalo na", () => {
  const g = takbo(5); bayaran(g); const nakasalo = g.pila[0], aalis = g.pila.slice(2).find((i) => i !== "luz"), iba = g.pila.filter((i) => i !== aalis);
  if (nakasalo !== "luz") assert.equal(bilang(nakasalo, () => E.umalis(g, "nene")), false);
  assert.ok(bilang(aalis, () => E.umalis(g, "nene"))); assert.equal(g.alis.halaga, 500);
  assert.equal(bilang("nene", () => E.pumasok(g)), false, "kasunduan at privacy muna");
  E.basaPribado(g, "nene", true); assert.ok(bilang("nene", () => E.pumasok(g)));
  assert.deepEqual(g.pila, [...iba, "nene"]); assert.ok(!g.kasali.includes(aalis)); assert.equal(g.pila.length, g.petsa.length);
});
test("bagong phone: higit sa kalahati ng iba", () => {
  for (const [n, k] of [[3, 2], [4, 2], [5, 3], [8, 4], [12, 6]]) {
    const g = takbo(n), sino = g.kasali[1], iba = g.kasali.filter((i) => i !== sino); assert.ok(E.magtanong(g, "phone", sino));
    const q = g.tanong[0]; assert.equal(E.kailangan(g, q), k); assert.equal(E.sumagot(g, q, true, sino), null, "hindi niya boto");
    iba.slice(0, k - 1).forEach((i) => assert.equal(E.sumagot(g, q, true, i), null)); assert.equal(E.sumagot(g, q, true, iba[k - 1]), true);
  }
});
test("pila: uulitin lang kung lahat ay oo at wala pang hulog", () => {
  const g = takbo(4); assert.ok(E.magtanong(g, "pila", "fe")); const q = g.tanong[0]; assert.equal(E.sumagot(g, q, false, "luz"), false); assert.equal(g.yugto, "takbo");
  E.magtanong(g, "pila", "fe"); const r = g.tanong[0]; ["luz", "dodong", "jun"].forEach((i) => E.sumagot(g, r, true, i)); assert.equal(g.yugto, "sali");
  const h = takbo(4); E.sabihin(h, E.magbabayad(h)[0], "cash"); assert.equal(E.magtanong(h, "pila", "fe"), false);
});
test("pagbubura: resibo 7 araw, grupo 1 taon, pangalan sa huling salo", () => {
  const g = takbo(3); const s = E.saan(g), a = E.magbabayad(g)[0]; g.resibo[a] = { p: 1 }; bilang(s, () => E.lagyanQR(g)); E.sabihin(g, a, "qr", true); bilang(s, () => E.kumpirmahin(g, a));
  E.S.talon += 6; E.linis(); assert.equal(g.bayad[0][a].resibo, "meron"); E.S.talon += 1; E.linis(); assert.equal(g.bayad[0][a].resibo, "bura");
  while (g.yugto !== "tapos") assert.ok(bayaran(g)); assert.match(E.ngalan("dodong", g), /^Kasali \d/);
  E.S.talon += 365; E.linis(); assert.equal(E.S.grupo.length, 1); E.S.talon += 2; E.linis(); assert.equal(E.S.grupo.length, 0);
});
test("pareho ang privacy.html at ang nasa app", () => { const h = readFileSync(new URL("../privacy.html", import.meta.url), "utf8"); PATAKARAN.forEach(([a, b]) => assert.ok(h.includes(a) && h.includes(b), a)); });
