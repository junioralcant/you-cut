import type {Chave} from "./motor";
import type {Quem} from "./Boneco";
import {amarelo, joinha, mordeMao, type cuspida, type jogada} from "./gestos";
import {arregala, bravo, cam, cara, cisma, cismao, coitado, debochao, desespero, dir, encara, encarao, esq, furia, incredulo, malandro, metido, pasmo, pensa, pisca, sabio, seguraForte, type Cam} from "./poses";
export type Lugar = "terreno" | "carro";
import type {Clima} from "./luz";
export type Tomada = {t: number; lugar: Lugar; p?: Chave[]; s?: Chave[]; ordem?: [Quem, Quem]; cam?: Cam; ate?: Cam; frente?: string; aperto?: number; luz?: Clima};
export type Efeito = {tipo: "tremor" | "poeira" | "acena"; de: number; ate: number; forca?: number; x?: number; y?: number; mao?: "l" | "r"; quem?: Quem};
// EXEMPLO de 14 s (+ fecho) que mostra os gestos funcionando: trocar tudo pelos segundos do vídeo novo
export const CONFIG = {duracao: 50.4, fim: 50.4, modal: 47.2, modalCobre: true, assinatura: "@anima.nos", recuo: 0.785};
export const TITULO = {ate: 3.9, texto: "Essa foi demais!"};
export const COR: Record<Quem, string> = {p: "#fff", s: "#FFE14D"};
export const BATIDAS: number[] = [];
export const CUSPIDAS: ReturnType<typeof cuspida>[] = [];
export const JOGADA: ReturnType<typeof jogada> | null = null;
export const BALOES: {de: number; ate: number; tipo: string; x: number; y: number; k?: number}[] = [];
export const LEG: [number, number, Quem, string, "grito"?][] = [
  [0, 1.64, "p", "Tu levou suspensão, rapaz?!"],
  [1.65, 2.12, "s", "Foi, pai."],
  [2.13, 2.56, "p", "Suspensão?!", "grito"],
  [2.58, 4.2, "s", "Foi na aula de matemática,"],
  [4.24, 4.95, "s", "né, pai?"],
  [5.66, 6.24, "p", "Por quê?"],
  [6.3, 8.05, "p", "E tu levou suspensão em matemática?"],
  [8.15, 8.71, "s", "Ela me perguntou..."],
  [8.72, 9.55, "p", "Olha, Bernardo..."],
  [9.7, 13.2, "s", "Ela me perguntou quanto era 3 vezes 5."],
  [13.26, 15.08, "p", "E tu não sabe não quanto é 3 vezes 5?"],
  [15.09, 15.88, "s", "Sei, pai!"],
  [15.89, 18.3, "s", "Aí eu disse 15, né, pai?"],
  [18.48, 19.0, "p", "Então!"],
  [19.55, 20.64, "p", "E ela te deu suspensão?"],
  [20.7, 22.62, "s", "Não, só que aí de novo ela me perguntou"],
  [22.66, 24.55, "s", "quanto era 5 vezes 3."],
  [24.6, 26.1, "p", "É a mesma merda,"],
  [26.14, 27.7, "p", "Bernardo! A mesma merda!", "grito"],
  [27.8, 28.46, "s", "Então, pai!"],
  [28.52, 30.6, "s", "Eu disse isso: que era a mesma merda."],
  [31.3, 32.98, "s", "É por isso que eu tomo essa suspensão."],
  [33.04, 34.15, "p", "Tu disse a mesma merda?!"],
  [34.74, 35.66, "s", "Foi, né, pai?"],
  [35.72, 37.08, "s", "O senhor também não disse agora não?"],
  [37.12, 37.98, "s", "A mesma merda!"],
  [38.08, 38.47, "p", "Eu disse,"],
  [38.5, 40.1, "p", "mas não é pra você dizer a mesma merda!"],
  [40.66, 41.8, "p", "Tu disse a mesma merda?!"],
  [41.88, 42.5, "s", "Disse, né?"],
  [42.52, 43.46, "s", "Até o senhor falou!"],
  [43.48, 44.2, "p", "Mas eu falei..."],
  [44.24, 45.0, "p", "não tem nada a ver não,"],
  [45.04, 46.56, "p", "Bernardo! Eu falei por falar!"],
];
export const EFEITOS: Efeito[] = [];
// gargalhadas: [quem, início, fim] com som nosso, ou [quem, início, fim, "original"] se a risada já está no áudio; depois rodar risadas.py
export const BOCA: Partial<Record<Quem, number>> = {s: 1.2};
export const RISADAS: [Quem, number, number, "original"?][] = [];
// p = pai (motorista), s = filho. Os dois sentados: o corpo some atrás do painel
const pai: Partial<Chave> = {x: 290, y: 930, s: 0.96, pernas: "nada", colher: "", l: [-132, 345], ml: "punho", al: 0, r: [128, 352], mr: "punho", ar: 0}, filho: Partial<Chave> = {x: 800, y: 1035, s: 0.76, pernas: "nada", colher: "", l: [-70, 345], ml: "punho", al: 60, r: [70, 345], mr: "punho", ar: -60};
// mão direita do pai
const dedo = (x = 262, y = 110, a = 62): Partial<Chave> => ({r: [x, y], mr: "apontar", ar: a}), palma = (x = 262, y = 120, a = 40): Partial<Chave> => ({r: [x, y], mr: "aberta", ar: a}), solta: Partial<Chave> = {r: [128, 352], mr: "punho", ar: 0}, abre: Partial<Chave> = {l: [-215, 70], ml: "aberta", al: -18, r: [250, 60], mr: "aberta", ar: 18};
const ombroF: Partial<Chave> = {r: [420, 150], mr: "aberta", ar: 92};
// mãos do filho
const colo: Partial<Chave> = {l: [-70, 345], ml: "punho", al: 60, r: [70, 345], mr: "punho", ar: -60}, ergue: Partial<Chave> = {r: [215, 60], mr: "aberta", ar: 20}, dedoF: Partial<Chave> = {r: [205, 40], mr: "apontar", ar: 8}, acusa: Partial<Chave> = {l: [-245, 90], ml: "apontar", al: -72}, daOmbros: Partial<Chave> = {l: [-215, 110], ml: "aberta", al: -35, r: [215, 110], mr: "aberta", ar: 35, om: 26};
const janela: Partial<Chave> = {dir: 0.6, ox: 0.6}, sonso = cara({sob: [-24, -8, -24, 8], lid: 0.62, boca: "pequena"}), inocente = cara({sob: [-34, -16, -34, 16], lid: 0.02, pup: 1.2, olho: 1.12, boca: "pequena"});
// câmera parada do começo ao fim, a pedido (31/12/2026): um enquadramento só, sem zoom nem troca de lado
const PARADA: {cam: Cam; ate: Cam} = {cam: [540, 862, 1.22], ate: [540, 862, 1.22]};
const C = {lugar: "carro" as const, ordem: ["s", "p"] as [Quem, Quem]};
export const ADESIVOS: {de: number; ate: number; tipo: "conta" | "quinze" | "carta"; x: number; y: number; texto?: string}[] = [
  {de: 11.75, ate: 13.2, tipo: "conta", x: 925, y: 215, texto: "3 x 5 = ?"}, {de: 17.1, ate: 18.45, tipo: "quinze", x: 925, y: 215}, {de: 20.0, ate: 21.1, tipo: "carta", x: 200, y: 215}, {de: 23.2, ate: 24.7, tipo: "conta", x: 925, y: 215, texto: "5 x 3 = ?"}, {de: 32.1, ate: 33, tipo: "carta", x: 925, y: 215},
];
export const TOMADAS: Tomada[] = [
  {t: 0, ...C, ...PARADA, p: [{t: 0, ...pai, ...furia, ...dir, ...dedo(270, 120), tronco: 10, qx: 16, rot: 6}, {t: 0.45, ...cismao, ...dir, ...dedo(292, 96), tronco: 16, rot: 9}, {t: 1.2, d: 0.14, ...desespero, ...cam, ...palma(), tronco: 0, qx: 0, rot: -5}, {t: 1.8, d: 0.12, ...arregala, ...cam, ...abre, tronco: -5, rot: 6}],
    s: [{t: 0, ...filho, ...encarao, ...esq, tronco: 6, rot: 4}, {t: 0.75, ...sonso, ...janela, tronco: 3, rot: 8}, {t: 1.6, d: 0.12, ...metido, ...esq, ...ergue, tronco: -5, rot: -7}, {t: 2.2, ...inocente, ...esq, tronco: 0, rot: 0}]},
  {t: 2.55, ...C, ...PARADA, p: [{t: 0, ...pai, ...cismao, ...dir, tronco: 8, qx: 10, rot: 6}, {t: 4.45, d: 0.14, ...pasmo, boca: "pequena", ...cam, ...palma(), tronco: -8, qx: 0, rot: -6}, {t: 5.1, ...incredulo, ...dir, ...solta, tronco: 3, rot: 2}],
    s: [{t: 0, ...filho, ...sonso, ...janela, rot: 7}, {t: 2.75, ...metido, dir: 0.35, ox: 0.2, ...ergue, tronco: 6, rot: 8}, {t: 4.25, ...coitado, ...esq, ...daOmbros, tronco: -6, rot: -7}, {t: 5.05, ...inocente, ...esq, ...colo, om: 0, tronco: 0, rot: 3}]},
  {t: 5.55, ...C, ...PARADA, p: [{t: 0, ...pai, ...encara, ...dir, ...palma(230, 170), tronco: 6, rot: 5}, {t: 6.28, d: 0.14, ...desespero, ...cam, ...abre, tronco: -4, rot: -6}, {t: 7.25, ...cismao, ...dir, ...dedo(300, 100), tronco: 14, qx: 16, rot: 9}],
    s: [{t: 0, ...filho, ...inocente, ...esq, rot: 3}, {t: 6.5, ...sonso, ...janela, tronco: 4, rot: 9}, {t: 7.35, ...encarao, ...esq, tronco: 7, rot: -4}]},
  {t: 8.05, ...C, ...PARADA, p: [{t: 0, ...pai, ...cismao, ...dir, tronco: 6, rot: 4}, {t: 8.68, d: 0.2, ...bravo, dir: 0.5, ox: 0.1, oy: 0.9, r: [190, 380], mr: "punho", ar: 160, tronco: 15, qx: 14, rot: 14}],
    s: [{t: 0, ...filho, ...coitado, ...esq, ...ergue, tronco: -4, rot: -5}, {t: 8.8, ...sonso, ...janela, ...colo, tronco: 2, rot: 6}]},
  {t: 9.65, ...C, ...PARADA, p: [{t: 0, ...pai, ...bravo, dir: 0.5, ox: 0.1, oy: 0.9, r: [190, 380], ar: 160, tronco: 14, qx: 14, rot: 13}, {t: 10.3, d: 0.24, ...cisma, ...dir, ...solta, tronco: 3, qx: 0, rot: 2}, {t: 11.4, ...encarao, ...cam, tronco: 0, rot: -5}, {t: 12.5, ...cismao, ...dir, tronco: 8, rot: 7}],
    s: [{t: 0, ...filho, ...sonso, ...janela, tronco: 2, rot: 5}, {t: 9.95, ...metido, dir: 0.2, ...ergue, tronco: 5, rot: 6}, {t: 10.9, ...pensa, dir: 0.4, ox: 0.4, oy: -0.7, ...dedoF, tronco: 0, rot: -5}, {t: 12.2, ...coitado, ...esq, ...dedoF, r: [215, -10], tronco: -5, rot: -7}]},
  {t: 13.25, ...C, ...PARADA, p: [{t: 0, ...pai, ...incredulo, ...dir, ...palma(270, 130), tronco: 10, qx: 14, rot: 7}, {t: 14.2, ...desespero, ...cam, ...abre, tronco: -4, qx: 0, rot: -6}, {t: 14.8, d: 0.14, ...cismao, ...dir, ...dedo(296, 90), tronco: 13, qx: 14, rot: 8}],
    s: [{t: 0, ...filho, ...inocente, ...esq, tronco: 6, rot: 4}, {t: 14.3, ...debochao, ...janela, tronco: 2, rot: 7}]},
  {t: 15.07, ...C, ...PARADA, p: [{t: 0, ...pai, ...cismao, ...dir, tronco: 7, rot: 5}, {t: 17.2, ...encara, ...dir, tronco: 2, rot: -4}],
    s: [{t: 0, ...filho, ...metido, ...esq, ...ergue, tronco: -6, rot: -7}, {t: 15.88, ...malandro, dir: 0.3, ox: 0.2, ...dedoF, tronco: 3, rot: 6}, {t: 17.1, ...metido, ...cam, r: [225, -20], tronco: 0, rot: -4}, {t: 17.75, ...coitado, ...esq, ...daOmbros, tronco: -5, rot: -7}]},
  {t: 18.42, ...C, ...PARADA, p: [{t: 0, ...pai, ...sabio, ...dir, ...palma(262, 130), tronco: 9, rot: 9}, {t: 19.05, ...cisma, ...cam, ...solta, tronco: 0, rot: -3}, {t: 19.5, ...furia, ...dir, ...dedo(290, 100), tronco: 13, qx: 14, rot: 8}, {t: 20.05, d: 0.14, ...desespero, ...cam, ...abre, tronco: -4, qx: 0, rot: -6}],
    s: [{t: 0, ...filho, ...metido, ...esq, rot: -4}, {t: 19.7, ...sonso, ...janela, tronco: 3, rot: 7}]},
  {t: 20.66, ...C, ...PARADA, p: [{t: 0, ...pai, ...bravo, ...dir, tronco: 6, rot: 4}, {t: 22.3, ...cisma, ...dir, tronco: 10, qx: 10, rot: 8}, {t: 24.1, ...encarao, ...cam, tronco: -2, qx: 0, rot: -5}],
    s: [{t: 0, ...filho, ...coitado, ...esq, ...palma(215, 80, 25), tronco: -4, rot: -7}, {t: 21.5, ...sonso, ...janela, ...ergue, tronco: 4, rot: 8}, {t: 22.6, ...pensa, dir: 0.3, ox: 0.4, oy: -0.7, ...dedoF, tronco: 0, rot: -4}, {t: 23.6, ...coitado, ...esq, r: [220, -15], mr: "apontar", tronco: -6, rot: -7}]},
  {t: 24.56, ...C, ...PARADA, p: [{t: 0, ...pai, ...encarao, ...cam, tronco: -2, rot: -4}, {t: 24.75, d: 0.14, ...incredulo, ...dir, ...palma(240, 140), tronco: 4, rot: 4}, {t: 25.35, d: 0.14, ...furia, ...dir, ...palma(262, 90), tronco: 10, qx: 12, rot: 8}, {t: 26.12, ...bravo, ...dir, ...dedo(300, 90), tronco: 15, qx: 16, rot: 9}, {t: 26.7, d: 0.12, ...furia, ...cam, ...abre, l: [-225, -10], r: [260, -20], tronco: -4, qx: 0, rot: -6}],
    s: [{t: 0, ...filho, ...inocente, ...esq}, {t: 25.3, d: 0.14, ...encarao, ...esq, tronco: 7, rot: 5}, {t: 26.8, ...debochao, ...cam, tronco: 3, rot: -5}]},
  {t: 27.76, ...C, ...PARADA, p: [{t: 0, ...pai, ...cismao, ...dir, tronco: 6, rot: 4}, {t: 29.9, d: 0.16, ...arregala, boca: "pequena", ...dir, tronco: -5, rot: -5}],
    s: [{t: 0, ...filho, ...metido, ...esq, ...acusa, tronco: -7, rot: -7}, {t: 28.5, ...malandro, ...esq, ...daOmbros, tronco: 0, rot: 5}, {t: 29.5, ...debochao, ...esq, om: 0, ...acusa, ...ergue, tronco: -7, rot: -8}, {t: 30.6, ...metido, ...cam, ...colo, tronco: 2, rot: 5}]},
  {t: 30.95, ...C, ...PARADA, p: [{t: 0, ...pai, ...arregala, boca: "pequena", ...dir, tronco: -5, rot: -5}, {t: 32.0, ...encarao, ...cam, tronco: 0, rot: 3}],
    s: [{t: 0, ...filho, ...sonso, ...janela, rot: 5}, {t: 31.3, ...coitado, ...cam, ...daOmbros, tronco: 0, rot: -6}, {t: 32.25, ...coitado, ...esq, om: 6, tronco: -5, rot: -8}]},
  {t: 33, ...C, ...PARADA, p: [{t: 0, ...pai, ...furia, ...dir, ...palma(270, 100), tronco: 12, qx: 14, rot: 8}, {t: 33.4, d: 0.12, ...arregala, ...cam, ...abre, tronco: -5, qx: 0, rot: -6}, {t: 34.15, ...pasmo, boca: "pequena", ...dir, ...solta, tronco: 5, rot: 4}],
    s: [{t: 0, ...filho, ...inocente, ...esq, tronco: 7, rot: 5}, {t: 34, ...sonso, ...janela, tronco: 2, rot: 6}]},
  {t: 34.6, ...C, ...PARADA, p: [{t: 0, ...pai, ...bravo, ...dir, tronco: 7, rot: 5}, {t: 36.2, ...encarao, ...dir, tronco: 0, rot: -3}, {t: 36.95, d: 0.14, ...arregala, boca: "pequena", ...cam, tronco: -7, rot: 5}],
    s: [{t: 0, ...filho, ...coitado, ...esq, ...daOmbros, tronco: -3, rot: -6}, {t: 35.68, d: 0.14, ...debochao, ...esq, om: 0, ...colo, ...acusa, tronco: -10, qx: -10, rot: -9}, {t: 36.5, ...debochao, ...esq, ...acusa, l: [-262, 60], tronco: -6, rot: 4}, {t: 37.1, ...metido, ...cam, ...daOmbros, tronco: 0, qx: 0, rot: -6}]},
  {t: 37.48, ...C, ...PARADA, p: [{t: 0, ...pai, ...arregala, boca: "pequena", ...cam, tronco: -7, rot: 5}, ...mordeMao(37.62, 38.06), {t: 38.1, d: 0.12, ...furia, ...cam, l: [-215, 60], ml: "aberta", al: -18, ...palma(), treme: 0, tronco: 0, rot: -4}, {t: 38.5, ...bravo, ...dir, ...solta, l: [-132, 345], ml: "punho", al: 0, tronco: 9, qx: 10, rot: 8}, {t: 38.85, d: 0.14, ...furia, ...dir, ...ombroF, tronco: 14, qx: 18, rot: 9}, {t: 39.45, ...desespero, ...cam, ...abre, tronco: -3, qx: 0, rot: -6}],
    s: [{t: 0, ...filho, ...metido, ...esq, rot: -4}, {t: 37.7, ...seguraForte, ...esq, tronco: 3, rot: 4}, {t: 38.9, d: 0.1, ...encarao, ...esq, tronco: 9, qx: 10, rot: 8, om: 14}, {t: 39.6, ...inocente, ...esq, tronco: 2, qx: 0, om: 0, rot: -3}]},
  {t: 40.3, ...C, ...PARADA, p: [{t: 0, ...pai, ...cismao, ...dir, tronco: 5, rot: 4}, {t: 40.66, ...cismao, ...dir, ...dedo(292, 100), tronco: 13, qx: 14, rot: 8}, {t: 41.25, ...furia, ...dir, ...dedo(305, 80), tronco: 17, qx: 18, rot: 10}],
    s: [{t: 0, ...filho, ...inocente, ...esq}, {t: 41, ...debochao, ...janela, tronco: 5, rot: 7}]},
  {t: 41.84, ...C, ...PARADA, p: [{t: 0, ...pai, ...furia, ...dir, tronco: 10, qx: 10, rot: 7}, {t: 42.65, d: 0.2, ...arregala, boca: "pequena", ...cam, ...abre, tronco: -12, qx: -12, rot: -8}],
    s: [{t: 0, ...filho, ...metido, ...esq, ...ergue, tronco: -2, rot: 6}, {t: 42.5, d: 0.14, ...debochao, ...esq, ...colo, ...acusa, tronco: -10, qx: -10, rot: -9}, {t: 43.1, ...debochao, ...esq, ...acusa, l: [-265, 50], rot: 3}]},
  {t: 43.47, ...C, ...PARADA, p: [{t: 0, ...pai, ...desespero, ...dir, ...palma(262, 90), tronco: -4, rot: -4}, {t: 44.22, ...incredulo, ...cam, ...abre, tronco: 0, rot: 6}, {t: 45.0, d: 0.14, ...bravo, ...dir, ...dedo(296, 96), tronco: 13, qx: 14, rot: 8}, {t: 45.6, ...coitado, ...cam, ...abre, tronco: -3, qx: 0, rot: -7}, {t: 46.6, ...amarelo, ...cam, ...solta, l: [-132, 345], ml: "punho", al: 0, tronco: 0, rot: 4}],
    s: [{t: 0, ...filho, ...metido, ...esq, tronco: 0, rot: -4}, {t: 44.4, ...sonso, ...cam, tronco: 3, rot: 6}, {t: 45.3, ...debochao, ...esq, rot: -4}, {t: 46.5, ...pisca, ...cam, tronco: 0, rot: 7}]},
  {t: 47.2, ...C, ...PARADA, p: [{t: 0, ...pai, ...amarelo, ...cam}, ...joinha(47.42)], s: [{t: 0, ...filho, ...metido, ...cam, rot: 4}]},
];
