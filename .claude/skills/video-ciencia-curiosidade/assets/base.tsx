import React from "react";
import {random} from "remotion";
export const T = "#1B1420";
export const L = {stroke: T, strokeWidth: 6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
export const lim = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/** 0 a 1 entre a e b, suave */
export const vai = (t: number, a: number, b: number) => { const u = lim((t - a) / (b - a)); return u * u * (3 - 2 * u); };
/** batida: passa do ponto e volta */
export const mola = (t: number, a: number, d = 0.45) => { if (t < a) return 0; const u = (t - a) / d; return u > 4 ? 1 : 1 - Math.exp(-5 * u) * Math.cos(9 * u); };
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const rnd = (s: string | number) => random(String(s));
export type Cam = {x: number; y: number; s: number};
const C = React.createContext<Cam>({x: 0, y: 0, s: 1});
export const Camera = C.Provider;
/** camada com profundidade: p=0 parada no horizonte, p=1 plano dos personagens, p>1 frente */
export const Camada = ({p = 1, children}: {p?: number; children: React.ReactNode}) => { const c = React.useContext(C), s = 1 + (c.s - 1) * p; return <g transform={`translate(${540 - c.x * p * c.s} ${960 - c.y * p * c.s}) scale(${s}) translate(-540 -960)`}>{children}</g>; };
