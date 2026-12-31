import React from "react";
import {AbsoluteFill, Audio, continueRender, delayRender, Sequence, staticFile, useCurrentFrame} from "remotion";
import {Boneco, type Quem} from "./Boneco";
import {T} from "./Bocas";
import {FRENTE, FUNDO, MEIO} from "./Cenarios";
import {FONTES} from "./fontes";
import {calada, energia, falando, poseEm} from "./motor";
import {LUZ, Luz} from "./luz";
import {base} from "./poses";
import {BATIDAS, CONFIG, COR, EFEITOS, LEG, PRE, TITULO, TOMADAS} from "./roteiro";
if (typeof document !== "undefined") {
  const h = delayRender("fontes");
  Promise.all(FONTES.map(async ([n, a]) => document.fonts.add(await new FontFace(n, `url(${a})`).load()))).then(() => continueRender(h));
}
const pisca = (t: number, k: number) => ((t + k) % (2.7 + k) < 0.11 ? 0.88 : 0);
const suave = (u: number) => { const v = Math.min(1, Math.max(0, u)); return v * v * (3 - 2 * v); };
// quanto o pedreiro está na pose de bater (peso) e quanto a lâmina encosta no anel (golpe)
const batida = (t: number) => {
  let peso = 0, golpe = 0, pos = 9;
  for (const b of BATIDAS) { const d = t - b; peso = Math.max(peso, suave((d + 0.5) / 0.26) * (1 - suave((d - 0.3) / 0.25))); golpe = Math.max(golpe, d <= 0 ? 1 - Math.min(1, -d / 0.06) : 1 - suave(d / 0.07)); if (d >= 0) pos = Math.min(pos, d); }
  return {peso, golpe, pos};
};
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
// escarrada e cuspida mandam na boca: a palavra que a transcrição esticou não cobre o gesto
const GESTO: string[] = ["ronco", "bico", "cuspe", "morde"];
export const Filme = () => {
  const t = useCurrentFrame() / 30 - PRE, i = Math.max(0, TOMADAS.filter((x) => t >= x.t).length - 1), tom = TOMADAS[i], fim = TOMADAS[i + 1]?.t ?? CONFIG.fim;
  const {lugar, ordem = ["p", "s"], cam = [540, 860, 1]} = tom, ate = tom.ate ?? [cam[0], cam[1], cam[2] * 1.03], dt = t - tom.t, u0 = Math.min(1, dt / (fim - tom.t)), u = u0 * u0 * (3 - 2 * u0);
  const cx = mix(cam[0], ate[0], u), cy = mix(cam[1], ate[1], u) - 60, z = CONFIG.recuo * (1 + (mix(cam[2], ate[2], u) - 1) * 0.5), ativos = EFEITOS.filter((e) => t >= e.de && t < e.ate);
  const ator = (q: Quem) => {
    const ks = tom[q]; if (!ks) return null;
    const [k0, ...resto] = ks, p0 = poseEm(t, base[q], [{...k0, t: tom.t, corte: true}, ...resto]), p = {...p0}, fala = p0.gogo || p0.coca || GESTO.includes(p0.boca) ? null : falando(q, t), en = fala ? energia(t) : 0;
    if (p.lid < 0.8) p.lid = Math.max(p.lid, pisca(t, q === "s" ? 1.3 : 0.4));
    if (fala) p.rot += Math.sin(t * 15) * (1 + en * 1.6);
    const passoOlho = Math.floor(t * 1.4 + (q === "s" ? 0.5 : 0)), ale = (n: number) => { const x = Math.sin(n * 91.7) * 4375.5; return x - Math.floor(x) - 0.5; };
    p.ox += ale(passoOlho) * 0.14; p.oy += ale(passoOlho + 50) * 0.1;
    if (fala) { p.bs = Math.max(1, p.bs * 0.92) * (1 + en * 0.32); p.est += en * 0.03; const f = en * 17; p.sob = [p.sob[0] - f, p.sob[1], p.sob[2] - f, p.sob[3]]; }
    if (p.pernas === "anda") { p.y -= Math.abs(Math.sin(t * 11)) * 12; p.rot += Math.sin(t * 11) * 2; }
    for (const e of ativos) if (e.tipo === "acena" && (e.quem ?? "p") === q) { const m = e.mao ?? "r", f = e.forca ?? 40; p[m] = [p[m][0] + Math.sin(t * 14) * f, p[m][1] + Math.cos(t * 14) * f * 0.6]; }
    if (q === "p") { const {peso: w, golpe: g} = batida(t); if (w > 0) { const l0 = p.l, r0 = p.r; p.l = [mix(l0[0], 56, w), mix(l0[1], 236, w)]; p.r = [mix(r0[0], 236, w), mix(r0[1], 350, w)]; p.al = mix(p.al, 40, w); p.ar = mix(p.ar, mix(6, -34, g), w); if (w > 0.25) { p.colher = "r"; p.obj = "colher"; p.ml = "punho"; p.mr = "punho"; } p.pos = batida(t).pos; } }
    if (tom.aperto && dt > 0.35 && t < tom.aperto) { const v = Math.sin(t * 16) * 22; if (q === "p") p.r = [p.r[0], p.r[1] + v]; else p.l = [p.l[0], p.l[1] + v]; }
    return <Luz key={q} id={`luz-${q}`} c={tom.luz ?? LUZ.dia()} u={p.s}><Boneco q={q} p={p} boca={fala ?? calada(p.boca, t)} t={t} en={en} /></Luz>;
  };
  const leg = LEG.find(([a, b]) => t >= a && t < b), grito = leg?.[4] === "grito", c = {t, dt};
  const treme = ativos.filter((e) => e.tipo === "tremor").reduce((v, e) => v + Math.sin(t * 90) * (e.forca ?? 14), grito ? Math.sin(t * 80) * 7 : 0);
  const mx = Math.sin(t * 1.3) * 4, my = Math.cos(t * 1.1) * 4, pop = leg ? 0.86 + 0.14 * Math.min(1, (t - leg[0]) / 0.1) : 1, um = Math.min(1, Math.max(0, (t - CONFIG.modal) / 0.25)), us = 1 - (1 - um) ** 3;
  return <AbsoluteFill style={{background: "#111"}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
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
    {leg && <div style={{position: "absolute", top: grito ? 1390 : 1415, left: 70, width: 940, textAlign: "center", textWrap: "balance", fontFamily: "Sora", fontSize: grito ? 102 : 60, lineHeight: 1.16, color: COR[leg[2]], WebkitTextStroke: `${grito ? 20 : 14}px #111`, paintOrder: "stroke fill", transform: `scale(${pop}) rotate(${grito ? -5 : 0}deg)`}}>{leg[3]}</div>}
    {t < TITULO.ate && <div style={{position: "absolute", top: 276, left: 0, width: 1080, display: "flex", justifyContent: "center", transform: `scale(${Math.min(1, (TITULO.ate - t) / 0.12)})`}}><div style={{maxWidth: 900, background: "#fff", border: "7px solid #111", borderRadius: 26, padding: "14px 30px 18px", textAlign: "center", textWrap: "balance", fontFamily: "Sora", fontSize: 44, lineHeight: 1.18, color: "#111"}}>{TITULO.texto}</div></div>}
    {t > CONFIG.modal && CONFIG.modalCobre && <AbsoluteFill style={{background: `rgba(8,8,12,${0.74 * um})`}} />}
    {t > CONFIG.modal && <div style={{position: "absolute", top: 330, left: 0, width: 1080, textAlign: "center", fontFamily: "Sora", fontSize: 112, color: "#FFE14D", opacity: um, transform: `translateY(${(1 - us) * 500}px) scale(${0.8 + 0.2 * us})`}}>{CONFIG.assinatura}</div>}
    <Sequence from={Math.round(PRE * 30)}><Audio src={staticFile("audio.wav")} /></Sequence>
  </AbsoluteFill>;
};
