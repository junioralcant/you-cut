// Folha de quadros sem renderizar o vídeo. COMP=Folha mostra o elenco, com número de quadro no lugar de segundo. Uso: node <skill>/scripts/quadros.mjs <projeto> <saida.jpg> <colunas> <t1> <t2> ...
import {createRequire} from "module"; import {execFileSync} from "child_process"; import fs from "fs"; import path from "path"; import os from "os";
const [P, saida, col, ...ts] = process.argv.slice(2);
if (!ts.length) { console.error("ERRO: uso: quadros.mjs <projeto> <saida.jpg> <colunas> <t1> ..."); process.exit(1); }
const out = path.resolve(saida), raiz = path.resolve(P);
process.chdir(raiz); // o Remotion acha o Chrome já baixado a partir da pasta atual
const req = createRequire(path.join(raiz, "package.json")), {bundle} = req("@remotion/bundler"), {selectComposition, renderStill, openBrowser} = req("@remotion/renderer");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "quadros-"));
const serveUrl = await bundle({entryPoint: path.join(raiz, "src/index.ts"), rootDir: raiz, publicDir: path.join(raiz, "public")}), b = await openBrowser("chrome"), composition = await selectComposition({serveUrl, id: process.env.COMP || "Cartoon", puppeteerInstance: b});
const fila = ts.map((t, i) => [i, +t]), um = async () => { for (let x; (x = fila.shift());) await renderStill({serveUrl, composition, puppeteerInstance: b, frame: Math.min(composition.durationInFrames - 1, process.env.COMP ? x[1] : Math.round(x[1] * 30)), output: path.join(tmp, `${String(x[0]).padStart(3, "0")}.jpeg`), imageFormat: "jpeg", scale: 0.3}); };
await Promise.all([um(), um(), um(), um()]); await b.close({silent: true});
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(tmp, "%03d.jpeg"), "-vf", `tile=${col}x${Math.ceil(ts.length / col)}:padding=4`, "-frames:v", "1", out]);
fs.rmSync(tmp, {recursive: true}); console.log(`QUADROS OK: ${out}`);
