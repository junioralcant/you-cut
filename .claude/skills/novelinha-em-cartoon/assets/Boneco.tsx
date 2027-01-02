import React from "react";
import {BocaSvg, T, type Boca} from "./Bocas";
import type {Mao, Pose} from "./motor";
import {BocaFala} from "./BocaFala";
import type {Forma} from "./atuacao";
import {corrida} from "./corrida";
import {Avental as AventalAvo, Brinco, CabeloFrente, CabeloTras, CORPO, Decote, ROSTO, Rosto, Roupa, Saia, VIS, type Dama} from "./Elenco";
const L = {stroke: T, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
import {AventalMao, AventalPai, Paleto, Recibo, Saco} from "./pecas";
export type Quem = "p" | Dama;
const tom = (c: "pele" | "som", p: string) => ({p, ...Object.fromEntries(Object.entries(VIS).map(([k, v]) => [k, v[c]]))}) as Record<Quem, string>;
const PELE = tom("pele", "#DDAA7F"), SOM = tom("som", "#C08E63"), CAB = "#1E1719";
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
const Braco = ({cot, q, o, m, lado, mao, ang, colher, obj, traje}: {cot?: [number, number]; traje?: Pose["traje"]; obj: Pose["obj"]; q: Quem; o: [number, number]; m: [number, number]; lado: number; mao: Mao; ang: number; colher: boolean}) => {
  const c = cot ?? cotovelo(o, m, lado), p = `M${o} L${c} L${m}`, pele = PELE[q];
  const pal = traje === "paleto", PU = pal ? 74 : 26, k = Math.hypot(m[0] - c[0], m[1] - c[1]), cu: [number, number] = [m[0] - ((m[0] - c[0]) / k) * PU, m[1] - ((m[1] - c[1]) / k) * PU], vi = q === "p" ? null : VIS[q], mg = vi?.manga ?? 1, sl: [number, number] = [o[0] + (c[0] - o[0]) * mg, o[1] + (c[1] - o[1]) * mg], g = q === "p" || vi?.longa ? `M${o} L${c} L${cu}` : `M${o} L${sl}`;
  const ds: [number, number][] = {aberta: [[-66, 46], [-22, 62], [4, 66], [30, 60]], apontar: [[2, 76], [-60, 32]], dois: [[-14, 72], [16, 72]], punho: [], joinha: [], mordida: [], pinca: []}[mao] as [number, number][];
  const faixas: [string, number][] = pal ? [["#7A5236", 74], ["#8E6243", 40]] : q === "p" ? [["#2257D6", 74], ["#D9E2F7", 48], ["#2257D6", 34], [CAB, 14]] : [[vi!.pano, 60]];
  return <g fill="none" strokeLinejoin="round" strokeLinecap="round">
    <path d={p} stroke={T} strokeWidth={46} /><path d={p} stroke={pele} strokeWidth={30} />
    <path d={g} stroke={T} strokeWidth={q === "p" ? 90 : 76} strokeLinecap="butt" /><circle cx={o[0]} cy={o[1]} r={q === "p" ? 44 : 38} fill={T} stroke="none" /><circle cx={o[0]} cy={o[1]} r={q === "p" ? 37 : 30} fill={faixas[0][0]} stroke="none" />{faixas.map(([cor, w]) => <path key={w} d={g} stroke={cor} strokeWidth={w} strokeLinecap="butt" />)}
    <g transform={`translate(${m}) rotate(${ang})`}>{colher && (obj === "papel" ? <Papel /> : obj === "saco" ? <Saco /> : obj === "recibo" ? <Recibo /> : obj === "avental" ? <AventalMao /> : <Colher />)}
      {ds.map(([a, l], i) => <path key={i} transform={`rotate(${a})`} d={`M0 0 V${-l}`} stroke={T} strokeWidth={34} />)}<circle r={36} fill={T} />
      {ds.map(([a, l], i) => <path key={i} transform={`rotate(${a})`} d={`M0 0 V${-l}`} stroke={pele} strokeWidth={19} />)}<circle r={28} fill={pele} />
      {mao === "joinha" && <g transform="scale(1.45)"><path d="M-14 -4 Q-20 -30 -8 -54" stroke={T} strokeWidth={42} /><rect x={-36} y={-26} width={80} height={72} rx={24} fill={T} /><path d="M-14 -4 Q-20 -30 -8 -54" stroke={pele} strokeWidth={29} /><rect x={-29} y={-19} width={66} height={58} rx={18} fill={pele} /><path d="M6 -5 H34 M4 10 H35 M6 25 H33 M6 -5 Q-4 2 4 10 Q-4 18 6 25" stroke={T} strokeWidth={4.5} /></g>}
      {mao === "mordida" && <g transform="scale(1.6)"><path d="M-36 -14 Q-38 -34 -22 -32 Q-12 -42 -2 -33 Q8 -42 18 -31 Q36 -32 37 -12 V18 Q32 38 0 38 Q-36 38 -36 14Z" fill={pele} stroke={T} strokeWidth={6} /><path d="M-19 -28 V2 M-1 -29 V3 M18 -27 V2 M-34 16 Q-6 0 22 12" stroke={T} strokeWidth={4.5} /><path d="M-15 -8 H-5" stroke={T} strokeWidth={13} strokeLinecap="butt" /><path d="M-15 -8 H-5" stroke="#FFD23F" strokeWidth={7} strokeLinecap="butt" /></g>}
      {mao === "pinca" && <g transform="scale(1.5)">{[[T, 27], [pele, 17]].map(([cor, w]) => <g key={w} stroke={cor as string} strokeWidth={w as number}><path d="M14 -4 Q34 -34 10 -58" /><path d="M-14 0 Q-32 -28 -14 -48" /></g>)}<path d="M-32 -8 Q-10 -22 32 -12 V18 Q26 36 0 36 Q-32 36 -32 14Z" fill={pele} stroke={T} strokeWidth={6} /><path d="M-8 2 Q8 -8 28 0 M-6 16 Q10 8 27 14" stroke={T} strokeWidth={4.5} /><path d="M24 -22 L34 -28" stroke={T} strokeWidth={13} strokeLinecap="butt" /><path d="M23 -21 L34 -28" stroke="#FFD23F" strokeWidth={7} strokeLinecap="butt" /></g>}
      {(mao === "punho" || mao === "dois") && <path d="M-13 -8 V10 M0 -10 V8 M13 -8 V10" stroke={T} strokeWidth={5} />}</g>
  </g>;
};
const Cabeca = ({q, p, boca, t, forma: ff, sy = 1}: {q: Quem; p: Pose; boca: Boca; t: number; forma?: Forma | null; sy?: number}) => {
  const d = p.dir * 52, pele = PELE[q], som = SOM[q], ped = q === "p", j = ff ? Math.max(0, ff.b - ff.a - 3) / 74 : ({A: 1, O: 0.75, E: 0.45, F: 0.15, queixo: 1.7, riso: 0.9, sorriso: 0.5, ronco: 1} as Record<string, number>)[boca] ?? 0, jq = j * 13, inf = p.inf * 20;
  const forma = ped ? `M0 -195 C122 -195 172 -120 174 -20 C${176 + inf} ${100 + jq} ${130 + inf * 0.6} ${196 + jq} 0 ${196 + jq} C${-130 - inf * 0.6} ${196 + jq} ${-176 - inf} ${100 + jq} -174 -20 C-172 -120 -122 -195 0 -195Z` : ROSTO(VIS[q as Dama], jq, inf);
  const topete = `M-186 6 L-196 -90 Q-192 -160 -136 -196 Q-112 -226 -70 -226 Q-66 -262 -10 -276 Q-20 -254 -4 -244 Q30 -292 92 -286 Q66 -266 72 -248 Q120 -262 156 -236 Q136 -226 146 -208 Q204 -160 192 -70 L186 6Z`;
  if (p.costas) return <g transform={`rotate(${p.rot})`}><g transform="translate(0 -190)">
    {[-1, 1].map((s) => <ellipse key={s} cx={s * 180} cy={20} rx={24} ry={34} fill={pele} {...L} />)}<path d={forma} fill={pele} {...L} />
    <path d={ped ? "M-176 20 L-194 -90 Q-186 -180 -118 -206 Q-66 -262 20 -246 Q110 -262 160 -196 Q202 -150 176 20 Q150 130 70 120 Q0 150 -70 120 Q-150 130 -176 20Z" : "M-178 0 Q-180 100 0 110 Q180 100 178 0Z"} fill={ped ? CAB : VIS[q as Dama].cab} {...L} />{!ped && <path d="M-182 30 Q-214 -90 -150 -190 Q-80 -240 0 -238 Q80 -240 150 -190 Q214 -90 182 30 Q120 130 0 130 Q-120 130 -182 30Z" fill={VIS[q as Dama].cab} {...L} />}{p.cap < 2000 && <g transform={`translate(0 ${-p.cap})`}><Capelo t={t} /></g>}</g></g>;
  const olho = (s: number) => {
    const R = (s * p.dir > 0 ? 58 : 65) * p.olho, id = `${q}o${s}`, ly = -R + 2 * R * Math.min(0.92, p.lid + (s === -1 ? p.dl : 0)), lo = R - 2 * R * p.low;
    return <g key={s} transform={`translate(${s * 67 + d} -30)`}><clipPath id={id}><circle r={R} /></clipPath><circle r={R} fill="#fff" />
      <g clipPath={`url(#${id})`}><circle cx={p.ox * 35} cy={p.oy * 33} r={20 * p.pup} fill={T} /><circle cx={p.ox * 35 - 6} cy={p.oy * 33 - 7} r={6 * p.pup} fill="#fff" />
        {p.lid > 0.01 && <g><g transform={`rotate(${-s * p.inc} 0 ${ly})`}><rect x={-110} y={-190} width={220} height={190 + ly} fill={som} /><path d={`M-110 ${ly} H110`} {...L} strokeWidth={7} /></g></g>}{p.low > 0.01 && <g><path d={`M-80 ${lo + 8} Q0 ${lo - 8} 80 ${lo + 8} V90 H-80Z`} fill={som} /><path d={`M-80 ${lo + 8} Q0 ${lo - 8} 80 ${lo + 8}`} fill="none" {...L} strokeWidth={6} /></g>}</g><circle r={R} fill="none" {...L} />{!ped && (VIS[q as Dama].idosa ? [1] : [0, 1, 2]).map((n) => <path key={n} transform={`rotate(${s * (34 + n * 19)})`} d={`M0 ${-R} q${s * 4} -16 ${s * 13} -25`} fill="none" stroke={T} strokeWidth={9} strokeLinecap="round" />)}</g>;
  };
  return <g transform={`rotate(${p.rot}) scale(${1 - p.est * 0.5} ${1 + p.est})`}><g transform="translate(0 -190)">
    {ped && <path transform={`translate(${-d * 0.25} 0)`} d={topete} fill={CAB} {...L} />}
    {[-1, 1].map((s) => <ellipse key={s} cx={s * 178 - d * 0.55} cy={14} rx={24} ry={34} fill={pele} {...L} />)}
    <clipPath id={`${q}c`}><path d={forma} /></clipPath><path d={forma} fill={pele} />
    <g clipPath={`url(#${q}c)`}>
      <path d={`M-200 30 Q${-130 + d} 60 ${-104 + d} 62 Q${d} 34 ${104 + d} 62 Q${130 + d} 60 200 30 V230 H-200Z`} fill="#4A3530" opacity={ped ? 0.3 : 0} />{false && <path d={`M-210 -10 L-168 6 Q${-150 + d} 96 ${-92 + d} 88 Q${-46 + d} 66 ${d} 76 Q${46 + d} 66 ${92 + d} 88 Q${150 + d} 96 168 6 L210 -10 V260 H-210Z`} fill="#3A2620" opacity={0.8} />}{false && <path d={`M${-58 + d} 118 Q${d} 90 ${58 + d} 118 Q${62 + d} 158 ${d} 162 Q${-62 + d} 158 ${-58 + d} 118Z`} fill={pele} />}
      {ped ? <path d={`M-210 -6 L-172 -40 Q${-156 + d} -122 ${-104 + d} -152 L${-60 + d} -137 L${-20 + d} -166 L${30 + d} -141 L${84 + d} -164 Q${154 + d} -118 172 -40 L210 -6 V-240 H-210Z`} fill={CAB} {...L} /> : null}
    </g>
    <path d={forma} fill="none" {...L} strokeWidth={9} />
    {ped ? <g transform={`translate(${d * 1.05} 0)`}><path d={`M-74 78 Q-40 52 0 66 Q40 52 74 78 Q${94 + inf * 0.4} ${130 + jq} 62 ${172 + jq} Q30 ${194 + jq} 0 ${194 + jq} Q-30 ${194 + jq} -62 ${172 + jq} Q${-94 - inf * 0.4} ${130 + jq} -74 78Z`} fill={CAB} /><path d={`M-54 102 Q0 86 54 102 Q62 ${142 + jq} 0 ${151 + jq} Q-62 ${142 + jq} -54 102Z`} fill={pele} /></g> : null}
    {!ped && <><CabeloFrente q={q as Dama} d={d} /><Brinco q={q as Dama} d={d} />{[-1, 1].map((k) => <ellipse key={k} cx={k * 108 + d} cy={62} rx={28} ry={17} fill="#F0776A" opacity={0.38} />)}</>}{olho(-1)}{olho(1)}{!ped && <Rosto q={q as Dama} d={d} />}
    {[-1, 1].map((s, i) => <path key={s} transform={`translate(${s * 70 + d} ${-112 - (p.olho - 1) * 52 + (p.sob[i * 2] < 0 ? p.sob[i * 2] * 0.72 : p.sob[i * 2])}) rotate(${p.sob[i * 2 + 1]})`} d="M-44 8 Q0 -14 44 8" fill="none" stroke={ped ? "#0E090A" : VIS[q as Dama].cab} strokeWidth={ped ? 24 : 14} strokeLinecap="round" />)}
    {p.gloss > 0.05 && [-1, 1].map((s) => <g key={`g${s}`} transform={`translate(${s * 67 + d} 0)`} opacity={p.gloss}><path d="M-46 8 Q0 40 46 8 Q0 24 -46 8Z" fill="#9FE0FF" stroke={T} strokeWidth={4} />{(() => { const u = (t * 0.42 + (s === 1 ? 0 : 0.45)) % 1; return <path transform={`translate(${s * 20} ${40 + u * 118}) scale(${u < 0.15 ? u / 0.15 : 1})`} opacity={u > 0.88 ? (1 - u) / 0.12 : 1} d="M0 -26 Q19 6 0 17 Q-19 6 0 -26Z" fill="#8FDCFF" stroke={T} strokeWidth={5} />; })()}</g>)}{p.ruga > 0.05 && <g opacity={Math.min(1, p.ruga)} fill="none" stroke={som} strokeWidth={7} strokeLinecap="round"><path d={`M${-34 + d} ${-138 - p.ruga * 3} q18 -9 34 0 q16 9 32 0`} /><path d={`M${-24 + d} -122 q24 -8 48 0`} /></g>}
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
  const ped = q === "p", w = 1, tr = p.treme ? Math.sin(t * 58) * p.treme : 0, resp = Math.sin(t * 2.5) * 3;
  const corpo = !ped ? CORPO(VIS[q as Dama]) : "M-112 26 Q0 62 112 26 Q152 40 150 120 L160 500 Q0 530 -160 500 L-150 120 Q-152 40 -112 26Z", id = `${q}t`;
  const c = Math.sin(t * 22), ow = ped ? 122 : 98, oL: [number, number] = [-ow, 78 - p.om], oR: [number, number] = [ow, 78 - p.om];
  const calca = ped ? "#4F7BA8" : VIS[q as Dama].calca, fina = !ped && VIS[q as Dama].fina ? 46 : 0;
  const perna = (d: string, k: string) => <g key={k} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke={T} strokeWidth={112 - fina} /><path d={d} stroke={calca} strokeWidth={95 - fina} /></g>;
  const pe = (x: number, y: number, k: string) => <g key={k} transform={`translate(${x + (!ped && VIS[q as Dama].furado && p.pernas === "pe" ? (k === "d" ? 14 : -8) : 0)} ${y})${!ped && VIS[q as Dama].furado ? ` translate(0 28) scale(${k === "d" && p.pernas === "pe" ? -1.28 : 1.28} 1.28) translate(0 -28)` : ""}`}><path d="M-44 -26 H40 Q60 20 44 28 H-66 Q-80 0 -44 -26Z" fill={ped ? (p.traje === "paleto" ? "#5A3A26" : "#4A4456") : VIS[q as Dama].pe} {...L} />{!ped && VIS[q as Dama].pantufa && <>{[-26, 2].map((a) => <path key={a} transform={`translate(${a + 22} -24) rotate(${a < 0 ? -14 : 12})`} d="M-10 0 Q-18 -46 0 -56 Q18 -46 10 0Z" fill="#FF9CC8" {...L} strokeWidth={6} />)}<circle cx={34} cy={-4} r={5} fill={T} /><circle cx={54} cy={6} r={9} fill="#fff" {...L} strokeWidth={5} /></>}{!ped && VIS[q as Dama].tenis && <><path d="M-72 12 Q0 20 52 10" fill="none" stroke={VIS[q as Dama].tenis} strokeWidth={13} /><path d="M-6 -20 l10 14 M12 -20 l10 14" stroke={VIS[q as Dama].tenis} strokeWidth={7} strokeLinecap="round" /></>}{!ped && VIS[q as Dama].furado && (k === "d" ? <>
    <path d="M-20 -62 H48 L46 -24 H-22Z" fill="#FFF3DC" {...L} strokeWidth={6} /><path d="M-20 -40 L48 -50" stroke="#CDBFA6" strokeWidth={5} /><circle cx={2} cy={-36} r={6} fill="#E0605A" />
    <path d="M-78 10 L-74 -14 L-58 -24 L-48 -12 L-34 -20 L-26 -4 L-34 12Z" fill="#3A1F22" {...L} strokeWidth={6} /><path d="M-80 12 Q-90 -12 -66 -14 Q-44 -14 -46 12Z" fill={VIS[q as Dama].pele} {...L} strokeWidth={6} /><path d="M-76 -2 q6 -8 14 -4" fill="none" stroke="#FFE3D0" strokeWidth={6} strokeLinecap="round" /></> : <>
    <path d="M-40 -26 L-18 -28 L-10 20 L-34 20Z" fill="#C9CCD8" {...L} strokeWidth={5} /><path d="M-78 14 L-48 24 L-82 36Z" fill="#3A1F22" {...L} strokeWidth={5} /></>)}</g>;
  const lc = p.dir < 0 ? -1 : 1, cr = p.pernas === "corre" ? corrida(t, q, lc) : null;
  if (cr) p = {...p, ag: p.ag + cr.dy, tronco: p.tronco + lc * 9 + cr.gira, rot: p.rot - lc * 5};
  const braco = (b: {o: [number, number]; c: [number, number]; w: [number, number]}) => <Braco traje={p.traje} obj={p.obj} q={q} o={b.o} m={b.w} cot={b.c} lado={1} mao="punho" ang={0} colher={false} />;
  const bL = <Braco traje={p.traje} obj={p.obj} q={q} o={oL} m={p.coca ? [p.l[0] + Math.sin(t * 34) * 16, p.l[1] + Math.cos(t * 34) * 5] : p.l} lado={1} mao={p.ml} ang={p.al} colher={p.colher === "l"} />, bR = <Braco traje={p.traje} obj={p.obj} q={q} o={oR} m={p.r} lado={-1} mao={p.mr} ang={p.ar} colher={p.colher === "r"} />;
  return <g transform={`translate(${p.x + tr} ${p.y}) scale(${p.s}) rotate(${p.giro})`}>
    {p.colher === "chao" && <g transform="translate(-330 800) rotate(-118)"><Colher /></g>}
    {(p.pernas === "pe" || p.pernas === "anda" || p.pernas === "chute") && <ellipse cy={976} rx={230} ry={26} fill="#000" opacity={0.2} />}{p.pernas === "agacha" && <ellipse cy={826} rx={300} ry={26} fill="#000" opacity={0.2} />}
    {p.pernas === "agacha" && <>{perna("M-70 490 L-190 610 L-120 775", "a")}{perna("M70 490 L200 610 L130 775", "b")}{pe(-120, 800, "c")}{pe(136, 800, "d")}</>}
    {p.pernas === "anda" && [-1, 1].map((k) => { const a = Math.sin(t * 11) * k, fx = k * 60 + a * 85, fy = 900 - Math.max(0, Math.cos(t * 11) * k) * 70; return <g key={k}>{perna(`M${k * 62} 490 L${k * 66 + a * 40 + 16} ${(490 + fy) / 2} L${fx} ${fy}`, "x")}{pe(fx, fy + 50, "y")}</g>; })}
    {p.pernas === "pe" && <>{[-1, 1].map((k) => perna(`M${k * 74 + p.qx} ${500 + p.ag} L${k * 74 + p.qx * 0.5 + k * Math.max(0, p.ag) * 1.5} ${700 + p.ag * 0.5} L${k * 74} 900`, `j${k}`))}{pe(-74, 950, "c")}{pe(80, 950, "d")}</>}
    {p.pernas === "livre" && p.pj && [0, 1].map((k) => { const h: [number, number] = [k ? 62 : -62, 485], j = p.pj![k * 2], f = p.pj![k * 2 + 1], a = (Math.atan2(f[1] - j[1], f[0] - j[0]) * 180) / Math.PI - 90; return <g key={k}>{perna(`M${h} L${j} L${f}`, "a")}<g transform={`translate(${f}) rotate(${a})`}>{pe(0, 46, "b")}</g></g>; })}
    {p.pernas === "joelho" && <>{perna("M-74 490 L-138 745", "a")}{perna("M74 490 L138 745", "b")}</>}
    {cr && <><ellipse cy={976} rx={215 - cr.voo * 1.5} ry={24 - cr.voo * 0.16} fill="#000" opacity={0.2 - cr.voo * 0.0016} />
      {[0, 1, 2].map((i) => { const u = cr.poeira * 2 + i * 0.16; return u < 1 && <circle key={i} cx={-lc * (150 + u * 190 + i * 46)} cy={958 - u * 40 - i * 12} r={(16 + i * 7) * (1 - u) + 5} fill="#E9E4F2" opacity={(1 - u) * 0.5} />; })}
      {([cr.longe, cr.perto] as const).map((l, i) => <g key={i} transform={`translate(0 ${cr.dy})`} style={i ? undefined : {filter: "brightness(.8)"}}>{perna(`M${l.h} L${l.j} L${l.p}`, "a")}<g transform={`translate(${l.p}) scale(${lc === 1 ? -1 : 1} 1) rotate(${-l.pe})`}><g transform={!ped && VIS[q as Dama].pantufa ? "scale(-1 1)" : undefined}>{pe(-14, 44, i ? "d" : "b")}</g></g></g>)}</>}
    {p.pernas === "chute" && <>{perna("M-50 490 L-70 700 V900", "a")}{pe(-70, 950, "c")}{perna("M50 480 L250 400 L455 450", "b")}<g transform="translate(500 462) rotate(-78)">{pe(0, 0, "d")}</g></>}
    {!ped && <Saia q={q as Dama} qx={p.qx} ag={p.ag} />}
    <g transform={`translate(${p.qx} ${p.ag + resp}) rotate(${p.tronco} 0 480)`}>
      {!ped && !p.costas && <g transform={`translate(0 ${-en * 7 + (p.cy ?? 0) + p.om * 0.35}) rotate(${p.rot}) scale(${1 - p.est * 0.5} ${1 + p.est}) translate(0 -190)`}><CabeloTras q={q as Dama} d={p.dir * 52} t={t} /></g>}
      {p.costas && <>{bL}{bR}</>}{cr && <g style={{filter: "brightness(.82)"}}>{braco(cr.bLonge)}</g>}
      <path d="M0 -40 V60" stroke={T} strokeWidth={ped ? 104 : 88} /><path d="M0 -40 V60" stroke={SOM[q]} strokeWidth={ped ? 88 : 72} />
      <clipPath id={id}><path d={corpo} transform={`scale(${w} 1)`} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {ped ? <rect x={-240} width={480} height={540} fill="#2257D6" /> : <Roupa q={q as Dama} dir={p.dir} />}
        {ped ? [-2, -1, 0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 78 + p.dir * 14} 0)`}><rect x={-12} width={24} height={540} fill={CAB} /><path d={[...Array(14)].map((_, k) => `M-11 ${k * 40 + 10} Q0 ${k * 40 + 26} 11 ${k * 40 + 10}`).join("")} stroke="#fff" strokeWidth={3} fill="none" /><path d="M-24 0 V540 M24 0 V540" stroke="#D9E2F7" strokeWidth={9} /><path d={[...Array(9)].map((_, k) => `M39 ${k * 64} l9 32 l-9 32 l-9 -32Z`).join("")} stroke="#9FC0FF" strokeWidth={3} fill="none" /></g>)
          : null}
        {ped && <path d="M-240 120 Q-120 330 -130 540 H-240Z" fill="#000" opacity={0.16} />}
      </g>
      <path d={corpo} transform={`scale(${w} 1)`} fill="none" {...L} strokeWidth={9} />
      {!p.costas && !ped && <><Decote q={q as Dama} /><AventalAvo q={q as Dama} /></>}{!p.costas && ped && <><path d="M-52 34 L0 116 L52 34 Q0 62 -52 34Z" fill={PELE[q]} {...L} strokeWidth={6} /><path d="M-54 14 L-96 50 L-42 108 L0 112Z M54 14 L96 50 L42 108 L0 112Z" fill="#A9C1F2" {...L} strokeWidth={7} /></>}
      {ped && p.traje === "avental" && <AventalPai />}{ped && p.traje === "paleto" && <><g clipPath={`url(#${id})`}><Paleto /></g><path d={corpo} fill="none" {...L} strokeWidth={9} /></>}{ped && p.traje === "camisa" && <g transform="translate(-96 520)"><rect x={-28} y={-24} width={56} height={56} rx={13} fill="#FFD21F" {...L} /><circle r={12} cy={4} fill={T} /></g>}
      {cr ? braco(cr.bPerto) : !p.costas && !p.lf && <>{bL}{bR}</>}
      <g transform={`translate(0 ${-en * 7 + (p.cy ?? 0) + p.om * 0.35}) scale(${1 - en * 0.012} ${1 + en * 0.03})`}><Cabeca q={q} p={p} boca={boca} t={t} forma={forma} sy={sy} /></g>
      {p.gogo && [-1, 1].map((k) => [0, 1].map((n) => <path key={`${k}${n}`} transform={`translate(${k * (92 + n * 34)} ${14 + Math.sin(t * 50 + n) * 4}) scale(${k} 1)`} d="M0 -34 l16 14 l-16 14 l16 14 l-16 14" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" style={{paintOrder: "stroke"}} />))}
      {!p.costas && p.lf && !cr && <>{bL}{bR}</>}
      {boca === "morde" && !p.costas && <g transform={`rotate(${p.rot}) translate(${p.dir * 52 * 1.05 + p.bx} -68) rotate(${p.br}) scale(0.84)`}><path d="M-52 -33 Q0 -47 52 -33 L47 -4 Q36 6 24 -5 Q12 6 0 -6 Q-12 6 -24 -5 Q-36 6 -47 -4Z" fill="#fff" {...L} strokeWidth={6} /><path d="M-24 -36 V-6 M0 -39 V-7 M24 -36 V-6" stroke={T} strokeWidth={4} /></g>}
      {p.coca && <g transform={`rotate(${p.rot}) translate(${p.dir * 73} -150)`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none">{[-1, 1].map((k) => <path key={k} transform={`translate(${k * (112 + Math.sin(t * 34) * 7)} -8) scale(${k} 1)`} d="M0 -24 q14 10 0 22 q14 10 0 22" />)}</g>}
      {p.pos !== undefined && p.pos < 0.3 && <g transform="translate(96 206)" opacity={1 - p.pos / 0.3} stroke={T} strokeLinecap="round">{[-100, -55, -10, 35, 170, 215].map((g) => <g key={g} transform={`rotate(${g})`}><path d={`M${50 + p.pos! * 180} 0 h42`} strokeWidth={20} /><path d={`M${50 + p.pos! * 180} 0 h42`} stroke="#FFE14D" strokeWidth={10} /></g>)}</g>}
    </g>
  </g>;
};
