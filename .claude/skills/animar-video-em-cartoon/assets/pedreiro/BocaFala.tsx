import React from "react";
import {T} from "./Bocas";
import type {Forma} from "./atuacao";
// boca de fala contínua: um desenho só, que muda de forma, em vez de trocar de desenho
export const BocaFala = ({f, h, id}: {f: Forma; h: number; id: string}) => {
  const c = f.c - h * 9, a = f.a + h * 4, b = Math.max(f.b + h * 4, a + 1.5), ya = c + ((a - c) * 4) / 3, yb = c + ((b - c) * 4) / 3, {w} = f, alto = b - a;
  const cima = `M${-w} ${c} C${-w * f.ka} ${ya} ${w * f.ka} ${ya} ${w} ${c}`, d = `${cima} C${w * f.kb} ${yb} ${-w * f.kb} ${yb} ${-w} ${c}Z`, L = {stroke: T, strokeWidth: 7.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
  if (alto < 6) return <path d={`M${-w} ${c} C${-w * f.ka} ${(ya + yb) / 2} ${w * f.ka} ${(ya + yb) / 2} ${w} ${c}`} fill="none" {...L} strokeWidth={8} />;
  const dente = Math.min(f.d, alto * mixar(0.5, 1.2, f.r)), meio = (a + b) / 2;
  return <g><clipPath id={id}><path d={d} /></clipPath><path d={d} fill="#4A1220" />
    <g clipPath={`url(#${id})`}>{f.l > 0.05 && <ellipse cx={0} cy={b + 10 - f.l * 6} rx={w * 0.62} ry={Math.min(24, alto * 0.42) * f.l + 6} fill="#E8697A" />}
      {dente > 2 && <path d={`${cima} V${c + dente} C${w * f.ka} ${ya + dente} ${-w * f.ka} ${ya + dente} ${-w} ${c + dente}Z`} fill="#fff" />}
      {f.r > 0.35 && <g opacity={Math.min(1, (f.r - 0.35) * 2.5)}><rect x={-w} y={a} width={2 * w} height={alto} fill="#fff" /><path d={`M${-w} ${meio} H${w} M${-w * 0.36} ${a} V${b} M${w * 0.36} ${a} V${b}`} stroke={T} strokeWidth={4} fill="none" /></g>}</g>
    <path d={d} fill="none" {...L} /></g>;
};
const mixar = (a: number, b: number, p: number) => a + (b - a) * p;
