import React from "react";
import {BocaSvg, T, type Boca} from "./Bocas";
import type {Mao, Pose} from "./motor";
import {BocaFala} from "./BocaFala";
import type {Forma} from "./atuacao";
const L = {stroke: T, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
export type Quem = "p" | "s";
// prefeito: 0 = de faixa, 1 = em campanha, 2 = coronel de chapéu
export const ESTILO = {k: 0};
const ROUPA = [{pano: "#8A2442", dobra: "#64162D", calca: "#8A2442", pelo: "#1B1518", grav: "#FFC93C", pe: "#1C1B22"}, {pano: "#FF9EBB", dobra: "#D9708F", calca: "#3E4A66", pelo: "#A9ABB5", grav: "", pe: "#7A4A2C"}, {pano: "#FBF6E6", dobra: "#D8CDAE", calca: "#FBF6E6", pelo: "#F4F4F2", grav: "#1F8A5B", pe: "#8A5630"}];
const PELE = {p: "#DDAA7F", s: "#EDB692"}, SOM = {p: "#C08E63", s: "#CC8F6C"}, CAB = "#1E1719", CABS = "#2A1B17";
export const Colher = () => <g>
  <path d="M0 26 V-40" stroke={T} strokeWidth={30} strokeLinecap="round" /><path d="M0 24 V-34" stroke="#E0A040" strokeWidth={17} strokeLinecap="round" />
  <path d="M0 -40 V-78" stroke={T} strokeWidth={13} /><path d="M-6 -78 Q-70 -110 -58 -150 L0 -262 L58 -150 Q70 -110 6 -78Z" fill="#C9D1D6" {...L} /><path d="M0 -92 V-236" stroke="#95A0A8" strokeWidth={6} /><path d="M-40 -146 L-8 -212" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
</g>;
const Papel = () => <g transform="translate(10 -40) rotate(6)"><path d="M-112 -92 Q-40 -108 30 -92 Q80 -82 118 -96 L122 74 Q60 88 0 74 Q-60 62 -108 78Z" fill="#fff" {...L} /><text x={4} y={-46} textAnchor="middle" fontFamily="Sora" fontSize={33} fill="#24468A">LICENÇA</text><path d="M-82 -20 H86 M-82 6 H86 M-82 32 H10" stroke="#9AA3AC" strokeWidth={7} /><circle cx={66} cy={42} r={23} fill="none" stroke="#E0403A" strokeWidth={7} /><path d="M54 42 l9 10 l16 -20" fill="none" stroke="#E0403A" strokeWidth={6} /></g>;
const Capelo = ({t}: {t: number}) => <g><path d="M-98 -300 Q0 -262 98 -300 V-352 H-98Z" fill="#23222B" {...L} /><path d="M0 -424 L212 -358 L0 -290 L-212 -358Z" fill="#33323E" {...L} strokeWidth={9} /><path d={`M0 -358 Q90 -350 158 -336 L${160 + Math.sin(t * 5) * 8} -262`} fill="none" stroke={T} strokeWidth={15} strokeLinecap="round" /><path d={`M0 -358 Q90 -350 158 -336 L${160 + Math.sin(t * 5) * 8} -262`} fill="none" stroke="#FFD23F" strokeWidth={8} strokeLinecap="round" /><path transform={`translate(${160 + Math.sin(t * 5) * 8} -258)`} d="M-12 0 H12 L17 46 H-17Z" fill="#FFD23F" {...L} strokeWidth={6} /></g>;
const cotovelo = (o: [number, number], m: [number, number], lado: number): [number, number] => {
  const dx = m[0] - o[0], dy = m[1] - o[1], d = Math.max(1, Math.hypot(dx, dy)), a = Math.max(195, d / 2 + (m[1] < -200 ? 48 : 2)), h = Math.sqrt(a * a - (d * d) / 4);
  const op = [1, -1].map((k) => [(o[0] + m[0]) / 2 + (k * h * dy) / d, (o[1] + m[1]) / 2 - (k * h * dx) / d] as [number, number]);
  const nota = (c: [number, number]) => -lado * c[0] + c[1] * 1.1;
  return nota(op[0]) > nota(op[1]) ? op[0] : op[1];
};
const Braco = ({q, o, m, lado, mao, ang, colher, obj}: {obj: Pose["obj"]; q: Quem; o: [number, number]; m: [number, number]; lado: number; mao: Mao; ang: number; colher: boolean}) => {
  const c = cotovelo(o, m, lado), p = `M${o} L${c} L${m}`, pele = PELE[q];
  const k = Math.hypot(m[0] - c[0], m[1] - c[1]), cu: [number, number] = [m[0] - ((m[0] - c[0]) / k) * 26, m[1] - ((m[1] - c[1]) / k) * 26], sl: [number, number] = [o[0] + (c[0] - o[0]) * 0.7, o[1] + (c[1] - o[1]) * 0.7], g = q === "p" ? `M${o} L${c} L${cu}` : `M${o} L${c} L${cu}`, bar: [number, number] = [o[0] + (c[0] - o[0]) * 0.6, o[1] + (c[1] - o[1]) * 0.6];
  const ds: [number, number][] = {aberta: [[-66, 46], [-22, 62], [4, 66], [30, 60]], apontar: [[2, 76], [-60, 32]], dois: [[-14, 72], [16, 72]], punho: [], joinha: [], mordida: [], pinca: []}[mao] as [number, number][];
  const faixas: [string, number][] = q === "p" ? [["#2257D6", 74], ["#D9E2F7", 48], ["#2257D6", 34], [CAB, 14]] : [[ROUPA[ESTILO.k].pano, 74]];
  return <g fill="none" strokeLinejoin="round" strokeLinecap="round">
    <path d={p} stroke={T} strokeWidth={46} /><path d={p} stroke={pele} strokeWidth={30} />
    <path d={g} stroke={T} strokeWidth={90} strokeLinecap="butt" /><circle cx={o[0]} cy={o[1]} r={q === "p" ? 44 : 47} fill={T} stroke="none" /><circle cx={o[0]} cy={o[1]} r={q === "p" ? 37 : 40} fill={faixas[0][0]} stroke="none" />{faixas.map(([cor, w]) => <path key={w} d={g} stroke={cor} strokeWidth={w} strokeLinecap="butt" />)}{q === "s" && <><path d={`M${cu} L${[cu[0] + (cu[0] - c[0]) / k * 14, cu[1] + (cu[1] - c[1]) / k * 14]}`} stroke={T} strokeWidth={82} strokeLinecap="butt" /><path d={`M${cu} L${[cu[0] + (cu[0] - c[0]) / k * 9, cu[1] + (cu[1] - c[1]) / k * 9]}`} stroke={lado === 1 ? "#FFD23F" : "#fff"} strokeWidth={66} strokeLinecap="butt" /></>}
    <g transform={`translate(${m}) rotate(${ang})`}>{colher && (obj === "papel" ? <Papel /> : <Colher />)}
      {ds.map(([a, l], i) => <path key={i} transform={`rotate(${a})`} d={`M0 0 V${-l}`} stroke={T} strokeWidth={34} />)}<circle r={36} fill={T} />
      {ds.map(([a, l], i) => <path key={i} transform={`rotate(${a})`} d={`M0 0 V${-l}`} stroke={pele} strokeWidth={19} />)}<circle r={28} fill={pele} />
      {mao === "joinha" && <g transform="scale(1.45)"><path d="M-14 -4 Q-20 -30 -8 -54" stroke={T} strokeWidth={42} /><rect x={-36} y={-26} width={80} height={72} rx={24} fill={T} /><path d="M-14 -4 Q-20 -30 -8 -54" stroke={pele} strokeWidth={29} /><rect x={-29} y={-19} width={66} height={58} rx={18} fill={pele} /><path d="M6 -5 H34 M4 10 H35 M6 25 H33 M6 -5 Q-4 2 4 10 Q-4 18 6 25" stroke={T} strokeWidth={4.5} /></g>}
      {mao === "mordida" && <g transform="scale(1.6)"><path d="M-36 -14 Q-38 -34 -22 -32 Q-12 -42 -2 -33 Q8 -42 18 -31 Q36 -32 37 -12 V18 Q32 38 0 38 Q-36 38 -36 14Z" fill={pele} stroke={T} strokeWidth={6} /><path d="M-19 -28 V2 M-1 -29 V3 M18 -27 V2 M-34 16 Q-6 0 22 12" stroke={T} strokeWidth={4.5} /><path d="M-15 -8 H-5" stroke={T} strokeWidth={13} strokeLinecap="butt" /><path d="M-15 -8 H-5" stroke="#FFD23F" strokeWidth={7} strokeLinecap="butt" /></g>}
      {mao === "pinca" && <g transform="scale(1.5)">{[[T, 27], [pele, 17]].map(([cor, w]) => <g key={w} stroke={cor as string} strokeWidth={w as number}><path d="M14 -4 Q34 -34 10 -58" /><path d="M-14 0 Q-32 -28 -14 -48" /></g>)}<path d="M-32 -8 Q-10 -22 32 -12 V18 Q26 36 0 36 Q-32 36 -32 14Z" fill={pele} stroke={T} strokeWidth={6} /><path d="M-8 2 Q8 -8 28 0 M-6 16 Q10 8 27 14" stroke={T} strokeWidth={4.5} /><path d="M24 -22 L34 -28" stroke={T} strokeWidth={13} strokeLinecap="butt" /><path d="M23 -21 L34 -28" stroke="#FFD23F" strokeWidth={7} strokeLinecap="butt" /></g>}
      {(mao === "punho" || mao === "dois") && <path d="M-13 -8 V10 M0 -10 V8 M13 -8 V10" stroke={T} strokeWidth={5} />}{q === "p" && lado === 1 && !["joinha", "mordida", "pinca"].includes(mao) && <g><path d="M-27 -9 H-3" stroke={T} strokeWidth={17} /><path d="M-26 -9 H-4" stroke="#FFD23F" strokeWidth={9} /></g>}</g>
  </g>;
};
const Capacete = ({d}: {d: number}) => { const k = ESTILO.k, g = d * 0.3;
  if (k === 0) return <g><path d={`M-186 16 L-194 -84 Q${-204 + g} -196 ${-96 + g} -226 Q${20 + g} -262 ${120 + g} -220 Q${208 + g} -180 194 -84 L186 16 L164 -18 Q${166 + d * 0.6} -92 ${128 + d} -124 Q${40 + d} -112 ${-70 + d} -164 Q${-108 + d} -116 ${-140 + d * 0.8} -96 Q-162 -66 -164 -18Z`} fill={ROUPA[0].pelo} {...L} />{[-1, 1].map((q) => <path key={q} d={`M${q * 184} 6 L${q * 190} -66 L${q * 170} -52 L${q * 167} -12Z`} fill="#B9BAC2" stroke={T} strokeWidth={5} />)}<path d={`M${-70 + d} -164 Q${10 + g} -222 ${120 + g} -194 M${-20 + d} -146 Q${50 + g} -186 ${136 + g} -164`} fill="none" stroke="#6A6078" strokeWidth={9} strokeLinecap="round" /></g>;
  if (k === 1) return <g><path d={`M-186 6 L-192 -76 Q${-214 + g} -170 ${-150 + g} -212 Q${-140 + g} -290 ${-40 + g} -276 Q${40 + g} -330 ${120 + g} -272 Q${214 + g} -230 192 -76 L186 6 L168 -24 Q${164 + d * 0.6} -100 ${116 + d} -134 Q${10 + d} -170 ${-110 + d} -130 Q${-160 + d * 0.6} -96 -168 -24Z`} fill={ROUPA[1].pelo} {...L} /><path d={`M${-104 + d} -136 Q${-80 + g} -236 ${20 + g} -262 M${-20 + d} -152 Q${10 + g} -236 ${100 + g} -240 M${66 + d} -146 Q${100 + g} -196 ${150 + g} -194`} fill="none" stroke="#E4E5EA" strokeWidth={10} strokeLinecap="round" /></g>;
  return <g>{[-1, 1].map((q) => <path key={q} d={`M${q * 186} 26 Q${q * 212} -30 ${q * 192} -110 H${q * 158} Q${q * 172} -60 ${q * 164} -10Z`} fill={ROUPA[2].pelo} {...L} strokeWidth={7} />)}<g transform={`translate(${d * 0.35} -4)`}><path d="M-156 -130 C-168 -240 -150 -316 -92 -326 Q-40 -334 0 -304 Q40 -334 92 -326 C150 -316 168 -240 156 -130 Q0 -166 -156 -130Z" fill="#FFFDF2" {...L} /><path d="M-161 -180 Q0 -216 161 -180 L156 -130 Q0 -166 -156 -130Z" fill="#23222B" {...L} strokeWidth={6} /><path d="M-262 -140 Q-160 -170 0 -168 Q160 -170 262 -140 Q240 -96 150 -100 Q0 -126 -150 -100 Q-240 -96 -262 -140Z" fill="#FFFDF2" {...L} /></g></g>; };
const Bigode = ({d}: {d: number}) => { const k = ESTILO.k; return k === 1 ? null : <path transform={`translate(${d * 1.1} 0)`} d={k ? "M-108 82 Q-86 98 -66 74 Q-36 46 0 66 Q36 46 66 74 Q86 98 108 82 Q92 124 48 104 Q18 92 0 92 Q-18 92 -48 104 Q-92 124 -108 82Z" : "M-66 92 Q-40 60 0 68 Q40 60 66 92 Q30 86 0 86 Q-30 86 -66 92Z"} fill={ROUPA[k].pelo} {...L} strokeWidth={6} />; };
const Cabeca = ({q, p, boca, t, forma: ff, sy = 1}: {q: Quem; p: Pose; boca: Boca; t: number; forma?: Forma | null; sy?: number}) => {
  const d = p.dir * 52, pele = PELE[q], som = SOM[q], ped = q === "p", j = ff ? Math.max(0, ff.b - ff.a - 3) / 74 : ({A: 1, O: 0.75, E: 0.45, F: 0.15, queixo: 1.7, riso: 0.9, sorriso: 0.5, ronco: 1} as Record<string, number>)[boca] ?? 0, jq = j * 13, inf = p.inf * 20;
  const forma = ped ? `M0 -195 C122 -195 172 -120 174 -20 C${176 + inf} ${100 + jq} ${130 + inf * 0.6} ${196 + jq} 0 ${196 + jq} C${-130 - inf * 0.6} ${196 + jq} ${-176 - inf} ${100 + jq} -174 -20 C-172 -120 -122 -195 0 -195Z` : `M0 -190 C120 -190 172 -124 174 -26 Q178 60 158 ${118 + jq * 0.5} Q112 ${202 + jq} 0 ${204 + jq} Q-112 ${202 + jq} -158 ${118 + jq * 0.5} Q-178 60 -174 -26 C-172 -124 -120 -190 0 -190Z`;
  const topete = `M-186 6 L-196 -90 Q-192 -160 -136 -196 Q-112 -226 -70 -226 Q-66 -262 -10 -276 Q-20 -254 -4 -244 Q30 -292 92 -286 Q66 -266 72 -248 Q120 -262 156 -236 Q136 -226 146 -208 Q204 -160 192 -70 L186 6Z`;
  if (p.costas) return <g transform={`rotate(${p.rot})`}><g transform="translate(0 -190)">
    {[-1, 1].map((s) => <ellipse key={s} cx={s * 180} cy={20} rx={24} ry={34} fill={pele} {...L} />)}<path d={forma} fill={pele} {...L} />
    <path d={ped ? "M-176 20 L-194 -90 Q-186 -180 -118 -206 Q-66 -262 20 -246 Q110 -262 160 -196 Q202 -150 176 20 Q150 130 70 120 Q0 150 -70 120 Q-150 130 -176 20Z" : "M-178 0 Q-180 100 0 110 Q180 100 178 0Z"} fill={ped ? CAB : ROUPA[ESTILO.k].pelo} {...L} />{!ped && <Capacete d={0} />}{p.cap < 2000 && <g transform={`translate(0 ${-p.cap})`}><Capelo t={t} /></g>}</g></g>;
  const olho = (s: number) => {
    const R = (s * p.dir > 0 ? 58 : 65) * p.olho, id = `${q}o${s}`, ly = -R + 2 * R * Math.min(0.92, p.lid + (s === -1 ? p.dl : 0)), lo = R - 2 * R * p.low;
    return <g key={s} transform={`translate(${s * 67 + d} -30)`}><clipPath id={id}><circle r={R} /></clipPath><circle r={R} fill="#fff" />
      <g clipPath={`url(#${id})`}><circle cx={p.ox * 35} cy={p.oy * 33} r={20 * p.pup} fill={T} /><circle cx={p.ox * 35 - 6} cy={p.oy * 33 - 7} r={6 * p.pup} fill="#fff" />
        {p.lid > 0.01 && <g><g transform={`rotate(${-s * p.inc} 0 ${ly})`}><rect x={-110} y={-190} width={220} height={190 + ly} fill={som} /><path d={`M-110 ${ly} H110`} {...L} strokeWidth={7} /></g></g>}{p.low > 0.01 && <g><path d={`M-80 ${lo + 8} Q0 ${lo - 8} 80 ${lo + 8} V90 H-80Z`} fill={som} /><path d={`M-80 ${lo + 8} Q0 ${lo - 8} 80 ${lo + 8}`} fill="none" {...L} strokeWidth={6} /></g>}</g><circle r={R} fill="none" {...L} /></g>;
  };
  return <g transform={`rotate(${p.rot}) scale(${1 - p.est * 0.5} ${1 + p.est})`}><g transform="translate(0 -190)">
    {ped && <path transform={`translate(${-d * 0.25} 0)`} d={topete} fill={CAB} {...L} />}
    {[-1, 1].map((s) => <ellipse key={s} cx={s * 178 - d * 0.55} cy={14} rx={24} ry={34} fill={pele} {...L} />)}
    <clipPath id={`${q}c`}><path d={forma} /></clipPath><path d={forma} fill={pele} />
    <g clipPath={`url(#${q}c)`}>
      <path d={`M-200 30 Q${-130 + d} 60 ${-104 + d} 62 Q${d} 34 ${104 + d} 62 Q${130 + d} 60 200 30 V230 H-200Z`} fill="#4A3530" opacity={ped ? 0.3 : 0} />
      {ped ? <path d={`M-210 -6 L-172 -40 Q${-156 + d} -122 ${-104 + d} -152 L${-60 + d} -137 L${-20 + d} -166 L${30 + d} -141 L${84 + d} -164 Q${154 + d} -118 172 -40 L210 -6 V-240 H-210Z`} fill={CAB} {...L} /> : null}
    </g>
    <path d={forma} fill="none" {...L} strokeWidth={9} />
    {ped ? <g transform={`translate(${d * 1.05} 0)`}><path d={`M-74 78 Q-40 52 0 66 Q40 52 74 78 Q${94 + inf * 0.4} ${130 + jq} 62 ${172 + jq} Q30 ${194 + jq} 0 ${194 + jq} Q-30 ${194 + jq} -62 ${172 + jq} Q${-94 - inf * 0.4} ${130 + jq} -74 78Z`} fill={CAB} /><path d={`M-54 102 Q0 86 54 102 Q62 ${142 + jq} 0 ${151 + jq} Q-62 ${142 + jq} -54 102Z`} fill={pele} /></g> : null}
    {!ped && <><Bigode d={d} /><Capacete d={d} /></>}{olho(-1)}{olho(1)}
    {[-1, 1].map((s, i) => <path key={s} transform={`translate(${s * 70 + d} ${-112 - (p.olho - 1) * 52 + (p.sob[i * 2] < 0 ? p.sob[i * 2] * 0.72 : p.sob[i * 2])}) rotate(${p.sob[i * 2 + 1]})`} d="M-44 8 Q0 -14 44 8" fill="none" stroke={ped ? "#0E090A" : ["#1B1518", "#7C7E89", "#D9D9D6"][ESTILO.k]} strokeWidth={ped ? 24 : 17} strokeLinecap="round" />)}
    {p.ruga > 0.05 && <g opacity={Math.min(1, p.ruga)} fill="none" stroke={som} strokeWidth={7} strokeLinecap="round"><path d={`M${-34 + d} ${-138 - p.ruga * 3} q18 -9 34 0 q16 9 32 0`} /><path d={`M${-24 + d} -122 q24 -8 48 0`} /></g>}
    {p.nariz > 0.05 && <g opacity={p.nariz} fill="none" stroke={T} strokeWidth={5} strokeLinecap="round"><path d={`M${-9 + d * 1.1} -96 l-5 20 M${9 + d * 1.1} -96 l5 20`} /><path d={`M${-34 + d * 1.4} 34 q-14 4 -14 16 M${34 + d * 1.4} 34 q14 4 14 16`} /></g>}
    {p.boch > 0.05 && <g opacity={p.boch} fill="none" strokeLinecap="round">{[-1, 1].map((k) => <g key={k}><path d={`M${k * 92 + d} ${50 - p.boch * 6} q${k * 26} 14 ${k * 16} 44`} stroke={T} strokeWidth={6} />{k * p.dir < 0.35 && <path d={`M${k * 136 + d * 0.8} ${-8 - p.boch * 4} q${k * 12} -8 ${k * 22} -2 M${k * 138 + d * 0.8} 6 q${k * 12} -2 ${k * 20} 6`} stroke={som} strokeWidth={6} />}</g>)}</g>}
    {p.inf > 0.05 && [-1, 1].map((k) => <ellipse key={k} cx={k * 122 + d * 0.8} cy={74} rx={34 * p.inf} ry={26 * p.inf} fill="#E88A74" opacity={0.6} />)}
    <path transform={`translate(${d * 1.4 + (p.coca ? Math.sin(t * 34) * 15 : 0)} ${34 - p.nariz * 6}) scale(${1 + p.nariz * 0.25} 1)`} d="M-18 0 Q-22 18 0 20 Q22 18 18 0" fill={pele} {...L} strokeWidth={6} />
    <g transform={`translate(${d * 1.05 + p.bx} ${(ped ? 122 : 134) + jq * 0.35}) rotate(${p.br}) scale(${(ped ? 0.84 : 0.78) * p.bs})`}>{<g transform={`scale(${1 + (1 - sy) * 0.12} ${sy})`}>{ff ? <BocaFala f={ff} h={p.hum} id={`${q}bf`} /> : <BocaSvg b={boca} h={p.hum} />}</g>}</g>
    {p.cap < 2000 && <g transform={`translate(${d * 0.35} ${-p.cap})`}><Capelo t={t} /></g>}
    {p.veia > 0.05 && <g transform={`translate(${112 + d * 0.6} -128) scale(${p.veia * (1 + Math.sin(t * 22) * 0.14)})`} fill="none" strokeLinecap="round">{[[T, 17], ["#E0403A", 9]].map(([c, w]) => <path key={w} d="M-28 -8 Q-8 -8 -8 -28 M8 -28 Q8 -8 28 -8 M28 8 Q8 8 8 28 M-8 28 Q-8 8 -28 8" stroke={c as string} strokeWidth={w as number} />)}</g>}
    {p.suor && [0, 0.5].map((o) => { const u = (t * 0.9 + o) % 1; return <path key={o} transform={`translate(${o ? -150 : 150} ${-90 + u * 170})`} opacity={u > 0.85 ? 0 : 1} d="M0 -28 Q21 4 0 15 Q-21 4 0 -28Z" fill="#8FDCFF" stroke={T} strokeWidth={5} />; })}
  </g></g>;
};
export const Boneco = ({q, p, boca, t, en, forma, sy}: {q: Quem; p: Pose & {cy?: number}; boca: Boca; t: number; en: number; forma?: Forma | null; sy?: number}) => {
  const ped = q === "p", w = ped ? 1 : 1.12, tr = p.treme ? Math.sin(t * 58) * p.treme : 0, resp = Math.sin(t * 2.5) * 3;
  const corpo = "M-112 26 Q0 62 112 26 Q152 40 150 120 L160 500 Q0 530 -160 500 L-150 120 Q-152 40 -112 26Z", id = `${q}t`;
  const c = Math.sin(t * 22), oL: [number, number] = [-122 * w, 78 - p.om], oR: [number, number] = [122 * w, 78 - p.om];
  const calca = ped ? "#4F7BA8" : ROUPA[ESTILO.k].calca;
  const perna = (d: string, k: string) => <g key={k} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke={T} strokeWidth={112} /><path d={d} stroke={calca} strokeWidth={95} /></g>;
  const pe = (x: number, y: number, k: string) => <path key={k} transform={`translate(${x} ${y})`} d="M-44 -26 H40 Q60 20 44 28 H-66 Q-80 0 -44 -26Z" fill={ped ? PELE.p : ROUPA[ESTILO.k].pe} {...L} />;
  const bL = <Braco obj={p.obj} q={q} o={oL} m={p.coca ? [p.l[0] + Math.sin(t * 34) * 16, p.l[1] + Math.cos(t * 34) * 5] : p.l} lado={1} mao={p.ml} ang={p.al} colher={p.colher === "l"} />, bR = <Braco obj={p.obj} q={q} o={oR} m={p.r} lado={-1} mao={p.mr} ang={p.ar} colher={p.colher === "r"} />;
  return <g transform={`translate(${p.x + tr} ${p.y}) scale(${p.s}) rotate(${p.giro})`}>
    {p.colher === "chao" && <g transform="translate(-330 800) rotate(-118)"><Colher /></g>}
    {(p.pernas === "pe" || p.pernas === "anda" || p.pernas === "chute") && <ellipse cy={976} rx={230} ry={26} fill="#000" opacity={0.2} />}{p.pernas === "agacha" && <ellipse cy={826} rx={300} ry={26} fill="#000" opacity={0.2} />}
    {p.pernas === "agacha" && <>{perna("M-70 490 L-190 610 L-120 775", "a")}{perna("M70 490 L200 610 L130 775", "b")}{pe(-120, 800, "c")}{pe(136, 800, "d")}</>}
    {p.pernas === "anda" && [-1, 1].map((k) => { const a = Math.sin(t * 11) * k, fx = k * 60 + a * 85, fy = 900 - Math.max(0, Math.cos(t * 11) * k) * 70; return <g key={k}>{perna(`M${k * 62} 490 L${k * 66 + a * 40 + 16} ${(490 + fy) / 2} L${fx} ${fy}`, "x")}{pe(fx, fy + 50, "y")}</g>; })}
    {p.pernas === "pe" && <>{[-1, 1].map((k) => perna(`M${k * 74 + p.qx} ${500 + p.ag} L${k * 74 + p.qx * 0.5 + k * Math.max(0, p.ag) * 1.5} ${700 + p.ag * 0.5} L${k * 74} 900`, `j${k}`))}{pe(-74, 950, "c")}{pe(80, 950, "d")}</>}
    {p.pernas === "livre" && p.pj && [0, 1].map((k) => { const h: [number, number] = [k ? 62 : -62, 485], j = p.pj![k * 2], f = p.pj![k * 2 + 1], a = (Math.atan2(f[1] - j[1], f[0] - j[0]) * 180) / Math.PI - 90; return <g key={k}>{perna(`M${h} L${j} L${f}`, "a")}<g transform={`translate(${f}) rotate(${a})`}>{pe(0, 46, "b")}</g></g>; })}
    {p.pernas === "joelho" && <>{perna("M-74 490 L-138 745", "a")}{perna("M74 490 L138 745", "b")}</>}
    {p.pernas === "corre" && <>{perna(`M-60 490 L${-70 - c * 30} ${700 - Math.max(0, c) * 90} L${-70 + c * 20} ${900 - Math.max(0, c) * 260}`, "a")}{perna(`M60 490 L${70 - c * 30} ${700 + Math.min(0, c) * 90} L${70 + c * 20} ${900 + Math.min(0, c) * 260}`, "b")}</>}
    {p.pernas === "chute" && <>{perna("M-50 490 L-70 700 V900", "a")}{pe(-70, 950, "c")}{perna("M50 480 L250 400 L455 450", "b")}<g transform="translate(500 462) rotate(-78)">{pe(0, 0, "d")}</g></>}
    <g transform={`translate(${p.qx} ${p.ag + resp}) rotate(${p.tronco} 0 480)`}>
      {p.costas && <>{bL}{bR}</>}
      <path d="M0 -40 V60" stroke={T} strokeWidth={ped ? 104 : 136} /><path d="M0 -40 V60" stroke={SOM[q]} strokeWidth={ped ? 88 : 120} />
      <clipPath id={id}><path d={corpo} transform={`scale(${w} 1)`} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-240} width={480} height={540} fill={ped ? "#2257D6" : ROUPA[ESTILO.k].pano} />
        {ped ? [-2, -1, 0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 78 + p.dir * 14} 0)`}><rect x={-12} width={24} height={540} fill={CAB} /><path d={[...Array(14)].map((_, k) => `M-11 ${k * 40 + 10} Q0 ${k * 40 + 26} 11 ${k * 40 + 10}`).join("")} stroke="#fff" strokeWidth={3} fill="none" /><path d="M-24 0 V540 M24 0 V540" stroke="#D9E2F7" strokeWidth={9} /><path d={[...Array(9)].map((_, k) => `M39 ${k * 64} l9 32 l-9 32 l-9 -32Z`).join("")} stroke="#9FC0FF" strokeWidth={3} fill="none" /></g>)
          : ESTILO.k === 1 ? <g><path d="M0 100 V540" stroke={ROUPA[1].dobra} strokeWidth={8} />{[170, 250, 330, 410].map((y) => <circle key={y} cx={14} cy={y} r={8} fill="#fff" stroke={T} strokeWidth={4} />)}<path d="M-240 486 H240 V540 H-240Z" fill="#5A3420" stroke={T} strokeWidth={7} /><rect x={-34} y={484} width={68} height={50} rx={8} fill="#FFD23F" {...L} strokeWidth={6} /><circle cx={92} cy={226} r={60} fill="#2FB457" {...L} strokeWidth={7} /><g textAnchor="middle" fontFamily="Sora" fontSize={27} fill="#fff"><text x={92} y={218}>AMO</text><text x={92} y={250}>OBRA</text></g></g>
          : <g transform={`translate(${p.dir * 14} 0)`}><path d="M-84 20 L0 330 L84 20Z" fill={ESTILO.k ? "#BFE3F5" : "#fff"} {...L} strokeWidth={7} /><path d="M-22 92 H22 L16 128 L36 280 L0 322 L-36 280 L-16 128Z" fill={ROUPA[ESTILO.k].grav} {...L} strokeWidth={7} /><path d="M-96 20 L-150 120 L-104 150 L-116 178 L0 340 V540 M96 20 L150 120 L104 150 L116 178 L0 340" fill="none" {...L} strokeWidth={7} /><path d="M-96 20 L-150 120 L-104 150 L-116 178 L0 340 L-84 20Z M96 20 L150 120 L104 150 L116 178 L0 340 L84 20Z" fill={ROUPA[ESTILO.k].dobra} {...L} strokeWidth={7} /><circle cx={14} cy={410} r={11} fill="#FFD23F" stroke={T} strokeWidth={5} />
            {ESTILO.k === 0 ? <g>{([[T, 104], ["#1FA34A", 90], ["#fff", 46], ["#FFD23F", 30]] as [string, number][]).map(([c, w]) => <path key={w} d="M-190 40 Q-20 250 210 470" fill="none" stroke={c} strokeWidth={w} />)}</g> : <path d="M84 196 L104 158 L118 190 L150 172 L140 208Z" fill="#E0403A" {...L} strokeWidth={6} />}</g>}
        <path d="M-240 120 Q-120 330 -130 540 H-240Z" fill="#000" opacity={0.16} />
      </g>
      <path d={corpo} transform={`scale(${w} 1)`} fill="none" {...L} strokeWidth={9} />
      {!p.costas && <><path d="M-52 34 L0 116 L52 34 Q0 62 -52 34Z" fill={PELE[q]} {...L} strokeWidth={6} /><path d="M-54 14 L-96 50 L-42 108 L0 112Z M54 14 L96 50 L42 108 L0 112Z" fill={ped ? "#A9C1F2" : ESTILO.k === 1 ? "#FFC4D5" : "#fff"} {...L} strokeWidth={7} /></>}
      
      {ped && <g transform="translate(-96 520)"><rect x={-28} y={-24} width={56} height={56} rx={13} fill="#FFD21F" {...L} /><circle r={12} cy={4} fill={T} /></g>}
      {!p.costas && !p.lf && <>{bL}{bR}</>}
      <g transform={`translate(0 ${-en * 7 + (p.cy ?? 0) + p.om * 0.35}) scale(${1 - en * 0.012} ${1 + en * 0.03})`}><Cabeca q={q} p={p} boca={boca} t={t} forma={forma} sy={sy} /></g>
      {p.gogo && [-1, 1].map((k) => [0, 1].map((n) => <path key={`${k}${n}`} transform={`translate(${k * (92 + n * 34)} ${14 + Math.sin(t * 50 + n) * 4}) scale(${k} 1)`} d="M0 -34 l16 14 l-16 14 l16 14 l-16 14" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" style={{paintOrder: "stroke"}} />))}
      {!p.costas && p.lf && <>{bL}{bR}</>}
      {boca === "morde" && !p.costas && <g transform={`rotate(${p.rot}) translate(${p.dir * 52 * 1.05 + p.bx} -68) rotate(${p.br}) scale(0.84)`}><path d="M-52 -33 Q0 -47 52 -33 L47 -4 Q36 6 24 -5 Q12 6 0 -6 Q-12 6 -24 -5 Q-36 6 -47 -4Z" fill="#fff" {...L} strokeWidth={6} /><path d="M-24 -36 V-6 M0 -39 V-7 M24 -36 V-6" stroke={T} strokeWidth={4} /></g>}
      {p.coca && <g transform={`rotate(${p.rot}) translate(${p.dir * 73} -150)`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none">{[-1, 1].map((k) => <path key={k} transform={`translate(${k * (112 + Math.sin(t * 34) * 7)} -8) scale(${k} 1)`} d="M0 -24 q14 10 0 22 q14 10 0 22" />)}</g>}
      {p.pos !== undefined && p.pos < 0.3 && <g transform="translate(96 206)" opacity={1 - p.pos / 0.3} stroke={T} strokeLinecap="round">{[-100, -55, -10, 35, 170, 215].map((g) => <g key={g} transform={`rotate(${g})`}><path d={`M${50 + p.pos! * 180} 0 h42`} strokeWidth={20} /><path d={`M${50 + p.pos! * 180} 0 h42`} stroke="#FFE14D" strokeWidth={10} /></g>)}</g>}
    </g>
  </g>;
};
