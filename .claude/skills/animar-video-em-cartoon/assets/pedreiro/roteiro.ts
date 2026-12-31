import type {Chave} from "./motor";
import type {Quem} from "./Boneco";
import {arregala, bobo, cam, cintL, cismao, colherBaixa, contente, debochao, dir, em, encara, encarao, longe, malandro, maos, metido, queixo, type Cam} from "./poses";
import {apontaColher, assusta, cochicha, cospe, cuspida, escarra, joinha, jogaColher, jogada, levantaColher, ouveSegredo, reageCuspe, seguraRiso} from "./gestos";
export type Lugar = "terreno";
import type {Clima} from "./luz";
export type Tomada = {t: number; lugar: Lugar; p?: Chave[]; s?: Chave[]; ordem?: [Quem, Quem]; cam?: Cam; ate?: Cam; frente?: string; aperto?: number; luz?: Clima};
export type Efeito = {tipo: "tremor" | "poeira" | "acena"; de: number; ate: number; forca?: number; x?: number; y?: number; mao?: "l" | "r"; quem?: Quem};
// EXEMPLO de 14 s (+ fecho) que mostra os gestos funcionando: trocar tudo pelos segundos do vídeo novo
export const CONFIG = {duracao: 15.9, fim: 15.9, modal: 12.7, modalCobre: true, assinatura: "@anima.nos", recuo: 0.785};
export const TITULO = {ate: 2, texto: "Título do vídeo original."};
export const COR: Record<Quem, string> = {p: "#fff", s: "#FFE14D"};
export const BATIDAS: number[] = [0.9, 1.08];
export const CUSPIDAS = [cuspida(4, 280)];
export const JOGADA: ReturnType<typeof jogada> | null = jogada(9, 280, {toques: [9.42, 9.67, 9.76, 9.94], chute: 10.1});
export const BALOES: {de: number; ate: number; tipo: string; x: number; y: number; k?: number}[] = [];
export const LEG: [number, number, Quem, string, "grito"?][] = [];
export const EFEITOS: Efeito[] = [];
// tamanho da boca só enquanto fala: {s: 1.2} para criança ou rosto pequeno na tela
export const BOCA: Partial<Record<Quem, number>> = {};
// gargalhadas: [quem, início, fim] com som nosso, ou [quem, início, fim, "original"] se a risada já está no áudio; depois rodar risadas.py
export const RISADAS: [Quem, number, number, "original"?][] = [];
export const TOMADAS: Tomada[] = [
  // GANCHO: três caras fortes e um gesto grande até 1,5 s, com os dois em tela
  {t: 0, lugar: "terreno", ...longe(1.24, 0.03), p: [{t: 0, ...em(310), ...encarao, ...cam, ...queixo, ...colherBaixa, rot: -4}, {t: 0.3, d: 0.14, ...cismao, ...dir, rot: 9, tronco: 6}, {t: 1.3, d: 0.1, ...arregala, ...cam, ...maos, est: 0.16, rot: -7, tronco: 0}, {t: 1.45, d: 0.12, est: 0.08}], s: [{t: 0, ...em(800), ...metido}]},
  {t: 2, lugar: "terreno", ...longe(1.25), p: [{t: 0, ...em(310), ...encara, ...cintL, ...colherBaixa}, ...escarra(2.1, 2.9)], s: [{t: 0, ...em(830), ...bobo}]},
  {t: 3.3, lugar: "terreno", ...longe(1.2), p: [{t: 0, ...em(280), ...cintL, ...colherBaixa}, ...cospe(4)], s: [{t: 0, ...em(830), ...bobo}, ...reageCuspe(4)]},
  {t: 5, lugar: "terreno", ...longe(1.25), p: [{t: 0, ...em(310), ...encara, ...cintL, ...colherBaixa}, ...seguraRiso(5.2, 6.4)], s: [{t: 0, ...em(830), ...contente}]},
  {t: 6.8, lugar: "terreno", ordem: ["s", "p"], ...longe(1.25), p: [{t: 0, ...em(330), ...debochao, ...dir, ...cintL, ...colherBaixa}, ...apontaColher(7)], s: [{t: 0, ...em(790), ...contente}, ...assusta(7.05)]},
  {t: 8.4, lugar: "terreno", ...longe(1.12), p: [{t: 0, ...em(280), ...encara, ...cintL, ...colherBaixa}, ...jogaColher(9), ...levantaColher(10.1)], s: [{t: 0, ...em(830), ...contente}, ...assusta(9.1)]},
  {t: 10.6, lugar: "terreno", ordem: ["s", "p"], ...longe(1.28), p: [{t: 0, ...em(370), ...malandro, ...cintL, ...colherBaixa}, ...cochicha(10.9)], s: [{t: 0, ...em(760), ...bobo}, ...ouveSegredo(10.9)]},
  {t: 12.5, lugar: "terreno", ordem: ["s", "p"], ...longe(1.2), p: [{t: 0, ...em(320), ...encara, ...cam, ...cintL, ...colherBaixa}, ...joinha(12.92)], s: [{t: 0, ...em(830), ...bobo}]},
];
