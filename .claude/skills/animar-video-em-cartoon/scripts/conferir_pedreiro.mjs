// Conferência do vídeo do pedreiro: gancho, colher, metal caindo, caras fortes, dois em tela e luz. Uso: node conferir_pedreiro.mjs <projeto> [vistos=59.51,78.46]
// vistos = segundos já olhados nos quadros do original e que não são colher nem metal
import {createRequire} from "module"; import fs from "fs"; import path from "path";
if (!process.argv[2]) { console.error("ERRO: uso: conferir_pedreiro.mjs <projeto>"); process.exit(1); }
const P = path.resolve(process.argv[2]), req = createRequire(fs.realpathSync(path.join(P, "node_modules")) + "/x.js"), ler = (a) => fs.existsSync(`${P}/analise/${a}`) ? JSON.parse(fs.readFileSync(`${P}/analise/${a}`)) : null;
const js = req("esbuild").buildSync({entryPoints: [`${P}/src/roteiro.ts`], bundle: true, write: false, format: "cjs", platform: "node", external: ["react", "remotion"], jsx: "transform", logLevel: "silent"}).outputFiles[0].text, m = {exports: {}};
new Function("module", "exports", "require", js)(m, m.exports, () => ({}));
const {TOMADAS: T, BATIDAS: B = [], JOGADA: J, CONFIG: C} = m.exports, o = [], s2 = (x) => x.toFixed(2);
const aberta = (k) => (k.olho ?? 1) > 1.05 || (k.bs ?? 1) > 1.05 || (k.veia ?? 0) > 0 || Math.abs(k.est ?? 0) >= 0.05;
// 1. gancho: até 1,5 s, duas caras diferentes, uma delas forte, e a mão sai do repouso
const K = T.filter((x) => x.t < 1.5).flatMap((x) => (x.p ?? []).map((k, i) => ({...k, t: i ? k.t : x.t}))).filter((k) => k.t < 1.5);
if (new Set(K.filter((k) => k.sob).map((k) => `${k.sob}${k.boca}`)).size < 2 || !K.some(aberta)) o.push("GANCHO SEM CARA: até 1,5 s o pedreiro precisa de duas caras diferentes, uma delas forte");
if (!K.some((k) => (k.l && k.l[1] < 200) || (k.r && k.r[1] < 200)) && !B.some((b) => b < 1.5)) o.push("GANCHO SEM GESTO: até 1,5 s a mão do pedreiro não sai do repouso");
// 2. colher e metal
const c = ler("colher.json"), r = ler("relatorio.json"), vistos = (process.argv.slice(3).find((a) => a.startsWith("vistos=")) ?? "").slice(7).split(",").filter(Boolean).map(Number), toq = J?.toques ?? [], longe = (v, l, d = 0.1) => !l.some((b) => Math.abs(b - v) < d);
if (!c) o.push("COLHER NÃO PROCURADA: rodar achar_colher.py");
else for (const v of c.provavel) if (longe(v, B) && longe(v, toq) && longe(v, vistos)) o.push(`COLHER? ${s2(v)}: som de colher sem batida; ver nos quadros do original`);
for (const v of r?.gestos?.batidas ?? []) if (longe(v, B) && longe(v, toq) && longe(v, vistos) && !(c && !longe(v, c.provavel))) o.push(`COLHER? ${s2(v)}: batida do relatório fora de BATIDAS`);
for (const q of r?.quedas ?? []) if (longe(q[0], toq, 0.3) && longe(q[0], vistos)) o.push(`METAL CAI? ${s2(q[0])}: som de lata ou metal caindo sem objeto na cena`);
if (!fs.existsSync(`${P}/efeitos_lista.py`)) o.push("SEM EFEITOS: falta efeitos_lista.py");
// 3. rosto sozinho: o outro personagem ficou fora do quadro
let so = 0, tot = 0, forte = 0; const F = T.filter((x) => x.t < C.modal - 0.3);
F.forEach((x, i) => {
  const d = (F[i + 1]?.t ?? C.modal) - x.t, cam = x.cam ?? [540, 860, 1], ate = x.ate ?? cam, z = (C.recuo ?? 1) * (1 + ((cam[2] + ate[2]) / 2 - 1) * 0.5), cx = (cam[0] + ate[0]) / 2;
  const fora = ["p", "s"].some((q) => !x[q] || Math.abs((x[q][0].x ?? (q === "p" ? 300 : 830)) - cx) * z > 500); tot += d;
  if (fora) { so += d; if (d > 1.6) o.push(`ROSTO SOZINHO ${s2(x.t)}: ${d.toFixed(1)} s com um personagem só; usar longe()`); }
  if (Math.max(cam[2], ate[2]) > 1.4) o.push(`CÂMERA PERTO ${s2(x.t)}: zoom ${Math.max(cam[2], ate[2]).toFixed(2)}; usar longe(), de 1.05 a 1.35`);
  if ([...(x.p ?? []), ...(x.s ?? [])].some(aberta)) forte++;
  if (x.luz?.nivel === "forte") o.push(`LUZ FORTE ${s2(x.t)}: usar o nível suave`);
});
if (so / tot > 0.1) o.push(`POUCO DOIS EM TELA: ${Math.round(so / tot * 100)}% do vídeo com um personagem só (até 10%)`);
if (forte / F.length < 0.6) o.push(`CARAS FRACAS: só ${forte} de ${F.length} tomadas com cara forte (mínimo 60%)`);
console.log([...o, `PEDREIRO ${o.length ? `${o.length} PONTOS A RESOLVER` : "OK"}: ${B.length} batidas, ${toq.length} toques de queda, ${Math.round((1 - so / tot) * 100)}% com os dois em tela, caras fortes em ${forte} de ${F.length} tomadas`].join("\n"));
