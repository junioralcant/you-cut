// Luz de um lado só, em intensidade suave (aprovada em 27/12/2026). Não depende dos outros arquivos do projeto.
import React from "react";
/** suave = padrão de todas as cenas; forte = no máximo um momento por vídeo; nenhuma = como era antes */
export type Nivel = "suave" | "forte" | "nenhuma";
const NIVEIS = {forte: {rim: 1, halo: 0.95, sombra: 1, amb: 1}, suave: {rim: 0.45, halo: 0.3, sombra: 0.6, amb: 0.6}};
/** lx, ly: de onde vem a luz (-1 esquerda ou cima, 1 direita ou baixo). amb: multiplicador r g b */
export type Clima = {lx: number; ly: number; rim: string; sombra: string; k: number; amb: [number, number, number]; nivel?: Nivel};
const lado = (c: Clima) => (lx: 1 | -1 = 1, nivel: Nivel = "suave"): Clima => ({...c, lx: c.lx * lx, nivel});
/** climas prontos: LUZ.dia(-1) = sol à esquerda; LUZ.baixo(1, "forte") = brilho que vem de baixo, no clímax */
export const LUZ = {
  dia: lado({lx: 1, ly: -0.45, rim: "#FFF3B8", sombra: "#8A4AA8", k: 0.62, amb: [1, 0.98, 0.95]}),
  tarde: lado({lx: 1, ly: -0.3, rim: "#FFC45A", sombra: "#7A2F8E", k: 0.72, amb: [1, 0.92, 0.88]}),
  noite: lado({lx: 1, ly: 0.05, rim: "#FFC861", sombra: "#2A2F8F", k: 0.8, amb: [0.72, 0.72, 1]}),
  baixo: lado({lx: 0.12, ly: 1, rim: "#FFE27A", sombra: "#3A1F78", k: 0.88, amb: [0.92, 0.8, 0.82]}),
};
/** envolve um personagem. id único por personagem na cena; u = escala dele (p.s) */
export const Luz = ({id, c, u = 1, children}: {id: string; c: Clima; u?: number; children: React.ReactNode}) => { const nv = c.nivel ?? "suave"; if (nv === "nenhuma") return <>{children}</>; const I = NIVEIS[nv], [r, g, b] = c.amb.map((v) => 1 - (1 - v) * I.amb); return <g><filter id={id} x="-15%" y="-10%" width="130%" height="120%" colorInterpolationFilters="sRGB">
  <feColorMatrix in="SourceGraphic" values={`${r} 0 0 0 0 0 ${g} 0 0 0 0 0 ${b} 0 0 0 0 0 1 0`} result="base" />
  <feOffset in="SourceAlpha" dx={c.lx * 62 * u} dy={c.ly * 62 * u} result="d1" /><feGaussianBlur in="d1" stdDeviation={20 * u} result="d2" /><feComposite in="SourceAlpha" in2="d2" operator="out" result="ar" /><feFlood floodColor={c.sombra} floodOpacity={c.k * I.sombra} /><feComposite in2="ar" operator="in" result="som" /><feBlend in="som" in2="base" mode="multiply" result="b1" /><feComposite in="b1" in2="SourceAlpha" operator="in" result="b2" />
  <feOffset in="SourceAlpha" dx={-c.lx * 30 * u} dy={-c.ly * 30 * u} result="e1" /><feGaussianBlur in="e1" stdDeviation={11 * u} result="e2" /><feComposite in="SourceAlpha" in2="e2" operator="out" result="er" /><feFlood floodColor={c.rim} floodOpacity={0.75 * I.rim} /><feComposite in2="er" operator="in" result="ace" /><feBlend in="ace" in2="b2" mode="screen" result="b3" />
  <feMorphology in="SourceAlpha" operator="dilate" radius={5 * u} result="g1" /><feFlood floodColor="#1B1020" /><feComposite in2="g1" operator="in" result="gro" />
  <feMorphology in="SourceAlpha" operator="dilate" radius={8 * u} result="h1" /><feOffset in="h1" dx={c.lx * 6 * u} dy={c.ly * 6 * u} result="h2" /><feFlood floodColor={c.rim} floodOpacity={I.halo} /><feComposite in2="h2" operator="in" result="hal" /><feComposite in="hal" in2="g1" operator="out" result="halo" />
  <feMerge><feMergeNode in="halo" /><feMergeNode in="gro" /><feMergeNode in="b3" /></feMerge>
</filter><g filter={`url(#${id})`}>{children}</g></g>; };
/** raios de janela ou sol; op já é suave */
export const Raios = ({x, y, ang, cor = "#FFE9A0", op = 0.2, n = 4, w = 150, h = 1500}: {x: number; y: number; ang: number; cor?: string; op?: number; n?: number; w?: number; h?: number}) => <g transform={`translate(${x} ${y}) rotate(${ang})`} style={{mixBlendMode: "screen", filter: "blur(16px)"}} opacity={op}><linearGradient id={`raio${Math.round(x)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={cor} stopOpacity={0.9} /><stop offset="1" stopColor={cor} stopOpacity={0} /></linearGradient>{[...Array(n)].map((_, i) => <path key={i} d={`M${i * w * 1.25} 0 h${w * 0.8} l${w * 0.5} ${h} h${-w * 1.5}Z`} fill={`url(#raio${Math.round(x)})`} />)}</g>;
/** pó do pé que bate no chão; some em menos de meio segundo. a = segundo da batida */
export const Po = ({t, a, x, y, s = 1, cor = "#F3DDBE"}: {t: number; a: number; x: number; y: number; s?: number; cor?: string}) => { const u = (t - a) / 0.42; if (u < 0 || u > 1) return null; return <g opacity={(1 - u) * 0.85}>{[-1, 1].flatMap((k) => [0, 1, 2].map((i) => <circle key={`${k}${i}`} cx={x + k * (30 + i * 34 + (1 - (1 - u) ** 2) * (60 + i * 26)) * s} cy={y - (i % 2 ? 12 : 26) * u * s} r={(12 + i * 5) * (0.5 + u) * s} fill={cor} />))}</g>; };
/** objeto que cruza perto da câmera e esconde a troca de cena. q = segundo do corte, w = largura (2100 ou mais); pôr em frente da cena que sai E da que entra */
export const Cruza = ({t, q, w, d = 0.62, children}: {t: number; q: number; w: number; d?: number; children: React.ReactNode}) => { const u = (t - q) / d + 0.5; if (u <= 0 || u >= 1) return null; return <g transform={`translate(${1140 + (-w - 1200) * u} 0)`} style={{filter: "blur(5px)"}}>{children}</g>; };
