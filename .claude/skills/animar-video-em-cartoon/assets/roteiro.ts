import {SOB, type Chave, type Pose} from "./motor";
import type {Quem} from "./Boneco";
export type Lugar = "frente" | "dentro" | "canto" | "patio" | "contraDentro" | "contraFora";
export type Tomada = {t: number; lugar: Lugar; quem: Quem; zoom?: [number, number]; foco?: [number, number]; pan?: number; anda?: boolean; noVao?: boolean};
export type Efeito = {tipo: "tremor" | "poeira" | "acena"; de: number; ate: number; forca?: number; x?: number; y?: number; mao?: "l" | "r"};
// duracao e fim em segundos; a tela final com o arroba entra em "fim"
export const CONFIG = {duracao: 10, fim: 8, assinatura: "@anima.nos"};
const base: Pose = {x: 500, y: 900, s: 1.42, rot: 0, tronco: 0, dir: 0, ox: 0, oy: 0, lid: 0.08, pup: 1, sob: SOB.neutro, l: [-190, 400], r: [190, 400], ml: "punho", mr: "punho", al: 180, ar: 180, boca: "reta", colher: "", costas: false, pernas: "pe", treme: 0, suor: false, lf: true};
export const ELENCO: Record<Quem, {base: Pose; cor: string; chaves: Chave[]}> = {
  p: {base, cor: "#fff", chaves: [
    {t: 0, corte: true, dir: 0.3, sob: SOB.desconf, boca: "pequena"},
    {t: 1, l: [-280, 250], ml: "aberta", al: -30, r: [280, 250], mr: "aberta", ar: 30, sob: SOB.suplica},
  ]},
  s: {base: {...base, x: 540, y: 960, s: 1.4, lid: 0.4, sob: [6, 4, 6, -4], l: [96, 262], r: [-96, 226], al: 70, ar: -70}, cor: "#FFE14D", chaves: [
    {t: 4, corte: true}, {t: 4.3, s: 1.55, sob: SOB.bravo},
  ]},
};
export const TOMADAS: Tomada[] = [{t: 0, lugar: "dentro", quem: "p"}, {t: 4, lugar: "contraDentro", quem: "s"}];
export const EFEITOS: Efeito[] = [];
// [início, fim, quem fala, texto, "grito" opcional]
export const LEG: [number, number, Quem, string, "grito"?][] = [
  [0.5, 3.5, "p", "Primeira fala."],
  [4.2, 7, "s", "Segunda fala."],
];
