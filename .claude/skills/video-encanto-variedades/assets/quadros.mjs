// Folha de quadros sem renderizar o video. Uso (na pasta do projeto): node quadros.mjs [t1 t2 ...]  padrao: o meio de cada cena + final
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync } from "node:fs";
const R = JSON.parse(readFileSync("src/roteiro.json"));
const pad = [...R.cenas.map((c) => (c.tipo === "preco" ? c.ate - 0.6 : (c.de + c.ate) / 2)), R.final.inicio + 0.6, R.duracao - 0.8];
const T = process.argv.length > 2 ? process.argv.slice(2).map(Number) : pad;
if (T.some((t) => !(t >= 0 && t < R.duracao))) { console.error("ERRO: tempo fora do vídeo"); process.exit(1); }
rmSync("out/q", { recursive: true, force: true }); mkdirSync("out/q", { recursive: true });
const serveUrl = await bundle({ entryPoint: process.cwd() + "/src/index.ts" });
const b = await openBrowser("chrome"), composition = await selectComposition({ serveUrl, id: "Anuncio", puppeteerInstance: b });
let k = 0;
const um = async () => { while (k < T.length) { const i = k++; await renderStill({ serveUrl, composition, puppeteerInstance: b, frame: Math.round(T[i] * 30), output: `out/q/${String(i).padStart(3, "0")}.jpg`, imageFormat: "jpeg", scale: 0.4, timeoutInMilliseconds: 120000 }); } };
await Promise.all([um(), um(), um()]);
await b.close({ silent: true }); rmSync(serveUrl, { recursive: true, force: true });
execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", "1", "-i", "out/q/%03d.jpg", "-vf", `tile=6x${Math.ceil(T.length / 6)}:padding=6`, "-frames:v", "1", "out/quadros.jpg"]);
console.log("QUADROS OK: out/quadros.jpg, 6 por linha:", T.map((t) => t.toFixed(2)).join(" "));
