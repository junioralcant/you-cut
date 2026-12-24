import React from "react";
import {T} from "./Bocas";
import {CONFIG} from "./roteiro";
const L = {stroke: T, strokeWidth: 6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
const r = (i: number) => { const x = Math.sin(i * 127.1) * 43758.5; return x - Math.floor(x); };
const Blocos = ({x, y, w, h, cor, j, bw = 180, bh = 92}: {x: number; y: number; w: number; h: number; cor: string; j: string; bw?: number; bh?: number}) => <g>
  <rect x={x} y={y} width={w} height={h} fill={cor} />
  {[...Array(Math.ceil(h / bh))].map((_, k) => <g key={k}><path d={`M${x} ${y + k * bh} H${x + w}`} stroke={j} strokeWidth={6} />{[...Array(Math.ceil(w / bw) + 1)].map((_, i) => { const xx = x + i * bw + (k % 2 ? bw / 2 : 0); return xx < x + w ? <path key={i} d={`M${xx} ${y + k * bh} v${bh}`} stroke={j} strokeWidth={5} /> : null; })}</g>)}
</g>;
const Chapisco = ({x, y, w, h, n, c}: {x: number; y: number; w: number; h: number; n: number; c: string}) => <g>{[...Array(n)].map((_, i) => <ellipse key={i} cx={x + r(i) * w} cy={y + r(i + 99) * h} rx={3 + r(i + 7) * 7} ry={3 + r(i + 3) * 5} fill={c} opacity={0.5} />)}</g>;
const Rachadura = ({x, y, e = 1}: {x: number; y: number; e?: number}) => <path transform={`translate(${x} ${y}) scale(${e})`} d="M0 0 l24 40 l-14 30 l30 46 l-8 34 M10 70 l-34 26" stroke="#8D8570" strokeWidth={5} fill="none" />;
const Porta = ({x, y, w, h, children}: {x: number; y: number; w: number; h: number; children?: React.ReactNode}) => <g>
  <clipPath id="vao"><rect x={x} y={y} width={w} height={h} /></clipPath>
  <g clipPath="url(#vao)"><Blocos x={x} y={y} w={w} h={h} cor="#3B3631" j="#2C2824" bw={130} bh={64} /><rect x={x + 30} y={y + 60} width={w * 0.42} height={74} fill="#0C0B0D" /><rect x={x} y={y + h - 130} width={w} height={130} fill="#5A544C" /><rect x={x} y={y} width={w} height={h} fill="#000" opacity={0.25} />{children}</g>
  {[...Array(Math.ceil(h / 54))].map((_, i) => <g key={i}><rect x={x + w - 4} y={y + i * 54} width={42} height={50} fill={i % 2 ? "#D8643A" : "#C5522C"} {...L} strokeWidth={5} />{[12, 28].map((k) => <circle key={k} cx={x + w + 16} cy={y + i * 54 + k} r={5} fill="#6E2A15" />)}</g>)}
  <path d={`M${x} ${y + h} V${y} l${w * 0.3} -14 l${w * 0.25} 12 l${w * 0.3} -8 L${x + w + 38} ${y}`} fill="none" {...L} strokeWidth={9} />
</g>;
const Assinatura = ({x, y, tam, cor, op, a = 0}: {x: number; y: number; tam: number; cor: string; op: number; a?: number}) => <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={op}>
  <text textAnchor="middle" fontFamily="Sora" fontSize={tam} fill={cor} filter="url(#gasto)">{CONFIG.assinatura}</text>
</g>;
export const Dentro = () => <g>
  <Blocos x={-200} y={-200} w={1500} h={2400} cor="#6A6055" j="#51493F" />
  <rect x={690} y={90} width={330} height={150} fill="#0F0E12" {...L} strokeWidth={9} /><path d="M1020 90 l40 -30 v160 l-40 20Z" fill="#453E36" {...L} />
  <path d="M-200 -200 H200 L150 2200 H-200Z" fill="#8F877A" {...L} strokeWidth={8} /><Chapisco x={-180} y={-100} w={330} h={2100} n={170} c="#5F584D" />
  <path d="M20 900 q50 -30 74 20 q-6 70 -60 66 q-40 -30 -14 -86Z" fill="#2B2622" {...L} />
  <g transform="translate(860 660)"><path d="M-70 0 Q-20 -34 90 -12 M-50 20 Q20 40 96 14" stroke="#A85A36" strokeWidth={8} fill="none" /><ellipse cx={10} cy={8} rx={44} ry={18} fill="#A99F8F" {...L} strokeWidth={5} /></g>
  <Assinatura x={885} y={342} tam={43} cor="#F1EADB" op={0.6} a={-4} />
  <rect x={-200} y={-200} width={1500} height={2400} fill="url(#vinh)" />
</g>;
export const Canto = () => <g>
  <rect x={-200} y={-200} width={700} height={2400} fill="#CDBF9F" /><Rachadura x={120} y={420} /><Chapisco x={-150} y={0} w={600} h={1500} n={40} c="#A89A7B" />
  <Blocos x={430} y={-200} w={900} h={1700} cor="#AE9C86" j="#8D7C68" /><path d="M430 -200 V1500" {...L} strokeWidth={9} /><Assinatura x={868} y={165} tam={54} cor="#5B4636" op={0.7} a={-3} />
  {[[620, 500], [880, 760], [700, 1000]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={24} ry={16} fill="#5D4F42" {...L} strokeWidth={5} />)}
  <rect x={-200} y={1500} width={1500} height={700} fill="#A9A398" /><path d="M-200 1500 H1300" {...L} strokeWidth={8} />
  <path d="M470 1560 H1300 V1860 H600Z" fill="#17151A" {...L} strokeWidth={10} /><path d="M470 1560 L510 1640 H1300 V1560Z" fill="#6E675E" {...L} /><Chapisco x={-100} y={1530} w={600} h={380} n={40} c="#827C72" />
</g>;
export const Frente = ({children}: {children?: React.ReactNode}) => <g>
  <rect x={-900} y={-300} width={2900} height={1900} fill="#D3C6A8" /><Rachadura x={860} y={360} e={1.3} /><Rachadura x={-160} y={600} /><Chapisco x={-800} y={-100} w={2700} h={1500} n={130} c="#B0A284" />
  <path d="M780 -300 q30 260 -10 420 l200 14 q80 -20 160 10" stroke="#EDE6D2" strokeWidth={26} fill="none" opacity={0.8} />
  <Assinatura x={232} y={225} tam={54} cor="#2F62B5" op={0.55} a={-2} /><Assinatura x={1335} y={225} tam={62} cor="#2F62B5" op={0.55} a={-2} />
  <Porta x={170} y={330} w={470} h={1230}>{children}</Porta>
  <path d="M-900 1560 H2000 V2300 H-900Z" fill="#B3ADA1" {...L} strokeWidth={8} /><Chapisco x={-800} y={1590} w={2700} h={600} n={120} c="#8C867B" />
</g>;
export const Patio = () => <g>
  <rect x={-100} y={-100} width={1300} height={1100} fill="#9FD3F0" /><path d="M700 160 q40 -70 110 -40 q60 -60 120 0 q80 -10 80 50 H690 q-30 0 10 -10Z" fill="#fff" />
  <path d="M-100 330 H560 V1040 H-100Z" fill="#CDBF9F" {...L} strokeWidth={8} /><rect x={60} y={440} width={170} height={130} fill="#1A181C" {...L} /><rect x={320} y={440} width={120} height={130} fill="#1A181C" {...L} /><rect x={20} y={720} width={420} height={320} fill="#1A181C" {...L} /><Assinatura x={262} y={665} tam={62} cor="#2F62B5" op={0.65} />
  <path d="M1200 60 L560 430 V1040 L1200 1500Z" fill="#D9CCAE" {...L} strokeWidth={8} /><path d="M1200 60 L560 430 V480 L1200 140Z" fill="#B7A888" {...L} /><path d="M690 620 L860 560 V680 L690 720Z" fill="#1A181C" {...L} /><path d="M900 760 L1090 700 V1420 L900 1290Z" fill="#241F20" {...L} strokeWidth={9} />
  <path d="M-100 1040 H560 L1200 1500 V2100 H-100Z" fill="#B3ADA1" {...L} strokeWidth={8} /><path d="M-100 1200 L330 1160 L640 1640 L-100 1760Z" fill="#17151A" {...L} strokeWidth={9} />
  {[[-60, 1700, 380, 1130], [120, 1790, 300, 1110], [-80, 1380, 460, 1500], [260, 1830, 420, 1200]].map(([a, b, c, d], i) => <g key={i}><path d={`M${a} ${b} L${c} ${d}`} stroke={T} strokeWidth={66} /><path d={`M${a} ${b} L${c} ${d}`} stroke={i % 2 ? "#D9B27C" : "#C79A62"} strokeWidth={52} /></g>)}
  <g transform="translate(985 1700)"><path d="M-80 -70 L-60 90 H60 L80 -70Z" fill="#8D979E" {...L} strokeWidth={8} /><ellipse cy={-70} rx={80} ry={22} fill="#5D666C" {...L} strokeWidth={8} /><path d="M-78 -76 Q0 -210 78 -76" fill="none" {...L} strokeWidth={7} /></g>
</g>;
export const ContraPlano = ({fora}: {fora: boolean}) => fora ? <g><rect x={-200} y={-200} width={1500} height={2400} fill="#A6D8F2" /><circle cx={880} cy={300} r={100} fill="#FFE27A" /><path d="M-60 420 q60 -100 160 -50 q90 -90 180 10 q110 -10 100 70 H-60Z" fill="#fff" /><path d="M-200 900 H1300 V2200 H-200Z" fill="#D3C6A8" {...L} strokeWidth={8} /><Blocos x={-200} y={1010} w={1500} h={1200} cor="#C98A62" j="#A56A46" /><Assinatura x={152} y={1185} tam={35} cor="#FFF4DF" op={0.7} a={-3} /></g>
  : <g><Blocos x={-200} y={-200} w={1500} h={2400} cor="#73695D" j="#575046" /><path d="M250 -200 H850 V2200 H250Z" fill="#E9DCB8" {...L} strokeWidth={10} /><rect x={262} y={-200} width={576} height={2400} fill="#FFF3CC" opacity={0.6} /><Assinatura x={975} y={470} tam={58} cor="#F1EADB" op={0.55} a={-90} /><rect x={-200} y={-200} width={1500} height={2400} fill="url(#vinh)" opacity={0.6} /></g>;
