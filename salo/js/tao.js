// Mga drowing: mga kasali, ang bayong, ang logo at ang kunwaring QR. Patag na hugis, matigas ang gilid ng anino, walang outline.

// Gawa-gawa lahat. Walang totoong tao rito.
export const TAO = {
  luz: { n: "Ate Luz", buhok: "bob", b: "#2b2222", d: "#0f7c7d", dl: "#0a5658", h: 1 },
  dodong: { n: "Kuya Dodong", buhok: "gupit", b: "#2b2222", d: "#e8622a", dl: "#b94214" },
  fe: { n: "Nanay Fe", buhok: "pusod", b: "#d9d5d2", d: "#3f8a35", dl: "#28611f", h: 1, salamin: 1 },
  jun: { n: "Junjun", buhok: "tayo", b: "#3a2620", d: "#1868bd", dl: "#0f4786" },
  baby: { n: "Tita Baby", buhok: "kulot", b: "#4a2b20", d: "#d2497c", dl: "#9c2c57", h: 1 },
  ben: { n: "Mang Ben", buhok: "kalbo", b: "#8d8784", d: "#c92f13", dl: "#8f1c0c", bigote: 1 },
  inday: { n: "Inday", buhok: "haba", b: "#2b2222", d: "#f0b429", dl: "#c27a06", h: 1 },
  carlo: { n: "Carlo", buhok: "sumbrero", b: "#2b2222", d: "#1f2c6d", dl: "#131b48" },
  nene: { n: "Nene", buhok: "tirintas", b: "#3a2620", d: "#7cc0e8", dl: "#3d86b5", h: 1 },
  tonyo: { n: "Tonyo", buhok: "gupit", b: "#5a3a26", d: "#64a031", dl: "#3f6d1b", salamin: 1 },
  cora: { n: "Lola Cora", buhok: "pusod", b: "#f4f0ec", d: "#e6863b", dl: "#b25c18", h: 1, salamin: 1 },
  paeng: { n: "Paeng", buhok: "tayo", b: "#2b2222", d: "#8f2350", dl: "#64143a" },
};

const LIKOD = { // buhok sa likod ng mukha
  bob: '<path d="M15 24C15 8 49 8 49 24L50 41H14Z"/>',
  haba: '<path d="M15 24C15 7 49 7 49 24L52 52H12Z"/>',
  kulot: '<circle cx="17" cy="23" r="9"/><circle cx="47" cy="23" r="9"/><circle cx="15" cy="34" r="8"/><circle cx="49" cy="34" r="8"/><circle cx="32" cy="13" r="12"/>',
  pusod: '<circle cx="32" cy="5.500" r="7"/><path d="M16 28C14 8 50 8 48 28Z"/>',
  tirintas: '<path d="M16 26C14 8 50 8 48 26Z"/><path d="M14 30l-5 6 4 5-3 6 5 3 4-6-2-5 2-7zM50 30l5 6-4 5 3 6-5 3-4-6 2-5-2-7z"/>',
};
const HARAP = { // buhok sa noo
  bob: '<path d="M17 27C17 12 32 11 38 14C46 14 48 22 47 28C43 25 41 21 39 18C34 24 24 25 17 27Z"/>',
  haba: '<path d="M17 28C17 13 29 11 32 13C35 11 47 13 47 28C42 26 35 21 32 15C29 21 22 26 17 28Z"/>',
  kulot: '<path d="M18 24C20 14 28 13 32 16C36 13 44 14 46 24C42 19 38 21 36 19C33 22 30 22 28 19C25 22 21 20 18 24Z"/>',
  pusod: '<path d="M17 26C18 13 46 13 47 26C40 23 36 18 32 18C28 18 24 23 17 26Z"/>',
  tirintas: '<path d="M17 26C18 13 46 13 47 26C43 22 41 19 32 21C23 19 21 22 17 26Z"/>',
  gupit: '<path d="M16 28C13 9 36 7 41 11C49 11 50 20 48 28L46 22C40 21 33 21 26 18C22 20 19 22 18 23Z"/>',
  tayo: '<path d="M16 27L15 16L20 15L21 8L27 12L32 6L36 12L43 8L43 15L49 16L48 27L45 20H19Z"/>',
  kalbo: '<path d="M15 31C13 26 15 22 17 20L18 27ZM49 31C51 26 49 22 47 20L46 27Z"/>',
  sumbrero: '<path d="M15 21C15 6 49 6 49 21Z" fill="#c92f13"/><path d="M36 21H58C58 17 52 16 46 16Z" fill="#8f1c0c"/>',
};

