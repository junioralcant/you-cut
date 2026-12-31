import type {Chave} from "./motor";
import type {Clima} from "./luz";
import type {Quem} from "./Boneco";
import {acelera, apaixonado, arregala, bobo, cam, cintL, cintR, cismao, colherAlta, colherBaixa, contente, debochao, desespero, dir, duvida, em, encarao, espalmaS, esq, furia, gargalha, guidao, maos, metido, nojao, pensa, queixo, sabio, seguraForte, semPapel, take, tampaBoca, type Cam} from "./poses";
import {cuspida, escarra, joinha, jogada, mordeMao} from "./gestos";
export type Lugar = "terreno";
export type Tomada = {t: number; lugar: Lugar; p?: Chave[]; s?: Chave[]; ordem?: [Quem, Quem]; cam?: Cam; ate?: Cam; frente?: string; aperto?: number; luz?: Clima};
export type Efeito = {tipo: "tremor" | "poeira" | "acena"; de: number; ate: number; forca?: number; x?: number; y?: number; mao?: "l" | "r"; quem?: Quem};
// RASCUNHO gerado por rascunho.py: revisar legendas, caras, cenário e adesivos
// segundos antes do áudio original; Raiz e Filme somam na frente, e o áudio final é atrasado nisso
export const PRE = 0.4;
export const CONFIG = {duracao: 74.6, fim: 74.6, modal: 71.32, modalCobre: false, assinatura: "@anima.nos", recuo: 0.785};
export const TITULO = {ate: 10.9, texto: "O pedreiro construindo uma garagem pro dono de uma Toro."};
export const COR: Record<Quem, string> = {p: "#fff", s: "#FFE14D"};
export const BATIDAS: number[] = [6.72, 6.9, 38.95, 39.09];
export const CUSPIDAS: ReturnType<typeof cuspida>[] = [];
export const JOGADA: ReturnType<typeof jogada> | null = null;
export const BALOES: {de: number; ate: number; tipo: string; x: number; y: number; k?: number}[]  = [
  {de: 6.0, ate: 9.1, tipo: "garagem", x: 578, y: 415, k: 0.5}, {de: 17.4, ate: 19.4, tipo: "bruta", x: 450, y: 450, k: 0.72}, {de: 21.05, ate: 22.4, tipo: "bruta", x: 580, y: 395, k: 0.62},
  {de: 48.4, ate: 50.1, tipo: "bruta", x: 580, y: 395, k: 0.62}, {de: 50.9, ate: 53.7, tipo: "enorme", x: 580, y: 385, k: 0.52}, {de: 57.1, ate: 58.3, tipo: "bruta", x: 580, y: 395, k: 0.62}, {de: 60.1, ate: 61.6, tipo: "naoE", x: 580, y: 395, k: 0.68},
];
export const LEG: [number, number, Quem, string, "grito"?][] = [
  [0.24, 1.55, "s", "Vai ser aí mesmo, viu, pedreiro?"],
  [2.04, 2.84, "p", "Então, aqui mesmo."],
  [2.86, 4.42, "p", "Eu já vi o material tudo aqui."],
  [4.44, 5.92, "p", "Aqui você vai querer fazer o quê?"],
  [5.94, 6.81, "s", "Uma garagem."],
  [7.5, 8.32, "p", "Uma garagem?"],
  [8.34, 8.81, "s", "Isso."],
  [10.86, 11.69, "p", "Qual o seu carro?"],
  [11.84, 12.67, "s", "É uma Toro."],
  [12.95, 13.9, "p", "Opa!"],
  [14.42, 15.16, "s", "Foi aí, Pedro?"],
  [15.68, 16.72, "p", "Seu carro é o quê?"],
  [16.76, 17.26, "s", "É uma Toro."],
  [17.28, 18.17, "s", "Eu gosto de caminhonete."],
  [19.52, 20.79, "p", "Você gosta de quê?"],
  [20.92, 21.75, "s", "De caminhonete."],
  [22.42, 23.7, "p", "E comprou uma Toro?"],
  [23.72, 25.62, "p", "Gosta de caminhonete e comprou uma Toro?"],
  [25.64, 26.82, "s", "Com certeza, é uma máquina, né?"],
  [28.16, 29.27, "p", "Quem é uma máquina?"],
  [29.42, 30.01, "s", "A Toro."],
  [30.3, 31.51, "p", "Você é um touro?"],
  [31.6, 32.38, "s", "É o carro."],
  [32.4, 33.2, "p", "Não, o carro."],
  [33.22, 34.55, "p", "Você tem uma Toro."],
  [34.66, 35.25, "s", "Isso."],
  [36.4, 38.13, "p", "Mas você parece que é touro também."],
  [38.28, 38.76, "p", "Pronto."],
  [39.5, 41.67, "p", "Pra fazer aqui a caminhonete."],
  [41.78, 43.48, "s", "É, tem que comportar um carro grande desse."],
  [43.5, 44.36, "p", "Um carro grande?"],
  [44.38, 45.28, "p", "Que carro grande?"],
  [45.3, 46.17, "p", "Qual é o carro?"],
  [46.26, 46.91, "s", "É Toro."],
  [47.58, 49.36, "p", "E você gosta de caminhonete?"],
  [49.38, 50.05, "s", "Com certeza."],
  [50.26, 51.88, "p", "E você quer uma garagem grande pra"],
  [51.9, 53.73, "p", "quando você comprar uma caminhonete?"],
  [53.78, 55.03, "s", "Não, pra colocar minha Toro."],
  [56.1, 57.91, "p", "Você já tem a caminhonete?"],
  [58.1, 59, "s", "Tenho a Toro."],
  [59.02, 61.11, "p", "E você chama a Toro de caminhonete?"],
  [61.28, 62.04, "s", "Carrão, né?"],
  [62.46, 64.22, "p", "Eita, filho da peste..."],
  [64.26, 64.95, "s", "Vai ficar quanto?"],
  [65.92, 66.53, "p", "Como assim?"],
  [66.66, 68.92, "p", "Você quer que eu faça as portas largas pra"],
  [68.94, 70.98, "p", "quando você descer do carro você já desce..."],
];
export const EFEITOS: Efeito[] = [{tipo: "tremor", de: 13.78, ate: 14, forca: 13}, {tipo: "poeira", de: 13.78, ate: 14.4, x: 150, y: 1410}, {tipo: "tremor", de: 18.22, ate: 18.42, forca: 11}, {tipo: "poeira", de: 18.22, ate: 18.8, x: 420, y: 1400}, {tipo: "poeira", de: 12.05, ate: 12.6, x: 640, y: 1310}];
// câmera afastada: os dois de corpo inteiro o vídeo todo
const C = (z = 1.16, dz = 0.05): {cam: Cam; ate: Cam} => ({cam: [570, 850, z], ate: [570, 847, z + dz]});
const o = "terreno" as const, P = {...em(330), ...cintL, ...colherBaixa}, S = {...em(830), ...semPapel, ...esq};
const agacha = {pernas: "agacha" as const, y: 853}, pe = {pernas: "pe" as const, y: em(330).y, tronco: 0};
type M2 = [number, number];
const aponta = {r: [285, 0] as M2, mr: "punho" as const, ar: 70}, apCarro = {r: [285, 190] as M2, mr: "punho" as const, ar: 100};
const abre = {l: [-232, -60] as M2, r: [232, -60] as M2, ml: "aberta" as const, mr: "aberta" as const, al: -20, ar: 20}, abreP = {...abre, mr: "punho" as const, ar: 16}, peito = {l: [20, 170] as M2, ml: "aberta" as const, al: 60};
const indica = {l: [-222, -80] as M2, ml: "apontar" as const, al: -10}, joia = {l: [-60, 180] as M2, ml: "joinha" as const, al: 0}, carro = {l: [-230, 230] as M2, ml: "apontar" as const, al: -100}, chao = {l: [-200, 330] as M2, ml: "apontar" as const, al: -160};
const cab = {l: [-190, -230] as M2, r: [190, -230] as M2, ml: "aberta" as const, mr: "aberta" as const, al: 30, ar: -30}, alto = {l: [-200, -330] as M2, r: [215, -330] as M2, ml: "aberta" as const, mr: "punho" as const, al: -12, ar: 12};
// abertura: bate a colher na borda da lata, no som de 0,00 s
const BATE = {r: [-40, 330] as M2, mr: "punho" as const, ar: -116, tronco: -12, rot: -10};
// na lata, com as pernas para fora
const LA = {x: 150, y: 868, pernas: "livre" as const, pj: [[-190, 420], [-300, 610], [190, 420], [300, 610]] as M2[]};
const DE = {x: 240, y: 988, pernas: "livre" as const, pj: [[-170, 500], [-360, 450], [-170, 570], [-370, 580]] as M2[], tronco: 80, l: [150, 250] as M2, ml: "aberta" as const, al: 90, r: [190, -110] as M2, mr: "punho" as const, ar: 0};
export const TOMADAS: Tomada[] = [
  // GANCHO: bate a colher na lata (0,00 s) enquanto o dono chega andando
  {t: -0.4, lugar: o, ...C(1.24, 0.03), p: [{t: 0, ...P, ...agacha, ...acelera, ...esq, oy: 0.6, r: [215, 40], ar: 18, tronco: -4, rot: -6}, {t: -0.34, d: 0.16, r: [235, -130], ar: 34, tronco: 6, rot: 5}, {t: -0.08, d: 0.08, ...BATE}, {t: 0.02, d: 0.04, ...arregala, ...esq, oy: 0.6, treme: 9, est: -0.1}, {t: 0.14, d: 0.14, r: [-20, 270], ar: -96, est: 0.1, treme: 5}, {t: 0.34, d: 0.12, ...encarao, ...dir, ...colherBaixa, treme: 0, tronco: 0, rot: 7}, {t: 0.62, d: 0.1, ...arregala, ...cam, ...abreP, est: 0.14, rot: -7}, {t: 0.98, d: 0.12, ...furia, ...dir, ...cintL, ...colherBaixa, est: -0.05, tronco: 7, rot: 8}, {t: 1.4, d: 0.1, ...encarao, ...cam, rot: -7, tronco: 0}], s: [{t: 0, ...S, ...em(1010), ...contente, pernas: "anda"}, {t: -0.38, d: 0.6, ...em(830)}, {t: 0.24, d: 0.1, pernas: "pe", ...metido, ...esq, ...cintR, ...chao, tronco: -7, rot: 6}, {t: 1.1, d: 0.12, ...debochao, ...esq, ...joia, tronco: 0, rot: -6}]},
  {t: 1.75, lugar: o, ...C(1.18), p: [{t: 0, ...P, ...agacha, ...encarao, ...dir}, {t: 1.95, d: 0.22, ...pe, ...cismao, ...dir, rot: 5}, {t: 2.9, d: 0.12, ...sabio, ...cam, ...abreP, rot: -6}, {t: 3.65, d: 0.12, ...debochao, ...dir, ...cintL, ...colherBaixa, rot: 5}, {t: 4.46, d: 0.12, ...cismao, ...dir, ...aponta, tronco: 5, rot: 7}, {t: 5.3, d: 0.12, ...encarao, ...dir, rot: -4}], s: [{t: 0, ...S, ...contente}, {t: 3.0, d: 0.14, ...bobo, ...cam, rot: 5}, {t: 4.6, d: 0.14, ...metido, ...esq, rot: -5}, {t: 5.9, d: 0.12, ...apaixonado, ...cam, ...abre, rot: 6}]},
  {t: 6.5, lugar: o, ...C(1.14), p: [{t: 0, ...P, ...cismao, ...cam}, {t: 7.42, d: 0.12, ...arregala, ...dir, ...colherAlta, rot: -6}, {t: 8.4, d: 0.12, ...cismao, ...dir, ...cintL, ...colherBaixa, rot: 5}], s: [{t: 0, ...S, ...apaixonado, ...abre}, {t: 7.3, d: 0.14, ...bobo, ...esq, ...semPapel}, {t: 8.3, d: 0.1, ...metido, ...esq, ...joia, rot: 7}]},
  // escarrada
  {t: 9.0, lugar: o, ...C(1.25, 0.03), p: [{t: 0, ...P, ...pensa, ...cam}, ...escarra(9.3, 9.82), {t: 10.2, d: 0.14, ...encarao, ...dir}, {t: 10.56, d: 0.12, ...cismao, ...dir, ...aponta, inf: 0, tronco: 6, rot: 7}], s: [{t: 0, ...S, ...contente}, {t: 9.5, d: 0.12, ...nojao, ...esq, ...espalmaS, tronco: 6, rot: 5}, {t: 10.4, d: 0.14, ...metido, ...esq, ...semPapel, tronco: 0, rot: -5}]},
  // a Toro chega
  {t: 11.3, lugar: o, ...C(1.12, 0.03), p: [{t: 0, ...P, ...cismao, ...dir}, {t: 11.6, d: 0.12, ...encarao, ...dir, oy: 0.4}, {t: 12.1, d: 0.1, ...arregala, ...dir, ...abreP, est: 0.18, oy: 0.4, rot: -7}, {t: 12.55, d: 0.14, ...desespero, ...dir, ...abreP, tronco: -8, rot: 7}], s: [{t: 0, ...S, ...metido, ...cam}, {t: 11.8, d: 0.12, ...metido, ...esq, ...carro, rot: -6}, {t: 12.3, d: 0.12, ...apaixonado, ...cam, ...joia, rot: 7}]},
  // tropeça e entala na lata
  {t: 12.88, lugar: o, ...C(1.16, 0.03), p: [{t: 0, ...P, ...desespero, ...dir, ...abreP, pernas: "corre", tronco: -12}, {t: 13.0, d: 0.35, x: 240, y: 690, ...alto, tronco: -22, rot: 10}, {t: 13.4, d: 0.12, ...LA, x: 180, y: 620, ...arregala, ...cam, ...alto, tronco: -6, rot: -8}, {t: 13.58, d: 0.2, x: 150, y: 868, tronco: 0}, {t: 13.8, d: 0.07, y: 905, est: -0.2, rot: 6}, {t: 13.92, d: 0.14, y: 868, est: 0.14, rot: -8}, {t: 14.2, d: 0.14, ...desespero, ...cam, ...abreP, rot: 6}, {t: 15.0, d: 0.12, ...furia, ...cam, l: [-190, 330], ml: "punho", al: -110, r: [200, 330], ar: 150, treme: 3, rot: -6}, {t: 15.6, d: 0.12, ...cismao, ...dir, ...colherAlta, treme: 0, rot: 8}, {t: 16.3, d: 0.12, ...encarao, ...dir, rot: -5}], s: [{t: 0, ...S, ...contente}, ...take(13.1, arregala, {...esq, ...abre}), ...take(13.8, desespero, {...esq, ...cab, tronco: 5}), {t: 14.4, d: 0.12, ...duvida, ...esq, ...semPapel, tronco: -8, rot: -6}, {t: 15.6, d: 0.14, ...bobo, ...esq, tronco: 0}, {t: 16.72, d: 0.12, ...metido, ...cam, ...joia, rot: 7}]},
  {t: 17.22, lugar: o, ...C(1.14), p: [{t: 0, ...LA, ...colherAlta, l: [-190, 330], ml: "punho", al: -110, ...cismao, ...dir}, {t: 17.7, d: 0.12, ...furia, ...cam, l: [-200, 300], r: [210, 300], ar: 150, treme: 4, rot: -6}, {t: 18.0, d: 0.24, ...DE, ...arregala, ...dir, treme: 0, rot: -64}, {t: 18.25, d: 0.08, est: -0.16, y: 1008}, {t: 18.4, d: 0.14, ...desespero, ...dir, y: 988, rot: -70}, {t: 19.0, d: 0.12, ...nojao, ...dir, rot: -62}, {t: 19.46, d: 0.12, ...cismao, ...dir, rot: -72}], s: [{t: 0, ...S, ...apaixonado, ...cam, ...peito, oy: -0.4, rot: -6}, ...take(18.25, arregala, {...esq, oy: 0.8, ...abre}), {t: 19.3, d: 0.14, ...bobo, ...esq, oy: 0.7, ...semPapel, tronco: -5}]},
  // levanta e chuta a lata
  {t: 20.0, lugar: o, ...C(1.16), p: [{t: 0, ...DE, ...furia, ...dir, rot: -64}, {t: 20.02, d: 0.26, ...em(330), pernas: "pe", tronco: 0, rot: 6, ...cintL, ...colherBaixa}, {t: 20.4, d: 0.12, ...cismao, ...dir, tronco: 6, rot: -5}, {t: 21.3, d: 0.12, ...encarao, ...cam, tronco: 0}, {t: 21.8, d: 0.12, ...nojao, ...dir, rot: 6}], s: [{t: 0, ...S, ...bobo, oy: 0.6}, {t: 20.2, d: 0.12, ...arregala, ...esq, rot: 5}, {t: 20.86, d: 0.12, ...apaixonado, ...cam, ...peito, oy: -0.5, rot: -7}]},
  {t: 22.36, lugar: o, ...C(1.2, 0.07), p: [{t: 0, ...P, ...cismao, ...dir, ...apCarro, tronco: 5, rot: 6}, {t: 23.7, d: 0.1, ...arregala, ...dir, l: [-230, 60], ml: "aberta", al: -20, ...colherAlta, tronco: 0, rot: -7}, {t: 24.7, d: 0.12, ...furia, ...dir, ...apCarro, tronco: 8, rot: 7}], s: [{t: 0, ...S, ...contente}, {t: 23.0, d: 0.14, ...metido, ...cam, ...joia, rot: 5}, {t: 24.1, d: 0.12, ...bobo, ...esq, ...semPapel}, {t: 24.9, d: 0.12, ...duvida, ...esq, rot: -6}]},
  {t: 25.6, lugar: o, ...C(1.14), p: [{t: 0, ...P, ...encarao, ...dir}, {t: 26.3, d: 0.14, ...nojao, ...cam, rot: -7}, {t: 26.95, d: 0.14, ...seguraForte, dir: -0.4, ox: -0.3, ...tampaBoca, treme: 2.5, tronco: 5, rot: 5}, {t: 27.9, d: 0.12, ...cismao, ...dir, ...cintL, treme: 0, tronco: 0}], s: [{t: 0, ...S, ...metido, ...cam, ...abre, rot: -6}, {t: 26.2, d: 0.12, ...debochao, ...esq, ...cintR, ...carro, rot: 6}, {t: 27.0, d: 0.12, ...metido, ...cam, ...joia, rot: -5}]},
  {t: 28.12, lugar: o, ...C(1.2), p: [{t: 0, ...P, ...cismao, ...dir, tronco: 7, rot: 7}, {t: 29.3, d: 0.12, ...encarao, ...dir, rot: -4}, {t: 30.24, d: 0.12, ...debochao, ...dir, ...aponta, tronco: 6, rot: 6}, {t: 30.95, d: 0.1, ...arregala, ...dir, oy: -0.4, rot: -6}], s: [{t: 0, ...S, ...bobo}, {t: 29.36, d: 0.1, ...apaixonado, ...cam, ...carro, rot: -7}, {t: 30.3, d: 0.14, ...bobo, ...esq, ...semPapel}, {t: 30.95, d: 0.12, chif: 0.75, ...arregala, ...cam, oy: -0.9}, {t: 31.5, d: 0.12, ...duvida, ...esq, ...carro, rot: 6}]},
  {t: 32.36, lugar: o, ...C(1.16), p: [{t: 0, ...P, ...debochao, ...cam, ...abreP, rot: -6}, {t: 33.15, d: 0.12, ...sabio, ...dir, ...cintL, ...apCarro, rot: 6}, {t: 34.0, d: 0.1, ...arregala, ...dir, ...colherAlta, rot: -5}, {t: 34.7, d: 0.14, ...encarao, ...dir}], s: [{t: 0, ...S, ...duvida, chif: 0.75}, {t: 32.6, d: 0.14, ...contente, ...esq, chif: 0}, {t: 34.6, d: 0.1, ...metido, ...esq, ...joia, rot: 7}]},
  // parece que é touro também
  {t: 35.7, lugar: o, ...C(1.2, 0.07), p: [{t: 0, ...P, ...pensa, ...cam, ...queixo}, {t: 36.1, d: 0.12, ...cismao, ...dir, tronco: 6, rot: 7}, {t: 37.36, d: 0.12, ...debochao, ...dir, ...abreP, l: [-150, -380], ml: "apontar", al: -18, r: [170, -360], tronco: 0, rot: -6}, {t: 38.24, d: 0.12, ...gargalha, ...cam, ...cintL, ...colherBaixa, rot: 5}], s: [{t: 0, ...S, ...contente}, {t: 36.8, d: 0.14, ...bobo, ...esq}, {t: 37.52, d: 0.12, chif: 0.9, est: 0.1}, {t: 37.66, d: 0.12, ...arregala, ...cam, oy: -0.9, rot: 6}, {t: 38.4, d: 0.12, ...desespero, ...esq, ...cab, rot: -6}]},
  {t: 39.3, lugar: o, ...C(1.14), p: [{t: 0, ...P, ...debochao, ...cam, ...abreP, rot: -5}, {t: 40.3, d: 0.12, ...sabio, ...dir, l: [-240, 60], ml: "aberta", al: -30, rot: 6}, {t: 41.3, d: 0.12, ...cismao, ...dir, ...cintL, ...colherBaixa}, {t: 42.4, d: 0.12, ...arregala, ...dir, oy: 0.4, rot: -5}], s: [{t: 0, ...S, ...duvida}, {t: 41.7, d: 0.12, ...metido, ...esq, ...carro, rot: -6}, {t: 42.4, d: 0.12, ...apaixonado, ...cam, ...abre, est: 0.06, rot: 6}]},
  {t: 43.46, lugar: o, ...C(1.22, 0.07), p: [{t: 0, ...P, ...arregala, ...dir, ...apCarro, tronco: 5, rot: 6}, {t: 44.34, d: 0.1, ...furia, ...dir, ...abreP, rot: -7}, {t: 45.26, d: 0.12, ...encarao, ...dir, ...cintL, ...aponta, tronco: 9, rot: 6}, {t: 46.2, d: 0.12, ...cismao, ...dir, ...colherBaixa, tronco: 0}], s: [{t: 0, ...S, ...metido, ...cam, ...abre}, {t: 43.7, d: 0.12, ...bobo, ...esq, ...semPapel}, {t: 44.5, d: 0.12, ...arregala, ...esq, tronco: 5}, {t: 46.2, d: 0.1, ...contente, ...cam, ...joia, tronco: 0, rot: 7}]},
  {t: 47.1, lugar: o, ...C(1.16), p: [{t: 0, ...P, ...nojao, ...cam, rot: -6}, {t: 47.9, d: 0.1, ...arregala, ...dir, l: [-235, -20], ml: "aberta", al: -20, rot: 7}, {t: 48.8, d: 0.12, ...debochao, ...dir, tronco: 6, rot: -4}], s: [{t: 0, ...S, ...contente}, {t: 48.2, d: 0.14, ...apaixonado, ...cam, oy: -0.6, rot: 6}, {t: 49.36, d: 0.1, ...metido, ...esq, ...peito, rot: -7}]},
  {t: 50.2, lugar: o, ...C(1.12, 0.07), p: [{t: 0, ...P, ...cismao, ...dir, rot: 5}, {t: 51.05, d: 0.12, ...sabio, ...cam, ...alto, rot: -5}, {t: 51.9, d: 0.12, ...debochao, ...dir, ...cintL, ...colherBaixa, rot: 6}, {t: 52.9, d: 0.12, ...debochao, ...dir, ...aponta, tronco: 6, rot: -5}], s: [{t: 0, ...S, ...bobo}, {t: 51.2, d: 0.14, ...apaixonado, ...cam, oy: -0.9, rot: 6}, {t: 52.7, d: 0.14, ...duvida, ...esq, rot: -5}]},
  {t: 53.72, lugar: o, ...C(1.16), p: [{t: 0, ...P, ...cismao, ...dir}, {t: 54.3, d: 0.12, ...encarao, ...dir}, {t: 54.9, d: 0.12, ...furia, ...cam, rot: 5}], s: [{t: 0, ...S, ...duvida, ...espalmaS, rot: 6}, {t: 54.25, d: 0.12, ...apaixonado, ...esq, ...cintR, ...carro, rot: -7}]},
  // morde a mão de raiva, com a colher no alto
  {t: 55.05, lugar: o, ...C(1.26, 0.03), p: [{t: 0, ...P, ...furia, ...cam, ...colherAlta}, ...mordeMao(55.42, 56.0), {t: 56.06, d: 0.1, ...debochao, ...cam, ...cintL, ...colherBaixa, treme: 0, tronco: 5, rot: 9}, {t: 57.0, d: 0.12, ...cismao, ...dir, ...aponta, rot: 6}, {t: 57.95, d: 0.12, ...encarao, ...dir, ...colherBaixa, tronco: 0}], s: [{t: 0, ...S, ...contente}, {t: 55.5, d: 0.1, ...desespero, ...esq, ...abre, tronco: 7}, {t: 56.4, d: 0.14, ...bobo, ...esq, ...semPapel, tronco: 0}, {t: 58.04, d: 0.12, ...metido, ...cam, ...joia, rot: 6}]},
  {t: 59.0, lugar: o, ...C(1.18), p: [{t: 0, ...P, ...cismao, ...dir, tronco: 6, rot: 6}, {t: 59.9, d: 0.1, ...arregala, ...dir, ...apCarro, tronco: 3, rot: -7}, {t: 60.6, d: 0.12, ...nojao, ...cam, ...abreP, tronco: 0, rot: 6}, {t: 61.3, d: 0.14, ...seguraForte, ...cam, ...cintL, ...colherBaixa}, {t: 62.36, d: 0.14, ...nojao, dir: -0.6, ox: -0.5, l: [-30, -200], ml: "aberta", al: 40, rot: -8}], s: [{t: 0, ...S, ...metido}, {t: 60.2, d: 0.12, ...duvida, ...esq, rot: 5}, {t: 61.24, d: 0.1, ...apaixonado, ...cam, ...abre, rot: -7}, {t: 62.2, d: 0.14, ...contente, ...esq, ...semPapel}]},
  {t: 63.5, lugar: o, ...C(1.14), p: [{t: 0, ...P, ...pensa, ...cam, ...queixo, rot: 5}, {t: 64.3, d: 0.12, ...debochao, ...cam, rot: -6}, {t: 64.95, d: 0.12, ...cismao, ...dir, ...cintL, rot: 5}, {t: 65.5, d: 0.1, ...arregala, ...dir, ...abreP, rot: -6}], s: [{t: 0, ...S, ...contente, l: [-200, 0], ml: "pinca", al: -8, rot: -6}, {t: 64.3, d: 0.12, ...duvida, ...esq, rot: 6}, {t: 65.6, d: 0.12, ...bobo, ...esq, ...semPapel}]},
  // as portas largas: os chifres crescem e o pedreiro tem que abaixar
  {t: 66.6, lugar: o, ...C(1.1, 0.1), p: [{t: 0, ...P, ...debochao, ...dir, ...aponta, tronco: 5, rot: 6}, {t: 67.15, d: 0.14, ...sabio, ...dir, oy: -0.5, ...alto, tronco: 0, rot: -5}, {t: 68.1, d: 0.12, ...gargalha, ...cam, ...abreP, rot: 6}, {t: 68.85, d: 0.12, ...debochao, ...dir, rot: -6}, {t: 69.45, d: 0.16, ...arregala, ...dir, oy: -0.6, ...agacha, ...cintL, ...colherBaixa, tronco: -6, rot: 6}, {t: 70.1, d: 0.12, ...debochao, ...cam, rot: -6}, {t: 70.7, d: 0.12, ...gargalha, ...cam, rot: 7}], s: [{t: 0, ...S, ...bobo}, {t: 67.3, d: 0.2, chif: 1, ...arregala, ...cam, oy: -0.9}, {t: 68.05, d: 0.2, chif: 1.7, ...desespero, ...cam, oy: -0.9, ...cab, rot: 5}, {t: 68.9, d: 0.2, chif: 2.5, rot: -4}, {t: 69.5, d: 0.2, ...arregala, ...esq, ...abre, rot: -16, tronco: -5}, {t: 70.1, d: 0.2, rot: 10, tronco: 5}, {t: 70.7, d: 0.2, ...desespero, ...cam, rot: -8, tronco: 0}]},
  {t: 71.1, lugar: o, ordem: ["s", "p"], ...C(1.16, 0.04), p: [{t: 0, ...P, ...debochao, ...cam}, ...joinha(71.3)], s: [{t: 0, ...S, ...desespero, ...cab, chif: 2.5}]},
];
