import React from "react";
import {BocaSvg, T, type Boca} from "./Bocas";
import {Labios} from "./Labios";
import type {Mao, Pose} from "./motor";
const L = {stroke: T, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
export type Quem = "p" | "s";
const PELE = {p: "#E3A97C", s: "#DDA67B"}, SOM = {p: "#C98B60", s: "#BC835A"}, CAB = "#1E1719";
export const Colher = () => <g>
  <path d="M0 26 V-40" stroke={T} strokeWidth={30} strokeLinecap="round" /><path d="M0 24 V-34" stroke="#E0A040" strokeWidth={17} strokeLinecap="round" />
  <path d="M0 -40 V-78" stroke={T} strokeWidth={13} /><path d="M-6 -78 Q-70 -110 -58 -150 L0 -262 L58 -150 Q70 -110 6 -78Z" fill="#C9D1D6" {...L} /><path d="M0 -92 V-236" stroke="#95A0A8" strokeWidth={6} /><path d="M-40 -146 L-8 -212" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
</g>;
const Jornal = () => <g><path d="M-150 -190 L150 -200 L156 24 L-146 34Z" fill="#F4EFE0" {...L} /><text x={0} y={-140} fontSize={50} textAnchor="middle" fontFamily="Sora" fill={T}>ASSALTO!</text><path d="M-126 -118 H130" stroke={T} strokeWidth={5} /><rect x={-122} y={-100} width={140} height={104} fill="#B9C2C8" {...L} strokeWidth={5} /><path d="M-112 -22 V-48 L-96 -62 Q-78 -74 -56 -74 Q-36 -74 -26 -66 L-10 -50 Q6 -46 8 -34 V-22Z" fill="#F4F4F4" {...L} strokeWidth={5} /><path d="M-92 -50 Q-80 -66 -56 -66 Q-38 -66 -20 -50Z" fill={T} /><circle cx={-82} cy={-20} r={11} fill={T} /><circle cx={-20} cy={-20} r={11} fill={T} /><path d="M38 -90 H128 M38 -66 H128 M38 -42 H128 M38 -18 H100" stroke="#8D8778" strokeWidth={8} /></g>;
const Esponja = () => <g><rect x={-62} y={-72} width={124} height={66} rx={16} fill="#FFD84A" {...L} />{[[-34, -50], [8, -30], [36, -54]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={7} fill="#D9A92B" />)}{[[-60, -84, 20], [-20, -96, 26], [28, -92, 22], [62, -78, 17]].map(([x, y, q]) => <circle key={x} cx={x} cy={y} r={q} fill="#fff" stroke={T} strokeWidth={5} />)}</g>;
const cotovelo = (o: [number, number], m: [number, number], lado: number): [number, number] => {
  const dx = m[0] - o[0], dy = m[1] - o[1], d = Math.max(1, Math.hypot(dx, dy)), a = Math.max(195, d / 2 + (m[1] < -200 ? 48 : 2)), h = Math.sqrt(a * a - (d * d) / 4);
  const op = [1, -1].map((k) => [(o[0] + m[0]) / 2 + (k * h * dy) / d, (o[1] + m[1]) / 2 - (k * h * dx) / d] as [number, number]);
  const nota = (c: [number, number]) => -lado * c[0] + c[1] * 1.1;
  return nota(op[0]) > nota(op[1]) ? op[0] : op[1];
};
const Braco = ({q, o, m, lado, mao, ang, colher, obj}: {obj: Pose["obj"]; q: Quem; o: [number, number]; m: [number, number]; lado: number; mao: Mao; ang: number; colher: boolean}) => {
  const c = cotovelo(o, m, lado), p = `M${o} L${c} L${m}`, pele = PELE[q];
  const k = Math.hypot(m[0] - c[0], m[1] - c[1]), cu: [number, number] = [m[0] - ((m[0] - c[0]) / k) * 26, m[1] - ((m[1] - c[1]) / k) * 26], g = q === "p" ? `M${o} L${c} L${cu}` : `M${o} L${o[0] + (c[0] - o[0]) * 0.72} ${o[1] + (c[1] - o[1]) * 0.72}`;
  const ds: [number, number][] = {aberta: [[-66, 46], [-22, 62], [4, 66], [30, 60]], apontar: [[2, 76], [-60, 32]], dois: [[-14, 72], [16, 72]], punho: []}[mao] as [number, number][];
  const faixas: [string, number][] = q === "p" ? [["#2257D6", 74], ["#D9E2F7", 48], ["#2257D6", 34], [CAB, 14]] : [["#C93A34", 80]];
  return <g fill="none" strokeLinejoin="round" strokeLinecap="round">
    <path d={p} stroke={T} strokeWidth={q === "p" ? 46 : 64} /><path d={p} stroke={pele} strokeWidth={q === "p" ? 30 : 48} />
    <path d={g} stroke={T} strokeWidth={q === "p" ? 90 : 96} strokeLinecap="butt" /><circle cx={o[0]} cy={o[1]} r={q === "p" ? 44 : 47} fill={T} stroke="none" /><circle cx={o[0]} cy={o[1]} r={q === "p" ? 37 : 40} fill={faixas[0][0]} stroke="none" />{faixas.map(([cor, w]) => <path key={w} d={g} stroke={cor} strokeWidth={w} strokeLinecap="butt" />)}
    <g transform={`translate(${m}) rotate(${ang})`}>{colher && (obj === "jornal" ? <Jornal /> : obj === "esponja" ? <Esponja /> : <Colher />)}
      {ds.map(([a, l], i) => <path key={i} transform={`rotate(${a})`} d={`M0 0 V${-l}`} stroke={T} strokeWidth={34} />)}<circle r={36} fill={T} />
      {ds.map(([a, l], i) => <path key={i} transform={`rotate(${a})`} d={`M0 0 V${-l}`} stroke={pele} strokeWidth={19} />)}<circle r={28} fill={pele} />
      {(mao === "punho" || mao === "dois") && <path d="M-13 -8 V10 M0 -10 V8 M13 -8 V10" stroke={T} strokeWidth={5} />}</g>
  </g>;
};
const Cabeca = ({q, p, boca, t}: {q: Quem; p: Pose; boca: Boca; t: number}) => {
  const d = p.dir * 52, pele = PELE[q], som = SOM[q], ped = q === "p";
  const forma = ped ? "M0 -195 C122 -195 172 -120 174 -20 C176 100 130 196 0 196 C-130 196 -176 100 -174 -20 C-172 -120 -122 -195 0 -195Z" : "M0 -190 C120 -190 172 -124 176 -26 Q182 60 166 118 Q124 204 0 206 Q-124 204 -166 118 Q-182 60 -176 -26 C-172 -124 -120 -190 0 -190Z";
  const topete = `M-186 6 L-196 -90 Q-192 -160 -136 -196 Q-112 -226 -70 -226 Q-66 -262 -10 -276 Q-20 -254 -4 -244 Q30 -292 92 -286 Q66 -266 72 -248 Q120 -262 156 -236 Q136 -226 146 -208 Q204 -160 192 -70 L186 6Z`;
  if (p.costas) return <g transform={`rotate(${p.rot})`}><g transform="translate(0 -190)">
    {[-1, 1].map((s) => <ellipse key={s} cx={s * 180} cy={20} rx={24} ry={34} fill={pele} {...L} />)}<path d={forma} fill={pele} {...L} />
    <path d={ped ? "M-176 20 L-194 -90 Q-186 -180 -118 -206 Q-66 -262 20 -246 Q110 -262 160 -196 Q202 -150 176 20 Q150 130 70 120 Q0 150 -70 120 Q-150 130 -176 20Z" : "M-178 0 Q-180 100 0 110 Q180 100 178 0Z"} fill={CAB} {...L} /></g></g>;
  const olho = (s: number) => {
    const R = s * p.dir > 0 ? 58 : 65, id = `${q}o${s}`, ly = -R + 2 * R * Math.min(0.92, p.lid + (s === -1 ? p.dl : 0)), lo = R - 2 * R * p.low;
    return <g key={s} transform={`translate(${s * 67 + d} -30)`}><clipPath id={id}><circle r={R} /></clipPath><circle r={R} fill="#fff" />
      <g clipPath={`url(#${id})`}><circle cx={p.ox * 35} cy={p.oy * 33} r={20 * p.pup} fill={T} /><circle cx={p.ox * 35 - 6} cy={p.oy * 33 - 7} r={6 * p.pup} fill="#fff" />
        {p.lid > 0.01 && <g><rect x={-80} y={-90} width={160} height={90 + ly} fill={som} /><path d={`M-80 ${ly} H80`} {...L} strokeWidth={7} /></g>}{p.low > 0.01 && <g><path d={`M-80 ${lo + 8} Q0 ${lo - 8} 80 ${lo + 8} V90 H-80Z`} fill={som} /><path d={`M-80 ${lo + 8} Q0 ${lo - 8} 80 ${lo + 8}`} fill="none" {...L} strokeWidth={6} /></g>}</g><circle r={R} fill="none" {...L} /></g>;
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
    <g transform={`translate(${d * 1.05 + p.bx} ${ped ? 122 : 128}) rotate(${p.br}) scale(${ped ? 0.82 : 0.9})`}>{p.gloss > 0 ? <Labios b={boca} g={p.gloss} t={t} /> : <BocaSvg b={boca} />}</g>
    {!ped && <g transform={`translate(${d * 1.05} 0)`}><path d="M-58 96 Q-30 74 0 86 Q30 74 58 96" fill="none" stroke={CAB} strokeWidth={13} strokeLinecap="round" /><path d="M-13 170 Q0 162 13 170 L7 194 H-7Z" fill={CAB} /></g>}
    {!ped && <g transform={`translate(${d * 0.3} 0)`}><path d="M-186 -84 Q-206 -270 0 -278 Q206 -270 186 -84 Q0 -134 -186 -84Z" fill="#2B2E37" {...L} strokeWidth={9} /><path d="M0 -276 V-112 M-96 -254 Q-116 -180 -104 -102 M96 -254 Q116 -180 104 -102" stroke="#171920" strokeWidth={6} fill="none" /><path d="M-74 -108 Q0 -196 74 -108 Q0 -122 -74 -108Z" fill={pele} {...L} strokeWidth={7} /><path d="M-80 -104 Q0 -124 80 -104" stroke="#E8B72F" strokeWidth={13} fill="none" />
      <g transform="translate(0 -206)"><path d="M-150 6 H150" {...L} strokeWidth={12} />{[-1, 1].map((k) => <g key={k}><path d={`M${k * 14} -26 H${k * 128} Q${k * 140} 40 ${k * 74} 42 Q${k * 16} 40 ${k * 14} -26Z`} fill="#3E7F9E" {...L} strokeWidth={7} /><path d={`M${k * 74 - 30} -10 l34 34`} stroke="#BFE6F5" strokeWidth={8} strokeLinecap="round" /></g>)}</g></g>}
    {!ped && <circle cx={-178 - d * 0.55} cy={50} r={11} fill="#F3C53B" {...L} strokeWidth={5} />}
    {p.suor && [0, 0.5].map((o) => { const u = (t * 0.9 + o) % 1; return <path key={o} transform={`translate(${o ? -150 : 150} ${-90 + u * 170})`} opacity={u > 0.85 ? 0 : 1} d="M0 -28 Q21 4 0 15 Q-21 4 0 -28Z" fill="#8FDCFF" stroke={T} strokeWidth={5} />; })}
  </g></g>;
};
export const Boneco = ({q, p, boca, t, en}: {q: Quem; p: Pose; boca: Boca; t: number; en: number}) => {
  const ped = q === "p", w = ped ? 1 : 1.12, tr = p.treme ? Math.sin(t * 58) * p.treme : 0, resp = Math.sin(t * 2.5) * 3;
  const corpo = "M-112 26 Q0 62 112 26 Q152 40 150 120 L160 500 Q0 530 -160 500 L-150 120 Q-152 40 -112 26Z", id = `${q}t`;
  const c = Math.sin(t * 22), oL: [number, number] = [-122 * w, 78], oR: [number, number] = [122 * w, 78];
  const calca = ped ? "#4F7BA8" : "#3A3F4C";
  const perna = (d: string, k: string) => <g key={k} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke={T} strokeWidth={112} /><path d={d} stroke={calca} strokeWidth={95} /></g>;
  const pe = (x: number, y: number, k: string) => <path key={k} transform={`translate(${x} ${y})`} d="M-44 -26 H40 Q60 20 44 28 H-66 Q-80 0 -44 -26Z" fill={ped ? PELE.p : "#17181C"} {...L} />;
  const bL = <Braco obj={p.obj} q={q} o={oL} m={p.l} lado={1} mao={p.ml} ang={p.al} colher={p.colher === "l"} />, bR = <Braco obj={p.obj} q={q} o={oR} m={p.r} lado={-1} mao={p.mr} ang={p.ar} colher={p.colher === "r"} />;
  return <g transform={`translate(${p.x + tr} ${p.y + resp}) scale(${p.s}) rotate(${p.giro})`}>
    {p.colher === "chao" && <g transform="translate(-330 800) rotate(-118)"><Colher /></g>}
    {p.pernas === "livre" && p.pj && [0, 1].map((k) => { const h: [number, number] = [k ? 62 : -62, 485], j = p.pj![k * 2], f = p.pj![k * 2 + 1], a = (Math.atan2(f[1] - j[1], f[0] - j[0]) * 180) / Math.PI - 90; return <g key={k}>{perna(`M${h} L${j} L${f}`, "a")}<g transform={`translate(${f}) rotate(${a})`}>{pe(0, 46, "b")}</g></g>; })}
    {(p.pernas === "pe" || p.pernas === "anda" || p.pernas === "chute") && <ellipse cy={976} rx={230} ry={26} fill="#000" opacity={0.2} />}{p.pernas === "agacha" && <ellipse cy={826} rx={300} ry={26} fill="#000" opacity={0.2} />}
    {p.pernas === "agacha" && <>{perna("M-70 490 L-190 610 L-120 775", "a")}{perna("M70 490 L200 610 L130 775", "b")}{pe(-120, 800, "c")}{pe(136, 800, "d")}</>}
    {p.pernas === "anda" && [-1, 1].map((k) => { const a = Math.sin(t * 11) * k, fx = k * 60 + a * 85, fy = 900 - Math.max(0, Math.cos(t * 11) * k) * 70; return <g key={k}>{perna(`M${k * 62} 490 L${k * 66 + a * 40 + 16} ${(490 + fy) / 2} L${fx} ${fy}`, "x")}{pe(fx, fy + 50, "y")}</g>; })}
    {p.pernas === "pe" && <>{perna("M-74 500 V900", "a")}{perna("M74 500 V900", "b")}{pe(-74, 950, "c")}{pe(80, 950, "d")}</>}
    {p.pernas === "joelho" && <>{perna("M-74 490 L-138 745", "a")}{perna("M74 490 L138 745", "b")}</>}
    {p.pernas === "corre" && <>{perna(`M-60 490 L${-70 - c * 30} ${700 - Math.max(0, c) * 90} L${-70 + c * 20} ${900 - Math.max(0, c) * 260}`, "a")}{perna(`M60 490 L${70 - c * 30} ${700 + Math.min(0, c) * 90} L${70 + c * 20} ${900 + Math.min(0, c) * 260}`, "b")}</>}
    {p.pernas === "chute" && <>{perna("M-50 490 L-70 700 V900", "a")}{pe(-70, 950, "c")}{perna("M50 480 L250 400 L455 450", "b")}<g transform="translate(500 462) rotate(-78)">{pe(0, 0, "d")}</g></>}
    <g transform={`rotate(${p.tronco} 0 480)`}>
      {p.costas && <>{bL}{bR}</>}
      <path d="M0 -40 V60" stroke={T} strokeWidth={ped ? 104 : 136} /><path d="M0 -40 V60" stroke={SOM[q]} strokeWidth={ped ? 88 : 120} />
      <clipPath id={id}><path d={corpo} transform={`scale(${w} 1)`} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-240} width={480} height={540} fill={ped ? "#2257D6" : "#D9443C"} />
        {ped ? [-2, -1, 0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 78 + p.dir * 14} 0)`}><rect x={-12} width={24} height={540} fill={CAB} /><path d={[...Array(14)].map((_, k) => `M-11 ${k * 40 + 10} Q0 ${k * 40 + 26} 11 ${k * 40 + 10}`).join("")} stroke="#fff" strokeWidth={3} fill="none" /><path d="M-24 0 V540 M24 0 V540" stroke="#D9E2F7" strokeWidth={9} /><path d={[...Array(9)].map((_, k) => `M39 ${k * 64} l9 32 l-9 32 l-9 -32Z`).join("")} stroke="#9FC0FF" strokeWidth={3} fill="none" /></g>)
          : <g>{[150, 210].map((y) => <rect key={y} x={-240} y={y + 80} width={480} height={26} fill="#F4EFE4" />)}<path d="M120 0 V540 H240 V0Z" fill="#000" opacity={0.12} /><path d="M0 100 V230" stroke={T} strokeWidth={5} /></g>}
        <path d="M-240 120 Q-120 330 -130 540 H-240Z" fill="#000" opacity={0.16} />
      </g>
      <path d={corpo} transform={`scale(${w} 1)`} fill="none" {...L} strokeWidth={9} />
      {!p.costas && <><path d="M-52 34 L0 116 L52 34 Q0 62 -52 34Z" fill={PELE[q]} {...L} strokeWidth={6} /><path d="M-54 14 L-96 50 L-42 108 L0 112Z M54 14 L96 50 L42 108 L0 112Z" fill={ped ? "#A9C1F2" : "#F4EFE4"} {...L} strokeWidth={7} />{!ped && <g><path d="M-62 44 Q-44 190 0 206 Q44 190 62 44" fill="none" stroke={T} strokeWidth={19} /><path d="M-62 44 Q-44 190 0 206 Q44 190 62 44" fill="none" stroke="#F3C53B" strokeWidth={10} strokeDasharray="15 5" /><circle cy={222} r={24} fill="#F3C53B" {...L} strokeWidth={6} /></g>}</>}
      {!p.costas && !p.lf && <>{bL}{bR}</>}
      <g transform={`translate(0 ${-en * 7}) scale(${1 - en * 0.012} ${1 + en * 0.03})`}><Cabeca q={q} p={p} boca={boca} t={t} /></g>
      {!p.costas && p.lf && <>{bL}{bR}</>}
    </g>
  </g>;
};