/** Buong tao, 64 × 96. May bayong kapag siya ang sasalo. */
export const tao = (id, { bayong: may = false } = {}) => {
  const t = TAO[id] || TAO.luz;
  return `<svg class="tao" viewBox="0 -4 64 100" aria-hidden="true">
<g class="binti"><path class="paa paa-k" d="M26 76L24 91" stroke="#3a2f33" stroke-width="7" stroke-linecap="round"/><path class="paa paa-d" d="M38 76L40 91" stroke="#4d4046" stroke-width="7" stroke-linecap="round"/></g>
<path class="kamay-k" d="M19 54L11 68" stroke="${t.dl}" stroke-width="8" stroke-linecap="round"/><path class="kamay-d" d="M45 54L53 68" stroke="${t.dl}" stroke-width="8" stroke-linecap="round"/><circle cx="10" cy="70" r="4" fill="#f09a57"/><circle cx="54" cy="70" r="4" fill="#f09a57"/>
<path d="M17 80V58C17 48 25 46 32 46C39 46 47 48 47 58V80Z" fill="${t.d}"/><path d="M47 80V58C47 51 43 48 39 47C43 58 40 70 34 80Z" fill="${t.dl}"/><path d="M26 46L32 54L38 46Z" fill="#fff6e6"/><path d="M28 40H36V47L32 51L28 47Z" fill="#e58a48"/>
<g fill="${t.b}">${LIKOD[t.buhok] || ""}</g>
<circle cx="16.500" cy="29" r="3.500" fill="#f09a57"/><circle cx="47.500" cy="29" r="3.500" fill="#f09a57"/><path d="M17 24C17 14 47 14 47 24V31C47 39 40 44 32 44C24 44 17 39 17 31Z" fill="#fbb071"/>
<circle cx="22" cy="34" r="3.600" fill="#f2703a" opacity=".75"/><circle cx="42" cy="34" r="3.600" fill="#f2703a" opacity=".75"/>
<ellipse cx="26" cy="28.500" rx="1.700" ry="2.400" fill="#1d191b"/><ellipse cx="38" cy="28.500" rx="1.700" ry="2.400" fill="#1d191b"/><path d="M32 29L34 33H31Z" fill="#e07b3c"/>
<path d="M27 36H37C37 41 27 41 27 36Z" fill="#7c1f14"/><path d="M28 36H36V37.500H28Z" fill="#fff6e6"/>
${t.bigote ? `<path d="M25 35.500C28 32.500 31 33.500 32 34.500C33 33.500 36 32.500 39 35.500C36 36 34 36 32 35.500C30 36 28 36 25 35.500Z" fill="${t.b}"/>` : ""}${t.salamin ? '<g fill="none" stroke="#1d191b" stroke-width="1.500"><circle cx="26" cy="28.500" r="5"/><circle cx="38" cy="28.500" r="5"/><path d="M31 28H33"/></g>' : ""}${t.h ? '<circle cx="16.500" cy="34" r="2" fill="#ffc21c"/><circle cx="47.500" cy="34" r="2" fill="#ffc21c"/>' : ""}
<g fill="${t.b}">${HARAP[t.buhok] || ""}</g>
${may ? `<g transform="translate(12 58) scale(.25)">${bayongLoob()}</g>` : ""}</svg>`;
};
/** Mukha lang, sa bilog. */
export const mukha = (id) => tao(id).replace(`viewBox="0 -4 64 100"`, 'viewBox="5 -4 54 54"').replace('class="tao"', 'class="mukha"');

