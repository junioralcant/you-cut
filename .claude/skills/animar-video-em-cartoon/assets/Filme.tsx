import React from "react";
import {AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame} from "remotion";
import {Boneco} from "./Boneco";
import {T} from "./Bocas";
import {Canto, ContraPlano, Dentro, Frente, Patio} from "./Cenarios";
import {FONTES} from "./fontes";
import {energia, falando, poseEm} from "./motor";
import {CONFIG, EFEITOS, ELENCO, LEG, TOMADAS} from "./roteiro";
if (typeof document !== "undefined") {
  const h = delayRender("fontes");
  Promise.all(FONTES.map(async ([n, a]) => document.fonts.add(await new FontFace(n, `url(${a})`).load()))).then(() => continueRender(h));
}
const pisca = (t: number, k: number) => ((t + k) % (2.7 + k) < 0.11 ? 0.88 : 0);
export const Filme = () => {
  const t = useCurrentFrame() / 30, i = Math.max(0, TOMADAS.filter((x) => t >= x.t).length - 1), tom = TOMADAS[i], fim = TOMADAS[i + 1]?.t ?? CONFIG.fim;
  const {lugar, quem: q, zoom = [1, 1.05], foco = [540, 800], pan = 0} = tom, dt = t - tom.t, z = zoom[0] + (zoom[1] - zoom[0]) * Math.min(1, dt / (fim - tom.t));
  const ator = ELENCO[q], p = {...poseEm(t, ator.base, ator.chaves)}, fala = falando(q, t), en = fala ? energia(t) : 0, ativos = EFEITOS.filter((e) => t >= e.de && t < e.ate);
  p.lid = Math.max(p.lid, pisca(t, q === "s" ? 1.3 : 0.4));
  if (fala) p.rot += Math.sin(t * 15) * (1 + en * 1.6);
  if (tom.anda) p.y -= Math.abs(Math.sin(t * 9)) * 26;
  for (const e of ativos) if (e.tipo === "acena") { const m = e.mao ?? "r", f = e.forca ?? 40; p[m] = [p[m][0] + Math.sin(t * 14) * f, p[m][1] + Math.cos(t * 14) * f * 0.6]; }
  const boneco = <Boneco q={q} p={p} boca={fala ?? p.boca} t={t} en={en} />, leg = LEG.find(([a, b]) => t >= a && t < b), grito = leg?.[4] === "grito";
  const treme = ativos.filter((e) => e.tipo === "tremor").reduce((v, e) => v + Math.sin(t * 90) * (e.forca ?? 14), grito ? Math.sin(t * 80) * 7 : 0);
  const mx = Math.sin(t * 1.3) * 7 + Math.sin(t * 2.9) * 4, my = Math.cos(t * 1.1) * 7, pop = leg ? 0.86 + 0.14 * Math.min(1, (t - leg[0]) / 0.1) : 1, uf = Math.min(1, Math.max(0, (t - CONFIG.fim - 0.1) * 5));
  return <AbsoluteFill style={{background: "#111"}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="vinh" cx=".5" cy=".42" r=".75"><stop offset=".35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".6" /></radialGradient>
        <filter id="gasto" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="4" result="n" /><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 5.3" result="m" /><feComposite in="SourceGraphic" in2="m" operator="in" /></filter>
      </defs>
      <g transform={`translate(${540 + mx} ${900 + my + treme}) scale(${z * 1.03}) translate(${-540 + (540 - foco[0]) * (z - 1)} ${-900 + (900 - foco[1]) * (z - 1)})`}>
        {lugar === "contraDentro" && <ContraPlano fora={false} />}{lugar === "contraFora" && <ContraPlano fora />}{lugar === "dentro" && <Dentro />}{lugar === "canto" && <Canto />}{lugar === "patio" && <Patio />}
        {lugar === "frente" && <g transform={`translate(${-pan * dt} 0)`}><Frente>{tom.noVao ? boneco : null}</Frente></g>}
        {!(lugar === "frente" && tom.noVao) && boneco}
        {p.pernas === "corre" && t < CONFIG.fim && [0, 1, 2, 3].map((k) => { const v = (t * 2.2 + k / 4) % 1; return <circle key={k} cx={p.x + 40 + v * 90 + k * 14} cy={p.y + 960 * p.s - v * 40} r={(14 + v * 46) * p.s * 1.6} fill="#EDE6D2" stroke={T} strokeWidth={4} opacity={(1 - v) * 0.9} />; })}
        {ativos.filter((e) => e.tipo === "poeira").flatMap((e) => [-1, 1].map((k) => { const u = (t - e.de) / (e.ate - e.de); return <circle key={`${e.de}${k}`} cx={(e.x ?? 560) + k * (200 + u * 170)} cy={e.y ?? 1600} r={30 + u * 58} fill="#EDE6D2" stroke={T} strokeWidth={5} opacity={1 - u} />; }))}
      </g>
    </svg>
    {leg && <div style={{position: "absolute", top: 1300, left: 70, width: 940, textAlign: "center", textWrap: "balance", fontFamily: "Sora", fontSize: grito ? 102 : 60, lineHeight: 1.16, color: ELENCO[leg[2]].cor, WebkitTextStroke: `${grito ? 20 : 14}px #111`, paintOrder: "stroke fill", transform: `scale(${pop}) rotate(${grito ? -5 : 0}deg)`}}>{leg[3]}</div>}
    {t > CONFIG.fim && <AbsoluteFill style={{background: `rgba(8,8,12,${Math.min(0.82, (t - CONFIG.fim) * 3)})`, alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontSize: 104, color: "#FFE14D"}}><div style={{opacity: uf, transform: `scale(${0.8 + 0.2 * uf})`}}>{CONFIG.assinatura}</div></AbsoluteFill>}
    <Audio src={staticFile("audio.wav")} />
  </AbsoluteFill>;
};
