// Atuação automática (aprovada em 30/12/2026, v6 do prefeito): vale por cima do roteiro, sem mudar nenhuma chave.
// Ideias: ordem olho > rosto > corpo e reação de quem ouve, do animeStudio (MIT); regras de som do português, do TalkingHead de met4citizen, módulo lipsync-pt_br (MIT).
import VOZ from "./voz.json";
import palavras from "./palavras.json";
import rms from "./rms.json";
import {poseEm, type Chave, type Pose} from "./motor";
import type {Quem} from "./Boneco";
type Palavra = [string, number, number, string];
const PAL = palavras as Palavra[], RMS = rms as number[];
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ss = (u: number) => { const v = cl(u); return v * v * (3 - 2 * v); };
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const ale = (n: number) => { const x = Math.sin(n * 91.7 + 3.1) * 4375.5; return x - Math.floor(x); };
const pulsoVoz = (t: number) => { const x = t * 60, i = Math.floor(x), V = VOZ as number[]; return mix(V[i] ?? 0, V[i + 1] ?? 0, x - i); };
const bruto = (t: number) => RMS[Math.round(t * 30)] ?? 0;
export const volume = (t: number) => cl((bruto(t - 0.034) + 2 * bruto(t) + bruto(t + 0.034)) / 4 / 0.25);

