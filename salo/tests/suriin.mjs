import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { sha256, hanay, suriin, bilangin, ayon } from "../js/ayos.js";
import { Laro, ulitin, kunwari, BAG, LAPAD, ulan } from "../js/laro.js";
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
test("laro: pareho ang ulit, walang tumatagos sa bag, mas magaling mas marami", () => {
  const k = kunwari("b1", "x", 0.9);
  assert.equal(ulitin("b1", k.galaw).puntos(), k.puntos);
  const l = new Laro("b2"); let i = 0;
  while (!l.tapos) {
    l.hakbang(LAPAD / 2 + Math.sin(i++ / 6) * 130); // niyuyugyog nang malakas
    for (const b of l.laman) {
      assert.ok(Number.isFinite(b.x + b.y + b.a));
      if (b.loob) assert.ok(b.y < BAG.sahig + 4 && Math.abs(b.x - l.bag.x) < BAG.lapad / 2 + 4, `tumagos ${b.uri} ${b.x - l.bag.x} ${b.y}`);
    }
  }
  const avg = (g) => [1, 2, 3, 4, 5, 6].reduce((n, s) => n + kunwari("s" + s, "x", g).puntos, 0) / 6;
  const [h, m, w] = [avg(0.95), avg(0.5), ulitin("s1", [LAPAD / 2]).puntos()];
  console.log({ magaling: h, katamtaman: m, hindiGumalaw: w, lahat: ulan("s1").length });
  assert.ok(h > m && m > w);
});
