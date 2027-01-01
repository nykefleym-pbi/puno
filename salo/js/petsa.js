// Petsa at pera. Ang petsa ay "2027-01-08" sa oras ng phone.
const BUWAN = ["Ene", "Peb", "Mar", "Abr", "May", "Hun", "Hul", "Ago", "Set", "Okt", "Nob", "Dis"];
const ARAW = ["Linggo", "Lunes", "Martes", "Miyerkules", "Huwebes", "Biyernes", "Sabado"];
const d = (s) => { const [y, m, a] = s.split("-").map(Number); return new Date(y, m - 1, a, 12); };
const s = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
export const ngayon = () => s(new Date());
export const dagdag = (p, n) => { const x = d(p); x.setDate(x.getDate() + n); return s(x); };
export const pagitan = (a, b) => Math.round((d(b) - d(a)) / 864e5);
export const maikli = (p) => `${BUWAN[d(p).getMonth()]} ${d(p).getDate()}`;
export const mahaba = (p) => `${ARAW[d(p).getDay()]}, ${maikli(p)}`;
export const may = (p) => `${maikli(p)}, ${d(p).getFullYear()}`;
export const araw = (p) => ARAW[d(p).getDay()];
export const piso = (n) => "₱" + Math.round(n).toLocaleString("en-US");

export const SKED = {
  lingguhan: { ngalan: "Linggo-linggo", tuwing: (p) => `tuwing ${araw(p)}` },
  kinsenas: { ngalan: "Kinsenas", tuwing: () => "tuwing ika-15 at katapusan" },
  buwanan: { ngalan: "Buwan-buwan", tuwing: (p) => `tuwing ika-${d(p).getDate()} ng buwan` },
};

/** Mga petsa ng salo, isa bawat kasali. */
export function mgaPetsa(sked, simula, n) {
  if (sked === "lingguhan") return Array.from({ length: n }, (_, i) => dagdag(simula, 7 * i));
  const x = d(simula), y = x.getFullYear(), m = x.getMonth();
  const huli = (k) => new Date(y, m + k + 1, 0, 12);
  if (sked === "buwanan") return Array.from({ length: n }, (_, i) => s(new Date(y, m + i, Math.min(x.getDate(), huli(i).getDate()), 12)));
  const out = [];
  for (let k = 0; out.length < n; k++) for (const p of [s(new Date(y, m + k, 15, 12)), s(huli(k))]) if (p >= simula && out.length < n) out.push(p);
  return out;
}

/** Kailan, sa salitang pang-araw-araw. */
export function kailan(p, ngayon) {
  const n = pagitan(ngayon, p);
  return n === 0 ? "ngayon" : n === 1 ? "bukas" : n > 1 ? `${n} araw pa` : n === -1 ? "kahapon" : `${-n} araw na ang nakalipas`;
}