// ---------- boca ----------
// w meia largura, c canto, a meio do lábio de cima, b meio do de baixo, ka/kb quanto a curva é larga, d dentes de cima, r dentes cerrados, l língua
export type Forma = {w: number; c: number; a: number; b: number; ka: number; kb: number; d: number; r: number; l: number};
const F = (w: number, c: number, a: number, b: number, ka: number, kb: number, d: number, r: number, l: number): Forma => ({w, c, a, b, ka, kb, d, r, l});
export const FORMAS = {
  fecha: F(37, 2, 0, 3, 0.4, 0.5, 0, 0, 0), aa: F(51, -16, -26, 48, 0.4, 0.92, 15, 0, 1), an: F(45, -10, -19, 32, 0.4, 0.9, 13, 0, 0.8), E: F(56, -13, -20, 28, 0.4, 0.9, 16, 0, 0.7), I: F(58, -10, -14, 17, 0.4, 0.95, 17, 0.25, 0.3),
  O: F(29, 4, -25, 36, 1, 1, 4, 0, 0.5), U: F(20, 4, -13, 22, 1, 1, 0, 0, 0.2), PP: F(35, 3, 1, 4, 0.4, 0.5, 0, 0, 0), FF: F(37, 0, -8, 11, 0.5, 0.7, 14, 0, 0), SS: F(45, -8, -13, 14, 0.5, 1, 30, 1, 0),
  CH: F(31, -4, -15, 18, 0.9, 1, 34, 0.9, 0), DD: F(43, -7, -13, 16, 0.5, 0.95, 13, 0, 0.9), kk: F(42, -8, -14, 21, 0.5, 0.95, 9, 0, 0.5), RR: F(40, -7, -14, 20, 0.6, 0.95, 9, 0, 0.7),
} satisfies Record<string, Forma>;
type Som = keyof typeof FORMAS;
// número escrito com algarismo também tem boca: 35 = trinta e cinco (até 999 mil)
const UNI = "zero um dois três quatro cinco seis sete oito nove dez onze doze treze quatorze quinze dezesseis dezessete dezoito dezenove".split(" "), DEZ = ", , vinte, trinta, quarenta, cinquenta, sessenta, setenta, oitenta, noventa".split(", "), CEM = ", cento, duzentos, trezentos, quatrocentos, quinhentos, seiscentos, setecentos, oitocentos, novecentos".split(", ");
const extenso = (n: number): string => (n < 20 ? UNI[n] : n < 100 ? DEZ[Math.floor(n / 10)] + (n % 10 ? "e" + UNI[n % 10] : "") : n === 100 ? "cem" : n < 1000 ? CEM[Math.floor(n / 100)] + (n % 100 ? "e" + extenso(n % 100) : "") : (n < 2000 ? "" : extenso(Math.floor(n / 1000))) + "mil" + (n % 1000 ? "e" + extenso(n % 1000) : ""));
export const sons = (w0: string): Som[] => {
  let w = w0.toLowerCase().normalize("NFC").replace(/[^\p{L}\d]/gu, ""); w = w.replace(/\d+/g, (d) => (+d < 1e6 ? extenso(+d) : "mil"));
  const s: Som[] = [], põe = (x: Som) => { if (s[s.length - 1] !== x) s.push(x); }, vog = (c?: string) => !!c && "aáàâãeéêiíoóôõuúy".includes(c), fr = (c?: string) => !!c && "eéêiíy".includes(c);
  for (let i = 0; i < w.length; i++) {
    const c = w[i], n = w[i + 1], m = w[i + 2], fim = i === w.length - 1 || (i === w.length - 2 && n === "s");
    if (c === "h") continue;
    if (c === "c" && n === "h") { põe("CH"); i++; continue; }
    if ((c === "l" || c === "n") && n === "h") { põe("DD"); i++; continue; }
    if ((c === "q" || c === "g") && n === "u" && fr(m)) { põe("kk"); i++; continue; }
    if (c === "c") { põe(fr(n) || c !== "c" ? "SS" : "kk"); continue; }
    if (c === "g") { põe(fr(n) ? "CH" : "kk"); continue; }
    if (c === "q" || c === "k") { põe("kk"); continue; }
    if (c === "j" || c === "x") { põe("CH"); continue; }
    if ((c === "t" || c === "d") && (n === "i" || n === "í" || (n === "e" && (i === w.length - 2 || w.slice(i + 2) === "s")))) { põe("CH"); continue; } // tchi, dji
    if (c === "t" || c === "d") { põe("DD"); continue; }
    if (c === "l") { põe(vog(n) ? "DD" : "U"); continue; } // hospital = hospitau
    if (c === "m" || c === "n") { if (vog(n)) põe(c === "m" ? "PP" : "DD"); else if (fim && s.length) põe(s[s.length - 1] === "O" ? "U" : "I"); continue; } // com, tem, um: o m final não fecha a boca
    if ("sz ç".includes(c)) { põe("SS"); continue; }
    if (c === "r") { põe("RR"); continue; }
    if ("pb".includes(c)) { põe("PP"); continue; }
    if ("fv".includes(c)) { põe("FF"); continue; }
    if ("aáàâã".includes(c)) { põe(c === "ã" || c === "â" || ((n === "m" || n === "n") && !vog(m)) || (fim && w.length > 2) ? "an" : "aa"); continue; }
    if (c === "e" && fim && w.length > 1) { põe("I"); continue; } if (c === "o" && fim) { põe("U"); continue; } // gente = genti, isso = issu
    if ("eéê".includes(c)) { põe("E"); continue; } if ("iíy".includes(c)) { põe("I"); continue; } if ("oóôõ".includes(c)) { põe("O"); continue; }
    if ("uúw".includes(c)) põe("U");
  }
  return s;
};
const PESO: Partial<Record<Som, number>> = {aa: 2, an: 1.7, E: 1.8, I: 1.4, O: 1.8, U: 1.4, SS: 1.2, CH: 1.2, PP: 1};
type Trecho = {a: number; b: number; som: Som};
const trilha = (q: Quem): Trecho[] => PAL.filter((p) => p[3] === q).flatMap(([w, a, b]) => { const s = sons(w), ps = s.map((x) => PESO[x] ?? 0.8), tot = ps.reduce((x, y) => x + y, 0); let t = a; return s.map((som, i) => { const d = ((b - a) * ps[i]) / tot, r = {a: t, b: t + d, som}; t += d; return r; }); });
const TRILHA: Record<string, Trecho[]> = {p: trilha("p"), s: trilha("s")};
// turnos de fala: palavras da mesma pessoa com menos de 0,3 s entre elas
export type Turno = {a: number; b: number; q: string; forte: number[]};
export const TURNOS: Turno[] = (() => { const v: (Turno & {ps: Palavra[]})[] = []; for (const p of PAL) { const u = v[v.length - 1]; if (u && u.q === p[3] && p[1] - u.b < 0.3) { u.b = Math.max(u.b, p[2]); u.ps.push(p); } else v.push({a: p[1], b: p[2], q: p[3], forte: [], ps: [p]}); }
  // palavra forte: a de maior volume a cada 0,9 s, no máximo; o gesto cai no pico dela
  for (const u of v) { const c = u.ps.map((p) => { let m = 0, k = p[1]; for (let t = p[1]; t <= p[2]; t += 1 / 30) if (bruto(t) > m) { m = bruto(t); k = t; } return {m: m * Math.min(1, (p[2] - p[1]) / 0.2), k}; }).sort((x, y) => y.m - x.m); for (const x of c) if (u.forte.every((f) => Math.abs(f - x.k) > 0.9)) u.forte.push(x.k); u.forte.sort((x, y) => x - y); }
  return v; })();
