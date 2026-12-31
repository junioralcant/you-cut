// Confere src/tomadas.ts: quem fala está em cena, tomadas curtas, ninguém sorri, sem língua, sem sobra do modelo. Uso: node conferir_tomadas.mjs <projeto>
import {createRequire} from "module"; import fs from "fs"; import path from "path"; import os from "os"; import {pathToFileURL} from "url";
const P = process.argv[2]; if (!P || !fs.existsSync(path.join(P, "src/tomadas.ts"))) { console.error("ERRO: uso: conferir_tomadas.mjs <projeto com src/tomadas.ts>"); process.exit(1); }
const raiz = path.resolve(P), nm = fs.realpathSync(path.join(raiz, "node_modules")), req = createRequire(path.join(nm, "@remotion/bundler/package.json")), esbuild = req("esbuild");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tomadas-")), sai = path.join(tmp, "t.mjs");
await esbuild.build({entryPoints: [path.join(raiz, "src/tomadas.ts")], bundle: true, format: "esm", outfile: sai, logLevel: "error"});
const {TOMADAS: T, LEG, CARTELA} = await import(pathToFileURL(sai)), D = JSON.parse(fs.readFileSync(path.join(raiz, "src/tempo.json"))).duracao; fs.rmSync(tmp, {recursive: true});
let er = 0, av = 0; const erro = (m) => { er++; console.log("ERRO:", m); }, aviso = (m) => { av++; console.log("AVISO:", m); }, s = (n) => n.toFixed(2);
const fim = (i) => T[i + 1]?.t ?? D, em = (t) => T.filter((x) => t >= x.t - 0.001).length - 1;
if (T[0].t !== 0) erro("a primeira tomada começa em 0");
T.forEach((x, i) => {
  const d = fim(i) - x.t; if (d <= 0) erro(`tomada ${i + 1} (${s(x.t)} s) fora de ordem`); else if (d < 0.4) aviso(`tomada ${i + 1} (${s(x.t)} s) dura só ${s(d)} s`);
  if (d > (i === T.length - 1 ? 5 : 2.8)) aviso(`tomada ${i + 1} (${s(x.t)} s) dura ${s(d)} s; cortar para a reação de quem ouve`);
  if (x.lugar === "porta" && x.abre === undefined) erro(`tomada ${i + 1}: porta sem "abre"`);
  for (const a of x.at) for (const k of a.k) {
    if (["sorriso", "riso", "meio"].includes(k.boca)) erro(`tomada ${i + 1}: ${a.q} sorri (boca "${k.boca}") em cena séria`);
    if (k.t && (k.t < x.t - 0.3 || k.t > fim(i))) aviso(`tomada ${i + 1}: gesto de ${a.q} em ${s(k.t)} s fica fora dela (${s(x.t)} a ${s(fim(i))})`);
  }
});
for (const [a, b, q, txt] of LEG) { const x = T[em(a + 0.12)]; if (!x.at.some((z) => z.q === q)) erro(`${s(a)} s: "${txt}" começa sem ${q} em cena`); }
if (LEG[0][0] > 0.15) erro("a primeira fala demora a entrar");
if (CARTELA.t > D) erro("CARTELA depois do fim");
for (const f of ["Bocas.tsx", "BocaFala.tsx"]) if (/E8697A|lingua/i.test(fs.readFileSync(path.join(raiz, "src", f), "utf8"))) erro(`${f} desenha língua; copiar o da skill`);
for (const f of ["src/tomadas.ts", "roteiro.py", "trilha.py"]) if (fs.readFileSync(path.join(raiz, f), "utf8").includes("TROCAR")) erro(`${f}: sobrou TROCAR do modelo`);
console.log(`${T.length} tomadas | média ${s(D / T.length)} s (aprovado: 1.42) | ${s(D)} s`); console.log(er ? `ERRO: ${er} problema(s)` : "TOMADAS OK", `| ${av} aviso(s)`); process.exit(er ? 1 : 0);
