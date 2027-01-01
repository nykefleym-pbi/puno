// Ang paraan ng pagbabayad, hiwalay sa lahat para madaling palitan kapag may mas mabilis o mas ligtas kaysa sa QR.
// Nagpapaalala at nagtatala lang ang Salò. Sa labas nito nangyayari ang bayad.
import { larawan } from "./tao.js";

export const PARAAN = {
  qr: { ngalan: "QR", larawan: "telepono", sabi: "May resibo", resibo: true, galing: true }, // resibo: bawal kumpirmahin kung wala. galing: may ilalagay muna ang sasalo
  cash: { ngalan: "Cash", larawan: "sobre", sabi: "Abot sa kamay", resibo: false, galing: false },
};
/** Ano ang hakbang ng nagbabayad, sa tatlong salita. */
export const HAKBANG = ["I-save ang QR", "Buksan ang bank o e-wallet mo", "Bumalik dito, ilagay ang resibo"];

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
export const resibo = (halaga, mula, para, petsa) => `<div class="resibo" role="img" aria-label="Halimbawang resibo"><small>HALIMBAWANG RESIBO</small><b>${halaga}</b><span>${mula} → ${para}</span><span>${petsa}</span></div>`;
export const larawanNg = (p) => larawan(PARAAN[p].larawan, "lar");