// forma da boca de q em t, com cada som puxando os vizinhos; null = não está falando
export const bocaFala = (q: Quem, t: number): Forma | null => {
  const u = TURNOS.find((x) => x.q === q && t >= x.a - 0.05 && t < x.b + 0.06); if (!u) return null;
  const tt = t + 0.03, J = 0.045, alvo: Forma = F(0, 0, 0, 0, 0, 0, 0, 0, 0); let soma = 0, labio = 0; // o lábio chega um quadro antes do som
  const junta = (f: Forma, p: number) => { soma += p; for (const k of Object.keys(alvo) as (keyof Forma)[]) alvo[k] += f[k] * p; };
  const ABRE: Partial<Record<Som, number>> = {I: 1.75, U: 1.6, E: 1.25, O: 1.2, an: 1.15, DD: 0.45, SS: 0.55, kk: 0.45, RR: 0.55, CH: 0.6, FF: 0.7}; let grau = 0; // vogal abre, consoante quase fecha
  const nucleo = (a: number, b: number) => { const G = (x: number) => (x <= -J ? 0 : x >= J ? 1 : 0.5 + x / J / 2 + Math.sin((Math.PI * x) / J) / (2 * Math.PI)); return G(b - tt) - G(a - tt); };
  for (const s of TRILHA[q]) if (s.b > tt - J && s.a < tt + J) { const p = nucleo(s.a, s.b); junta(FORMAS[s.som], p); grau += p * (ABRE[s.som] ?? 1); if (s.som === "PP") labio = Math.max(labio, ss(1 - Math.max(0, Math.abs(tt - (s.a + s.b) / 2) - 0.012) / 0.05)); }
  if (soma < 1) { grau += 1 - soma; junta(FORMAS.fecha, 1 - soma); } grau /= soma || 1;
  for (const k of Object.keys(alvo) as (keyof Forma)[]) alvo[k] /= soma || 1;
  // sem som a boca fecha; com som ela abre conforme o volume
  const abre = ss((Math.max(bruto(t), bruto(t + 0.034), bruto(t - 0.034)) - 0.006) / 0.012) * (0.3 + 0.8 * pulsoVoz(t + 0.012)) * grau * (1 - labio), f = FORMAS.fecha, o = {...alvo};
  o.a = mix(f.a, alvo.a, abre); o.b = mix(f.b, alvo.b, abre); o.c = mix(f.c, alvo.c, Math.min(1, abre)); o.d *= Math.min(1, abre); return o;
};

// ---------- pose com atraso por parte ----------
const OLHO = ["ox", "oy", "pup"] as const, ROSTO = ["lid", "dl", "low", "inc", "ruga", "boch", "nariz", "hum", "olho", "veia", "inf", "bs", "br", "bx", "sob"] as const, CABECA = ["dir", "rot", "est"] as const, PUNHO = ["al", "ar"] as const;
export type Linha = (Chave & {arco?: boolean})[];
export const posePartes = (t: number, base: Pose, ks: Linha): Pose => {
  const seco = ks.filter((k) => k.corte && k.t > t)[0]?.t ?? 1e9, em = (d: number) => poseEm(Math.min(t + d, seco - 0.001), base, ks);
  const corpo = em(0), olho = em(0.1), rosto = em(0.05), cab = em(0.03), punho = poseEm(Math.max(t - 0.05, ks.filter((k) => k.corte && k.t <= t).pop()?.t ?? 0), base, ks), p: any = {...corpo};
  for (const k of OLHO) p[k] = olho[k]; for (const k of ROSTO) p[k] = rosto[k]; for (const k of CABECA) p[k] = cab[k];
  p.boca = rosto.boca; if (corpo.ml === punho.ml) p.al = punho.al; if (corpo.mr === punho.mr) p.ar = punho.ar;
  // a mão anda em arco, por fora do corpo, e não em linha reta
  const antes = poseEm(Math.max(0, t - 0.1), base, ks), depois = poseEm(Math.min(t + 0.1, seco - 0.001), base, ks);
  for (const [m, lado] of [["l", -1], ["r", 1]] as const) { const v = Math.hypot(depois[m][0] - antes[m][0], depois[m][1] - antes[m][1]); if (v > 90) p[m] = [corpo[m][0] + lado * Math.min(34, (v - 90) * 0.16), corpo[m][1]]; }
  return p;
};

