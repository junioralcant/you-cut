import React from "react";
export type Boca = "A" | "E" | "O" | "M" | "F" | "S" | "reta" | "triste" | "cerrada" | "sorriso" | "torta" | "pequena" | "meio" | "labio" | "lingua" | "bico" | "ronco" | "cuspe";
export const T = "#15131C";
const L = {stroke: T, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
export const BocaSvg = ({b}: {b: Boca}) => {
  const esc = "#4A1220", ling = "#E8697A";
  const ab = (d: string, dentes: string, l: string) => <g><path d={d} fill={esc} {...L} strokeWidth={7} /><path d={dentes} fill="#fff" /><path d={l} fill={ling} /><path d={d} fill="none" {...L} strokeWidth={7} /></g>;
  switch (b) {
    case "A": return ab("M-52 -20 Q0 -34 52 -20 Q50 48 0 50 Q-50 48 -52 -20Z", "M-44 -20 Q0 -31 44 -20 L40 -6 Q0 -14 -40 -6Z", "M-30 34 Q0 8 30 34 Q0 52 -30 34Z");
    case "E": return ab("M-60 -16 Q0 -24 60 -16 Q52 28 0 28 Q-52 28 -60 -16Z", "M-52 -15 Q0 -21 52 -15 L47 2 Q0 -4 -47 2Z", "M-28 20 Q0 6 28 20 Q0 29 -28 20Z");
    case "O": return <ellipse rx={25} ry={31} cy={6} fill={esc} {...L} strokeWidth={7} />;
    case "M": return <path d="M-36 4 Q0 -4 36 4" fill="none" {...L} />;
    case "F": return <g><path d="M-38 0 Q0 -14 38 0 Q0 24 -38 0Z" fill={esc} {...L} strokeWidth={7} /><path d="M-24 -4 L24 -4 L20 8 L-20 8Z" fill="#fff" /></g>;
    case "S": return <g><rect x={-42} y={-14} width={84} height={30} rx={14} fill="#fff" {...L} strokeWidth={7} /><path d="M-40 1 H40 M-14 -12 V14 M14 -12 V14" stroke={T} strokeWidth={4} /></g>;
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
    case "pequena": return <path d="M-16 4 Q0 0 16 4" fill="none" {...L} />;
    default: return <path d="M-46 4 H46" fill="none" {...L} />;
  }
};
