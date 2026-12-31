import React from "react";
import {T} from "./Bocas";
import {ADESIVOS, CONFIG} from "./roteiro";
const L = {stroke: T, strokeWidth: 9, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
const Adesivos = ({t}: {t: number}) => <g><filter id="ades" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="11" result="a" /><feFlood floodColor="#fff" /><feComposite in2="a" operator="in" result="b" /><feMorphology in="SourceAlpha" operator="dilate" radius="15" result="c" /><feFlood floodColor="#1B1020" /><feComposite in2="c" operator="in" result="d" /><feMerge><feMergeNode in="d" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
  {ADESIVOS.filter((a) => t >= a.de && t < a.ate).map((a) => { const d = t - a.de, e = Math.min(1, d / 0.16, (a.ate - t) / 0.12), k = e * (1 + 0.12 * Math.sin(Math.min(1, d / 0.3) * Math.PI)); return <g key={a.de} transform={`translate(${a.x} ${a.y}) rotate(${Math.sin(t * 2.6) * 3}) scale(${k})`} filter="url(#ades)">
    {a.tipo === "carta" ? <g><rect x={-105} y={-125} width={210} height={250} rx={8} fill="#FFFDF4" {...L} /><text y={-78} textAnchor="middle" fontFamily="Sora" fontSize={27} fill={T}>BILHETE</text><path d="M-76 -52 H76 M-76 -26 H76 M-76 0 H34" stroke="#A9A6B2" strokeWidth={7} /><g transform="rotate(-13 0 62)"><rect x={-116} y={32} width={232} height={60} rx={9} fill="#FFFDF4" stroke="#D8322C" strokeWidth={8} /><text y={74} textAnchor="middle" fontFamily="Sora" fontSize={31} fill="#D8322C">SUSPENSO</text></g></g>
      : <g><rect x={-160} y={-95} width={320} height={190} rx={12} fill="#2E6B4F" stroke="#B9783C" strokeWidth={18} /><rect x={-169} y={-104} width={338} height={208} rx={16} fill="none" stroke={T} strokeWidth={6} />{a.tipo === "conta" ? <text y={24} textAnchor="middle" fontFamily="Sora" fontSize={62} fill="#fff">{a.texto}</text> : <g><text x={-36} y={40} textAnchor="middle" fontFamily="Sora" fontSize={112} fill="#fff">15</text><path d="M58 4 l24 30 l44 -66" fill="none" stroke="#7CF29A" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /></g>}</g>}</g>; })}
</g>;
const Banco = ({x, s}: {x: number; s: number}) => <g transform={`translate(${x} 900) scale(${s})`}><path d="M-46 -120 V60 M46 -120 V60" stroke="#8A8798" strokeWidth={16} /><rect x={-128} y={-300} width={256} height={196} rx={62} fill="#5B5470" {...L} /><path d="M-236 560 L-206 60 Q-196 -16 -110 -16 H110 Q196 -16 206 60 L236 560Z" fill="#5B5470" {...L} /><path d="M-140 540 L-124 70 M140 540 L124 70" stroke="#463F59" strokeWidth={9} /></g>;
export const Fundo = ({t}: {t: number; dt: number}) => <g>
  <rect x={-900} y={-900} width={2900} height={3400} fill="#8FD0EE" />
  {[[120, -150, 1], [830, -60, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + t * 6} ${y}) scale(${s})`} d="M-120 40 Q-170 -10 -100 -30 Q-80 -90 -10 -70 Q50 -110 90 -50 Q160 -40 130 40Z" fill="#fff" opacity={0.95} />)}
  {/* escola ao fundo: o carro está parado na porta */}
  <g style={{filter: "blur(2px)"}}><rect x={-900} y={20} width={2900} height={820} fill="#F3D9A4" {...L} /><path d="M-900 20 H2000 V-34 H-900Z" fill="#C9583F" {...L} />
    {[-330, -150, 1080, 1260].map((x) => <g key={x}><rect x={x} y={130} width={130} height={170} fill="#BFE6F2" {...L} /><path d={`M${x + 65} 130 V300 M${x} 215 H${x + 130}`} stroke={T} strokeWidth={7} /></g>)}{[-330, -150, 1080, 1260].map((x) => <rect key={x} x={x} y={440} width={130} height={170} fill="#BFE6F2" {...L} />)}
    <rect x={-900} y={820} width={2900} height={1700} fill="#77757F" {...L} /></g>
  {t >= 3.88 && <g><rect x={330} y={84} width={420} height={112} rx={16} fill="#2C5FC4" {...L} /><text x={540} y={165} textAnchor="middle" fontFamily="Sora" fontSize={74} fill="#fff">ESCOLA</text></g>}
  {/* cabine */}
  <path d="M40 340 Q540 280 1040 340 L1240 1420 H-160Z" fill="#372F45" {...L} strokeWidth={14} />
  <path d="M340 560 Q540 540 740 560 L770 800 H310Z" fill="#A7DDF0" {...L} /><path d="M326 720 Q540 690 756 720 L770 800 H310Z" fill="#7FB069" /><path d="M500 712 L440 800 H650 L590 712Z" fill="#77757F" />
  <path d="M86 540 L-60 900 L-86 1010 L130 1010 L176 560Z M994 540 L1140 900 L1166 1010 L950 1010 L904 560Z" fill="#A7DDF0" {...L} />
  <Banco x={290} s={1} /><Banco x={800} s={0.94} />
</g>;
const Volante = () => <g transform="translate(290 1390)"><ellipse rx={196} ry={150} fill="none" stroke={T} strokeWidth={54} /><ellipse rx={196} ry={150} fill="none" stroke="#2F2C38" strokeWidth={36} /><path d="M-150 -82 A196 150 0 0 1 150 -82" fill="none" stroke="#5E5A6C" strokeWidth={7} /></g>;
export const Frente = ({t}: {t: number}) => <g>
  <Volante />
  {/* painel, capô e faróis */}
  <path d="M-150 1350 Q540 1296 1230 1350 L1250 1440 H-170Z" fill="#26222F" {...L} />
  <path d="M-190 1420 Q540 1340 1270 1420 Q1360 1560 1350 1800 H-270 Q-280 1560 -190 1420Z" fill="#3F6FD0" {...L} strokeWidth={12} /><path d="M80 1450 Q40 1600 60 1790 M1000 1450 Q1040 1600 1020 1790" stroke="#2C53A6" strokeWidth={10} fill="none" />
  <path d="M-270 1790 H1350 V2400 H-270Z" fill="#345FB8" {...L} strokeWidth={12} /><rect x={270} y={1840} width={540} height={110} rx={40} fill="#23212C" {...L} />{[-60, 1140].map((x) => <circle key={x} cx={x} cy={1890} r={96} fill="#FFF3C4" {...L} strokeWidth={12} />)}
  {/* moldura do para-brisa: teto, colunas e faixa da assinatura */}
  <path d="M-10 330 Q540 190 1090 330 L1310 1430 L1236 1440 L1012 470 Q540 420 68 470 L-156 1440 L-230 1430Z" fill="#3F6FD0" {...L} strokeWidth={12} />
  <path d="M92 366 Q540 292 988 366 L1012 470 Q540 420 68 470Z" fill="#1F2B52" stroke={T} strokeWidth={7} />
  <path id="faixa" d="M100 446 Q540 386 980 446" fill="none" /><text fontFamily="Sora" fontSize={62} fill="#FFE14D"><textPath href="#faixa" startOffset="50%" textAnchor="middle">{CONFIG.assinatura}</textPath></text>
  <path d="M120 1376 L470 1338 M600 1336 L960 1374" stroke={T} strokeWidth={16} strokeLinecap="round" />
  <Adesivos t={t} />
</g>;