// ---------- piscada, olhar e reação ----------
const pulso = (t: number, k: number, sobe = 0.09, desce = 0.2) => (t < k ? ss((t - k + sobe) / sobe) : 1 - ss((t - k) / desce));
const fecha = (d: number) => (d < 0 || d > 0.2 ? 0 : d < 0.06 ? ss(d / 0.06) : d < 0.09 ? 1 : 1 - ss((d - 0.09) / 0.11));
const PISCA: Record<string, number[]> = Object.fromEntries((["p", "s"] as const).map((q, z) => {
  const v: number[] = []; for (let t = 0.9 + z * 0.8, n = 0; t < 400; n++) { v.push(t); if (ale(n + z * 57) > 0.86) v.push(t + 0.28); t += 1.9 + 2.7 * ale(n * 3 + z * 31); }
  for (const u of TURNOS) if (u.q === q && u.b - u.a > 0.5) v.push(u.b + 0.08); // gente pisca ao terminar a frase
  return [q, v.sort((a, b) => a - b).filter((x, i, l) => !i || x - l[i - 1] > 0.24)];
}));
export const atua = (q: Quem, t: number, p: Pose, lado: number, livre: boolean): Pose & {cy: number} => {
  const o = {...p, cy: 0} as Pose & {cy: number}, k = q === "s" ? 1 : 0, meu = TURNOS.filter((u) => u.q === q), dele = TURNOS.filter((u) => u.q !== q);
  // corpo nunca congela: peso de um lado para o outro e mãos com deriva pequena
  o.tronco += Math.sin(t * 1.15 + k * 2) * 1.1; o.qx += Math.sin(t * 1.15 + k * 2) * 9; o.rot += Math.sin(t * 0.9 + k * 1.3 + 1) * 0.9;
  o.l = [o.l[0] + Math.sin(t * 1.7 + k) * 2.5, o.l[1] + Math.sin(t * 2.5 - 0.5) * 3]; o.r = [o.r[0] + Math.sin(t * 1.5 + 2 + k) * 2.5, o.r[1] + Math.sin(t * 2.5 - 0.7) * 3];
  // olhinhos: pulos curtos em intervalos desiguais
  const n = Math.floor(t * 1.25 + 0.35 * Math.sin(t * 0.9 + k * 2) + k * 0.5); o.ox += (ale(n + k * 40) - 0.5) * 0.14; o.oy += (ale(n + 90 + k * 40) - 0.5) * 0.1;
  let pal = 0; for (const b of PISCA[q]) if (t >= b && t < b + 0.2) pal = Math.max(pal, fecha(t - b));
  if (livre && p.lid < 0.8 && p.dl < 0.6 && p.olho < 1.12) o.lid = mix(p.lid, 0.92, pal);
  if (!livre) return o;
  // quem fala: cabeça marca a palavra forte, em vez de tremer o tempo todo
  for (const u of meu) if (t > u.a - 0.3 && t < u.b + 0.4) u.forte.forEach((f, i) => { const w = pulso(t, f, 0.11, 0.26), s = (i + Math.round(u.a)) % 2 ? 1 : -1; o.cy += 20 * w; o.rot += s * 5 * w; o.tronco += lado * 3 * pulso(t, f + 0.05, 0.14, 0.3); o.ag += 16 * w; o.om += 14 * pulso(t, f + 0.04, 0.12, 0.3); o.sob = [o.sob[0] - 13 * w, o.sob[1], o.sob[2] - 13 * w, o.sob[3]]; });
  const camera = Math.abs(p.dir) < 0.3 && Math.abs(p.ox) < 0.2, longe = Math.abs(p.oy) > 0.5; // olhar pedido no roteiro manda
  for (const u of dele) {
    if (t < u.a - 0.1 || t > u.b + 1.6) continue;
    const w = (atraso: number, dur: number) => ss((t - u.a - atraso) / dur) * (1 - ss((t - u.b - 0.3 - atraso) / 0.25));
    if (!camera && !longe) { const e = w(0.06, 0.08), h = w(0.14, 0.22); o.ox = mix(o.ox, lado * 0.62, e * 0.8); o.oy = mix(o.oy, 0.02, e * 0.6); o.dir = mix(o.dir, lado * 0.85, h * 0.6); o.tronco += lado * 2.2 * h; }
    // reação 0,2 s depois da palavra forte: o prefeito concorda com a cabeça, o pedreiro desconfia e recua
    for (const f of u.forte) { const r = f + 0.22; if (q === "s") { o.cy += 26 * pulso(t, r, 0.1, 0.16) + 18 * pulso(t, r + 0.3, 0.1, 0.18); } else { const v = pulso(t, r, 0.12, 0.45); o.rot -= lado * 7 * v; o.tronco -= lado * 3 * v; o.sob = [o.sob[0] + 5 * v, o.sob[1], o.sob[2] - 13 * v, o.sob[3]]; o.low += 0.08 * v; } }
    // antes de responder, o olho foge um instante e volta: prefeito para baixo e para o lado, pedreiro para cima
    const prox = meu.find((m) => m.a > u.b); if (!camera && !longe && prox && prox.a - u.b > 0.38 && prox.a - u.b < 1.6) { const x = ss((t - u.b - 0.12) / 0.08) * (1 - ss((t - prox.a + 0.12) / 0.08)); o.ox = mix(o.ox, q === "s" ? -lado * 0.45 : lado * 0.1, x); o.oy = mix(o.oy, q === "s" ? 0.5 : -0.6, x); }
  }
  return o;
};
