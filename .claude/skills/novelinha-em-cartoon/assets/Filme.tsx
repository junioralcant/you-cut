import React from "react";
import {AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame} from "remotion";
import {atua, bocaFala, posePartes, volume, type Linha} from "./atuacao";
import {T} from "./Bocas";
import {Boneco} from "./Boneco";
import {COR} from "./Elenco";
import {Carrinho, Derrama} from "./pecas";
import {Alianca, Folhas, Lata, Palco, Plateia, PortaFundo, Pulpito, Rua, Sala, Sapato} from "./Cenarios";
import {FONTES} from "./fontes";
import {LUZ, Luz} from "./luz";
import {calada} from "./motor";
import {b0} from "./poses";
import tempo from "./tempo.json";
import {CARTELA, LEG, TOMADAS} from "./tomadas";
import type {Tomada} from "./tipos";
if (typeof document !== "undefined") { const h = delayRender("fontes"); Promise.all(FONTES.map(async ([n, a]) => document.fonts.add(await new FontFace(n, `url(${a})`).load()))).then(() => continueRender(h)); }
const CALMA = 0.6;
const ss = (u: number) => { const v = Math.min(1, Math.max(0, u)); return v * v * (3 - 2 * v); };
const LINHA = TOMADAS.map((x) => x.at.map((a) => { const [k0, ...r] = a.k; return [{...b0, colher: "", ...k0, t: x.t, corte: true}, ...r] as Linha; }));
const abre = (x: Tomada, t: number) => ss((t - (x.abre ?? 1e9)) / 0.45);
const FundoDe = ({x, t, dt}: {x: Tomada; t: number; dt: number}) => { switch (x.lugar) {
  case "sala": return <Sala carro={!!x.carro} />; case "rua": return <><Rua t={t} />{x.carro && <g transform="translate(560 1400)"><Carrinho t={t} luz /></g>}</>; case "festa": return <><Rua t={t} festa />{x.carro && <g transform="translate(575 1400)"><Carrinho t={t} luz /></g>}</>; case "alianca": return <Alianca dt={dt} />; case "palco": return <Palco t={t} />; case "plateia": return <Plateia t={t} />; case "porta": return <PortaFundo ab={abre(x, t)} t={t} />; case "lata": return <Lata dt={dt} />; case "sapato": return <Sapato dt={dt} />; } };
export const Filme = () => {
  const t = useCurrentFrame() / 30, i = Math.max(0, TOMADAS.filter((x) => t >= x.t).length - 1), x = TOMADAS[i], fim = TOMADAS[i + 1]?.t ?? tempo.duracao, dt = t - x.t, u = Math.min(1, dt / (fim - x.t)), seg = x.segue ? posePartes(t, b0, LINHA[i][x.at.findIndex((a) => a.q === x.segue![0])]).x + x.segue[1] : null, c = (n: number) => n === 0 && seg !== null ? seg : x.cam[n] + (x.ate[n] - x.cam[n]) * ss(u * 0.86 + 0.07);
  const clima = LUZ[x.luz ?? "dia"](x.lado ?? 1), leg = LEG.find(([a, b], n) => t >= a && t < Math.min(b, LEG[n + 1]?.[0] ?? 999)), pop = leg ? 0.88 + 0.12 * Math.min(1, (t - leg[0]) / 0.1) : 1;
  const fa = ss((t - CARTELA.t - 0.05) / 0.3), some = Math.max(1 - Math.min(1, (tempo.duracao - t) / 0.35), 0);
  return <AbsoluteFill style={{background: "#111"}}><svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <defs><filter id="gasto" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="4" result="n" /><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 5.3" result="m" /><feComposite in="SourceGraphic" in2="m" operator="in" /></filter></defs>
    <g transform={`translate(${540 + Math.sin(t * 1.3)} ${860 + Math.cos(t * 1.1)}) scale(${c(2)}) translate(${-c(0)} ${-c(1)})`}>
      <g style={x.blur ? {filter: `blur(${x.blur}px)`} : undefined}><FundoDe x={x} t={t} dt={dt} /></g>
      {x.at.map((a, n) => { const p0 = posePartes(t, b0, LINHA[i][n]), forma = bocaFala(a.q, t), p = atua(a.q, t, p0, Math.sign(p0.dir) || 1, true), en = forma ? volume(t) : 0;
        for (const k of ["rot", "tronco", "qx", "ag", "om", "cy", "est"] as const) p[k] *= CALMA;
        if (forma) { p.bs = Math.max(1, p.bs * 0.92) * (1 + en * 0.14); p.est += en * 0.02; }
        if (p.pernas === "anda") p.y -= Math.abs(Math.sin(t * 9)) * 10;
        return <g key={a.q} style={a.blur ? {filter: `blur(${a.blur}px)`} : undefined}><Luz id={`luz-${a.q}`} c={clima} u={p.s}><Boneco q={a.q} p={p} boca={calada(p.boca, t)} t={t} en={en} forma={forma} /></Luz></g>; })}
      {x.derrama && <Derrama t={t} q={x.derrama[0]} x0={x.derrama[1]} y0={x.derrama[2]} />}{x.lugar === "palco" && <Pulpito />}{x.lugar === "porta" && <Folhas ab={abre(x, t)} />}
    </g></svg>
    {leg && <div style={{position: "absolute", top: 1400, left: 70, width: 940, textAlign: "center", textWrap: "balance", fontFamily: "Sora", fontSize: 62, lineHeight: 1.16, color: COR[leg[2]], WebkitTextStroke: "14px #111", paintOrder: "stroke fill", transform: `scale(${pop})`}}>{leg[3]}</div>}
    {fa > 0 && <div style={{position: "absolute", top: 290, left: 0, width: 1080, textAlign: "center", fontFamily: "Sora", color: "#FFE14D", WebkitTextStroke: "22px #111", paintOrder: "stroke fill", opacity: fa, transform: `scale(${0.7 + 0.3 * fa})`}}><div style={{fontSize: 128, lineHeight: 1}}>{CARTELA.texto}</div><div style={{fontSize: 62, marginTop: 22, color: "#fff", WebkitTextStroke: "14px #111"}}>@anima.nos</div></div>}
    <AbsoluteFill style={{background: "#000", opacity: some * 0.9}} /><Audio src={staticFile("voz.wav")} /></AbsoluteFill>;
};
