// Mga larawan: kasali, bayong, jeep, banderitas at logo. Ang mga .webp ay galing sa iisang kamay ng mga larawan ng Punô.

// Gawa-gawa lahat. Walang totoong tao rito. Ang `d` ay kulay ng pantalon.
export const TAO = {
  luz: { n: "Ate Luz", d: "#3a2f33" }, dodong: { n: "Kuya Dodong", d: "#2f3550" }, fe: { n: "Nanay Fe", d: "#5b3a2a" }, jun: { n: "Junjun", d: "#3a2f33" },
  baby: { n: "Tita Baby", d: "#4b2579" }, ben: { n: "Mang Ben", d: "#2f3550" }, inday: { n: "Inday", d: "#3a2f33" }, carlo: { n: "Carlo", d: "#4a5568" },
  nene: { n: "Nene", d: "#4b2579" }, tonyo: { n: "Tonyo", d: "#2f3550" }, cora: { n: "Lola Cora", d: "#5b3a2a" }, paeng: { n: "Paeng", d: "#3a2f33" },
};
export const larawan = (n, k = "", alt = "") => `<img class="${k}" src="pics/${n}.webp" alt="${alt}" draggable="false">`;
export const mukha = (id) => larawan(`m-${id}`, "mukha");
/** Buong tao. Hiwalay ang paa para makatakbo. */
export const tao = (id) => `<i class="tao"><svg viewBox="0 0 60 26" aria-hidden="true"><g fill="none" stroke="${TAO[id]?.d}" stroke-width="10" stroke-linecap="round"><path class="paa paa-k" d="M22 2V18"/><path class="paa paa-d" d="M38 2V18"/></g></svg>${larawan(`b-${id}`)}</i>`;
/** Kumikilos sa agawan base: handa, abot, saya, o takbo. Nakahanda na rin ang dalawang larawan ng pagtakbo para sa paglipat. */
export const kilos = (id, k) => `<i class="kilos k-${k}">${k === "takbo" ? "" : larawan(`k-${id}-${k}`, "tindig")}${larawan(`k-${id}-takbo`, "t1")}${larawan(`k-${id}-takbo2`, "t2")}</i>`;
/** Ang bayong, mas puno kapag mas marami na ang bayad. Mula 0 hanggang 1 ang `laman`. */
export const bayong = (laman = 1, k = "bayong") => larawan(`bayong-${laman >= 1 ? 3 : laman >= 0.5 ? 2 : laman > 0 ? 1 : 0}`, k);

const BANDERA = [["#d8371a", "#a82410"], ["#3d8a2c", "#28641c"], ["#6b3fb5", "#4b2579"], ["#12858a", "#0a5c60"], ["#c23f6b", "#93264c"], ["#1c69b8", "#124a86"]];
export const banderitas = () => {
  let o = "";
  for (let i = 0; i < 13; i++) { const t = (i + 0.5) / 13, x = 400 * t, y = 4 + 52 * t * (1 - t), r = (Math.atan(52 * (1 - 2 * t) / 400) * 180) / Math.PI, [c, d] = BANDERA[i % 6]; o += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})"><path d="M-12 0H12L0 27Z" fill="${c}"/><path d="M3.500 0H12L0 27Z" fill="${d}"/></g>`; }
  return `<svg class="banderitas" viewBox="0 0 400 46" preserveAspectRatio="none" aria-hidden="true">${o}<path d="M0 4Q200 30 400 4" fill="none" stroke="#4a2b20" stroke-width="1.500"/></svg>`;
};

/** Salò: ang tuldik na paiwa ay perang papel na nahuhulog. */
export const logo = (kulay = "#1d191b") => `<svg class="logo" viewBox="0 0 244 122" role="img" aria-label="Salò, Pinoy Paluwagan"><g fill="${kulay}"><text x="122" y="86" text-anchor="middle" font-family="Bitter" font-size="92" letter-spacing="-3">Salo</text><text x="122" y="115" text-anchor="middle" font-family="Alegreya Sans" font-weight="700" font-size="16" letter-spacing="1.800">PINOY PALUWAGAN</text><path d="M4 108H32V111H4ZM212 108H240V111H212Z"/></g><g transform="translate(169 19) rotate(28)"><path d="M-19 -9.500H19V9.500H-19Z" fill="#ffc21c"/><path d="M4 -9.500H19V9.500H-3Z" fill="#e59a0c"/><circle r="5.500" fill="#fff6e6"/><path d="M-15 -6H-9M9 6H15" stroke="#8a5200" stroke-width="2"/></g></svg>`;

const G = { // maliliit na guhit sa mga pindutan
  balik: "M15 4L7 12L15 20", sara: "M5 5L19 19M19 5L5 19", tsek: "M4 13l5 5L20 6",
  ngayon: "M5 10h14l-2 10H7zM8 10c0-7 8-7 8 0", biyahe: "M3 7h13l4 5v5H3zM3 12h17M7 18.500v.5M16 18.500v.5", grupo: "M8 11a3.500 3.500 0 1 0 0-7a3.500 3.500 0 0 0 0 7zM2 20c0-8 12-8 12 0M16.500 11a3 3 0 1 0 0-6M17 14c3 0 5 2 5 6",
  kampana: "M12 4c-4 0-5 3-5 7c0 3-1 4-2 6h14c-1-2-2-3-2-6c0-4-1-7-5-7zM10 20h4", dagdag: "M12 4V20M4 12H20",
};
export const guhit = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${G[n]}" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
