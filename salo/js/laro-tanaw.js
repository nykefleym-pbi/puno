// Ang drowing at hawak ng Saluhan. Ang pisika ay nasa laro.js.
import { Laro, LAPAD, TAAS, BAG, kunwari } from "./laro.js";
import { habi } from "./tao.js";

const TIK = 1000 / 30;
const larawan = (s) => { const i = new Image(); i.src = s; return i; };
let pics;
export const hiramin = () => (pics ||= { piso: larawan("pics/piso.webp"), pera: larawan("pics/pera.webp"), lit: larawan("pics/light-lit.webp") });
const hinabi = habi(BAG.lapad, BAG.ilalim, BAG.sahig - BAG.labi, 10, 9);

/** Iguhit ang isang sandali ng laro sa 360 × 600. */
export function iguhit(c, l, p) {
  c.fillStyle = "#5b2d91"; c.fillRect(0, 0, LAPAD, TAAS);
  c.fillStyle = "#7d4fc0"; c.beginPath(); c.moveTo(0, 0); c.lineTo(250, 0); c.lineTo(70, TAAS); c.lineTo(0, TAAS); c.fill();
  c.fillStyle = "#4a2379"; c.beginPath(); c.moveTo(LAPAD, 150); c.lineTo(LAPAD, TAAS); c.lineTo(190, TAAS); c.fill();
  c.fillStyle = "#3c1a68"; c.fillRect(0, BAG.sahig + 6, LAPAD, TAAS);
  const x = l.bag.x, y = BAG.labi, h = BAG.sahig - y, T = BAG.lapad / 2, I = BAG.ilalim / 2;
  const hawakan = (kulay, dy, w) => { c.strokeStyle = kulay; c.lineWidth = w; c.lineCap = "round"; c.beginPath(); c.moveTo(x - 31, y + 14); c.bezierCurveTo(x - 31, y - 48 + dy, x + 31, y - 48 + dy, x + 31, y + 14); c.stroke(); };
  hawakan("#3c1a68", -7, 5);
  c.fillStyle = "#2b114e"; c.beginPath(); c.moveTo(x - T, y); c.lineTo(x + T, y); c.lineTo(x + I, y + h + 3); c.lineTo(x - I, y + h + 3); c.fill();
  for (const loob of [true, false]) {
    for (const b of l.laman) if (b.loob === loob) bagay(c, b, p);
    if (!loob) continue;
    // Butas-butas ang harap, para makita kung gaano na karami.
    c.save(); c.translate(x, y);
    for (const s of hinabi) {
      const [x1, y1, x2, , x3, y3, x4] = s.p, dx = (x2 - x1) * 0.24, dy = (y3 - y1) * 0.26, pa = s.i % 2 === 0;
      if (s.j < 1) continue;
      c.fillStyle = s.k; c.globalAlpha = 0.9;
      if (pa) { c.beginPath(); c.moveTo(x1 + dx, y1); c.lineTo(x2 - dx, y1); c.lineTo(x3 - dx, y3); c.lineTo(x4 + dx, y3); c.fill(); }
      if (s.j % 2 === 0) { c.fillStyle = s.k; c.beginPath(); c.moveTo(x1, y1 + dy); c.lineTo(x2, y1 + dy); c.lineTo(x3, y3 - dy); c.lineTo(x4, y3 - dy); c.fill(); }
    }
    c.globalAlpha = 1;
    c.fillStyle = "#5b2d91"; c.fillRect(-T - 3, -3, 2 * T + 6, 12); c.fillStyle = "#9a6fd6"; c.fillRect(-T - 3, -3, T + 12, 12);
    c.restore();
  }
  hawakan("#d2497c", 0, 5);
}
function bagay(c, b, p) {
  c.save(); c.translate(b.x, b.y); c.rotate(b.a);
  if (b.uri === "barya") c.drawImage(p.piso, -b.r - 1, -b.r - 1, 2 * b.r + 2, 2 * b.r + 2);
  else {
    // Habang bumabagsak, humaharap at tumatagilid ang papel. Sa loob ng bag, nakahiga na.
    const t = b.loob ? 9 : 8 + 12 * Math.abs(Math.sin(b.y / 46 + b.ika)), L = 2 * b.abot + 2, w = p.pera.width / 5;
    c.drawImage(p.pera, b.ika * w, 0, w, p.pera.height / 2, -L / 2, -t / 2, L, t);
  }
  c.restore();
}

