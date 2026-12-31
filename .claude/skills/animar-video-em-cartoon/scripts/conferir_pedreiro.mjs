// Conferência do vídeo do pedreiro: gancho, colher, metal caindo, caras fortes, dois em tela e luz. Uso: node conferir_pedreiro.mjs <projeto> [vistos=59.51,78.46]
// vistos = segundos já olhados nos quadros do original e que não são colher nem metal
import {createRequire} from "module"; import fs from "fs"; import path from "path";
if (!process.argv[2]) { console.error("ERRO: uso: conferir_pedreiro.mjs <projeto>"); process.exit(1); }
const P = path.resolve(process.argv[2]), req = createRequire(fs.realpathSync(path.join(P, "node_modules")) + "/x.js"), ler = (a) => fs.existsSync(`${P}/analise/${a}`) ? JSON.parse(fs.readFileSync(`${P}/analise/${a}`)) : null;
const js = req("esbuild").buildSync({stdin: {contents: 'export * from "./roteiro"; export {poseEm} from "./motor"; export {base} from "./poses";', resolveDir: `${P}/src`, loader: "ts"}, bundle: true, write: false, format: "cjs", platform: "node", external: ["react", "remotion"], jsx: "transform", logLevel: "silent"}).outputFiles[0].text, m = {exports: {}};
new Function("module", "exports", "require", js)(m, m.exports, () => ({}));
const {TOMADAS: T, BATIDAS: B = [], JOGADA: J, CONFIG: C, poseEm, base} = m.exports, o = [], s2 = (x) => x.toFixed(2);
const aberta = (k) => (k.olho ?? 1) > 1.05 || (k.bs ?? 1) > 1.05 || (k.veia ?? 0) > 0 || Math.abs(k.est ?? 0) >= 0.05;
// 1. gancho: até 1,5 s, duas caras diferentes, uma delas forte, e a mão sai do repouso
const K = T.filter((x) => x.t < 1.5).flatMap((x) => (x.p ?? []).map((k, i) => ({...k, t: i ? k.t : x.t}))).filter((k) => k.t < 1.5);
if (new Set(K.filter((k) => k.sob).map((k) => `${k.sob}${k.boca}`)).size < 2 || !K.some(aberta)) o.push("GANCHO SEM CARA: até 1,5 s o pedreiro precisa de duas caras diferentes, uma delas forte");
if (!K.some((k) => (k.l && k.l[1] < 200) || (k.r && k.r[1] < 200)) && !B.some((b) => b < 1.5)) o.push("GANCHO SEM GESTO: até 1,5 s a mão do pedreiro não sai do repouso");
// 2. colher e metal
const c = ler("colher.json"), r = ler("relatorio.json"), vistos = (process.argv.slice(3).find((a) => a.startsWith("vistos=")) ?? "").slice(7).split(",").filter(Boolean).map(Number), toq = J?.toques ?? [], longe = (v, l, d = 0.1) => !l.some((b) => Math.abs(b - v) < d);
if (!c) o.push("COLHER NÃO PROCURADA: rodar achar_colher.py");
else for (const v of c.provavel) if (longe(v, B) && longe(v, toq) && longe(v, vistos)) o.push(`COLHER? ${s2(v)}: som de colher sem batida; ver nos quadros do original`);
// nos 2 primeiros segundos vale também o que ficou em "talvez": é onde o usuário mais nota som sem gesto
if (c?.inicio && longe(0, vistos)) o.push('SOM NO PRIMEIRO INSTANTE: batida de metal em 0,00 s e o projeto não tem entrada; ver "Som no primeiro instante" em pedreiro.md');
for (const v of c?.talvez ?? []) if (v < 2 && longe(v, B) && longe(v, toq) && longe(v, vistos)) o.push(`COLHER NO GANCHO? ${s2(v)}: possível batida no início; ver nos quadros do original`);
if (!ler("segunda_busca.json")) o.push("FALTA A SEGUNDA BUSCA: rodar segunda_busca.py e ver as folhas de analise/busca (escarrada sob a fala e colher sob a voz)");
for (const v of r?.gestos?.batidas ?? []) if (longe(v, B) && longe(v, toq) && longe(v, vistos) && !(c && !longe(v, c.provavel))) o.push(`COLHER? ${s2(v)}: batida do relatório fora de BATIDAS`);
for (const q of r?.quedas ?? []) if (longe(q[0], toq, 0.3) && longe(q[0], vistos)) o.push(`METAL CAI? ${s2(q[0])}: som de lata ou metal caindo sem objeto na cena`);
if (!ler("falas_baixas.json")) o.push("FALA BAIXA NÃO PROCURADA: rodar levantar_falas.py");
if (!fs.existsSync(`${P}/efeitos_lista.py`)) o.push("SEM EFEITOS: falta efeitos_lista.py");
// gargalhada: sempre com som e com a boca no ritmo dele
const RI = m.exports.RISADAS ?? [], rj = fs.existsSync(`${P}/src/riso.json`) ? JSON.parse(fs.readFileSync(`${P}/src/riso.json`)) : {};
for (const [q, a, b] of RI) if (!(rj[q] ?? []).slice(Math.round(a * 30), Math.round(b * 30)).some((v) => v > 0.3)) o.push(`GARGALHADA MUDA ${s2(a)} (${q}): rodar risadas.py`);
for (const x of T) for (const q of ["p", "s"]) (x[q] ?? []).forEach((k, i) => { const t = i ? k.t : x.t; if (k.boca === "riso" && k.lid > 0.6 && t < C.modal - 0.1 && !RI.some(([w, a, b]) => w === q && b > t && a < t + 1)) o.push(`RISO SEM RISADA ${s2(t)} (${q}): a boca vai ficar fechada; pôr em RISADAS ou trocar a cara`); });
// 3. rosto sozinho: o outro personagem ficou fora do quadro
let so = 0, tot = 0, forte = 0, toques = 0; const F = T.filter((x) => x.t < C.modal - 0.3);
F.forEach((x, i) => {
  const d = (F[i + 1]?.t ?? C.modal) - x.t, cam = x.cam ?? [540, 860, 1], ate = x.ate ?? cam, z = (C.recuo ?? 1) * (1 + ((cam[2] + ate[2]) / 2 - 1) * 0.5), cx = (cam[0] + ate[0]) / 2;
  const fora = ["p", "s"].some((q) => !x[q] || Math.abs((x[q][0].x ?? (q === "p" ? 300 : 830)) - cx) * z > 500); tot += d;
  if (fora) { so += d; if (d > 1.6) o.push(`ROSTO SOZINHO ${s2(x.t)}: ${d.toFixed(1)} s com um personagem só; usar longe()`); }
  if (Math.max(cam[2], ate[2]) > 1.4) o.push(`CÂMERA PERTO ${s2(x.t)}: zoom ${Math.max(cam[2], ate[2]).toFixed(2)}; usar longe(), de 1.05 a 1.35`);
  if ([...(x.p ?? []), ...(x.s ?? [])].some(aberta)) forte++;
  // corpo e contato (30/12/2026): ninguém fica duro, os dois se tocam e um rosto não cobre o outro
  const K2 = [...(x.p ?? []), ...(x.s ?? [])], mexe = (k) => Math.abs(k.tronco ?? 0) >= 4 || Math.abs(k.ag ?? 0) >= 8 || Math.abs(k.qx ?? 0) >= 10;
  if (d > 1.6 && !K2.some(mexe)) o.push(`CORPO PARADO ${s2(x.t)}: ${d.toFixed(1)} s sem tronco, ag ou qx; ver "Corpo e contato" em pedreiro.md`);
  toques += (x.p ?? []).filter((k) => k.r && k.r[0] >= 285 && k.ar >= 70 && k.ar <= 100).length + (x.s ?? []).filter((k) => k.l && k.l[0] <= -330).length;
  for (const q of ["p", "s"]) (x[q] ?? []).forEach((k, j, l) => { if (j > 1 && k.t < l[j - 1].t - 0.05) o.push(`CHAVE FORA DE ORDEM ${s2(k.t)} (${q}): ela só entra depois da anterior; pôr em ordem de tempo`); });
  if (x.p && x.s) { let pior = 999, tp = 0; const cab = (q, t) => { const [a, ...r] = x[q], v = poseEm(t, {...base[q], ...a}, r); return v.x + v.s * (v.qx + Math.sin(v.tronco * Math.PI / 180) * 560); };
    for (let t = x.t + 0.25; t < x.t + d; t += 0.1) { const v = cab("s", t) - cab("p", t); if (v < pior) { pior = v; tp = t; } }
    if (pior < 230) o.push(`ROSTO COBERTO ${s2(tp)}: cabeças a ${Math.round(pior)} (mínimo 230); afastar o x ou inclinar menos`); }
  if (x.luz?.nivel === "forte") o.push(`LUZ FORTE ${s2(x.t)}: usar o nível suave`);
});
if (so / tot > 0.1) o.push(`POUCO DOIS EM TELA: ${Math.round(so / tot * 100)}% do vídeo com um personagem só (até 10%)`);
if (toques < Math.floor(tot / 25)) o.push(`POUCO CONTATO: ${toques} toques em ${Math.round(tot)} s (mínimo ${Math.floor(tot / 25)}); usar cutuca, tapinha ou abraca`);
if (forte / F.length < 0.6) o.push(`CARAS FRACAS: só ${forte} de ${F.length} tomadas com cara forte (mínimo 60%)`);
console.log([...o, `PEDREIRO ${o.length ? `${o.length} PONTOS A RESOLVER` : "OK"}: ${B.length} batidas, ${toq.length} toques de queda, ${Math.round((1 - so / tot) * 100)}% com os dois em tela, caras fortes em ${forte} de ${F.length} tomadas`].join("\n"));
