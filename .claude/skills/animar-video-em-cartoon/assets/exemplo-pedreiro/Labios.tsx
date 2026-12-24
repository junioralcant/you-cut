import React from "react";
import {T, type Boca} from "./Bocas";
// [meia largura, abertura, sorriso, dentes]
const FORMA: Record<Boca, [number, number, number, number]> = {A: [46, 40, 2, 1], E: [56, 24, 8, 1], O: [29, 38, 0, 0], M: [42, 0, 2, 0], F: [42, 10, 0, 1], S: [50, 18, 5, 1], reta: [44, 0, 0, 0], triste: [44, 0, -9, 0], cerrada: [56, 22, -2, 1], sorriso: [60, 24, 15, 1], torta: [42, 0, -4, 0], pequena: [31, 0, 0, 0], meio: [46, 0, 6, 0], labio: [44, 8, 0, 1], lingua: [42, 0, 0, 0], bico: [28, 5, -2, 0], ronco: [50, 38, 0, 1], cuspe: [26, 12, 0, 0]};
// lábios com gloss: g de 0 (discreto) a 1 (carnudo e brilhando)
export const Labios = ({b, g, t}: {b: Boca; g: number; t: number}) => {
  const [w, o, c, dentes] = FORMA[b], h = 13 + 15 * g, sobe = o * 0.42, desce = o * 0.75, id = `boca${b}`;
  const fora = `M${-w - 6} ${-c} Q${-w * 0.6} ${-sobe - h * 1.05} ${-w * 0.22} ${-sobe - h * 1.15} Q0 ${-sobe - h * 0.55} ${w * 0.22} ${-sobe - h * 1.15} Q${w * 0.6} ${-sobe - h * 1.05} ${w + 6} ${-c} C${w * 0.98} ${desce + h * 0.9} ${w * 0.6} ${desce + h * 1.75} 0 ${desce + h * 1.75} C${-w * 0.6} ${desce + h * 1.75} ${-w * 0.98} ${desce + h * 0.9} ${-w - 6} ${-c}Z`;
  const dentro = `M${-w * 0.86} ${-c * 0.8} Q0 ${-sobe * 1.7 + c * 0.7} ${w * 0.86} ${-c * 0.8} C${w * 0.62} ${desce * 1.25 + c * 0.3} ${-w * 0.62} ${desce * 1.25 + c * 0.3} ${-w * 0.86} ${-c * 0.8}Z`;
  const yb = desce + h * 0.95 + c * 0.25, brilho = 0.75 + 0.25 * Math.sin(t * 6);
  return <g transform={`scale(${1 + 0.34 * g})`} strokeLinecap="round" strokeLinejoin="round">
    <path d={fora} fill={g > 0.6 ? "#EE5C8D" : "#E3809A"} stroke={T} strokeWidth={7} />
    <path d={`M${-w * 0.7} ${-c + 3} Q0 ${desce + h * 2.3} ${w * 0.7} ${-c + 3}`} fill="none" stroke="#C93A6C" strokeWidth={5} opacity={0.35 * g} />
    {o > 0 ? <g><clipPath id={id}><path d={dentro} /></clipPath><path d={dentro} fill="#4A1220" /><g clipPath={`url(#${id})`}>{dentes > 0 && <rect x={-w} y={-sobe * 1.7 - 10} width={w * 2} height={sobe * 0.9 + 16} fill="#fff" />}<ellipse cy={desce + 6} rx={w * 0.45} ry={o * 0.28} fill="#E8697A" /></g><path d={dentro} fill="none" stroke={T} strokeWidth={5} /></g> : <path d={`M${-w} ${-c} Q${-w * 0.4} ${c * 0.8 + 3} 0 ${c * 0.6 - 2} Q${w * 0.4} ${c * 0.8 + 3} ${w} ${-c}`} fill="none" stroke={T} strokeWidth={6} />}
    <path d={`M${-w * 0.42} ${yb} Q${-w * 0.12} ${yb + h * 0.42} ${w * 0.16} ${yb + h * 0.34}`} fill="none" stroke="#fff" strokeWidth={5 + 6 * g} opacity={brilho} /><circle cx={w * 0.4} cy={yb + h * 0.1} r={2.5 + 3 * g} fill="#fff" opacity={brilho} />
    <path d={`M${-w * 0.5} ${-sobe - h * 0.62} L${-w * 0.26} ${-sobe - h * 0.78}`} stroke="#fff" strokeWidth={3 + 4 * g} opacity={brilho} />
    {g > 0.8 && [[-w - 14, -40, 0], [w + 18, -26, 2], [w * 0.5, 62 + desce, 4]].map(([x, y, f]) => <path key={f} transform={`translate(${x} ${y}) scale(${Math.abs(Math.sin(t * 4.5 + f)) * 0.62}) rotate(${t * 40})`} d="M0 -34 L6 -6 L34 0 L6 6 L0 34 L-6 6 L-34 0 L-6 -6Z" fill="#fff" stroke={T} strokeWidth={5} />)}
  </g>;
};
