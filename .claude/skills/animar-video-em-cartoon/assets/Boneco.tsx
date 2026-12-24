import React from "react";
import {BocaSvg, T, type Boca} from "./Bocas";
import type {Mao, Pose} from "./motor";
const L = {stroke: T, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
export type Quem = "p" | "s";
const TARJA = "GUARDA";
const PELE = {p: "#E3A97C", s: "#C98A5E"}, SOM = {p: "#C98B60", s: "#AB6F47"}, CAB = "#1E1719";
export const Colher = () => <g>
  <path d="M0 26 V-40" stroke={T} strokeWidth={30} strokeLinecap="round" /><path d="M0 24 V-34" stroke="#E0A040" strokeWidth={17} strokeLinecap="round" />
  <path d="M0 -40 V-78" stroke={T} strokeWidth={13} /><path d="M-6 -78 Q-70 -110 -58 -150 L0 -262 L58 -150 Q70 -110 6 -78Z" fill="#C9D1D6" {...L} /><path d="M0 -92 V-236" stroke="#95A0A8" strokeWidth={6} /><path d="M-40 -146 L-8 -212" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
</g>;
const cotovelo = (o: [number, number], m: [number, number], lado: number): [number, number] => {
  const dx = m[0] - o[0], dy = m[1] - o[1], d = Math.max(1, Math.hypot(dx, dy)), a = Math.max(195, d / 2 + (m[1] < -200 ? 48 : 2)), h = Math.sqrt(a * a - (d * d) / 4);
  const op = [1, -1].map((k) => [(o[0] + m[0]) / 2 + (k * h * dy) / d, (o[1] + m[1]) / 2 - (k * h * dx) / d] as [number, number]);
  const nota = (c: [number, number]) => -lado * c[0] + c[1] * 0.45;
  return nota(op[0]) > nota(op[1]) ? op[0] : op[1];
};
const Braco = ({q, o, m, lado, mao, ang, colher}: {q: Quem; o: [number, number]; m: [number, number]; lado: number; mao: Mao; ang: number; colher: boolean}) => {
  const c = cotovelo(o, m, lado), p = `M${o} L${c} L${m}`, pele = PELE[q];
  const k = Math.hypot(m[0] - c[0], m[1] - c[1]), cu: [number, number] = [m[0] - ((m[0] - c[0]) / k) * 26, m[1] - ((m[1] - c[1]) / k) * 26], g = `M${o} L${c} L${cu}`;
  const ds: [number, number][] = {aberta: [[-66, 46], [-22, 62], [4, 66], [30, 60]], apontar: [[2, 76], [-60, 32]], dois: [[-14, 72], [16, 72]], punho: []}[mao] as [number, number][];
  const faixas: [string, number][] = q === "p" ? [["#2257D6", 74], ["#D9E2F7", 48], ["#2257D6", 34], [CAB, 14]] : [["#5D6470", 80]];
  return <g fill="none" strokeLinejoin="round" strokeLinecap="round">
    <path d={p} stroke={T} strokeWidth={46} /><path d={p} stroke={pele} strokeWidth={30} />
    <path d={g} stroke={T} strokeWidth={q === "p" ? 90 : 96} strokeLinecap="butt" /><circle cx={o[0]} cy={o[1]} r={q === "p" ? 44 : 47} fill={T} stroke="none" /><circle cx={o[0]} cy={o[1]} r={q === "p" ? 37 : 40} fill={faixas[0][0]} stroke="none" />{faixas.map(([cor, w]) => <path key={w} d={g} stroke={cor} strokeWidth={w} strokeLinecap="butt" />)}
    <g transform={`translate(${m}) rotate(${ang})`}>{colher && <Colher />}
      {ds.map(([a, l], i) => <path key={i} transform={`rotate(${a})`} d={`M0 0 V${-l}`} stroke={T} strokeWidth={34} />)}<circle r={36} fill={T} />
      {ds.map(([a, l], i) => <path key={i} transform={`rotate(${a})`} d={`M0 0 V${-l}`} stroke={pele} strokeWidth={19} />)}<circle r={28} fill={pele} />
      {(mao === "punho" || mao === "dois") && <path d="M-13 -8 V10 M0 -10 V8 M13 -8 V10" stroke={T} strokeWidth={5} />}</g>
  </g>;
};
const Cabeca = ({q, p, boca, t}: {q: Quem; p: Pose; boca: Boca; t: number}) => {
  const d = p.dir * 52, pele = PELE[q], som = SOM[q], ped = q === "p";
  const forma = ped ? "M0 -195 C122 -195 172 -120 174 -20 C176 100 130 196 0 196 C-130 196 -176 100 -174 -20 C-172 -120 -122 -195 0 -195Z" : "M0 -190 C130 -190 178 -130 180 -30 L176 90 Q166 200 60 206 H-60 Q-166 200 -176 90 L-180 -30 C-178 -130 -130 -190 0 -190Z";
  const topete = `M-186 6 L-196 -90 Q-192 -160 -136 -196 Q-112 -226 -70 -226 Q-66 -262 -10 -276 Q-20 -254 -4 -244 Q30 -292 92 -286 Q66 -266 72 -248 Q120 -262 156 -236 Q136 -226 146 -208 Q204 -160 192 -70 L186 6Z`;
  if (p.costas) return <g transform={`rotate(${p.rot})`}><g transform="translate(0 -190)">
    {[-1, 1].map((s) => <ellipse key={s} cx={s * 180} cy={20} rx={24} ry={34} fill={pele} {...L} />)}<path d={forma} fill={pele} {...L} />
    <path d={ped ? "M-176 20 L-194 -90 Q-186 -180 -118 -206 Q-66 -262 20 -246 Q110 -262 160 -196 Q202 -150 176 20 Q150 130 70 120 Q0 150 -70 120 Q-150 130 -176 20Z" : "M-178 0 Q-180 100 0 110 Q180 100 178 0Z"} fill={CAB} {...L} /></g></g>;
  const olho = (s: number) => {
    const R = s * p.dir > 0 ? 58 : 65, id = `${q}o${s}`, ly = -R + 2 * R * p.lid;
    return <g key={s} transform={`translate(${s * 67 + d} -30)`}><clipPath id={id}><circle r={R} /></clipPath><circle r={R} fill="#fff" />
      <g clipPath={`url(#${id})`}><circle cx={p.ox * 35} cy={p.oy * 33} r={20 * p.pup} fill={T} /><circle cx={p.ox * 35 - 6} cy={p.oy * 33 - 7} r={6 * p.pup} fill="#fff" />
        {p.lid > 0.01 && <g><rect x={-80} y={-90} width={160} height={90 + ly} fill={som} /><path d={`M-80 ${ly} H80`} {...L} strokeWidth={7} /></g>}</g><circle r={R} fill="none" {...L} /></g>;
  };
  return <g transform={`rotate(${p.rot})`}><g transform="translate(0 -190)">
    {ped && <path transform={`translate(${-d * 0.25} 0)`} d={topete} fill={CAB} {...L} />}
    {[-1, 1].map((s) => <ellipse key={s} cx={s * 178 - d * 0.55} cy={14} rx={24} ry={34} fill={pele} {...L} />)}
    <clipPath id={`${q}c`}><path d={forma} /></clipPath><path d={forma} fill={pele} />
    <g clipPath={`url(#${q}c)`}>
      <path d={`M-200 30 Q${-130 + d} 60 ${-104 + d} 62 Q${d} 34 ${104 + d} 62 Q${130 + d} 60 200 30 V230 H-200Z`} fill={ped ? "#4A3530" : som} opacity={ped ? 0.32 : 0.5} />
      {ped ? <path d={`M-210 -6 L-172 -30 Q${-150 + d} -104 ${-104 + d} -128 L${-60 + d} -112 L${-20 + d} -142 L${30 + d} -116 L${84 + d} -140 Q${150 + d} -100 172 -30 L210 -6 V-240 H-210Z`} fill={CAB} {...L} /> : <path d="M-200 -20 L-160 -20 L-150 -110 H150 L160 -20 L200 -20 V-220 H-200Z" fill={CAB} />}
    </g>
    <path d={forma} fill="none" {...L} strokeWidth={9} />
    {ped ? <g transform={`translate(${d * 1.05} 0)`}><path d="M-74 78 Q-40 52 0 66 Q40 52 74 78 Q92 130 62 172 Q30 194 0 194 Q-30 194 -62 172 Q-92 130 -74 78Z" fill={CAB} /><path d="M-52 104 Q0 88 52 104 Q58 142 0 150 Q-58 142 -52 104Z" fill={pele} /></g> : null}
    {olho(-1)}{olho(1)}
    {[-1, 1].map((s, i) => <path key={s} transform={`translate(${s * 70 + d} ${-112 + p.sob[i * 2]}) rotate(${p.sob[i * 2 + 1]})`} d="M-44 8 Q0 -14 44 8" fill="none" stroke={ped ? "#0E090A" : CAB} strokeWidth={ped ? 22 : 26} strokeLinecap="round" />)}
    <path transform={`translate(${d * 1.4} 34)`} d="M-18 0 Q-22 18 0 20 Q22 18 18 0" fill={pele} {...L} strokeWidth={6} />
    <g transform={`translate(${d * 1.05} ${ped ? 122 : 128}) scale(${ped ? 0.82 : 0.9})`}><BocaSvg b={boca} /></g>
    {!ped && <path transform={`translate(${d * 1.05} 84)`} d="M0 -12 Q50 -30 92 26 Q46 20 0 12 Q-46 20 -92 26 Q-50 -30 0 -12Z" fill={CAB} {...L} strokeWidth={5} />}
    {!ped && <g transform={`translate(${d * 0.3} 0)`}><path d="M-190 -112 Q-214 -250 -40 -262 Q150 -280 236 -168 Q250 -120 184 -112 Q0 -152 -190 -112Z" fill="#24262C" {...L} strokeWidth={9} /><path d="M-192 -98 Q0 -140 190 -98 L188 -126 Q0 -168 -190 -126Z" fill="#111217" {...L} strokeWidth={6} /><path d="M-96 -190 L-60 -204 L-24 -190 Q-24 -150 -60 -134 Q-96 -150 -96 -190Z" fill="#D9A93A" {...L} strokeWidth={6} /></g>}
    {p.suor && [0, 0.5].map((o) => { const u = (t * 0.9 + o) % 1; return <path key={o} transform={`translate(${o ? -150 : 150} ${-90 + u * 170})`} opacity={u > 0.85 ? 0 : 1} d="M0 -28 Q21 4 0 15 Q-21 4 0 -28Z" fill="#8FDCFF" stroke={T} strokeWidth={5} />; })}
  </g></g>;
};
export const Boneco = ({q, p, boca, t, en}: {q: Quem; p: Pose; boca: Boca; t: number; en: number}) => {
  const ped = q === "p", w = ped ? 1 : 1.22, tr = p.treme ? Math.sin(t * 58) * p.treme : 0, resp = Math.sin(t * 2.5) * 3;
  const corpo = "M-112 26 Q0 62 112 26 Q152 40 150 120 L160 500 Q0 530 -160 500 L-150 120 Q-152 40 -112 26Z", id = `${q}t`;
  const c = Math.sin(t * 22), oL: [number, number] = [-122 * w, 78], oR: [number, number] = [122 * w, 78];
  const calca = ped ? "#4F7BA8" : "#454B57";
  const perna = (d: string, k: string) => <g key={k} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke={T} strokeWidth={112} /><path d={d} stroke={calca} strokeWidth={95} /></g>;
  const pe = (x: number, y: number, k: string) => <path key={k} transform={`translate(${x} ${y})`} d="M-44 -26 H40 Q60 20 44 28 H-66 Q-80 0 -44 -26Z" fill={ped ? PELE.p : "#17181C"} {...L} />;
  const bL = <Braco q={q} o={oL} m={p.l} lado={1} mao={p.ml} ang={p.al} colher={p.colher === "l"} />, bR = <Braco q={q} o={oR} m={p.r} lado={-1} mao={p.mr} ang={p.ar} colher={p.colher === "r"} />;
  return <g transform={`translate(${p.x + tr} ${p.y + resp}) scale(${p.s})`}>
    {p.colher === "chao" && <g transform="translate(-330 800) rotate(-118)"><Colher /></g>}
    {p.pernas === "pe" && <>{perna("M-74 500 V900", "a")}{perna("M74 500 V900", "b")}{pe(-74, 950, "c")}{pe(80, 950, "d")}</>}
    {p.pernas === "joelho" && <>{perna("M-74 490 L-138 745", "a")}{perna("M74 490 L138 745", "b")}</>}
    {p.pernas === "corre" && <>{perna(`M-60 490 L${-70 - c * 30} ${700 - Math.max(0, c) * 90} L${-70 + c * 20} ${900 - Math.max(0, c) * 260}`, "a")}{perna(`M60 490 L${70 - c * 30} ${700 + Math.min(0, c) * 90} L${70 + c * 20} ${900 + Math.min(0, c) * 260}`, "b")}</>}
    <g transform={`rotate(${p.tronco} 0 480)`}>
      {p.costas && <>{bL}{bR}</>}
      <path d="M0 -40 V60" stroke={T} strokeWidth={ped ? 104 : 136} /><path d="M0 -40 V60" stroke={SOM[q]} strokeWidth={ped ? 88 : 120} />
      <clipPath id={id}><path d={corpo} transform={`scale(${w} 1)`} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-240} width={480} height={540} fill={ped ? "#2257D6" : "#6B7380"} />
        {ped ? [-2, -1, 0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 78 + p.dir * 14} 0)`}><rect x={-12} width={24} height={540} fill={CAB} /><path d={[...Array(14)].map((_, k) => `M-11 ${k * 40 + 10} Q0 ${k * 40 + 26} 11 ${k * 40 + 10}`).join("")} stroke="#fff" strokeWidth={3} fill="none" /><path d="M-24 0 V540 M24 0 V540" stroke="#D9E2F7" strokeWidth={9} /><path d={[...Array(9)].map((_, k) => `M39 ${k * 64} l9 32 l-9 32 l-9 -32Z`).join("")} stroke="#9FC0FF" strokeWidth={3} fill="none" /></g>)
          : <g><path d="M120 0 V540 H240 V0Z" fill="#59606D" /><path d="M0 40 V520" stroke={T} strokeWidth={5} />{[-1, 1].map((s) => <path key={s} d={`M${s * 40} 150 h${s * 90} v80 l${s * -45} 18 l${s * -45} -18Z`} fill="#5D6470" {...L} strokeWidth={6} />)}<rect x={42} y={112} width={92} height={26} fill="#17181C" /><text x={88} y={131} fontSize={16} fill="#fff" textAnchor="middle" fontFamily="Sora">{TARJA}</text><rect x={-240} y={440} width={480} height={52} fill="#17181C" {...L} strokeWidth={6} /><rect x={-34} y={436} width={68} height={60} rx={8} fill="#D9A93A" {...L} strokeWidth={6} /></g>}
        <path d="M-240 120 Q-120 330 -130 540 H-240Z" fill="#000" opacity={0.16} />
      </g>
      <path d={corpo} transform={`scale(${w} 1)`} fill="none" {...L} strokeWidth={9} />
      {!p.costas && <><path d="M-52 34 L0 116 L52 34 Q0 62 -52 34Z" fill={ped ? PELE.p : "#22252C"} {...L} strokeWidth={6} /><path d="M-54 14 L-96 50 L-42 108 L0 112Z M54 14 L96 50 L42 108 L0 112Z" fill={ped ? "#A9C1F2" : "#59606D"} {...L} strokeWidth={7} /></>}
      {!p.costas && !p.lf && <>{bL}{bR}</>}
      <g transform={`translate(0 ${-en * 7}) scale(${1 - en * 0.012} ${1 + en * 0.03})`}><Cabeca q={q} p={p} boca={boca} t={t} /></g>
      {!p.costas && p.lf && <>{bL}{bR}</>}
    </g>
  </g>;
};
