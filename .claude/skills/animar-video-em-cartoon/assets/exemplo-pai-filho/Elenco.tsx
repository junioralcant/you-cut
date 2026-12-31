import React from "react";
import {T} from "./Bocas";
import type {Quem} from "./Boneco";
const L = {stroke: T, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
// k = opção da folha: 0, 1 ou 2
export const ESTILO = {k: 0};
type V = {pele: string; som: string; cab: string; pano: string; dobra: string; gola: string; oculos?: string; careca?: boolean};
const PAI: V[] = [
  {pele: "#DDAA7F", som: "#C08E63", cab: "#1E1719", pano: "#2F8F7A", dobra: "#1F6B5B", gola: "#CFEBDD"},
  {pele: "#D59C70", som: "#B37A50", cab: "#2B1A14", pano: "#D8405A", dobra: "#A92A43", gola: "#F3EDE4"},
  {pele: "#E3B28C", som: "#C38C66", cab: "#4A3022", pano: "#E9A03B", dobra: "#BD7A1E", gola: "#FFF1D2", oculos: "#1D1D26", careca: true},
];
const FILHO: V[] = [
  {pele: "#E2B189", som: "#C2906A", cab: "#1E1719", pano: "#F7F5EE", dobra: "#D5D3CC", gola: "#2C5FC4"},
  {pele: "#DBA479", som: "#B98158", cab: "#33201A", pano: "#DD3030", dobra: "#AF1F22", gola: "#FFFFFF"},
  {pele: "#EBBE99", som: "#CB9871", cab: "#6B4023", pano: "#4DA3DC", dobra: "#2E7DB3", gola: "#FFFFFF", oculos: "#D8322C"},
];
export const V = (q: Quem): V => (q === "p" ? PAI : FILHO)[ESTILO.k];
const cacho = (x: number, y: number, r: number, c: string, i: number) => <g key={i}><circle cx={x} cy={y} r={r} fill={c} {...L} strokeWidth={7} /><path d={`M${x - r * 0.4} ${y + r * 0.1} q${r * 0.3} ${-r * 0.6} ${r * 0.75} ${-r * 0.2}`} fill="none" stroke="#7A4E3A" strokeWidth={5} strokeLinecap="round" /></g>;
const TOPETE = "M-186 6 L-196 -90 Q-192 -160 -136 -196 Q-112 -226 -70 -226 Q-66 -262 -10 -276 Q-20 -254 -4 -244 Q30 -292 92 -286 Q66 -266 72 -248 Q120 -262 156 -236 Q136 -226 146 -208 Q204 -160 192 -70 L186 6Z";
/** cabelo atrás da cabeça */
export const Atras = ({q, d}: {q: Quem; d: number}) => {
  const c = V(q).cab, k = ESTILO.k, g = `translate(${-d * 0.25} 0)`;
  if (V(q).careca) return null;
  if (k === 0) return <path transform={g} d={TOPETE} fill={c} {...L} />;
  if (q === "p") return <path transform={g} d="M-184 4 Q-206 -140 -140 -204 Q-60 -256 50 -246 Q196 -226 188 -70 L184 4Z" fill={c} {...L} />;
  if (k === 1) return <g transform={g}>{[...Array(11)].map((_, i) => { const a = Math.PI * (1.04 - i * 0.108); return cacho(Math.cos(a) * 172, -56 - Math.sin(a) * 158, 46, c, i); })}</g>;
  return <path transform={g} d="M-192 30 Q-222 -236 0 -240 Q222 -236 192 30Z" fill={c} {...L} />;
};
/** risco do cabelo na testa, recortado pela cabeça */
export const Testa = ({q, d}: {q: Quem; d: number}) => {
  const c = V(q).cab, k = ESTILO.k;
  if (V(q).careca) return <g fill={c}>{[-1, 1].map((s) => <path key={s} d={`M${s * 214} -96 L${s * 158 + d * 0.3} -84 Q${s * 150 + d * 0.3} -20 ${s * 166} 16 H${s * 214}Z`} {...L} />)}<path d={`M${-70 + d} -164 Q${-20 + d} -184 ${30 + d} -170`} stroke="#fff" strokeWidth={10} opacity={0.6} strokeLinecap="round" fill="none" /></g>;
  if (k === 0) return <path d={`M-210 -6 L-172 -40 Q${-156 + d} -122 ${-104 + d} -152 L${-60 + d} -137 L${-20 + d} -166 L${30 + d} -141 L${84 + d} -164 Q${154 + d} -118 172 -40 L210 -6 V-240 H-210Z`} fill={c} {...L} />;
  if (q === "p") return <path d={`M-210 -6 L-172 -46 Q${-152 + d} -128 ${-112 + d} -140 Q${-10 + d} -172 ${112 + d} -138 Q${152 + d} -124 172 -46 L210 -6 V-240 H-210Z`} fill={c} {...L} />;
  if (k === 1) return null;
  return <path d={`M-210 40 L-168 24 Q${-168 + d * 0.6} -96 ${-138 + d} -132 Q${-60 + d} -120 ${-16 + d} -136 Q${70 + d} -118 ${138 + d} -134 Q${168 + d * 0.6} -96 168 24 L210 40 V-240 H-210Z`} fill={c} {...L} />;
};
/** cachos por cima da testa */
export const Franja = ({q, d}: {q: Quem; d: number}) => (q === "s" && ESTILO.k === 1 ? <g>{[[-128, -146], [-72, -176], [-10, -168], [52, -180], [114, -154]].map(([x, y], i) => cacho(x + d * 0.6, y, 42, V(q).cab, i))}</g> : null);
/** barba, recortada pela cabeça */
export const Barba = ({q, d}: {q: Quem; d: number}) => (q !== "p" ? null : ESTILO.k === 0 ? <path d={`M-200 30 Q${-130 + d} 60 ${-104 + d} 62 Q${d} 34 ${104 + d} 62 Q${130 + d} 60 200 30 V230 H-200Z`} fill="#4A3530" opacity={0.3} /> : ESTILO.k === 1 ? <path d={`M-210 -10 L-168 10 Q${-140 + d} 84 ${-92 + d} 80 Q${d} 52 ${92 + d} 80 Q${140 + d} 84 168 10 L210 -10 V260 H-210Z`} fill="#3A2620" opacity={0.36} /> : null);
export const Bigode = ({q, d, jq, inf}: {q: Quem; d: number; jq: number; inf: number}) => {
  if (q !== "p") return null;
  if (ESTILO.k === 0) return <g transform={`translate(${d * 1.05} 0)`}><path d={`M-74 78 Q-40 52 0 66 Q40 52 74 78 Q${94 + inf * 0.4} ${130 + jq} 62 ${172 + jq} Q30 ${194 + jq} 0 ${194 + jq} Q-30 ${194 + jq} -62 ${172 + jq} Q${-94 - inf * 0.4} ${130 + jq} -74 78Z`} fill={V(q).cab} /><path d={`M-54 102 Q0 86 54 102 Q62 ${142 + jq} 0 ${151 + jq} Q-62 ${142 + jq} -54 102Z`} fill={V(q).pele} /></g>;
  if (ESTILO.k === 2) return <path transform={`translate(${d * 1.05} 0)`} d="M-88 98 Q-52 52 0 66 Q52 52 88 98 Q46 90 0 92 Q-46 90 -88 98Z" fill={V(q).cab} {...L} strokeWidth={6} />;
  return null;
};
export const Oculos = ({q, d}: {q: Quem; d: number}) => { const c = V(q).oculos; return c ? <g fill="none" strokeLinecap="round">{[[T, 17], [c, 8]].map(([cor, w]) => <g key={w} stroke={cor as string} strokeWidth={w as number}><circle cx={-70 + d} cy={-30} r={70} /><circle cx={70 + d} cy={-30} r={70} /><path d={`M${-142 + d} -36 L-176 -30 M${142 + d} -36 L176 -30`} /></g>)}</g> : null; };
/** estampa da camisa e cinto de segurança; fica dentro do recorte do tronco */
export const Camisa = ({q}: {q: Quem}) => { const k = ESTILO.k, v = V(q), s = q === "p" ? 1 : -1; return <g>
  {q === "p" && k !== 2 && <path d="M0 100 V210" stroke={v.dobra} strokeWidth={8} />}
  {q === "p" && k === 2 && [-150, -90, -30, 30, 90, 150].map((x) => <path key={x} d={`M${x} 0 V540`} stroke="#fff" strokeWidth={9} opacity={0.55} />)}
  {q === "s" && k === 0 && <g><path d="M-240 250 H240 V300 H-240Z" fill="#2C5FC4" /><circle cx={66} cy={166} r={27} fill="#FFD23F" stroke={T} strokeWidth={6} /></g>}
  {q === "s" && k === 1 && <g><rect x={-240} y={230} width={480} height={84} fill="#fff" /><rect x={-240} y={314} width={480} height={84} fill="#F5B82E" /></g>}
  {q === "s" && k === 2 && <g><rect x={-240} y={190} width={480} height={26} fill="#fff" /><rect x={-240} y={234} width={480} height={26} fill="#fff" /></g>}
  <path d={`M${-128 * s} 10 L${150 * s} 440`} stroke={T} strokeWidth={56} /><path d={`M${-128 * s} 10 L${150 * s} 440`} stroke="#4A4856" strokeWidth={42} /><path d={`M${-138 * s} 16 L${140 * s} 446`} stroke="#6E6B7E" strokeWidth={5} />
</g>; };
