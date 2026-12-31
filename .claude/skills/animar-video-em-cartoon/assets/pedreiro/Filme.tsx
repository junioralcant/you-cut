import React from "react";
import {AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame} from "remotion";
import {Boneco, type Quem} from "./Boneco";
import {T, type Boca} from "./Bocas";
import riso from "./riso.json";
import * as RT from "./roteiro";
import {FRENTE, FUNDO, MEIO} from "./Cenarios";
import {FONTES} from "./fontes";
import {calada} from "./motor";
import {atua, bocaFala, posePartes, ss, volume, type Linha} from "./atuacao";
import {LUZ, Luz} from "./luz";
import {base} from "./poses";
import {BATIDAS, CONFIG, COR, EFEITOS, LEG, TITULO, TOMADAS} from "./roteiro";
if (typeof document !== "undefined") {
  const h = delayRender("fontes");
  Promise.all(FONTES.map(async ([n, a]) => document.fonts.add(await new FontFace(n, `url(${a})`).load()))).then(() => continueRender(h));
}
// todas as chaves do ator numa linha só; tomada nova no mesmo lugar e na mesma posição continua da pose anterior, sem pular
const seguida = (i: number) => { const a = TOMADAS[i - 1], b = TOMADAS[i]; return !!a && a.lugar === b.lugar && (["p", "s"] as const).every((q) => !!a[q] === !!b[q] && Math.abs(((a[q]?.[0] as any)?.x ?? 0) - ((b[q]?.[0] as any)?.x ?? 0)) < 200 && ((a[q]?.[0] as any)?.s ?? 0) === ((b[q]?.[0] as any)?.s ?? 0)); };
// movimento calmo (30/12/2026: "estão se mexendo demais"): CALMA = quanto do balanço do corpo sobra; o roteiro pode trocar
const CALMA: number = (RT as any).CALMA ?? 0.4, LENTO = 1.6, BOCA: Partial<Record<Quem, number>> = (RT as any).BOCA ?? {}, RISADAS: [Quem, number, number, ...unknown[]][] = (RT as any).RISADAS ?? [];
// PB = [início, fim]: trecho em preto e branco, opcional
const PB: number[] | undefined = (RT as any).PB;
// riso de boca aberta só existe dentro de RISADAS, que tem som; fora dela vira sorriso fechado (o fecho "dá like" fica como está)
const muda = (b: Boca, t: number): Boca => (b === "riso" && t < CONFIG.modal ? "meio" : b);
const LINHA = Object.fromEntries((["p", "s"] as const).map((q) => [q, TOMADAS.flatMap((x, i) => { const ks = x[q]; if (!ks) return []; const [k0, ...r] = ks; return [{...base[q], ...k0, t: x.t, corte: !seguida(i), d: 0.3}, ...r.map((k) => ({...k, d: Math.max(0.24, (k.d ?? 0.2) * LENTO)}))]; })])) as Record<Quem, Linha>;
const suave = (u: number) => { const v = Math.min(1, Math.max(0, u)); return v * v * (3 - 2 * v); };
// quanto o pedreiro está na pose de bater (peso) e quanto a lâmina encosta no anel (golpe)
const batida = (t: number) => {
  let peso = 0, golpe = 0, pos = 9;
  for (const b of BATIDAS) { const d = t - b; peso = Math.max(peso, suave((d + 0.5) / 0.26) * (1 - suave((d - 0.3) / 0.25))); golpe = Math.max(golpe, d <= 0 ? 1 - Math.min(1, -d / 0.06) : 1 - suave(d / 0.07)); if (d >= 0) pos = Math.min(pos, d); }
  return {peso, golpe, pos};
};
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
// escarrada, cuspida e mordida mandam na boca. "bico" não entra: a cara `pensa` usa bico e congelava a fala (31/12/2026)
const GESTO: string[] = ["ronco", "cuspe", "morde"];
// boca de q em t; conferir_boca.py mede esta mesma função
export const estadoBoca = (q: Quem, tt: number) => { const p0 = posePartes(tt, base[q], LINHA[q]), preso = !!(p0.gogo || p0.coca || GESTO.includes(p0.boca)), forma = preso ? null : bocaFala(q, tt); return {p0, preso, forma, nome: forma ? "fala" : calada(p0.boca, tt)}; };
export const Filme = () => {
  const t = useCurrentFrame() / 30, i = Math.max(0, TOMADAS.filter((x) => t >= x.t).length - 1), tom = TOMADAS[i], fim = TOMADAS[i + 1]?.t ?? CONFIG.fim;
  const {lugar, ordem = ["p", "s"], cam = [540, 860, 1]} = tom, ate = tom.ate ?? [cam[0], cam[1], cam[2] * 1.03], dt = t - tom.t, u0 = Math.min(1, dt / (fim - tom.t)), u = u0 * u0 * (3 - 2 * u0);
  const ant = seguida(i) ? TOMADAS[i - 1] : null, c0 = ant ? ant.ate ?? ant.cam ?? cam : cam, vc = ant ? ss(dt / 0.5) : 1, cm = (n: number) => mix(c0[n], mix(cam[n], ate[n], u), vc);
  const cx = cm(0), cy = cm(1) - 60, z = CONFIG.recuo * (1 + (cm(2) - 1) * 0.5), ativos = EFEITOS.filter((e) => t >= e.de && t < e.ate);
  const ator = (q: Quem) => {
    const ks = tom[q]; if (!ks) return null;
    const outro = tom[q === "p" ? "s" : "p"], meuX = (ks[0] as any).x ?? base[q].x, lado = Math.sign(((outro?.[0] as any)?.x ?? (q === "p" ? 830 : 330)) - meuX) || 1;
    const estado = (tt: number) => estadoBoca(q, tt);
    const {p0, preso, forma, nome} = estado(t), p = atua(q, t, p0, lado, !preso && !p0.costas), en = forma ? volume(t) : 0;
    for (const c of ["rot", "tronco", "qx", "ag", "om", "cy", "est", "treme"] as const) if (c !== "ag" || p.pernas !== "agacha") p[c] *= CALMA;
    // gargalhada: a boca abre no "ha" do som (riso.json, de risadas.py) e o corpo sacode de leve; nunca por cima da própria fala
    const ri = forma ? null : RISADAS.find(([w, a, b]) => w === q && t >= a && t < b), fr = ri ? ss((t - ri[1]) / 0.12) * (1 - ss((t - ri[2] + 0.14) / 0.14)) : 0, ha = (riso as Record<string, number[]>)[q]?.[Math.round(t * 30)] ?? 0;
    if (ri) { p.est += 0.02 * ha * fr; p.tronco -= 2.5 * fr; p.y -= 5 * ha * fr; p.rot -= (3 + 1.5 * ha) * fr; }
    // troca de desenho da boca: achata por dois quadros, para parecer passagem e não corte
    const sy = estado(t - 1 / 30).nome !== nome ? 0.5 : estado(t - 2 / 30).nome !== nome ? 0.82 : 1;
    if (forma) { p.bs = Math.max(1, p.bs * 0.92) * (1 + en * 0.14) * (BOCA[q] ?? 1); p.est += en * 0.025; p.sob = [p.sob[0] - en * 6, p.sob[1], p.sob[2] - en * 6, p.sob[3]]; }
    if (p.pernas === "anda") { p.y -= Math.abs(Math.sin(t * 11)) * 12; p.rot += Math.sin(t * 11) * 2; }
    for (const e of ativos) if (e.tipo === "acena" && (e.quem ?? "p") === q) { const m = e.mao ?? "r", f = e.forca ?? 40; p[m] = [p[m][0] + Math.sin(t * 14) * f, p[m][1] + Math.cos(t * 14) * f * 0.6]; }
    if (q === "p") { const {peso: w, golpe: g} = batida(t); if (w > 0) { const l0 = p.l, r0 = p.r; p.l = [mix(l0[0], 56, w), mix(l0[1], 236, w)]; p.r = [mix(r0[0], 236, w), mix(r0[1], 350, w)]; p.al = mix(p.al, 40, w); p.ar = mix(p.ar, mix(6, -34, g), w); if (w > 0.25) { p.colher = "r"; p.obj = "colher"; p.ml = "punho"; p.mr = "punho"; } p.pos = batida(t).pos; } }
    if (tom.aperto && dt > 0.35 && t < tom.aperto) { const v = Math.sin(t * 16) * 22; if (q === "p") p.r = [p.r[0], p.r[1] + v]; else p.l = [p.l[0], p.l[1] + v]; }
    return <Luz key={q} id={`luz-${q}`} c={tom.luz ?? LUZ.dia()} u={p.s}><Boneco q={q} p={p} boca={ri ? "riso" : muda(calada(p.boca, t), t)} t={t} en={en} forma={forma} sy={ri ? 0.68 + 0.5 * ha : sy} /></Luz>;
  };
  const leg = LEG.find(([a, b]) => t >= a && t < b), grito = leg?.[4] === "grito", c = {t, dt};
  const treme = ativos.filter((e) => e.tipo === "tremor").reduce((v, e) => v + Math.sin(t * 90) * (e.forca ?? 14), 0);
  const mx = Math.sin(t * 1.3), my = Math.cos(t * 1.1), pop = leg ? 0.86 + 0.14 * Math.min(1, (t - leg[0]) / 0.1) : 1, um = Math.min(1, Math.max(0, (t - CONFIG.modal) / 0.25)), us = 1 - (1 - um) ** 3;
  return <AbsoluteFill style={{background: "#111"}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={PB && t >= PB[0] && t < PB[1] ? {filter: "grayscale(1) contrast(1.18)"} : undefined}>
      <defs>
        <radialGradient id="vinh" cx=".5" cy=".42" r=".75"><stop offset=".35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".6" /></radialGradient>
        <filter id="gasto" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="4" result="n" /><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 5.3" result="m" /><feComposite in="SourceGraphic" in2="m" operator="in" /></filter>
      </defs>
      <g transform={`translate(${540 + mx} ${860 + my + treme}) scale(${z}) translate(${-cx} ${-cy})`}>
        {FUNDO[lugar](c)}
        {ator(ordem[0])}{MEIO[lugar]?.(c)}{t > CONFIG.modal && !CONFIG.modalCobre && <rect x={-3000} y={-3000} width={7000} height={7000} fill="#08080C" opacity={0.8 * um} />}{ator(ordem[1])}{FRENTE[tom.frente ?? lugar]?.(c)}
        {ativos.filter((e) => e.tipo === "poeira").flatMap((e) => [-1, 1].map((k) => { const v = (t - e.de) / (e.ate - e.de); return <circle key={`${e.de}${k}`} cx={(e.x ?? 560) + k * (60 + v * 150)} cy={e.y ?? 1600} r={26 + v * 50} fill="#EDE6D2" stroke={T} strokeWidth={5} opacity={1 - v} />; }))}
      </g>
    </svg>
    {leg && <div style={{position: "absolute", top: grito ? 1390 : 1415, left: 70, width: 940, textAlign: "center", textWrap: "balance", fontFamily: "Sora", fontSize: grito ? (leg[3].length > 12 ? 90 : 102) : 60, lineHeight: 1.16, color: COR[leg[2]], WebkitTextStroke: `${grito ? 20 : 14}px #111`, paintOrder: "stroke fill", transform: `scale(${pop}) rotate(${grito ? -5 : 0}deg)`}}>{leg[3]}</div>}
    {t < TITULO.ate && <div style={{position: "absolute", top: 276, left: 0, width: 1080, display: "flex", justifyContent: "center", transform: `scale(${Math.min(1, (TITULO.ate - t) / 0.12)})`}}><div style={{maxWidth: 900, background: "#fff", border: "7px solid #111", borderRadius: 26, padding: "14px 30px 18px", textAlign: "center", textWrap: "balance", fontFamily: "Sora", fontSize: 44, lineHeight: 1.18, color: "#111"}}>{TITULO.texto}</div></div>}
    {t > CONFIG.modal && CONFIG.modalCobre && <AbsoluteFill style={{background: `rgba(8,8,12,${0.74 * um})`}} />}
    {t > CONFIG.modal && <div style={{position: "absolute", top: 330, left: 0, width: 1080, textAlign: "center", fontFamily: "Sora", fontSize: 112, color: "#FFE14D", opacity: um, transform: `translateY(${(1 - us) * 500}px) scale(${0.8 + 0.2 * us})`}}>{CONFIG.assinatura}</div>}
    <Audio src={staticFile("audio.wav")} />
  </AbsoluteFill>;
};
