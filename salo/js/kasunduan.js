// Ang kasunduan at ang privacy. Dito lang nakasulat ang mga salita, para iisa ang nasa screen, sa talaan at sa PDF.
import { sha256 } from "./ayos.js";
import { piso, may, SKED, mgaPetsa } from "./petsa.js";

export const WAY = { bunutan: "bunutan", boto: "botohan" };

/** Ang buong kasunduan. Kasama na rito ang palit, kapalit at bagong phone, kaya hindi susog ang paggamit ng mga iyon. */
export function mgaTuntunin(g, host) {
  const n = g.kasali.length;
  return [
    ["Magkakakilala tayo", "Kilala ng bawat isa nang personal ang host at ang lahat ng kasali. Hindi kami mag-iimbita ng hindi namin kilala."],
    ["Ang hulog", `${piso(g.halaga)} bawat isa, ${SKED[g.sked].tuwing(g.simula)}, simula ${may(mgaPetsa(g.sked, g.simula, 1)[0])}, hanggang makasalo ang lahat ng ${n}.`],
    ["Ang salo", `Isang beses sasalo ang bawat isa, at pare-pareho: ${piso(g.halaga * n)}, kasama ang sarili niyang hulog. Walang tubo, walang bawas, at walang bayad sa host.`],
    ["Diretso ang bayad", "Diretso sa sasalo ang hulog. Hindi ito dadaan sa host o sa Salò. Puwedeng QR na may resibo, o cash."],
    ["Sino ang magkukumpirma", "Ang sasalo ang magkukumpirma kung natanggap na niya. Walang kumpirmasyon ang QR kapag walang resibo. Ang ayaw mag-upload ng resibo ay magbabayad nang cash."],
    ["Ang pila", `Pipiliin ang pila sa ${WAY[g.paraan]} kapag tinanggap na ng lahat ang kasunduang ito. Pagkatapos, naka-lock na ito. Kapag may reklamo sa pila bago ang unang hulog, uulitin lang ito kung oo ang lahat.`],
    ["Kapag magpapalit", "Puwedeng magpalit ng puwesto ang dalawang hindi pa sumasalo, kung pareho silang oo. Makikita ito ng lahat."],
    ["Kapag male-late", g.palugit ? `May ${g.palugit} araw na palugit. Magsasabi agad sa grupo ang male-late.` : "Walang palugit ang grupong ito. Magsasabi bago ang araw ng hulog ang male-late."],
    ["Kapag nakasalo na", "Tuloy ang hulog hanggang sa huling salo. Utang iyon sa mga hindi pa sumasalo, at hindi ito naipapasa sa iba nang walang oo ng lahat."],
    ["Kapag aalis", "Ang hindi pa sumasalo ay puwedeng magpapalit ng ibang tao. Tatanggapin muna ng kapalit ang kasunduang ito. Siya ang magiging huling sasalo, at aabante ang mga kasunod ng umalis. Ang mga naihulog na ng umalis ay babayaran sa kanya ng kapalit, silang dalawa ang mag-uusap. Kung walang kapalit, tuloy ang hulog niya."],
    ["Kapag nawala ang phone", "Babalik siya gamit ang code ng grupo. Makakapasok lang siya kapag kinumpirma ng higit sa kalahati ng ibang kasali na siya nga iyon. Kapag tatlo lang ang grupo, kailangan ang dalawa. Mawawalan ng bisa ang dating phone at ang dating QR."],
    ["Ang host", `Si ${host} ang gumawa ng grupo at tumutulong magpaalala. Nagbabayad at sumasalo rin siya. Hindi niya hawak ang pera at hindi niya sagot ang hulog ng iba.`],
    ["Ang Salò", "Paalala at talaan lang ang Salò. Hindi ito humahawak ng pera, hindi naniningil, at hindi nangangakong magbabayad ang lahat. Iniingatan nito ang record ng mga kasunduan, hulog at kumpirmasyon na puwedeng gamitin ng mga kasali para patunayan ang nangyari kapag may hindi pagkakasundo."],
    ["Ang data namin", "Grupo lang ang nakakakita. Ang pangalan ay nasa grupo hanggang sa huling salo. Ang QR ay binubura pagkatapos ng salo ng may-ari. Ang resibo ay binubura 7 araw matapos makumpirma. Ang record ng hulog at ang kasunduang ito, kasama ang pangalan ng mga tumanggap, ay itinatago nang 1 taon pagkatapos ng huling salo. Mas matagal lang kapag may hindi pa naaayos."],
    ["Kapag may babaguhin", "Kailangang tanggapin ulit ng lahat ang anumang babaguhin sa kasunduang ito. Hangga't hindi kumpleto, ang dati ang susundin."],
    ["Kapag hindi magkasundo", "Mag-uusap muna kami. Kapag hindi naayos, sa barangay, saka sa small claims."],
  ];
}
export const buongTeksto = (g, host, b) => [`KASUNDUAN SA PALUWAGAN: ${g.pangalan}`, `Bersyon ${b}`, ...mgaTuntunin(g, host).map(([a, t], i) => `${i + 1}. ${a}. ${t}`)].join("\n");
/** Hindi na nababago pagkagawa: ang eksaktong teksto at ang hash nito. */
export const ikulong = (g, host, b, p) => { const teksto = buongTeksto(g, host, b); return { b, p, palugit: g.palugit, teksto, hash: sha256(teksto) }; };
export const buoPa = (k) => sha256(k.teksto) === k.hash;

