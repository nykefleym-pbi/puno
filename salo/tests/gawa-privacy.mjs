// Gumagawa ng privacy.html mula sa js/kasunduan.js: node tests/gawa-privacy.mjs
import { writeFileSync } from "node:fs";
import { PATAKARAN } from "../js/kasunduan.js";
writeFileSync(new URL("../privacy.html", import.meta.url), `<!DOCTYPE html>
<html lang="tl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Salò: Privacy Policy</title><link rel="stylesheet" href="style.css">
<style>main{max-width:640px;margin:0 auto;padding:28px 20px 60px}section{margin-top:22px}h1{font:400 38px/1.05 var(--display)}h2{font:400 22px/1.2 var(--display);margin-bottom:4px}p{line-height:1.5}</style>
<main><h1>Privacy Policy ng Salò</h1><p>Burador. Babasahin pa ito ng abogado bago buksan ang Salò.</p>
${PATAKARAN.map(([a, b]) => `<section><h2>${a}</h2><p>${b}</p></section>`).join("\n")}
</main></html>
`);
