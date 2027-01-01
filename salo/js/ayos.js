// Ang pagkakasunod: bunutan, boto at laro. Lahat dito ay puwedeng ulitin ng kahit sinong phone para makita kung pareho ang lalabas.

const K = [];
{
  const prime = (n) => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  for (let n = 2; K.length < 64; n++) if (prime(n)) K.push((Math.cbrt(n) % 1) * 2 ** 32 | 0);
}
const H0 = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];

/** SHA-256 ng isang salita, sa hex. Sarili para gumana kahit walang crypto.subtle. */
export function sha256(text) {
  const b = [...new TextEncoder().encode(text)];
  const bits = b.length * 8;
  b.push(0x80);
  while (b.length % 64 !== 56) b.push(0);
  for (let i = 7; i >= 0; i--) b.push(Math.floor(bits / 2 ** (8 * i)) & 255);
  const h = H0.slice();
  const r = (x, n) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < b.length; o += 64) {
    const w = [];
    for (let i = 0; i < 64; i++) {
      if (i < 16) { w[i] = (b[o + i * 4] << 24) | (b[o + i * 4 + 1] << 16) | (b[o + i * 4 + 2] << 8) | b[o + i * 4 + 3]; continue; }
      const p = w[i - 15], q = w[i - 2];
      w[i] = (w[i - 16] + (r(p, 7) ^ r(p, 18) ^ (p >>> 3)) + w[i - 7] + (r(q, 17) ^ r(q, 19) ^ (q >>> 10))) | 0;
    }
    let [a, c, d, e, f, g, j, k] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (k + (r(f, 6) ^ r(f, 11) ^ r(f, 25)) + ((f & g) ^ (~f & j)) + K[i] + w[i]) | 0;
      const t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & c) ^ (a & d) ^ (c & d))) | 0;
      k = j; j = g; g = f; f = (e + t1) | 0; e = d; d = c; c = a; a = (t1 + t2) | 0;
    }
    [a, c, d, e, f, g, j, k].forEach((v, i) => { h[i] = (h[i] + v) | 0; });
  }
  return h.map((v) => (v >>> 0).toString(16).padStart(8, "0")).join("");
}

/** Lihim na numero mula sa phone. */
export function lihim() {
  const a = new Uint8Array(16);
  crypto.getRandomValues(a);
  return [...a].map((x) => x.toString(16).padStart(2, "0")).join("");
}

/** Pila mula sa lihim at sa tapik ng bawat isa. Parehong laman, parehong pila. */
export function hanay(seed, taps) {
  const ids = Object.keys(taps).sort();
  const halo = sha256(seed + "|" + ids.map((i) => i + ":" + taps[i]).join("|"));
  const out = ids.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = parseInt(sha256(halo + ":" + i).slice(0, 12), 16) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Totoo ba ang bunutan? Tinitingnan ang selyo at inuulit ang bunot. */
export const suriin = (p) => sha256(p.seed) === p.selyo && hanay(p.seed, p.taps).join() === p.hanay.join();

/** Boto: tatlong pangalan bawat balota, 3-2-1 puntos, bawal ang sarili. Ang bunutan ang pumuputol sa tabla. */
export function bilangin(balota, bunot) {
  const pts = Object.fromEntries(bunot.map((i) => [i, 0]));
  for (const [sino, pili] of Object.entries(balota))
    [...new Set(pili)].filter((p) => p !== sino && p in pts).slice(0, 3).forEach((p, i) => { pts[p] += 3 - i; });
  return { pts, pila: ayon(pts, bunot) };
}

/** Mataas muna; kapag tabla, kung sino ang nauna sa bunutan. */
export const ayon = (pts, bunot) => bunot.slice().sort((a, b) => pts[b] - pts[a] || bunot.indexOf(a) - bunot.indexOf(b));