export const PRIBADO_B = 1;
/** Ang maikling privacy notice bago sumali: larawan, ano, hanggang kailan. */
export const NOTICE = [
  ["barkada", "Pangalan", "Hanggang sa huling salo"],
  ["telepono", "QR mo", "Habang ikaw ang sasalo"],
  ["sobre", "Resibo", "7 araw matapos makumpirma"],
  ["kasulatan", "Hulog at kasunduan", "1 taon pagkatapos ng huling salo"],
];
/** Sariling Privacy Policy ng Salò. Burador: kailangan pang basahin ng abogado at lagyan ng contact ng may-ari. */
export const PATAKARAN = [
  ["Ano ang Salò", "Bahagi ng Punô ang Salò, pero may sarili itong Privacy Policy dahil ibang data ang gamit nito. Nagpapaalala at nagtatala ito para sa paluwagan ng magkakakilala. Hindi ito humahawak ng pera."],
  ["Ano ang kinukuha", "Account ID at pangalang ipinapakita sa grupo. Sagot mo sa kasunduan: bersyon, eksaktong teksto, petsa at oras, at hash. Mga hulog at kumpirmasyon. QR mo kapag malapit ka nang sumalo. Resibo kung pumayag kang mag-upload. Ano ang gusto mong paalala."],
  ["Ano ang hindi kinukuha", "PIN, OTP, password, numero ng card, contacts at lokasyon. Hindi binabasa ng Salò ang laman ng bank o e-wallet mo."],
  ["Para saan", "Para mapaalalahanan ang grupo, maipakita kung sino ang bayad na, at may mabalikan kapag may hindi pagkakasundo. Walang ads at walang binebentang data."],
  ["Sino ang nakakakita", "Ang mga kasali sa grupo mo lang. Ang QR ay nakikita lang habang ikaw ang sasalo. Ang resibo ay nakikita mo at ng sasalo."],
  ["Gaano katagal", "Pangalan sa grupo: hanggang sa huling salo. Sa tinanggap na kasunduan lang ito maiiwan. QR: hanggang masara ang salo mo. Resibo: 7 araw matapos makumpirma. Hulog at tinanggap na kasunduan: 1 taon pagkatapos ng huling salo. May hindi pa naaayos: hanggang maayos at wala nang dahilan para itago. Binurang account: buburahin o aalisan ng pangalan ang hindi na kailangan."],
  ["Resibo", "Hiwalay ang pagpayag sa resibo. Puwede mong bawiin kahit kailan, at cash na ang bayad mo mula noon. Takpan ang balanse at account number bago mag-upload."],
  ["Mga karapatan mo", "Puwede mong hingin ang kopya ng data mo, ipatama ang mali, ipabura ang hindi na kailangan, tumutol, at magreklamo sa National Privacy Commission."],
  ["Edad", "Para sa 18 pataas lang ang Salò."],
  ["Kausapin kami", "Ilalagay rito ang pangalan at email ng may-ari ng Salò bago ito buksan sa publiko."],
];
