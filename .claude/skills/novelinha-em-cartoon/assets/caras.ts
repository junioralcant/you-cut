// Caras sérias e montadores de personagem da novelinha. Nenhuma sorri.
import type {Chave, Pose} from "./motor";
import {cara, em, pena} from "./poses";
// caras sérias: nenhuma sorri
export const dura = cara({sob: [8, 11, 6, -11], lid: 0.26, low: 0.08, boca: "reta", hum: -0.7, ruga: 0.4}), desdem = cara({sob: [14, 12, -22, -8], lid: 0.38, low: 0.12, boca: "torta", hum: -0.5, ruga: 0.5});
export const vergonha = cara({sob: [-16, -22, -16, 22], lid: 0.3, boca: "pequena", hum: -0.6, ruga: 0.5}), engole = cara({sob: [-14, -26, -14, 26], lid: 0.34, boca: "triste", hum: -0.8, ruga: 0.7});
export const triste = cara({sob: [-10, -28, -10, 28], lid: 0.36, boca: "triste", hum: -1, ruga: 0.8}), dor = {...pena, lid: 0.2}, firme = cara({sob: [12, 14, 8, -14], lid: 0.2, boca: "reta", hum: -0.6, ruga: 0.6}), seria = cara({sob: [-8, -4, -8, 4], lid: 0.16, boca: "pequena", hum: -0.3});
export const surpresa = cara({sob: [-34, -12, -34, 12], lid: 0, pup: 0.7, olho: 1.12, boca: "pequena", hum: -0.4, ruga: 0.6}), choque = cara({sob: [-44, -18, -44, 18], lid: 0, pup: 0.5, olho: 1.26, bs: 1.15, boca: "queixo", ruga: 1, est: 0.05});
export const quieto: Partial<Pose> = {l: [-172, 448], r: [172, 448], ml: "punho", mr: "punho", al: 180, ar: 180}, junta: Partial<Pose> = {l: [-34, 236], r: [40, 242], ml: "punho", mr: "punho", al: 30, ar: -30};
export const saco: Partial<Pose> = {r: [120, 236], mr: "punho", ar: 4, colher: "r", obj: "saco"}, esqd = {dir: -0.9, ox: -0.74, oy: 0.05}, dirt = {dir: 0.9, ox: 0.74, oy: 0.05}, frente = dirt, baixo = {oy: 0.8, rot: 9};
export const beca = {cap: -72}, SP = 0.66, SB = 0.62, SV = 0.55;
export const P = (x: number, m: Partial<Pose>): Chave => ({t: 0, ...em(x, SP), ...quieto, traje: "camisa", ...m}), B = (x: number, m: Partial<Pose>): Chave => ({t: 0, ...em(x, SB), ...quieto, ...beca, ...m}), V = (x: number, m: Partial<Pose>): Chave => ({t: 0, ...em(x, SV), ...junta, ...m}), A = (x: number, m: Partial<Pose>): Chave => ({t: 0, ...em(x, 0.6), ...quieto, ...beca, ...m}), Dd = (x: number, m: Partial<Pose>): Chave => ({t: 0, ...em(x, 0.66), ...junta, ...m});
