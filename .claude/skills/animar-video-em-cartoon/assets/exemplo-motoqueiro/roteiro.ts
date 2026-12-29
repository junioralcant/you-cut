import type {Chave} from "./motor";
import type {Quem} from "./Boneco";
import {acelera, aflito, apaixonado, arregala, bobo, caida, cam, chifres, cintL, cintR, cismao, colherAlta, colherBaixa, contente, cruzado, debochao, desespero, dir, duvida, em, encarao, espalmaS, esq, furia, gargalha, guidao, incredulo, malandro, mao, medio, metido, naCabeca, nojao, orgulho, ouve, pensa, perto, pincaL, queixo, sabio, segredo, seguraForte, susto, take, tampaBoca, tapaOuvido, vazia, type Cam} from "./poses";
import {joinha} from "./gestos";
export type Lugar = "quintal";
import type {Clima} from "./luz";
export type Tomada = {t: number; lugar: Lugar; p?: Chave[]; s?: Chave[]; ordem?: [Quem, Quem]; cam?: Cam; ate?: Cam; frente?: string; aperto?: number; luz?: Clima};
export type Efeito = {tipo: "tremor" | "poeira" | "acena"; de: number; ate: number; forca?: number; x?: number; y?: number; mao?: "l" | "r"; quem?: Quem};
export const CONFIG = {duracao: 107.4, fim: 107.4, modal: 104.35, modalCobre: false, assinatura: "@anima.nos", recuo: 0.785};
export const TITULO = {ate: 11.75, texto: "Pedreiro passando orçamento para o motoqueiro que incomoda toda a cidade."};
export const COR: Record<Quem, string> = {p: "#fff", s: "#FFE14D"};
export const BATIDAS: number[] = [58.83, 59.01, 59.2, 78.63, 99.99, 100.17, 100.33, 103.6, 103.73, 103.83, 103.95];
export const CUSPIDAS: {t: number; de: number[]; cai: number[]; ate: number}[] = [];
export const JOGADA: {solta: number; crava: number; mao: number[]; chao: number[]; toques: number[]; chute: number; pega: number; volta: number[]} | null = null as any;
// moto treme e solta "TÁ!" enquanto alguém imita o ronco
export const LIGA: [number, number][] = [[9.08, 10.3], [32.28, 32.95], [36.86, 37.62], [46.98, 47.5], [90.14, 91]];
// o "cara" corre por cima do muro
export const FUGAS: [number, number][] = [[52.9, 54.6], [64.95, 66.65]];
export const BALOES: {de: number; ate: number; tipo: string; x: number; y: number; k?: number}[] = [
  {de: 3.55, ate: 5.6, tipo: "chifre", x: 846, y: 440, k: 0.66}, {de: 11.95, ate: 13.8, tipo: "barulho", x: 560, y: 545, k: 0.62},
  {de: 33.3, ate: 36.84, tipo: "rua", x: 560, y: 310, k: 0.78}, {de: 42.2, ate: 44.76, tipo: "mapa", x: 560, y: 285, k: 0.68}, {de: 47.6, ate: 50.55, tipo: "mapa", x: 560, y: 285, k: 0.68},
  {de: 77.65, ate: 78.7, tipo: "oleo", x: 560, y: 480, k: 0.72}, {de: 92.0, ate: 96.7, tipo: "mulherada", x: 545, y: 330, k: 0.85}, {de: 102.35, ate: 104.3, tipo: "policia", x: 555, y: 280, k: 0.66},
];
export const LEG: [number, number, Quem, string, "grito"?][] = [
  [0, 1.42, "p", "O que eu tô pensando é coisa"],
  [1.44, 2.86, "p", "de gaia de ponta!"],
  [2.94, 4.62, "s", "É aqui mesmo que vai ser a garagem."],
  [4.66, 5.5, "p", "É ele mesmo..."],
  [5.64, 6.18, "p", "Ô meu filho,"],
  [6.2, 8.48, "p", "você é aquele menino dono dessa moto aqui, né?"],
  [8.52, 9.06, "p", "Que passa..."],
  [9.08, 10.32, "p", "TÁ-TÁ-TÁ-TÁ!"],
  [10.34, 11.72, "s", "Sou eu mesmo, é eu."],
  [11.8, 12.95, "p", "Fazendo um barulhão!"],
  [12.98, 13.5, "s", "É!"],
  [13.88, 15.66, "p", "Você quer fazer a garagem aqui, é?"],
  [15.7, 17.3, "s", "Isso, a cobertura aí pra moto."],
  [17.72, 19.3, "p", "Tá vendo aqui essa porta?"],
  [19.38, 20, "s", "Tô vendo."],
  [20.02, 22.42, "p", "Eu vou fechar todinha essa porta aqui,"],
  [22.45, 23.5, "p", "vou fazer a coberta."],
  [23.53, 24.72, "p", "Sua moto vai ficar aqui,"],
  [24.75, 25.76, "p", "essa máquina aqui."],
  [25.8, 27, "s", "É isso que eu quero, é isso."],
  [27.02, 28.18, "p", "Essa máquina do inferno!"],
  [28.49, 29.34, "p", "Vai ficar aqui."],
  [29.36, 30.78, "p", "Você..."],
  [31.02, 32.25, "p", "quando você chegar..."],
  [32.27, 32.95, "p", "TÁ-TÁ-TÁ-TÁ!"],
  [32.98, 35.5, "p", "Que você já vem do lado do início da rua, né?"],
  [35.52, 35.87, "s", "Já."],
  [35.9, 36.84, "p", "Você já vem do..."],
  [36.86, 37.63, "s", "Cortando o giro de lá pra cá!"],
  [37.64, 38.76, "p", "Cortando o giro, é!"],
  [38.8, 40.2, "p", "Cortando o giro, vocês falam."],
  [40.78, 42.02, "p", "Eu vou fechar ali."],
  [42.59, 44.78, "p", "Você não vai arrudear e já entrar na sua casa."],
  [44.8, 46.96, "p", "Quando você chegar fazendo barulho na rua toda,"],
  [46.98, 47.5, "p", "TÁ-TÁ-TÁ,"],
  [47.52, 50.52, "p", "você vai ter que arrudear pra entrar na casa."],
  [50.62, 52.3, "p", "Vai ter tempo suficiente"],
  [52.32, 54.62, "p", "do cara que tá com sua mulher correr!"],
  [55.58, 56.36, "s", "Como assim?"],
  [56.4, 56.94, "s", "Não entendo."],
  [56.98, 59.6, "s", "É pra fechar aí porque eu só quero entrar na garagem."],
  [59.62, 61.76, "p", "E você não faz esse barulho, não, é porque..."],
  [61.8, 63.58, "p", "pra não pegar sua mulher com ninguém, não?"],
  [63.6, 64.55, "s", "Não, não, não..."],
  [64.57, 65.5, "p", "Pra o cara correr,"],
  [65.54, 66.6, "p", "pra o cara ouvir e correr?"],
  [66.64, 68.42, "s", "Não, não, não é por causa disso, não!"],
  [68.46, 68.9, "p", "Oxe!"],
  [70.38, 70.68, "s", "Ah!"],
  [70.76, 72.44, "p", "Posso fazer uma prateleira aqui"],
  [72.46, 73.62, "p", "de mármore,"],
  [73.66, 75.1, "p", "botar um mármore e você vai botar"],
  [75.12, 76.86, "p", "todos os seus remédios aqui em cima?"],
  [76.9, 78.5, "s", "Oxe, eu pensei que era óleo, essas coisas."],
  [78.72, 80.12, "s", "Remédio? Por que remédio?"],
  [81.02, 82.36, "p", "Não é coisa de cabeça não, então?"],
  [82.4, 83.64, "p", "Você não tem problema?"],
  [83.68, 84.5, "p", "Você tem problema?"],
  [84.54, 86.18, "p", "Tipo, você toma remédio?"],
  [86.22, 87.38, "s", "Não, não tomo não."],
  [87.6, 88.2, "p", "Pronto."],
  [89, 90.12, "p", "Por que você faz esses"],
  [90.14, 91.46, "p", "TÁ-TÁ-TÁ zoando?"],
  [91.5, 93.3, "s", "Ah, é porque a mulherada gosta aí."],
  [93.65, 94.8, "s", "Elas acham muito massa!"],
  [95.12, 96.62, "s", "Eu passo, elas ficam olhando pra mim."],
  [97.36, 99.74, "p", "As menininhas da cidade ficam olhando pra você?"],
  [99.78, 100.9, "s", "Nossa, elas gostam."],
  [101.9, 102.98, "p", "Até a polícia olha,"],
  [103, 104.0, "p", "VAGABUNDO!", "grito"],
];
export const EFEITOS: Efeito[] = [
  {tipo: "acena", de: 0, ate: 2.45, mao: "l", forca: 20, quem: "s"},
  {tipo: "acena", de: 9.08, ate: 10.3, mao: "r", forca: 26}, {tipo: "acena", de: 32.28, ate: 32.95, mao: "r", forca: 26}, {tipo: "acena", de: 36.86, ate: 37.62, mao: "r", forca: 26, quem: "s"}, {tipo: "acena", de: 46.98, ate: 47.5, mao: "r", forca: 26}, {tipo: "acena", de: 90.14, ate: 91, mao: "r", forca: 26},
  {tipo: "acena", de: 63.6, ate: 64.5, mao: "l", forca: 30, quem: "s"}, {tipo: "acena", de: 66.64, ate: 68.3, mao: "l", forca: 30, quem: "s"},
  {tipo: "tremor", de: 9.08, ate: 10.3, forca: 5}, {tipo: "tremor", de: 27.1, ate: 27.6, forca: 9}, {tipo: "tremor", de: 23.08, ate: 23.3, forca: 9}, {tipo: "tremor", de: 103, ate: 103.5, forca: 12},
  {tipo: "poeira", de: 23.05, ate: 23.6, x: 540, y: 1100},
];
// os dois em tela, da cintura para cima: aqui as caras aparecem sem fechar no rosto
const duo = (x = 555, z = 1.8, dz = 0.22): {cam: Cam; ate: Cam} => ({cam: [x, 835, z], ate: [x, 828, z + dz]});
const q = "quintal" as const, P0 = {...em(260), ...cintL, ...colherBaixa}, S0 = {...em(850), ...caida};
const P1 = em(310), S1 = em(800), SC = {...S1, ...cintL, ...cintR};
export const TOMADAS: Tomada[] = [
  // GANCHO: o motoqueiro namora a moto e o pedreiro, do lado, cisma com ele e faz o chifre na palavra "gaia"
  {t: 0, lugar: q, cam: [555, 805, 1.5], ate: [555, 785, 1.8], p: [{t: 0, ...P1, ...encarao, ...cam, ...queixo, ...colherBaixa, rot: -4}, {t: 0.3, d: 0.14, ...cismao, ...queixo, ...dir, rot: 9, tronco: 6}, {t: 0.92, d: 0.12, ...arregala, ...cam, rot: -7, tronco: 0}], s: [{t: 0, ...S1, ...apaixonado, ...esq, oy: 0.7, l: mao(800, 640, 930), ml: "aberta", al: -60, ...cintR, tronco: -6, rot: -8}, {t: 0.8, d: 0.2, rot: 5}]},
  {t: 1.42, lugar: q, cam: [545, 745, 1.75], ate: [545, 745, 2], p: [{t: 0, ...P1, ...cismao, ...cam, ...chifres, l: [-120, -230], r: [120, -230], est: -0.12}, {t: 1.6, d: 0.1, ...arregala, ...chifres, est: 0.14, rot: -6}, {t: 1.78, d: 0.12, est: 0.05, rot: 7}, {t: 2.12, d: 0.12, ...debochao, ...chifres, rot: -8, dir: 0.2}, {t: 2.4, d: 0.12, rot: 8}, {t: 2.64, d: 0.12, rot: -5, ox: 0.6}], s: [{t: 0, ...S1, ...apaixonado, ...esq, oy: 0.7, l: mao(800, 640, 930), ml: "aberta", al: -60, ...cintR, tronco: -6, rot: 5}, {t: 1.9, d: 0.2, ...metido, rot: -7}, {t: 2.5, d: 0.12, ...duvida, ...esq, oy: -0.2, tronco: 0, rot: 6}]},
  {t: 2.9, lugar: q, cam: [560, 850, 1.15], ate: [560, 850, 1.3], p: [{t: 0, ...P0, ...encarao, ...dir}, {t: 3.6, ...seguraForte, ...dir}, {t: 4.62, d: 0.1, ...debochao, ...cam, rot: -5}, {t: 5.1, ...encarao, ...cam, rot: 4}], s: [{t: 0, ...S0, ...contente, ...cam, rot: -5}, {t: 3.52, d: 0.1, ...metido, l: mao(850, 640, 760), ml: "apontar", al: -60}, {t: 4.6, ...contente, ...cintL, ...cintR}]},
  {t: 5.6, lugar: q, ...medio(540, 1.75), p: [{t: 0, ...em(300), ...cismao, ...dir, ...cintL, ...colherBaixa, tronco: 6}, {t: 6.2, d: 0.14, ...incredulo, ...dir, r: [290, 90], ar: 78, tronco: 9}, {t: 7.1, d: 0.14, ...arregala, ...dir, r: [240, 330], ar: 120, ox: 0.4, oy: 0.7}, {t: 7.98, ...cismao, ...dir, ...colherBaixa, rot: 8}], s: [{t: 0, ...em(830), ...bobo, ...esq, ...cintL, ...cintR}, {t: 6.3, ...contente, ...esq}, {t: 7.4, oy: 0.6}]},
  {t: 8.5, lugar: q, cam: [550, 805, 1.7], ate: [550, 795, 1.95], p: [{t: 0, ...P1, ...cismao, ...dir, ...guidao}, {t: 9.02, d: 0.1, ...acelera, ...cam, ...guidao, tronco: 7, treme: 4, rot: -8}, {t: 9.4, d: 0.12, rot: 8}, {t: 9.75, d: 0.12, rot: -8}, {t: 10.05, d: 0.1, rot: 6}], s: [{t: 0, ...SC, ...contente, ...esq}, {t: 9.15, d: 0.12, ...apaixonado, ...esq, rot: 6}, {t: 9.7, d: 0.12, rot: -5}]},
  {t: 10.32, lugar: q, cam: [570, 800, 1.7], ate: [570, 792, 1.9], p: [{t: 0, ...P1, ...encarao, ...dir, ...cintL, ...colherBaixa}, {t: 11, d: 0.12, ...cismao, ...cam, rot: -7}], s: [{t: 0, ...S1, ...metido, ...cam, l: [-60, 180], ml: "joinha", al: 0, ...cintR, rot: -5}, {t: 11.0, d: 0.12, ...apaixonado, ...cam, rot: 7}]},
  {t: 11.77, lugar: q, ...medio(520, 1.6), p: [{t: 0, ...em(280), ...furia, ...cam, ...tapaOuvido, rot: -6}, {t: 12.35, d: 0.1, ...acelera, ...cam, rot: 8}, {t: 13, d: 0.12, ...encarao, ...dir}], s: [{t: 0, ...S0, ...contente}, {t: 12.95, d: 0.1, ...gargalha, ...cintL, ...cintR, rot: 6}]},
  {t: 13.84, lugar: q, ...duo(535, 1.8, 0.2), p: [{t: 0, ...P1, ...cismao, ...dir, ...cintL, ...colherBaixa}, {t: 14.4, d: 0.12, ...incredulo, ...dir, l: [-230, 60], ml: "aberta", al: -30, rot: 7}, {t: 15.2, d: 0.12, ...encarao, ...dir, rot: -5}], s: [{t: 0, ...SC, ...metido, ...esq}, {t: 14.9, d: 0.12, ...contente, ...esq, oy: 0.3, rot: 7}]},
  {t: 15.68, lugar: q, ...medio(560, 1.35), p: [{t: 0, ...P0, ...encarao, ...dir}, {t: 16.5, ...cismao, ...cam}], s: [{t: 0, ...S0, ...metido, ...esq, ...espalmaS}, {t: 16.2, d: 0.14, ...contente, ...esq, l: [-190, -230], r: [190, -230], ml: "aberta", mr: "aberta", al: -8, ar: 8}]},
  {t: 17.38, lugar: q, cam: [650, 855, 1.4], ate: [650, 850, 1.55], p: [{t: 0, ...em(730), ...cismao, ...dir, ...cintL, ...colherBaixa}, {t: 17.55, d: 0.14, ...arregala, ...esq, r: mao(730, 975, 800), ar: 80, tronco: 6}, {t: 18.7, d: 0.1, ...incredulo, dir: -0.4, ox: -0.5, rot: 6}, {t: 19.3, ...encarao, ...esq}], s: [{t: 0, ...em(330), ...bobo, ...dir, ...cintL, ...cintR}, {t: 19.36, d: 0.12, ...contente, ...dir, rot: 6, oy: 0.3}]},
  {t: 20, lugar: q, cam: [660, 840, 1.15], ate: [640, 830, 1.05], p: [{t: 0, ...em(730), ...sabio, ...dir, ...cintL, ...colherAlta}, {t: 20.4, r: [250, 60], ar: 60}, {t: 20.85, d: 0.12, ...furia, ...dir, r: [250, -60], ar: 40, rot: 5}, {t: 21.5, ...debochao, ...esq, r: [250, -150], ar: 20}, {t: 22.45, d: 0.14, ...arregala, ...cam, l: [-215, -260], r: [215, -260], ml: "aberta", al: -8, ar: 8}, {t: 23.1, ...debochao, ...esq}], s: [{t: 0, ...em(210), ...bobo, ...dir, ...cintL, ...cintR}, {t: 21, ...contente, ...dir}, {t: 22.5, d: 0.12, ...apaixonado, ...cam, oy: -0.8, rot: -8}]},
  {t: 23.52, lugar: q, ...medio(500, 1.6), p: [{t: 0, ...em(250), ...sabio, ...dir, ...cintL, r: mao(250, 420, 1000), ar: 110, tronco: 8}, {t: 24.75, d: 0.12, ...nojao, ...dir, oy: 0.7, r: [250, 300], ar: 115, rot: 9}], s: [{t: 0, ...S0, ...contente}, {t: 24.8, ...apaixonado, ...esq, oy: 0.7}]},
  {t: 25.78, lugar: q, ...duo(570, 1.8, 0.2), p: [{t: 0, ...P1, ...nojao, ...dir, ...cintL, ...colherBaixa}, {t: 26.45, d: 0.12, ...encarao, ...cam, rot: -6}], s: [{t: 0, ...S1, ...apaixonado, ...cam, l: [-28, 170], r: [28, 170], ml: "punho", mr: "punho", al: 20, ar: -20, rot: -7}, {t: 26.4, d: 0.12, rot: 8}]},
  {t: 27, lugar: q, ...duo(545, 1.7, 0.4), p: [{t: 0, ...P1, ...encarao, ...dir, ...cintL, ...colherBaixa, est: -0.1}, {t: 27.12, d: 0.08, ...furia, ...cam, l: [-215, -140], r: [220, -140], ml: "aberta", al: -8, ar: 14, treme: 4, est: 0.1}, {t: 27.65, d: 0.1, est: 0, rot: 7, oy: 0.6, ox: 0.7}], s: [{t: 0, ...S1, ...caida, ...contente, ...esq}, ...take(27.3, arregala, {...esq, l: [-215, -40], ml: "aberta", al: -15, r: [215, -40], mr: "aberta", ar: 15, tronco: 8})]},
  {t: 28.2, lugar: q, ...medio(480, 1.45), p: [{t: 0, ...P0, ...sabio, ...dir, l: [-250, 60], ml: "aberta", al: -70, r: [250, 60], ar: 70}, {t: 29.36, d: 0.12, ...cismao, ...dir, r: [290, 100], ar: 80, ...cintL, tronco: 8}, {t: 30.1, d: 0.14, ...encarao, ...dir, rot: 9, tronco: 11}], s: [{t: 0, ...S0, ...contente, ...cintL, ...cintR}, {t: 29.5, d: 0.1, ...susto, ...esq, tronco: 5}, {t: 30.3, ...bobo}]},
  {t: 30.95, lugar: q, ...duo(545, 1.75, 0.3), p: [{t: 0, ...P1, ...debochao, ...dir, ...cintL, ...colherBaixa}, {t: 31.6, d: 0.12, ...cismao, ...dir, ...guidao}, {t: 32.24, d: 0.08, ...acelera, ...cam, ...guidao, treme: 4, rot: -9, tronco: 7}, {t: 32.55, d: 0.1, rot: 9}], s: [{t: 0, ...SC, ...bobo, ...esq}, {t: 32.3, d: 0.1, ...gargalha, ...esq, rot: 7}]},
  {t: 32.97, lugar: q, ...medio(540, 1.2), p: [{t: 0, ...P0, ...cismao, ...dir, l: [-250, -200], ml: "apontar", al: -40}, {t: 34, d: 0.14, ...sabio, dir: -0.6, ox: -0.7}, {t: 34.9, d: 0.12, ...encarao, ...dir, rot: 7}, {t: 35.9, d: 0.12, ...pensa, ...dir}], s: [{t: 0, ...S0, ...bobo, ...cintL, ...cintR}, {t: 34, ...contente, ...esq}, {t: 35.5, d: 0.08, ...metido, ...esq, rot: 9}, {t: 35.7, d: 0.1, rot: 0}]},
  {t: 36.84, lugar: q, ...duo(570, 1.7, 0.2), p: [{t: 0, ...P1, ...arregala, ...dir, ...cintL, ...colherBaixa, tronco: -6}, {t: 37.3, d: 0.1, rot: -6}], s: [{t: 0, ...S1, ...gargalha, lid: 0.2, ...cam, ...guidao, l: [-235, 130], r: [150, 170], tronco: -5, treme: 4, rot: -8}, {t: 37.25, d: 0.1, rot: 9}]},
  {t: 37.63, lugar: q, ...duo(535, 1.8, 0.25), p: [{t: 0, ...P1, ...arregala, ...dir, ...cintL, ...colherBaixa}, {t: 38.1, d: 0.12, ...debochao, ...cam, rot: -8}, {t: 38.8, d: 0.14, ...nojao, ...cam, l: [-190, -60], ml: "dois", al: -10, rot: 8}, {t: 39.7, d: 0.12, ...debochao, ...cam, rot: -4}], s: [{t: 0, ...SC, ...gargalha, ...esq, rot: 6}, {t: 38.2, d: 0.12, ...metido, ...cam, rot: -5}, {t: 39.2, d: 0.14, ...contente, ...esq, rot: 6}]},
  {t: 40.4, lugar: q, ...medio(560, 1.2), p: [{t: 0, ...P0, ...cismao, ...dir, r: [270, -60], ar: 60}, {t: 41.1, d: 0.12, ...furia, dir: 0.8, ox: 0.6, r: [290, -20], ar: 72}, {t: 42.1, d: 0.12, ...debochao, ...dir, ...cintL, r: [215, 30], ar: 40}, {t: 43.2, d: 0.12, ...sabio, ...dir, l: [-215, -60], ml: "apontar", al: -10, rot: 6}, {t: 44, ...cismao, ...dir}], s: [{t: 0, ...S0, ...bobo, dir: 0.5, ox: 0.6}, {t: 42.2, ...duvida, ...esq, oy: -0.4, ...cintL, ...cintR}, {t: 43.6, ...pensa, ...esq, l: [30, 10], ml: "punho", al: 10}]},
  {t: 44.78, lugar: q, ...duo(545, 1.75, 0.35), p: [{t: 0, ...P1, ...encarao, ...dir, ...cintL, ...colherAlta}, {t: 45.7, d: 0.12, ...furia, ...cam, ...guidao, rot: 6}, {t: 46.94, d: 0.08, ...acelera, ...cam, ...guidao, treme: 5, rot: -9, tronco: 6}, {t: 47.2, d: 0.1, rot: 9}], s: [{t: 0, ...SC, ...duvida, ...esq}, {t: 45.75, d: 0.12, ...arregala, ...esq, tronco: 6}, {t: 46.95, d: 0.1, ...aflito, ...esq, rot: 7}]},
  {t: 47.52, lugar: q, ...medio(560, 1.2), p: [{t: 0, ...P0, ...sabio, ...dir, l: [-215, -110], ml: "apontar", al: -5}, {t: 48.9, d: 0.14, ...debochao, ...dir, l: [-240, -20], al: -30, rot: 8}, {t: 49.7, d: 0.14, ...malandro, ...cam, rot: -5}], s: [{t: 0, ...S0, ...pensa, ...esq, oy: -0.4, l: [30, 10], ml: "punho", al: 10}, {t: 49, ...duvida, ...esq, rot: 7}]},
  {t: 50.56, lugar: q, ...duo(545, 1.85, 0.3), p: [{t: 0, ...P1, ...segredo, ...cam, ...pincaL, ...colherBaixa, rot: 6}, {t: 51.35, d: 0.12, ...cismao, ...dir, ...pincaL, rot: -6}, {t: 52, d: 0.12, ...debochao, ...cam, ...pincaL, ox: 0.5, rot: 4}], s: [{t: 0, ...S1, ...pensa, ...esq, ...cintR, l: [30, 10], ml: "punho", al: 10}, {t: 51.5, d: 0.12, ...duvida, ...esq, rot: 7}]},
  {t: 52.32, lugar: q, cam: [550, 760, 1.05], ate: [550, 760, 1.2], p: [{t: 0, ...P0, ...malandro, ...dir}, {t: 53.0, d: 0.1, ...arregala, dir: 0.7, ox: 0.8, oy: -0.7, l: [-240, -170], ml: "apontar", al: 40}, {t: 53.7, d: 0.35, dir: 0, ox: 0, oy: -0.95}, {t: 54.15, d: 0.25, dir: -0.8, ox: -0.9, oy: -0.6}, {t: 54.72, d: 0.14, ...debochao, ...cam, ...cintL}], s: [{t: 0, ...S0, ...duvida, ...esq}, {t: 53.6, ...bobo, ...esq}, ...take(54.75, arregala, {l: [-215, -40], r: [215, -40], ml: "aberta", mr: "aberta", al: -15, ar: 15})]},
  {t: 55.5, lugar: q, ...duo(560, 1.75, 0.3), p: [{t: 0, ...P1, ...debochao, ...dir, ...cintL, ...colherBaixa}, {t: 56.5, d: 0.12, ...cismao, ...cam, rot: -6}, {t: 57.4, d: 0.12, ...encarao, ...dir, rot: 5}, {t: 58.4, d: 0.12, ...cismao, ...dir, rot: 0, tronco: 4}, {t: 58.83, d: 0.06, rot: 5}, {t: 59.2, d: 0.06, rot: -4}], s: [{t: 0, ...S1, ...desespero, ...esq, ...espalmaS, rot: -7}, {t: 56.38, d: 0.12, ...duvida, ...esq, olho: 1.1, l: [-170, -230], ml: "punho", al: 60, rot: 8}, {t: 57, d: 0.12, ...aflito, ...esq, ...espalmaS, suor: true}, {t: 58.3, d: 0.12, ...desespero, ...cam, rot: -6}, {t: 58.9, d: 0.1, ...desespero, ...esq, oy: 0.6, rot: 4}]},
  {t: 59.6, lugar: q, ...duo(545, 1.85, 0.35), p: [{t: 0, ...P1, ...cismao, ...dir, ...cintL, r: [215, 30], ar: 20, rot: 5}, {t: 60.55, d: 0.12, ...nojao, ...dir, rot: -6}, {t: 61.1, d: 0.12, ...encarao, ...dir, rot: 8}, {t: 61.8, d: 0.12, ...debochao, ...cam, ...pincaL, rot: -6}, {t: 62.65, d: 0.1, ...arregala, ...cam, ...pincaL, rot: 7}, {t: 63.35, d: 0.12, ...cismao, ...dir, rot: 0}], s: [{t: 0, ...S1, ...caida, ...bobo, ...esq}, {t: 60.7, d: 0.12, ...aflito, ...esq, suor: true, rot: -5}, ...take(62.7, arregala, {...esq, ...espalmaS, suor: true})]},
  {t: 63.59, lugar: q, ...duo(565, 1.85, 0.2), p: [{t: 0, ...P1, ...cismao, ...dir, ...pincaL, ...colherBaixa}, {t: 64.1, d: 0.12, ...debochao, ...dir, rot: 7}], s: [{t: 0, ...S1, ...desespero, ...cam, l: [-200, -20], ml: "apontar", al: 0, ...cintR, suor: true, rot: -10}, {t: 63.95, d: 0.12, rot: 10, dir: 0.5}, {t: 64.3, d: 0.12, rot: -9, dir: -0.4}]},
  {t: 64.56, lugar: q, cam: [480, 760, 1.35], ate: [470, 750, 1.75], p: [{t: 0, ...em(280), ...debochao, ...dir, l: [-215, -250], ml: "pinca", al: -10, ...colherBaixa, tronco: 6}, {t: 65.05, d: 0.1, ...arregala, ...dir, l: [-240, -290], rot: 7}, {t: 65.52, d: 0.12, ...encarao, ...cam, ...ouve, rot: -13, tronco: 0}, {t: 66.05, d: 0.1, ...debochao, ...cam, l: [-250, -140], ml: "apontar", al: -40, rot: 8}], s: [{t: 0, ...S0, ...aflito, ...espalmaS, suor: true, rot: 8}, {t: 64.85, d: 0.12, ...desespero, ...esq, rot: -8, suor: true}, {t: 65.2, d: 0.12, rot: 7}, {t: 66, ...desespero, ...cam, rot: 0, suor: true}]},
  {t: 66.63, lugar: q, ...duo(565, 1.8, 0.25), p: [{t: 0, ...P1, ...encarao, ...dir, ...cintL, ...colherBaixa}, {t: 67.2, d: 0.12, ...debochao, ...cam, rot: -7}, {t: 67.9, d: 0.12, ...cismao, ...dir, rot: 5}], s: [{t: 0, ...S1, ...desespero, ...cam, l: [-200, -20], ml: "apontar", al: 0, ...cintR, suor: true, rot: 10}, {t: 67, d: 0.12, rot: -10, dir: -0.5}, {t: 67.35, d: 0.12, rot: 9, dir: 0.4}, {t: 67.75, d: 0.12, rot: -6}]},
  {t: 68.4, lugar: q, ...duo(545, 1.8, 0.35), p: [{t: 0, ...P1, ...cismao, ...cam, ...cintL, ...colherBaixa}, ...take(68.52, arregala), {t: 69.0, d: 0.14, ...encarao, ...cam, rot: 5}, {t: 69.35, d: 0.1, ...seguraForte, ...cam, ...tampaBoca, treme: 4, tronco: 5}, {t: 69.75, d: 0.1, ...gargalha, dir: -0.5, treme: 4, rot: -12}, {t: 70.12, d: 0.1, ...seguraForte, ...dir, treme: 0, ...cintL, rot: 0}], s: [{t: 0, ...S1, ...caida, ...aflito, ...esq, suor: true}, {t: 69.1, d: 0.12, ...desespero, ...cam, rot: 5, suor: true}, {t: 69.8, d: 0.12, ...duvida, ...esq, rot: -6}]},
  {t: 70.36, lugar: q, ...medio(500, 1.5), p: [{t: 0, ...em(270), ...sabio, ...dir, ...cintL, r: mao(270, 440, 800), ar: 60}, {t: 71.5, d: 0.6, r: mao(270, 470, 770)}, {t: 72.46, d: 0.12, ...debochao, ...cam, rot: -6}, {t: 73.7, d: 0.12, ...sabio, ...dir, rot: 5}, {t: 74.6, d: 0.12, ...cismao, ...dir, tronco: 6}], s: [{t: 0, ...S0, ...arregala, ...esq, ...espalmaS, rot: -6}, {t: 70.72, d: 0.14, ...aflito, ...esq, ...caida, rot: 0}, {t: 71.6, ...contente, ...esq, oy: -0.1}, {t: 72.6, ...metido, ...esq, ...cintL, ...cintR}]},
  {t: 75.1, lugar: q, ...medio(470, 1.7), p: [{t: 0, ...em(270), ...sabio, ...dir, ...cintL, r: mao(270, 420, 770), ar: 50}, {t: 75.68, d: 0.1, ...debochao, ...dir, rot: 9, tronco: 6}, {t: 76.4, d: 0.12, ...encarao, ...dir, rot: -4}], s: [{t: 0, ...S0, ...contente}, ...take(75.95, arregala)]},
  {t: 76.88, lugar: q, ...duo(565, 1.6, 0.2), p: [{t: 0, ...P1, ...encarao, ...dir, ...cintL, ...colherBaixa}, {t: 77.7, d: 0.12, ...incredulo, ...dir, rot: 7}, {t: 78.3, d: 0.12, ...cismao, ...dir, rot: 0}, {t: 79.2, d: 0.12, ...debochao, ...cam, ...colherBaixa, ...cintL, rot: -6}], s: [{t: 0, ...S1, ...arregala, ...esq, ...espalmaS, rot: -5}, {t: 77.6, d: 0.12, ...duvida, ...esq, l: [-225, -190], ml: "aberta", al: 10}, {t: 78.72, d: 0.08, ...desespero, ...esq, ...espalmaS, rot: 9}, {t: 79.3, d: 0.12, ...incredulo, bs: 1.3, olho: 1.15, ...cam, rot: -8}]},
  {t: 80.5, lugar: q, ...duo(535, 1.8, 0.2), p: [{t: 0, ...P1, ...encarao, ...dir, ...cintL, ...colherBaixa}, {t: 81.4, d: 0.12, ...cismao, ...dir, ...naCabeca, rot: 7}, {t: 82, rot: -3}], s: [{t: 0, ...S1, ...caida, ...bobo, ...esq}, {t: 81.5, d: 0.12, ...duvida, ...esq, rot: 7}]},
  {t: 82.38, lugar: q, ...duo(550, 1.9, 0.25), p: [{t: 0, ...P1, ...incredulo, ...dir, ...naCabeca, bs: 1.2, rot: -8}, {t: 83.1, d: 0.12, ...debochao, ...cam, ...naCabeca, rot: 5}, {t: 83.66, d: 0.08, ...arregala, ...dir, ...naCabeca, est: 0.14, rot: 0}, {t: 84, d: 0.12, est: 0.06, rot: 7}], s: [{t: 0, ...S1, ...caida, ...duvida, ...esq}, {t: 83, d: 0.12, ...aflito, ...cam, rot: -6}, {t: 83.75, d: 0.1, ...arregala, ...esq, tronco: 7}]},
  {t: 84.52, lugar: q, ...duo(540, 1.95, 0.35), p: [{t: 0, ...P1, ...cismao, ...dir, ...cintL, ...colherBaixa, rot: 8, tronco: 7}, {t: 85.3, d: 0.12, ...encarao, ...dir, rot: -6, tronco: 10}], s: [{t: 0, ...S1, ...caida, ...bobo, ...esq, tronco: 5}, {t: 85.35, d: 0.12, ...desespero, ...esq, suor: true, tronco: 9}]},
  {t: 86.2, lugar: q, ...duo(565, 1.8, 0.2), p: [{t: 0, ...P1, ...encarao, ...dir, ...cintL, ...colherBaixa}, {t: 86.8, d: 0.12, ...cismao, ...cam, rot: -7}], s: [{t: 0, ...S1, ...desespero, ...cam, ...espalmaS, rot: -9}, {t: 86.65, d: 0.12, rot: 9}, {t: 87.1, d: 0.12, ...metido, ...cam, rot: 0}]},
  {t: 87.5, lugar: q, ...duo(540, 1.6, 0.2), p: [{t: 0, ...P1, ...debochao, ...cam, l: [-215, 60], ml: "aberta", al: -20, ...colherBaixa, rot: -5}, {t: 88.25, d: 0.14, ...encarao, ...cam, ...cintL}, {t: 88.65, d: 0.12, ...cismao, ...dir, rot: 6}], s: [{t: 0, ...SC, ...metido, ...cam}, {t: 88.3, ...bobo, ...esq}]},
  {t: 88.96, lugar: q, ...duo(545, 1.75, 0.35), p: [{t: 0, ...P1, ...incredulo, ...dir, ...cintL, ...colherBaixa}, {t: 89.7, d: 0.12, ...nojao, ...dir, ...guidao}, {t: 90.1, d: 0.08, ...acelera, ...cam, ...guidao, treme: 5, tronco: 7, rot: -10}, {t: 90.5, d: 0.1, rot: 10}, {t: 90.98, d: 0.1, ...furia, ...dir, treme: 0, rot: 4}], s: [{t: 0, ...SC, ...bobo, ...esq}, {t: 90.15, d: 0.1, ...apaixonado, ...esq, rot: 6}, {t: 90.6, d: 0.1, rot: -5}, {t: 91.1, d: 0.12, ...metido, ...cam, rot: 0}]},
  {t: 91.48, lugar: q, cam: [600, 760, 1.35], ate: [600, 760, 1.5], p: [{t: 0, ...P0, ...encarao, ...dir}, {t: 92.4, d: 0.12, ...seguraForte, ...cam, ...tampaBoca, treme: 3}, {t: 93.5, ...nojao, ...dir, ...cintL, treme: 0}, {t: 95.4, d: 0.12, ...debochao, ...cam}], s: [{t: 0, ...S0, ...metido, ...cam, ...cintR, l: [-60, 170], ml: "joinha", al: 0}, {t: 92.1, d: 0.12, ...apaixonado, ...cam, l: [-215, -40], r: [215, -40], ml: "aberta", mr: "aberta", al: -15, ar: 15, rot: 7}, {t: 93.4, d: 0.12, ...gargalha, ...cam, rot: -8}, {t: 95.1, d: 0.12, ...metido, ...cam, ...cruzado, rot: 7}, {t: 96, d: 0.12, ...apaixonado, ...cam, rot: -4}]},
  {t: 96.76, lugar: q, ...duo(545, 1.85, 0.35), p: [{t: 0, ...P1, ...nojao, boca: "lingua", ...cam, ...cintL, ...colherBaixa, rot: -7}, {t: 97.1, d: 0.12, ...incredulo, bs: 1.3, ...dir, rot: 7}, {t: 98.1, d: 0.12, ...cismao, ...dir, rot: -7, tronco: 6}, {t: 98.95, d: 0.1, ...arregala, ...dir, rot: 5}, {t: 99.45, d: 0.12, ...debochao, ...cam, tronco: 0}], s: [{t: 0, ...S1, ...metido, ...esq, ...cruzado}, {t: 98, d: 0.14, ...apaixonado, ...cam, rot: 6}, {t: 98.9, d: 0.14, ...metido, ...esq, rot: -5}]},
  {t: 99.77, lugar: q, ...duo(560, 1.8, 0.25), p: [{t: 0, ...P1, ...debochao, ...cam, ...cintL, ...colherBaixa}, {t: 99.99, d: 0.06, ...encarao, ...cam, rot: 5}, {t: 100.17, d: 0.06, rot: -4}, {t: 100.33, d: 0.06, rot: 5}, {t: 100.6, d: 0.12, ...cismao, ...dir}], s: [{t: 0, ...S1, ...metido, ...cam, ...cruzado, rot: 6}, {t: 100.2, d: 0.12, ...gargalha, ...cam, rot: -7}]},
  {t: 100.92, lugar: q, ...duo(545, 1.95, 0.15), p: [{t: 0, ...P1, ...encarao, dir: -0.8, ox: -0.8, ...cintL, ...colherBaixa}, {t: 101.35, d: 0.12, ...cismao, ...cam, est: -0.1}], s: [{t: 0, ...S1, ...metido, ...cam, ...cruzado}, {t: 101.4, d: 0.12, ...bobo, ...esq}]},
  {t: 101.86, lugar: q, cam: [560, 740, 1.4], ate: [565, 740, 1.75], ordem: ["s", "p"], p: [{t: 0, ...em(290), ...cismao, ...dir, ...cintL, r: [255, -110], ar: 16, tronco: 5}, {t: 102.38, d: 0.1, ...debochao, ...dir, rot: 7}, {t: 102.98, d: 0.08, ...furia, ...dir, olho: 1.25, est: 0.12, bs: 1.6, r: [300, 60], ar: 74, tronco: 13, treme: 4, rot: 4}, {t: 103.6, d: 0.14, est: 0, treme: 0}], s: [{t: 0, ...S0, ...metido, ...esq}, {t: 102.4, ...duvida, ...esq}, ...take(103.02, arregala, {...esq, l: [-215, -190], r: [215, -190], ml: "aberta", mr: "aberta", al: -8, ar: 8, tronco: 10, suor: true})]},
  {t: 104.2, lugar: q, ordem: ["s", "p"], ...perto(330, 1.5), p: [{t: 0, ...em(320), ...debochao, ...cam, ...cintL, ...colherBaixa}, ...joinha(104.5)], s: [{t: 0, ...em(830), ...desespero, ...esq, suor: true}]},
];