/** Ang hinabing plastik na bayong, hati sa maliliit na parisukat. Ito rin ang bag sa laro. */
export const HABI = ["#d2497c", "#fff6e6", "#2d7d4f", "#fff6e6", "#5b2d91", "#fff6e6"];
export function habi(taas, ilalim, lalim, H = 12, B = 9) {
  const out = [], x = (u, v) => (u - 0.5) * (taas + (ilalim - taas) * v);
  for (let j = 0; j < B; j++) for (let i = 0; i < H; i++) {
    const a = i / H, b = (i + 1) / H, c = j / B, d = (j + 1) / B;
    const ibabaw = (i + j) % 2 === 0; // patayo o pahalang ang nasa ibabaw
    out.push({ p: [x(a, c), c * lalim, x(b, c), c * lalim, x(b, d), d * lalim, x(a, d), d * lalim], k: HABI[ibabaw ? i % 6 : (j * 2) % 6], lilim: !ibabaw, i, j });
  }
  return out;
}
const q = (p) => `M${p.slice(0, 2).map((n) => n.toFixed(1))}L${[2, 4, 6].map((i) => p.slice(i, i + 2).map((n) => n.toFixed(1)).join()).join("L")}Z`;
export const bayongLoob = () => {
  const c = habi(140, 116, 104);
  return `<g fill="none" stroke="#3c1a68" stroke-width="7"><path d="M38 44C38 -6 122 -6 122 44"/></g><g transform="translate(80 40)"><path d="M-70 0H70L58 104H-58Z" fill="#3c1a68"/>${c.map((s) => `<path d="${q(s.p)}" fill="${s.k}"/>`).join("")}<path d="M10 0H70L58 104H-20C6 70 14 34 10 0Z" fill="#3c1a68" opacity=".22"/><path d="M-74 -6H74L72 9H-72Z" fill="#5b2d91"/><path d="M14 -6H74L72 9H14Z" fill="#3c1a68"/></g><g fill="none" stroke="#d2497c" stroke-width="7" stroke-linecap="round"><path d="M34 50C34 2 126 2 126 50"/></g>`;
};
export const bayong = () => `<svg class="bayong" viewBox="0 0 160 150" aria-hidden="true">${bayongLoob()}</svg>`;

/** Salò: ang tuldik na paiwa ay perang papel na nahuhulog. */
export const logo = (kulay = "#1d191b") => `<svg class="logo" viewBox="0 0 244 122" role="img" aria-label="Salò, Pinoy Paluwagan"><g fill="${kulay}"><text x="0" y="86" font-family="Bitter" font-size="92" letter-spacing="-3">Salo</text><text x="40" y="115" font-family="Alegreya Sans" font-weight="700" font-size="16" letter-spacing="1.800">PINOY PALUWAGAN</text><path d="M4 108H32V111H4ZM212 108H240V111H212Z"/></g><g transform="translate(169 19) rotate(28)"><path d="M-19 -9.500H19V9.500H-19Z" fill="#ffc21c"/><path d="M4 -9.500H19V9.500H-3Z" fill="#e59a0c"/><circle r="5.500" fill="#fff6e6"/><path d="M-15 -6H-9M9 6H15" stroke="#8a5200" stroke-width="2"/></g></svg>`;

/** Kunwaring QR. May nakasulat na SUBOK at walang laman, kaya walang mapapadalhan. */
export const qr = (id) => {
  let a = [...id].reduce((n, c) => Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261), s = "";
  const N = 25, mata = (x, y) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0;
    if (!mata(x, y) && !(y > 9 && y < 15) && a >>> 31) s += `M${x} ${y}h1v1h-1z`;
  }
  const m = (x, y) => `<path d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z" fill-rule="evenodd"/>`;
  return `<svg class="qr" viewBox="-2 -2 29 29" role="img" aria-label="Halimbawang QR, hindi gumagana"><path d="M-2 -2h29v29h-29z" fill="#fff"/><g fill="#1d191b"><path d="${s}"/>${m(0, 0)}${m(18, 0)}${m(0, 18)}</g><text x="12.500" y="14.200" text-anchor="middle" font-family="Alegreya Sans" font-weight="700" font-size="4.800" fill="#b1230d">SUBOK</text></svg>`;
};
