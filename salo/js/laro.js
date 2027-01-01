// Saluhan: ang pisika ng larong pansalo. Walang drowing dito, para maulit sa kahit saan ang parehong laro.
// Totoong galaw: may bigat ang barya at tumatalbog at gumugulong; ang papel ay sinasalo ng hangin kaya pumapagaspas.
// Pare-pareho sa lahat ng phone: laki ng mundo, bilis ng bag, oras, at kung ano ang mahuhulog at kailan.

export const LAPAD = 360, TAAS = 600;
export const BAG = { lapad: 108, ilalim: 90, labi: 424, sahig: 562, kapal: 5, bilis: 640 };
export const SEGUNDO = 20;
const TIK = 30, HATI = 6, DT = 1 / (TIK * HATI), G = 560;
const BARYA = 8.5, KALAHATI = 17, NIPIS = 2.8; // laki ng barya; kalahating haba at kapal ng papel
const BILOG_PAPEL = [-14.2, -9.5, -4.7, 0, 4.7, 9.5, 14.2];

/** Numerong sunod-sunod mula sa isang salita (mulberry32). */
export function sapalaran(text) {
  let a = 2166136261;
  for (let i = 0; i < text.length; i++) a = Math.imul(a ^ text.charCodeAt(i), 16777619);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Lahat ng mahuhulog, alam na bago magsimula. */
export function ulan(binhi, segundo = SEGUNDO) {
  const r = sapalaran(binhi), out = [];
  let t = 0.5, x = LAPAD / 2;
  const gilid = 30;
  while (t < segundo - 3.2) {
    const nais = gilid + r() * (LAPAD - 2 * gilid), layo = 215; // laging abot ng bag ang kasunod
    x += Math.max(-layo, Math.min(layo, nais - x));
    const papel = r() < 0.3;
    out.push({ t, x: Math.round(x), uri: papel ? "papel" : "barya", ika: Math.floor(r() * 5), vx: (r() - 0.5) * 70, w: (r() - 0.5) * 5, a: (r() - 0.5) * (papel ? 1.4 : 6) });
    t += 0.56 - 0.22 * (t / segundo) + r() * 0.16;
  }
  return out;
}

export class Laro {
  constructor(binhi, segundo = SEGUNDO) {
    this.segundo = segundo;
    this.ulan = ulan(binhi, segundo);
    this.sunod = 0; this.tik = 0;
    this.bag = { x: LAPAD / 2, v: 0 };
    this.laman = []; // mga bagay na gumagalaw
    this.tama = []; // tunog ngayong tik: {uri, lakas}
  }

  get oras() { return this.tik / TIK; }
  get tapos() { return this.oras >= this.segundo; }
  get nasalo() { return this.laman.filter((b) => b.loob); }
  puntos() { return this.nasalo.reduce((n, b) => n + (b.uri === "papel" ? 3 : 1), 0); }

  /** Isang tik (1/30 segundo). Ang `saan` ay kung nasaan ang daliri. */
  hakbang(saan) {
    if (this.tapos) return;
    const saanX = Math.min(LAPAD - BAG.lapad / 2, Math.max(BAG.lapad / 2, Math.round(saan)));
    this.tama = [];
    for (let i = 0; i < HATI; i++) this.#hati(saanX, this.oras + i * DT);
    this.tik++;
  }

  #hati(saanX, t) {
    const bag = this.bag;
    const nais = Math.max(-BAG.bilis, Math.min(BAG.bilis, (saanX - bag.x) * 15));
    bag.v += Math.max(-7000 * DT, Math.min(7000 * DT, nais - bag.v));
    bag.x += bag.v * DT;

    while (this.sunod < this.ulan.length && this.ulan[this.sunod].t <= t) {
      const u = this.ulan[this.sunod++], papel = u.uri === "papel";
      const m = papel ? 0.3 : 1;
      this.laman.push({
        uri: u.uri, ika: u.ika, x: u.x, y: -24, vx: u.vx, vy: papel ? 20 : 60, a: u.a, w: u.w, loob: false, wala: false,
        im: 1 / m, ii: 1 / (papel ? (m * (2 * KALAHATI) ** 2) / 12 : 0.5 * m * BARYA * BARYA),
        r: papel ? NIPIS : BARYA, abot: papel ? KALAHATI : BARYA, puntos: papel ? BILOG_PAPEL : [0],
      });
    }

    for (const b of this.laman) this.#hangin(b);
    const dikit = this.#dikitan();
    for (let k = 0; k < 7; k++) for (const c of dikit) this.#tulak(c);
    for (const b of this.laman) {
      b.x += b.vx * DT; b.y += b.vy * DT; b.a += b.w * DT;
      const dati = b.loob, kalahati = BAG.lapad / 2 - BAG.kapal;
      if (!b.loob && b.y > BAG.labi && b.y < BAG.labi + 26 && Math.abs(b.x - bag.x) < kalahati) b.loob = true;
      if (b.loob && b.y < BAG.labi - 4) b.loob = false; // tumalbog palabas, o umapaw
      if (b.loob && !dati) this.tama.push({ uri: b.uri, lakas: Math.min(1, Math.abs(b.vy) / 420) });
    }
    this.laman = this.laman.filter((b) => b.y < TAAS + 40);
  }

  #hangin(b) {
    b.vy += G * DT;
    if (b.uri === "barya") { const v = Math.hypot(b.vx, b.vy); b.vx -= b.vx * v * 0.0006 * DT; b.vy -= b.vy * v * 0.0006 * DT; }
    else if (!b.loob) {
      // Manipis na papel: malakas ang hangin sa lapad, mahina sa gilid, at pinaiikot siya ng pagdulas.
      const c = Math.cos(b.a), s = Math.sin(b.a);
      const u = b.vx * c + b.vy * s, n = -b.vx * s + b.vy * c, v = Math.hypot(u, n);
      const du = -u * v * 0.0032, dn = -n * v * 0.034;
      b.vx += (du * c - dn * s) * DT; b.vy += (du * s + dn * c) * DT;
      b.w += (-0.0042 * u * n - b.w * (1.1 + v * 0.006)) * DT;
    }
    if (b.loob) { // kumikiskis sa hinabing bag ang nasa loob
      b.vx += (this.bag.v - b.vx) * 1.6 * DT; b.vy -= b.vy * 0.8 * DT; b.w -= b.w * 3 * DT;
    }
  }

  #dikitan() {
    const out = [], L = this.laman, bag = this.bag;
    const mga = L.map((b) => { const c = Math.cos(b.a), s = Math.sin(b.a); return b.puntos.map((p) => [b.x + p * c, b.y + p * s]); });
    const lagay = (a, b, x, y, nx, ny, lalim, talbog, kiskis) => {
      const rax = x - a.x, ray = y - a.y, rbx = b ? x - b.x : 0, rby = b ? y - b.y : 0;
      const na = rax * ny - ray * nx, nb = rbx * ny - rby * nx, ta = rax * nx + ray * ny, tb = rbx * nx + rby * ny;
      const kn = a.im + na * na * a.ii + (b ? b.im + nb * nb * b.ii : 0), kt = a.im + ta * ta * a.ii + (b ? b.im + tb * tb * b.ii : 0);
      const c = { a, b, nx, ny, rax, ray, rbx, rby, mn: 1 / kn, mt: 1 / kt, jn: 0, jt: 0, kiskis, gusto: 0 };
      const vn = this.#bilis(c)[0];
      c.gusto = (vn < -60 ? -vn * talbog : 0) + Math.min(45, Math.max(0, lalim - 0.4) * 14);
      out.push(c);
    };
    // Ang patayo papasok sa pader: nx,ny ay laging palayo sa pader, papunta sa bagay.
    const hilig = (BAG.lapad - BAG.ilalim) / 2 / (BAG.sahig - BAG.labi), haba = Math.hypot(1, hilig);
    L.forEach((b, i) => {
      const talbog = b.uri === "barya" ? 0.34 : 0.05;
      if (b.y > BAG.labi - 40) for (const [x, y] of mga[i]) {
        for (const g of [-1, 1]) {
          const lx = bag.x + g * (BAG.lapad / 2 - BAG.kapal / 2), dx = x - lx, dy = y - BAG.labi, r = b.r + BAG.kapal / 2, l = Math.hypot(dx, dy);
          if (l < r && l > 0.01 && (!b.loob || y < BAG.labi)) lagay(b, null, x - (dx / l) * b.r, y - (dy / l) * b.r, dx / l, dy / l, r - l, talbog, 0.35);
          if (y <= BAG.labi || y > BAG.sahig + b.r) continue;
          const pader = lx - g * (y - BAG.labi) * hilig, loob = (g * (pader - x)) / haba; // layo mula sa pader, positibo kung nasa loob
          if (b.loob) { const lalim = b.r + BAG.kapal / 2 - loob; if (lalim > 0) lagay(b, null, x + g * b.r, y, -g / haba, -hilig / haba, lalim, talbog * 0.4, 0.45); }
          else { const lalim = b.r + BAG.kapal / 2 + loob; if (lalim > 0 && loob < 14) lagay(b, null, x - g * b.r, y, g / haba, hilig / haba, lalim, 0.3, 0.2); }
        }
        if (b.loob && y > BAG.sahig - b.r - 3) lagay(b, null, x, y + b.r, 0, -1, y + b.r + 3 - BAG.sahig, talbog * 0.35, 0.6);
      }
      for (let j = i + 1; j < L.length; j++) {
        const o = L[j], abot = b.abot + o.abot + 2;
        if (b.loob !== o.loob && Math.min(b.y, o.y) < BAG.labi - 60) continue;
        if (Math.abs(b.x - o.x) > abot || Math.abs(b.y - o.y) > abot) continue;
        const r = b.r + o.r;
        for (const p of mga[i]) for (const q of mga[j]) {
          const dx = p[0] - q[0], dy = p[1] - q[1], l = Math.hypot(dx, dy);
          if (l < r && l > 0.01) lagay(b, o, q[0] + (dx / l) * o.r, q[1] + (dy / l) * o.r, dx / l, dy / l, r - l, b.uri === "barya" && o.uri === "barya" ? (b.loob && o.loob ? 0.1 : 0.3) : 0.03, 0.4);
        }
      }
    });
    return out;
  }

  #bilis(c) {
    const { a, b } = c;
    const vx = a.vx - a.w * c.ray - (b ? b.vx - b.w * c.rby : this.bag.v), vy = a.vy + a.w * c.rax - (b ? b.vy + b.w * c.rbx : 0);
    return [vx * c.nx + vy * c.ny, -vx * c.ny + vy * c.nx];
  }

  #tulak(c) {
    const { a, b } = c, bigay = (px, py) => {
      a.vx += px * a.im; a.vy += py * a.im; a.w += (c.rax * py - c.ray * px) * a.ii;
      if (b) { b.vx -= px * b.im; b.vy -= py * b.im; b.w -= (c.rbx * py - c.rby * px) * b.ii; }
    };
    let j = Math.max(0, c.jn + (c.gusto - this.#bilis(c)[0]) * c.mn), d = j - c.jn;
    c.jn = j; bigay(d * c.nx, d * c.ny);
    const m = c.kiskis * c.jn;
    j = Math.max(-m, Math.min(m, c.jt - this.#bilis(c)[1] * c.mt)); d = j - c.jt;
    c.jt = j; bigay(-d * c.ny, d * c.nx);
  }
}

/** Ulitin ang laro mula sa naitalang galaw. Ito ang patunay ng puntos. */
export function ulitin(binhi, galaw, segundo = SEGUNDO) {
  const l = new Laro(binhi, segundo);
  for (let i = 0; !l.tapos; i++) l.hakbang(galaw[i] ?? galaw.at(-1) ?? LAPAD / 2);
  return l;
}

/** Kunwaring kasali: hinahabol ang pinakamalapit nang bumagsak. Mas mababa ang `galing`, mas nahuhuli. */
export function kunwari(binhi, sino, galing, segundo = SEGUNDO) {
  const l = new Laro(binhi, segundo), r = sapalaran(binhi + sino), galaw = [];
  let x = LAPAD / 2;
  while (!l.tapos) {
    if (l.tik % Math.round(3 + (1 - galing) * 12) === 0) {
      // Ang unang darating sa labi ng bag na aabutan pa niya.
      const darating = (o) => { const h = BAG.labi - 8 - o.y; return o.uri === "papel" ? h / 175 : (Math.sqrt(o.vy * o.vy + 2 * G * h) - o.vy) / G; };
      const b = l.laman.filter((o) => !o.loob && o.y < BAG.labi - 8).map((o) => ({ o, t: darating(o) }))
        .filter(({ o, t }) => Math.abs(o.x - l.bag.x) - 42 < BAG.bilis * (t + 0.05)).sort((p, q) => p.t - q.t)[0];
      if (b) x = b.o.x + (b.o.uri === "barya" ? b.o.vx * b.t : 0) + (r() - 0.5) * (1 - galing) * 190;
    }
    galaw.push(Math.round(x));
    l.hakbang(x);
  }
  return { puntos: l.puntos(), galaw };
}
