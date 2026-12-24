import React from "react";
import {T} from "./Bocas";
import {BALOES, CONFIG, MUDANCAS, type Mudanca} from "./roteiro";
// quando cada mudança do cenário acontece vem de MUDANCAS; sem a linha lá, ela não acontece
const NUNCA = {de: 1e6, ate: 2e6, fecha: 1.5e6};
const quando = (tipo: Mudanca["tipo"]) => { const m = MUDANCAS.find((k) => k.tipo === tipo); return m ? {...m, fecha: m.fecha ?? m.ate} : NUNCA; };
const dentro = (t: number, m: {de: number; ate: number}) => t >= m.de && t < m.ate;
const L = {stroke: T, strokeWidth: 6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
const r = (i: number) => { const x = Math.sin(i * 127.1) * 43758.5; return x - Math.floor(x); };
const Blocos = ({x, y, w, h, cor, j, bw = 180, bh = 92}: {x: number; y: number; w: number; h: number; cor: string; j: string; bw?: number; bh?: number}) => <g>
  <rect x={x} y={y} width={w} height={h} fill={cor} />
  {[...Array(Math.ceil(h / bh))].map((_, k) => <g key={k}><path d={`M${x} ${y + k * bh} H${x + w}`} stroke={j} strokeWidth={6} />{[...Array(Math.ceil(w / bw) + 1)].map((_, i) => { const xx = x + i * bw + (k % 2 ? bw / 2 : 0); return xx < x + w ? <path key={i} d={`M${xx} ${y + k * bh} v${bh}`} stroke={j} strokeWidth={5} /> : null; })}</g>)}
</g>;
const Chapisco = ({x, y, w, h, n, c}: {x: number; y: number; w: number; h: number; n: number; c: string}) => <g>{[...Array(n)].map((_, i) => <ellipse key={i} cx={x + r(i) * w} cy={y + r(i + 99) * h} rx={3 + r(i + 7) * 7} ry={3 + r(i + 3) * 5} fill={c} opacity={0.5} />)}</g>;
const Rachadura = ({x, y, e = 1}: {x: number; y: number; e?: number}) => <path transform={`translate(${x} ${y}) scale(${e})`} d="M0 0 l24 40 l-14 30 l30 46 l-8 34 M10 70 l-34 26" stroke="#8D8570" strokeWidth={5} fill="none" />;
const Assinatura = ({x, y, tam, cor, op, a = 0}: {x: number; y: number; tam: number; cor: string; op: number; a?: number}) => <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={op}>
  <text textAnchor="middle" fontFamily="Sora" fontSize={tam} fill={cor} filter="url(#gasto)">{CONFIG.assinatura}</text>
</g>;
const Cano = ({d, cor = "#D8302F", e = 26}: {d: string; cor?: string; e?: number}) => <g fill="none" strokeLinejoin="round"><path d={d} stroke={T} strokeWidth={e + 14} /><path d={d} stroke={cor} strokeWidth={e} /><path d={d} stroke="#fff" strokeWidth={4} opacity={0.35} transform="translate(0 -6)" /></g>;
const Extintor = ({x, y}: {x: number; y: number}) => <g transform={`translate(${x} ${y})`}><rect x={-34} y={-190} width={68} height={72} fill="#D8302F" {...L} /><path d="M0 -176 q22 26 0 44 q-22 -18 0 -44Z" fill="#fff" /><path d="M-14 -62 q-54 20 -40 110" fill="none" {...L} strokeWidth={9} /><path d="M-22 -72 H34 M0 -72 V-40" {...L} strokeWidth={13} /><rect x={-34} y={-46} width={68} height={160} rx={24} fill="#D8302F" {...L} /><rect x={-26} y={8} width={52} height={48} fill="#F4EFE4" {...L} strokeWidth={4} /></g>;
const Janela = ({x, y, w, h}: {x: number; y: number; w: number; h: number}) => <g><rect x={x} y={y} width={w} height={h} fill="#EDE3C6" {...L} strokeWidth={8} /><rect x={x + 18} y={y + 18} width={w - 36} height={h - 36} fill="#5B6660" {...L} strokeWidth={5} /><path d={`M${x + 40} ${y + h - 50} l${w * 0.35} ${-h * 0.4}`} stroke="#9DB0A8" strokeWidth={8} strokeLinecap="round" /></g>;
const RodaV = ({x, g}: {x: number; g: number}) => <g transform={`translate(${x} 0) rotate(${g})`}><circle r={54} fill="#22232A" {...L} /><circle r={30} fill="#C9D1D6" {...L} strokeWidth={5} /><path d="M-28 0 H28 M0 -28 V28" {...L} strokeWidth={6} /></g>;
const Viatura = ({cor, g, policia, pisca, vazio}: {vazio?: boolean; cor: string; g: number; policia?: boolean; pisca?: boolean}) => <g>
  {policia && <g><rect x={-60} y={-262} width={60} height={34} fill={pisca ? "#FF3B30" : "#6B1B18"} {...L} /><rect x={0} y={-262} width={60} height={34} fill={pisca ? "#1B2F6B" : "#3B82FF"} {...L} /></g>}
  <path d="M-270 -10 V-110 Q-262 -136 -216 -140 L-160 -222 Q-150 -232 -130 -232 H60 Q84 -232 104 -212 L166 -140 L256 -116 Q284 -106 284 -70 V-10Z" fill={cor} {...L} strokeWidth={9} />
  <path d="M-188 -140 L-140 -206 H-36 V-140Z M-14 -140 V-206 H58 L118 -140Z" fill="#7FB3C9" {...L} strokeWidth={7} />
  {!policia && !vazio && <g><circle cx={42} cy={-160} r={27} fill="#DDA67B" {...L} strokeWidth={5} /><path d="M12 -168 Q16 -200 44 -200 Q72 -198 72 -168Z" fill="#2B2E37" {...L} strokeWidth={5} /></g>}
  {policia && <rect x={-268} y={-96} width={550} height={34} fill="#2B4FA8" />}
  <path d="M-25 -136 V-16 M-262 -56 H280" stroke={T} strokeWidth={4} opacity={0.5} /><rect x={248} y={-104} width={32} height={26} rx={8} fill="#FFE27A" {...L} strokeWidth={5} /><rect x={-270} y={-110} width={22} height={34} fill="#D8302F" {...L} strokeWidth={5} />
  <RodaV x={-160} g={g} /><RodaV x={170} g={g} />
</g>;
const Bolha = ({x, y, q}: {x: number; y: number; q: number}) => <g><circle cx={x} cy={y} r={q} fill="#fff" opacity={0.92} stroke={T} strokeWidth={5} /><path d={`M${x - q * 0.5} ${y - q * 0.1} Q${x - q * 0.4} ${y - q * 0.5} ${x} ${y - q * 0.55}`} stroke="#9FD3F0" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
const Arma = ({x, y, a, e = 1}: {x: number; y: number; a: number; e?: number}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${e})`}><path d="M-90 -40 H110 V6 H-6 L-22 40 H-34 L-44 100 H-98 L-80 6 H-90Z" fill="#4A4E59" {...L} /><path d="M-80 -22 H100" stroke="#7C8290" strokeWidth={8} /><path d="M-30 10 Q0 40 10 8" fill="none" {...L} /></g>;
const passo = (t: number, a: number, b: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
const LATARIA = "M-270 14 L-281 -34 Q-285 -54 -275 -62 L-272 -110 Q-270 -122 -258 -127 L-206 -168 Q-150 -191 -62 -193 Q22 -193 66 -170 L150 -112 Q232 -100 263 -74 Q285 -58 285 -32 L283 2 Q281 16 262 17 H232 Q226 -56 172 -56 Q118 -56 112 20 H-122 Q-128 -56 -182 -56 Q-236 -56 -242 15Z";
const Roda = ({x, g}: {x: number; g: number}) => <g transform={`translate(${x} 4) rotate(${g})`}><circle r={50} fill="#1C1D22" {...L} strokeWidth={7} /><circle r={35} fill="#4A4F58" stroke={T} strokeWidth={4} />{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M-8 -4 L-11 -33 H11 L8 -4Z" fill="#E4EAEE" stroke={T} strokeWidth={3} strokeLinejoin="round" />)}<circle r={34} fill="none" stroke="#E4EAEE" strokeWidth={5} /><circle r={9} fill="#E4EAEE" stroke={T} strokeWidth={3} /></g>;
// hatch de cinco portas visto de lado, desenhado a partir de fotos do Astra 2004-2011; frente para a direita, rodas em y=4
const Astra = ({g, motorista, cor = "#C3CBD2"}: {g: number; motorista?: boolean; cor?: string}) => <g>
  <path d="M-150 -188 L-186 -236" stroke={T} strokeWidth={5} strokeLinecap="round" />
  <path d="M-250 -10 H250 V22 H-250Z M-248 16 A66 66 0 0 1 -116 16Z M106 16 A66 66 0 0 1 238 16Z" fill="#17181C" />
  <path d={LATARIA} fill={cor} />
  <clipPath id="lat"><path d={LATARIA} /></clipPath>
  <g clipPath="url(#lat)"><path d="M-300 -30 Q0 -12 300 -34 V40 H-300Z" fill="#000" opacity={0.13} /><path d="M-262 -98 Q0 -112 160 -100 Q226 -92 256 -72" fill="none" stroke="#fff" strokeWidth={6} opacity={0.75} /><path d="M-300 -2 H-236 M232 -14 H300 V8 H236Z" fill="#23252B" stroke={T} strokeWidth={4} /></g>
  <path d="M-262 -124 L-208 -165 L-192 -158 L-226 -116Z" fill="#23303A" stroke={T} strokeWidth={4} strokeLinejoin="round" />
  <path d="M60 -170 L144 -112 H122 L48 -164Z" fill="#7FA9BD" stroke={T} strokeWidth={4} strokeLinejoin="round" />
  <path d="M-212 -108 L-184 -148 Q-150 -174 -62 -178 Q18 -178 52 -160 L120 -108Z" fill="#1B1D22" stroke={T} strokeWidth={5} strokeLinejoin="round" />
  <clipPath id="vid"><path d="M-164 -114 V-157 Q-130 -168 -66 -170 V-114Z M-44 -114 V-170 Q14 -170 46 -153 L100 -114Z M-200 -114 L-174 -150 V-114Z" /></clipPath>
  <g clipPath="url(#vid)"><rect x={-220} y={-190} width={340} height={90} fill="#6E9DB3" /><path d="M-150 -100 L-110 -190 H-86 L-126 -100Z M-20 -100 L20 -190 H50 L10 -100Z" fill="#B9DCE8" opacity={0.7} />{motorista && <g><circle cx={20} cy={-130} r={25} fill="#DDA67B" stroke={T} strokeWidth={5} /><path d="M-8 -138 Q-4 -166 20 -166 Q46 -166 48 -138Z" fill="#2B2E37" stroke={T} strokeWidth={5} /><circle cx={34} cy={-128} r={4} fill={T} /></g>}</g>
  <path d="M-55 -108 V12 M110 -108 Q122 -60 104 -10 L100 12 M-206 -106 Q-180 -84 -150 -62 Q-118 -36 -116 12" fill="none" stroke={T} strokeWidth={4} opacity={0.75} />
  <path d="M-116 -32 H-60 V-20 H-114Z M-50 -32 H106 V-20 H-50Z" fill="#AEB7BF" stroke={T} strokeWidth={3} /><path d="M-122 12 H112" stroke={T} strokeWidth={8} />
  <rect x={-100} y={-90} width={32} height={11} rx={5} fill="#DDE3E8" stroke={T} strokeWidth={3} /><rect x={10} y={-90} width={32} height={11} rx={5} fill="#DDE3E8" stroke={T} strokeWidth={3} />
  <circle cx={-226} cy={-84} r={11} fill="none" stroke={T} strokeWidth={3} opacity={0.7} /><rect x={126} y={-76} width={17} height={8} rx={4} fill="#F2A23A" stroke={T} strokeWidth={2.5} />
  <path d="M-276 -116 L-250 -120 Q-240 -92 -246 -60 L-278 -60Z" fill="#D3202A" stroke={T} strokeWidth={5} strokeLinejoin="round" /><path d="M-275 -94 L-246 -96 L-245 -80 H-276Z" fill="#F7E9E6" />
  <path d="M206 -90 Q250 -84 274 -58 L272 -42 Q236 -40 202 -58Z" fill="#F3F8FA" stroke={T} strokeWidth={5} strokeLinejoin="round" /><circle cx={226} cy={-67} r={10} fill="#A9C3CF" stroke={T} strokeWidth={3} /><circle cx={249} cy={-60} r={8} fill="#A9C3CF" stroke={T} strokeWidth={3} />
  <text x={-6} y={5} fontSize={21} fontFamily="Sora" fill="#30343C" letterSpacing={2}>ASTRA</text>
  <path d="M-222 -130 Q-250 -144 -288 -144 L-290 -131 L-240 -118Z" fill={cor} stroke={T} strokeWidth={5} strokeLinejoin="round" />
  <path d={LATARIA} fill="none" {...L} strokeWidth={8} />
  <path d="M94 -112 Q92 -136 116 -136 Q136 -134 132 -112Z" fill={cor} stroke={T} strokeWidth={5} strokeLinejoin="round" />
  <Roda x={-182} g={g} /><Roda x={172} g={g} />
</g>;
const Espuma = ({t}: {t: number}) => <g>{[[-230, -110, 30], [-180, -160, 36], [-100, -186, 32], [-20, -196, 38], [60, -176, 30], [130, -116, 34], [210, -90, 28], [-90, -50, 32], [20, -44, 36], [-20, -96, 24], [-160, -70, 26], [90, -60, 24]].map(([x, y, q], i) => <Bolha key={i} x={x} y={y + Math.sin(t * 3 + i) * 5} q={q} />)}</g>;
const Fila = ({x, w, u}: {x: number; w: number; u: number}) => { const n = Math.floor(Math.min(1, Math.max(0, u)) * 13), h = Math.min(730, n * 56.2); return n ? <g><clipPath id={`f${x}`}><rect x={x} y={1270 - h} width={w} height={h} /></clipPath><g clipPath={`url(#f${x})`}><Blocos x={x - (x % 110)} y={1270 - 13 * 56.2} w={w + 220} h={731} cor="#D8643A" j="#F0D9B5" bw={110} bh={56.2} /></g><rect x={x} y={1270 - h} width={w} height={h} fill="none" {...L} strokeWidth={7} /></g> : null; };
const NUM = ({x, y, n}: {x: number; y: number; n: number}) => <g><circle cx={x} cy={y} r={42} fill="#FFE14D" {...L} strokeWidth={7} /><text x={x} y={y + 20} fontSize={56} textAnchor="middle" fontFamily="Sora" fill={T}>{n}</text></g>;
const Portao = ({x, n, u}: {x: number; n: number; u: number}) => { const e = u < 1 ? 1 + 0.18 * Math.sin(u * 3.14) : 1; return u > 0 ? <g transform={`translate(${x + 119} 1270) scale(${e * Math.min(1, u * 2.5)}) translate(${-x - 119} -1270)`}><rect x={x} y={700} width={238} height={570} fill="#8FA9B8" {...L} strokeWidth={11} />{[...Array(9)].map((_, i) => <path key={i} d={`M${x + 8} ${760 + i * 57} h222`} stroke="#5F7988" strokeWidth={7} />)}<rect x={x + 94} y={1200} width={50} height={18} rx={8} fill="#F2C230" {...L} strokeWidth={5} /><NUM x={x + 119} y={790} n={n} /></g> : null; };
type Camada = {t: number; dt: number};
const Rua = ({noite}: {noite?: boolean}) => <g><path d="M-200 1270 H1300 V2300 H-200Z" fill={noite ? "#5E5B70" : "#B9B2A2"} {...L} strokeWidth={8} /><Chapisco x={-180} y={1300} w={1440} h={760} n={80} c={noite ? "#3F3C50" : "#8F8878"} /><path d="M-200 1830 H1300" stroke={noite ? "#B8953A" : "#F2C230"} strokeWidth={30} /><path d="M-200 1812 H1300 M-200 1848 H1300" stroke={T} strokeWidth={5} /></g>;
const Fachada = ({noite, baixo}: {noite?: boolean; baixo?: boolean}) => { const c = noite ? ["#1E2748", "#8D8AA6", "#6D6A88"] : ["#A6D8F2", "#D5CCB2", "#AFA58A"]; return <g>
  <rect x={-300} y={-700} width={1700} height={2000} fill={c[0]} />{noite ? <g><circle cx={960} cy={-120} r={62} fill="#F6EFC8" />{[...Array(12)].map((_, i) => <circle key={i} cx={r(i) * 1300 - 120} cy={r(i + 40) * 330 - 270} r={4} fill="#fff" opacity={0.7} />)}</g> : <g><circle cx={150} cy={-150} r={74} fill="#FFE27A" /><Nuvem x={360} y={-130} e={0.75} /><Nuvem x={840} y={-215} e={0.6} /></g>}
  <g transform="translate(985 122)"><path d="M-74 0 V-34 H74 V0Z" fill={c[2]} {...L} /><path d="M-66 -34 L-80 -128 H80 L66 -34Z" fill={noite ? "#33508F" : "#3E7FD0"} {...L} strokeWidth={8} /><path d="M-88 -128 Q0 -166 88 -128Z" fill={noite ? "#2A4278" : "#2F62B5"} {...L} strokeWidth={8} /></g><path d="M-60 122 V-20 M-96 6 H-24 M-86 36 H-34" stroke={T} strokeWidth={8} strokeLinecap="round" />
  <rect x={-200} y={150} width={1500} height={1120} fill={c[1]} {...L} strokeWidth={8} /><Chapisco x={-180} y={190} w={1440} h={1040} n={90} c={noite ? "#6D6A88" : "#B8AE92"} /><rect x={-230} y={120} width={1560} height={48} fill={c[2]} {...L} strokeWidth={8} />
  <Assinatura x={540} y={baixo ? 482 : 276} tam={baixo ? 54 : 66} cor={noite ? "#D9D6F0" : "#2F62B5"} op={0.62} a={-2} />
</g>; };
const Nuvem = ({x, y, e = 1}: {x: number; y: number; e?: number}) => <path transform={`translate(${x} ${y}) scale(${e})`} d="M0 60 q50 -90 140 -44 q80 -80 160 10 q100 -10 90 60 H0 q-20 -20 0 -26Z" fill="#fff" />;
const Frontal = ({t}: {t: number}) => {
  const pl = quando("paredesLaterais"), pm = quando("paredeMeio"), gv = quando("gaveta"), pt = quando("portas"), vaga = quando("vagaVazia");
  const lado = (t - pl.de) / (pl.ate - pl.de), meio = (t - pm.de) / (pm.ate - pm.de), a = t < gv.fecha ? passo(t, gv.de + 1, gv.de + 1.8) : 0, risca = (k: number) => passo(t, pt.de + 0.1 + k * 1.1, pt.de + 1.1 + k * 1.1);
  return <g><Fachada baixo={BALOES.some((b) => t >= b.de - 0.12 && t < b.ate + 0.06)} /><Cano d="M-200 340 H1300 M1010 340 V1270" e={22} /><Extintor x={940} y={1000} /><Janela x={30} y={620} w={150} h={180} /><Janela x={1065} y={620} w={130} h={180} /><g transform="translate(-85 1270)"><path d="M0 -96 Q-70 -150 -60 -230 Q-6 -190 0 -110 Q-10 -220 26 -270 Q56 -200 8 -104 Q50 -170 86 -170 Q80 -110 6 -92Z" fill="#4E9A57" {...L} /><path d="M-52 -96 H56 L42 0 H-38Z" fill="#C5653C" {...L} strokeWidth={8} /></g>
    <rect x={230} y={540} width={620} height={730} fill="#1D1B20" {...L} strokeWidth={9} /><rect x={310} y={610} width={460} height={520} fill="#2B2930" stroke={T} strokeWidth={5} /><path d="M230 1270 L310 1130 H770 L850 1270Z" fill="#46434C" stroke={T} strokeWidth={5} /><path d="M230 540 L310 610 M850 540 L770 610" stroke={T} strokeWidth={5} /><path d="M540 544 V600" {...L} /><path d="M505 625 Q540 575 575 625Z" fill="#F2C230" {...L} /><ellipse cx={540} cy={1212} rx={110} ry={20} fill="#17151A" />
    {dentro(t, vaga) && <g transform="translate(540 1200) scale(0.92)" opacity={0.8 + 0.2 * Math.sin(t * 9)}><path d={LATARIA} fill="none" stroke="#FFE14D" strokeWidth={9} strokeDasharray="26 18" strokeDashoffset={-t * 40} /><circle cx={-182} cy={4} r={46} fill="none" stroke="#FFE14D" strokeWidth={9} strokeDasharray="22 14" /><circle cx={172} cy={4} r={46} fill="none" stroke="#FFE14D" strokeWidth={9} strokeDasharray="22 14" /></g>}
    {meio >= 1 ? <Fila x={230} w={620} u={1} /> : <g><Fila x={230} w={150} u={lado} /><Fila x={700} w={150} u={lado} /><Fila x={380} w={320} u={meio} /></g>}
    {dentro(t, {de: gv.de, ate: gv.de + 1}) && <rect x={420} y={850} width={240} height={150} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray={780} strokeDashoffset={780 * (1 - passo(t, gv.de + 0.1, gv.de + 0.9))} />}
    {dentro(t, {de: gv.de + 1, ate: gv.ate}) && <g><rect x={420} y={850} width={240} height={150} fill="#1D1B20" {...L} strokeWidth={8} /><path d={`M428 990 L${420 - a * 34} ${990 + a * 60} H${660 + a * 34} L652 990Z`} fill="#8A5A2E" {...L} /><rect x={420 - a * 34} y={850 + a * 88} width={240 + a * 68} height={150 + a * 36} fill="#C98A4B" {...L} strokeWidth={9} /><rect x={500} y={920 + a * 92} width={80} height={22} rx={10} fill="#E8D9A8" {...L} strokeWidth={6} /></g>}
    {dentro(t, {de: pt.de, ate: pt.ate + 0.22}) && [262, 580].map((x, k) => <path key={x} d={`M${x} 1266 V700 H${x + 238} V1266`} fill="none" stroke="#fff" strokeWidth={11} strokeDasharray={1380} strokeDashoffset={1380 * (1 - risca(k))} strokeLinecap="round" />)}
    <Portao x={262} n={1} u={(t - pt.ate) / 0.3} /><Portao x={580} n={2} u={(t - pt.ate - 0.3) / 0.3} /><Rua />
  </g>;
};
// a mesma garagem em corte, à noite: dá para ver dentro, com uma porta em cada lado
const EmCorte = ({t, quarto}: {t: number; quarto?: boolean}) => { const luz = Math.sin(t * 24) > 0; return <g><Fachada noite />
  <rect x={230} y={540} width={620} height={730} fill="#3B3F6B" {...L} strokeWidth={9} /><Blocos x={236} y={546} w={608} h={718} cor="#3F4474" j="#343861" bw={110} bh={60} />
  {quarto && <g><rect x={300} y={580} width={270} height={118} rx={16} fill="#17151A" {...L} strokeWidth={8} /><text x={435} y={672} fontSize={88} textAnchor="middle" fontFamily="Sora" fill="#FF4B3E">05:00</text><path d="M520 850 Q520 780 590 780 H770 Q832 780 832 850 V1262 H520Z" fill="#7A4C24" {...L} strokeWidth={9} /><rect x={550} y={880} width={254} height={150} rx={44} fill="#F4EFE4" {...L} /></g>}
  {(!quarto || t > quando("arromba").de - 0.78) && <rect x={-300} y={-700} width={1700} height={1970} fill={luz ? "#FF3B30" : "#3B82FF"} opacity={0.2} />}<Rua noite />
</g>; };
const Pilares = ({porta}: {porta?: boolean}) => <g>{[230, 850].map((x, k) => <g key={x}><rect x={x - 22} y={536} width={44} height={porta && k ? 734 : 190} fill="#6D6A88" {...L} strokeWidth={8} /><NUM x={x} y={640} n={k + 1} /></g>)}{porta && <rect x={214} y={726} width={32} height={544} fill="#8A5A2E" {...L} strokeWidth={8} />}</g>;
export const FUNDO: Record<string, (c: Camada) => React.ReactNode> = {
  garagem: ({t}) => { const x = 1580 - (t - quando("viatura").de) * 830; return <g><Frontal t={t} />{x > -500 && x < 1570 && <g transform={`translate(${x} 1310) scale(-1 1)`}><Viatura cor="#F4F4F4" g={x * -1.1} policia pisca={Math.sin(t * 26) > 0} /></g>}</g>; },
  batida: ({t}) => <EmCorte t={t} quarto />,
  fugaRe: ({t, dt}) => <Fuga t={t} dt={dt} lado={-1} />,
  fugaFrente: ({t, dt}) => <Fuga t={t} dt={dt} lado={1} />,
};
const Fuga = ({t, dt, lado}: {t: number; dt: number; lado: 1 | -1}) => {
  const u = Math.max(0, dt - 0.2), dx = lado * u * u * 1000, chega = Math.min(1, dt / 0.25);
  return <g><EmCorte t={t} />
    <g transform={`translate(${540 - lado * (960 - chega * 270)} 1226) scale(${lado} 1)`}><Viatura cor="#F4F4F4" g={0} policia pisca={Math.sin(t * 24) > 0} /></g>
    <g transform={`translate(${540 + dx} ${1222 + Math.sin(dt * 60) * 3})`}><Astra g={dx * 1.15} motorista /></g><Pilares />
    {u > 0 && [0, 1, 2, 3].map((k) => { const v = (dt * 2.4 + k / 4) % 1; return <circle key={k} cx={540 + dx - lado * (290 + v * 120)} cy={1250 - v * 50} r={18 + v * 44} fill="#EDE6D2" stroke={T} strokeWidth={5} opacity={1 - v} />; })}</g>;
};
const LONA = "M-300 22 L-292 -96 Q-286 -140 -250 -146 L-204 -182 Q-150 -206 -60 -206 Q26 -206 74 -182 L158 -124 Q250 -112 290 -78 Q304 -40 306 18 L262 0 L222 26 L150 0 L84 22 L20 0 L-50 24 L-120 0 L-190 26 L-250 4Z";
const Balao = ({t}: {t: number}) => {
  const b = BALOES.find((k) => t >= k.de && t < k.ate); if (!b) return null;
  const dt = t - b.de, u = Math.min(1, dt / 0.22), e = u < 1 ? u * (1 + 0.5 * (1 - u)) : 1, cor = {brilho: "#FFD04A", estrada: "#FFB46B", espuma: "#7FD6DB", alma: "#4B4A6E", lona: "#4A4757"}[b.tipo];
  const nos: [number, number, number][] = [[250, 90, 80], [400, 62, 84], [560, 56, 88], [720, 66, 82], [850, 104, 78], [900, 210, 80], [856, 318, 78], [710, 350, 78], [550, 358, 80], [390, 352, 78], [240, 322, 80], [180, 210, 82]];
  return <g transform={`translate(${b.x} ${b.y}) scale(${e * 0.88}) translate(${-b.x + (b.x - 540) * 0.13} ${-b.y})`}>
    <circle cx={b.x} cy={b.y - 12} r={13} fill="#fff" {...L} /><circle cx={b.x + (540 - b.x) * 0.14} cy={b.y - 48} r={20} fill="#fff" {...L} />
    {nos.map(([x, y, q]) => <circle key={x} cx={x} cy={y} r={q} fill="#fff" stroke={T} strokeWidth={14} />)}<rect x={190} y={70} width={700} height={280} fill="#fff" />{nos.map(([x, y, q]) => <circle key={x} cx={x} cy={y} r={q - 5} fill="#fff" />)}
    <clipPath id="balao"><rect x={172} y={52} width={736} height={312} rx={90} /></clipPath><g clipPath="url(#balao)"><rect x={160} y={40} width={760} height={340} fill={cor} />
      {b.tipo === "brilho" && <g><g transform={`translate(540 220) rotate(${t * 20})`}>{[...Array(12)].map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 0 L-60 -600 H60Z" fill="#FFE78F" />)}</g><rect x={160} y={320} width={760} height={80} fill="#C93A34" stroke={T} strokeWidth={6} /></g>}
      {b.tipo === "estrada" && <g><circle cx={760} cy={150} r={60} fill="#FFE27A" /><path d="M160 260 Q340 170 520 240 Q720 160 920 250 V400 H160Z" fill="#A5673F" /><rect x={160} y={296} width={760} height={120} fill="#5D5A63" stroke={T} strokeWidth={6} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={((i * 170 - dt * 1300) % 1020 + 1020) % 1020 + 60} y={346} width={90} height={12} fill="#F2C230" />)}{[110, 170, 220].map((y, i) => <path key={y} d={`M${((i * 330 - dt * 1900) % 1000 + 1000) % 1000 + 60} ${y} h130`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />)}</g>}
      {(b.tipo === "espuma" || b.tipo === "alma" || b.tipo === "lona") && <rect x={160} y={300} width={760} height={120} fill="#000" opacity={0.25} />}
      {b.tipo === "lona" ? <g transform="translate(540 298)"><Roda x={-182} g={0} /><Roda x={172} g={0} /><path d={LONA} fill="#7D8F6A" {...L} strokeWidth={8} /><path d="M-216 -170 Q-190 -80 -216 -4 M-60 -204 Q-40 -110 -56 4 M120 -150 Q110 -80 130 0" stroke="#5E6E4E" strokeWidth={8} fill="none" /></g>
        : <g transform={`translate(540 ${302 + (b.tipo === "estrada" ? Math.sin(t * 40) * 4 : 0)}) scale(${b.tipo === "alma" ? 0.9 : 1})`}><Astra g={b.tipo === "estrada" ? t * 900 : 0} motorista={b.tipo === "estrada"} />{b.tipo === "espuma" && <Espuma t={t} />}</g>}
      {b.tipo === "estrada" && [0, 1, 2].map((k) => { const v = (dt * 2.6 + k / 3) % 1; return <circle key={k} cx={250 - v * 90} cy={318 - v * 40} r={12 + v * 28} fill="#EDE6D2" stroke={T} strokeWidth={4} opacity={1 - v} />; })}
      {b.tipo === "brilho" && [[330, 150], [560, 100], [770, 210]].map(([x, y], i) => <path key={x} transform={`translate(${x} ${y}) scale(${Math.abs(Math.sin(t * 5 + i * 1.7))})`} d="M0 -40 L8 -8 L40 0 L8 8 L0 40 L-8 8 L-40 0 L-8 -8Z" fill="#fff" stroke={T} strokeWidth={5} />)}
      {b.tipo === "alma" && <g transform={`translate(${470 + Math.sin(t * 5) * 14} ${150 - dt * 26})`} opacity={0.94}><path d="M-52 78 V-20 Q-52 -74 0 -74 Q52 -74 52 -20 V78 L30 56 L10 78 L-10 56 L-30 78Z" fill="#fff" {...L} /><circle cx={-17} cy={-18} r={9} fill={T} /><circle cx={19} cy={-18} r={9} fill={T} /><ellipse cx={2} cy={14} rx={10} ry={14} fill={T} /></g>}
    </g></g>;
};
export const MEIO: Record<string, (c: Camada) => React.ReactNode> = {
  batida: ({t}) => { const u = (t - quando("arromba").de) / 0.7; return <g><path d="M506 1080 Q676 1034 846 1080 V1300 H506Z" fill="#3E7F9E" {...L} strokeWidth={9} /><path d="M506 1124 Q676 1078 846 1124" fill="none" stroke="#BFE6F5" strokeWidth={22} /><path d="M530 1300 V1336 M822 1300 V1336" stroke={T} strokeWidth={28} />
    {t < quando("arromba").de - 0.08 && [0, 1, 2].map((k) => { const v = (t * 0.6 + k / 3) % 1; return <text key={k} x={750 + v * 50} y={730 - v * 150} fontSize={40 + v * 40} fontFamily="Sora" fill="#fff" stroke={T} strokeWidth={10} paintOrder="stroke" opacity={1 - v}>Z</text>; })}<Pilares porta={u <= 0} />{u > 0 && <rect x={828} y={726} width={44} height={544} fill="#6D6A88" {...L} strokeWidth={8} />}
    {u > 0 && u < 1 && <g transform={`translate(${240 + u * 520} ${990 - Math.sin(u * 3.14) * 380 + u * 200}) rotate(${u * 420})`} opacity={u > 0.85 ? (1 - u) / 0.15 : 1}><rect x={-90} y={-250} width={180} height={500} fill="#8A5A2E" {...L} strokeWidth={9} /><circle cx={62} cy={10} r={13} fill="#F2C230" {...L} strokeWidth={6} /></g>}</g>; },
};
export const FRENTE: Record<string, (c: Camada) => React.ReactNode> = {
  garagem: ({t}) => <Balao t={t} />,
  trena: () => <g><path d="M330 936 H752" stroke={T} strokeWidth={42} /><path d="M330 936 H752" stroke="#FFD84A" strokeWidth={28} />{[...Array(21)].map((_, i) => <path key={i} d={`M${344 + i * 19.5} 922 v${i % 5 ? 12 : 22}`} stroke={T} strokeWidth={4} />)}<rect x={284} y={890} width={92} height={92} rx={20} fill="#D8302F" {...L} strokeWidth={8} /><circle cx={330} cy={936} r={22} fill="#F4EFE4" {...L} strokeWidth={6} /></g>,
  gavetaClose: () => <g><path d="M190 1010 H890 L980 1260 H100Z" fill="#6E4522" {...L} strokeWidth={11} /><path d="M222 1034 H858 L922 1230 H158Z" fill="#3A2512" /><Arma x={340} y={1120} a={-8} e={0.9} /><Arma x={760} y={1130} a={172} e={0.85} /><g transform="translate(550 1130)"><path d="M-62 70 Q-76 -80 0 -84 Q76 -80 62 70Z" fill="#22232A" {...L} /><path d="M-38 -22 H-8 V6 H-38Z M8 -22 H38 V6 H8Z" fill="#F4EFE4" {...L} strokeWidth={5} /></g><rect x={90} y={1250} width={900} height={170} fill="#C98A4B" {...L} strokeWidth={11} /><rect x={450} y={1310} width={180} height={38} rx={18} fill="#E8D9A8" {...L} /></g>,
};
