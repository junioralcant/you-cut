import React from "react";
export type Boca = "A" | "E" | "O" | "M" | "F" | "S" | "reta" | "triste" | "morde" | "cerrada" | "sorriso" | "torta" | "pequena" | "meio" | "labio" | "lingua" | "bico" | "ronco" | "cuspe" | "queixo" | "riso" | "segura" | "beico" | "dentes";
export const T = "#15131C";
const L = {stroke: T, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
export const BocaSvg = ({b, h = 0}: {b: Boca; h?: number}) => {
  const c = -h * 11, m = h * 11;
  const esc = "#4A1220", ling = "#E8697A";
  const ab = (d: string, dentes: string, l: string) => <g><path d={d} fill={esc} {...L} strokeWidth={7} /><path d={dentes} fill="#fff" /><path d={l} fill={ling} /><path d={d} fill="none" {...L} strokeWidth={7} /></g>;
  switch (b) {
    case "A": return ab(`M-52 ${-20 + c} Q0 ${-34 + m} 52 ${-20 + c} Q50 48 0 50 Q-50 48 -52 ${-20 + c}Z`, `M-44 ${-19 + c} Q0 ${-31 + m} 44 ${-19 + c} L39 ${-5 + c * 0.6} Q0 ${-14 + m} -39 ${-5 + c * 0.6}Z`, "M-30 34 Q0 8 30 34 Q0 52 -30 34Z");
    case "E": return ab(`M-60 ${-16 + c} Q0 ${-24 + m} 60 ${-16 + c} Q52 28 0 28 Q-52 28 -60 ${-16 + c}Z`, `M-51 ${-14 + c} Q0 ${-21 + m} 51 ${-14 + c} L45 ${2 + c * 0.6} Q0 ${-4 + m} -45 ${2 + c * 0.6}Z`, "M-28 20 Q0 8 28 20 Q0 28 -28 20Z");
    case "O": return <ellipse rx={25} ry={31} cy={6} fill={esc} {...L} strokeWidth={7} />;
    case "M": return <path d={`M-36 ${4 + c} Q0 ${-4 + m * 1.6} 36 ${4 + c}`} fill="none" {...L} />;
    case "F": return <g><path d="M-38 0 Q0 -14 38 0 Q0 24 -38 0Z" fill={esc} {...L} strokeWidth={7} /><path d="M-24 -4 L24 -4 L20 8 L-20 8Z" fill="#fff" /></g>;
    case "S": return <g><path d={`M-44 ${-12 + c} Q0 ${-16 + m} 44 ${-12 + c} Q52 ${4 + c * 0.6} 42 ${15 + c * 0.5} Q0 ${17 + m} -42 ${15 + c * 0.5} Q-52 ${4 + c * 0.6} -44 ${-12 + c}Z`} fill="#fff" {...L} strokeWidth={7} /><path d={`M-44 ${1 + c * 0.7} Q0 ${1 + m} 44 ${1 + c * 0.7} M-15 -11 V14 M15 -11 V14`} stroke={T} strokeWidth={4} fill="none" /></g>;
    case "cerrada": return <g><path d="M-62 -12 Q0 -26 62 -16 Q70 20 54 24 Q0 12 -54 26 Q-70 16 -62 -12Z" fill="#fff" {...L} strokeWidth={7} /><path d="M-62 4 Q0 -6 62 2 M-36 -15 V18 M-12 -19 V16 M12 -19 V16 M36 -16 V18" stroke={T} strokeWidth={4} fill="none" /></g>;
    case "sorriso": return ab("M-70 -22 Q0 0 70 -22 Q56 46 0 46 Q-56 46 -70 -22Z", "M-62 -18 Q0 4 62 -18 L54 6 Q0 20 -54 6Z", "M-26 38 Q0 22 26 38 Q0 47 -26 38Z");
    case "triste": return <path d="M-54 16 Q-34 -14 -14 2 Q0 12 14 2 Q34 -14 54 16" fill="none" {...L} />;
    case "torta": return <path d="M-40 10 Q0 12 44 -10" fill="none" {...L} />;
    case "meio": return <g><path d="M-44 10 Q4 20 50 -22" fill="none" {...L} /><path d="M42 -32 Q60 -24 58 -8" fill="none" {...L} strokeWidth={6} /></g>;
    case "labio": return <g><path d="M-44 -8 Q0 -20 44 -8 Q36 18 0 18 Q-36 18 -44 -8Z" fill={esc} {...L} strokeWidth={7} /><path d="M-32 -11 Q0 -19 32 -11 L28 7 H-28Z" fill="#fff" stroke={T} strokeWidth={4} /><path d="M0 -14 V6" stroke={T} strokeWidth={3} /><path d="M-30 12 Q0 32 30 12" fill={ling} {...L} strokeWidth={6} /></g>;
    case "lingua": return <g><path d="M-42 -4 Q0 -14 42 -4" fill="none" {...L} /><path d="M-22 -7 Q-26 24 2 25 Q28 24 24 -7Z" fill={ling} {...L} strokeWidth={7} /></g>;
    case "bico": return <g><path d="M-20 -8 Q-8 -20 0 -10 Q8 -20 20 -8 Q26 14 0 18 Q-26 14 -20 -8Z" fill={ling} {...L} strokeWidth={7} /><path d="M-13 1 Q0 7 13 1" fill="none" {...L} strokeWidth={5} /></g>;
    case "ronco": return <g><path d="M-58 -26 Q-10 -44 40 -30 Q66 -20 58 14 Q30 44 -14 38 Q-62 30 -58 -26Z" fill={esc} {...L} strokeWidth={7} /><path d="M-52 -24 Q-8 -40 40 -27 L44 -10 Q-6 -22 -50 -6Z" fill="#fff" stroke={T} strokeWidth={4} /><path d="M-30 -31 V-14 M-6 -34 V-18 M18 -32 V-17" stroke={T} strokeWidth={3} /><path d="M-40 26 Q-10 -4 34 18 Q20 40 -14 38 Q-32 36 -40 26Z" fill={ling} {...L} strokeWidth={5} /></g>;
    case "cuspe": return <g><path d="M-30 -20 Q-6 -34 20 -22 Q34 0 20 24 Q-6 36 -30 22 Q-44 0 -30 -20Z" fill="#D9707F" {...L} strokeWidth={7} /><ellipse cx={-10} cy={1} rx={13} ry={11} fill={esc} {...L} strokeWidth={6} /></g>;
    case "morde": return <path d="M-62 -30 Q0 -46 62 -30 Q72 26 44 50 Q0 64 -44 50 Q-72 26 -62 -30Z" fill={esc} {...L} strokeWidth={7} />;
    case "queixo": return <g><path d="M-40 -26 Q0 -42 40 -26 Q52 30 34 62 Q0 82 -34 62 Q-52 30 -40 -26Z" fill={esc} {...L} strokeWidth={7} /><path d="M-32 -26 Q0 -38 32 -26 L28 -12 Q0 -20 -28 -12Z" fill="#fff" /><path d="M-28 52 Q0 22 28 52 Q0 74 -28 52Z" fill={ling} /></g>;
    case "riso": return <g><path d="M-78 -34 Q0 -14 78 -34 Q72 52 0 56 Q-72 52 -78 -34Z" fill={esc} {...L} strokeWidth={7} /><path d="M-70 -29 Q0 -10 70 -29 L62 0 Q0 16 -62 0Z" fill="#fff" stroke={T} strokeWidth={4} /><path d="M-34 -20 V7 M0 -17 V11 M34 -20 V7" stroke={T} strokeWidth={3} /><path d="M-34 44 Q0 18 34 44 Q0 60 -34 44Z" fill={ling} /></g>;
    case "segura": return <g><path d="M-34 6 Q-18 -8 0 4 Q18 -8 34 6" fill="none" {...L} strokeWidth={9} /><path d="M-46 -8 Q-54 6 -44 18 M46 -8 Q54 6 44 18" fill="none" {...L} strokeWidth={6} /></g>;
    case "beico": return <g><path d="M-46 14 Q0 -20 46 14" fill="none" {...L} /><path d="M-30 12 Q0 -6 30 12 Q24 30 0 30 Q-24 30 -30 12Z" fill={ling} {...L} strokeWidth={6} /></g>;
    case "dentes": return <g><path d="M-30 6 Q0 4 34 -24 Q66 -30 62 4 Q46 26 -14 20 Q-32 18 -30 6Z" fill="#fff" {...L} strokeWidth={7} /><path d="M-28 13 Q22 12 60 -10 M0 5 V19 M22 -8 V18 M43 -22 V12" stroke={T} strokeWidth={4} fill="none" /></g>;
    case "pequena": return <path d="M-16 4 Q0 0 16 4" fill="none" {...L} />;
    default: return <path d="M-46 4 H46" fill="none" {...L} />;
  }
};