/** Buksan ang laro. Ibinabalik ang { puntos, galaw }, o null kapag umalis. */
export function maglaro(ugat, binhi, { ensayo, tunog }) {
  return new Promise((tapos) => {
    const p = hiramin(), kahon = document.createElement("div");
    kahon.className = "laro";
    kahon.innerHTML = `<div class="laro__ulo"><b id="l-puntos">0</b><span>${ensayo ? "Ensayo" : "Totoo na ito"}</span><b id="l-oras">20</b></div><canvas aria-label="Saluhan. Igalaw ang bayong pakaliwa o pakanan." tabindex="0"></canvas><div class="laro__gitna"></div>`;
    ugat.append(kahon);
    const cv = kahon.querySelector("canvas"), c = cv.getContext("2d"), gitna = kahon.querySelector(".laro__gitna"), kP = kahon.querySelector("#l-puntos"), kO = kahon.querySelector("#l-oras");
    const sukat = () => {
      const h = kahon.clientHeight - kahon.firstChild.offsetHeight, w = Math.min(kahon.clientWidth, 480, (h * LAPAD) / TAAS), r = Math.min(3, window.devicePixelRatio || 1);
      cv.style.width = w + "px"; cv.style.height = (w * TAAS) / LAPAD + "px"; cv.width = Math.round(w * r); cv.height = Math.round((w * r * TAAS) / LAPAD);
    };
    sukat(); addEventListener("resize", sukat);
    const l = new Laro(binhi), galaw = [];
    let daliri = LAPAD / 2, pindot = 0, rAF, huli = 0, tira = 0, simula = 0, patay = false;
    const hawak = (e) => { const r = cv.getBoundingClientRect(); daliri = ((e.clientX - r.left) / r.width) * LAPAD; e.preventDefault(); };
    kahon.addEventListener("pointerdown", (e) => { if (!e.target.closest("button")) hawak(e); }); kahon.addEventListener("pointermove", hawak);
    const tipa = (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { pindot = e.type === "keydown" ? d : pindot === d ? 0 : pindot; e.preventDefault(); } };
    addEventListener("keydown", tipa); addEventListener("keyup", tipa);
    const linis = () => { patay = true; cancelAnimationFrame(rAF); removeEventListener("resize", sukat); removeEventListener("keydown", tipa); removeEventListener("keyup", tipa); kahon.remove(); };

    const ikot = (t) => {
      if (patay) return;
      rAF = requestAnimationFrame(ikot);
      simula ||= t;
      const bago = 3 - Math.floor((t - simula) / 800);
      if (bago > 0) { gitna.innerHTML = `<strong>${bago}</strong>`; huli = t; }
      else {
        if (gitna.firstChild) gitna.replaceChildren();
        tira = Math.min(tira + t - huli, 120); huli = t; // kapag natigil ang phone, titigil din ang laro
        while (tira >= TIK && !l.tapos) {
          if (pindot) daliri = Math.max(0, Math.min(LAPAD, l.bag.x + pindot * 60));
          galaw.push(Math.round(daliri)); l.hakbang(galaw.at(-1)); tira -= TIK;
          for (const u of l.tama) tunog(u.uri === "papel" ? "papel" : "barya", 0.25 + 0.6 * u.lakas);
        }
      }
      c.setTransform(cv.width / LAPAD, 0, 0, cv.height / TAAS, 0, 0);
      iguhit(c, l, p);
      kP.textContent = l.puntos(); kO.textContent = Math.ceil(l.segundo - l.oras);
      if (l.tapos) {
        cancelAnimationFrame(rAF);
        const n = l.puntos(), b = l.nasalo.filter((o) => o.uri === "barya").length;
        gitna.innerHTML = `<div><h2 class="h1">${n} puntos</h2><p>${b} barya at ${l.nasalo.length - b} papel ang nasa bayong.</p><button type="button" class="btn btn--buo">${ensayo ? "Handa na ako" : "Tingnan ang pila"}</button></div>`;
        gitna.querySelector("button").onclick = () => { linis(); tapos({ puntos: n, galaw }); };
        gitna.querySelector("button").focus();
      }
    };
    cv.focus({ preventScroll: true });
    rAF = requestAnimationFrame(ikot);
  });
}

/** Maglalaro ang mga kunwaring kasali, isa-isa para hindi mabitin ang screen. */
export async function iba(binhi, mga, sabihin) {
  const out = {};
  for (const [k, id] of mga.entries()) {
    sabihin(`Naglalaro ang iba: ${k + 1} sa ${mga.length}`);
    await new Promise((r) => setTimeout(r, 30));
    out[id] = kunwari(binhi, id, 0.2 + ((id.charCodeAt(0) * 7 + id.length * 31) % 70) / 100).puntos;
  }
  return out;
}
