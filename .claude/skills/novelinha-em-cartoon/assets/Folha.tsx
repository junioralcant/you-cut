// Folha do elenco para o usuário escolher: quadro n = corpo inteiro, n + QUEM.length = close. Ver scripts/quadros.mjs (COMP=Folha)
import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {Boneco} from "./Boneco";
import {Sala} from "./Cenarios";
import {dor, seria} from "./caras";
import {QUEM, VIS} from "./Elenco";
import {LUZ, Luz} from "./luz";
import {b0, em} from "./poses";
import type {Pose} from "./motor";
export const Folha = () => { const f = useCurrentFrame(), n = QUEM.length, q = QUEM[f % n], close = f >= n, s = q === "p" ? 0.66 : 0.6;
  const p = {...b0, ...em(540, s), ...(close ? dor : seria), colher: "", ...(q !== "p" && VIS[q].r === "beca" ? {cap: -72} : {}), dir: 0.3, ox: 0.2, traje: "camisa"} as Pose, z = close ? 2.1 : 0.98, y = close ? p.y - 130 * s : 930;
  return <AbsoluteFill><svg width={1080} height={1080} viewBox="0 0 1080 1080"><g transform={`translate(540 540) scale(${z}) translate(-540 ${-y})`}><g style={close ? {filter: "blur(3px)"} : undefined}><Sala carro={false} /></g>
    <Luz id="folha" c={LUZ.dia(1)} u={s}><Boneco q={q} p={p} boca={p.boca} t={1} en={0} forma={null} /></Luz></g></svg>
    <div style={{position: "absolute", top: 24, left: 30, fontFamily: "Sora", fontSize: 92, color: "#fff", WebkitTextStroke: "16px #111", paintOrder: "stroke fill"}}>{(f % n) + 1}</div></AbsoluteFill>; };
