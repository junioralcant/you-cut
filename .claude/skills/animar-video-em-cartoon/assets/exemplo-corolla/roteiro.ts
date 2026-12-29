import type {Chave} from "./motor";
import type {Clima} from "./luz";
import type {Quem} from "./Boneco";
import {acelera, apaixonado, arregala, bobo, cam, cintL, cismao, colherAlta, colherBaixa, contente, debochao, desespero, dir, duvida, em, encarao, espalmaS, esq, furia, gargalha, incredulo, maos, metido, nojao, pensa, pincaL, queixo, sabio, segredo, seguraForte, semPapel, take, tampaBoca, vazia, type Cam} from "./poses";
import {jogaColher, jogada, joinha, levantaColher, mordeMao} from "./gestos";
export type Lugar = "obra";
export type Tomada = {t: number; lugar: Lugar; p?: Chave[]; s?: Chave[]; ordem?: [Quem, Quem]; cam?: Cam; ate?: Cam; frente?: string; aperto?: number; luz?: Clima};
export type Efeito = {tipo: "tremor" | "poeira" | "acena"; de: number; ate: number; forca?: number; x?: number; y?: number; mao?: "l" | "r"; quem?: Quem};
export const CONFIG = {duracao: 130.2, fim: 130.2, modal: 127.0, modalCobre: false, assinatura: "@anima.nos", recuo: 0.785};
export const TITULO = {ate: 10.4, texto: "O pedreiro passando um orçamento para construir a garagem de um certo dono de Corolla."};
export const COR: Record<Quem, string> = {p: "#fff", s: "#FFE14D"};
export const BATIDAS: number[] = [8.51, 8.66, 8.82, 17.31, 17.52, 17.73, 25.5, 25.66, 25.85, 37.71, 37.85, 45.37, 45.52, 57.91, 58.12, 58.33, 66.41, 66.54, 66.67, 66.78, 66.89, 67, 67.11, 67.19, 86.09, 103.06, 103.24, 107.82, 107.96, 108.09, 118.66, 122.23, 122.38, 122.55, 122.69];
export const CUSPIDAS: {t: number; de: number[]; cai: number[]; ate: number}[] = [];
export const JOGADA: ReturnType<typeof jogada> | null = jogada(93.85, 330, {toques: [94.25, 94.65, 94.82, 95.15, 95.41], chute: 95.7});
// segundos do que muda no cenário
export const CENA = {carro: 14.35, risco: [47.3, 51.3], aparece: 62.45, toca: [[70.4, 72.4], [76.6, 77.7]], pega: 92.2, abre: 89.6, fundo: 97.4, guarda: 99.3, fecha: 100.65, aureola: [36.95, 45.95], amor: [111.4, 114.95, 119.9]};
const X = 580, Y = 330;
export const BALOES: {de: number; ate: number; tipo: string; x: number; y: number; k?: number}[] = ([
  [10.45, 11.9, "garagem", 0.62], [18.4, 21.4, "corolla", 0.8], [22.2, 24.9, "ano", 0.7], [27.85, 29.3, "amante", 0.8], [32.8, 35.05, "duas", 0.72], [35.15, 36.6, "varias", 0.72], [43.0, 45.2, "socio", 0.68],
  [54.0, 56.0, "cel2", 0.72], [59.9, 61.95, "casa", 0.72], [63.3, 66.4, "iphone", 0.58], [75.4, 76.5, "esposa", 0.68], [76.6, 77.65, "toca", 0.72], [77.75, 78.45, "esposa", 0.68], [78.55, 80.6, "menino", 0.7], [80.7, 81.7, "meninos", 0.7],
  [82.0, 83.4, "esposa", 0.68], [83.5, 85.75, "achou", 0.7], [85.95, 87.4, "lupa", 0.68], [100.7, 102.7, "sinal", 0.66], [109.9, 111.3, "varias", 0.68], [124.5, 126.9, "esposama", 0.72],
] as [number, number, string, number][]).map(([de, ate, tipo, k]) => ({de, ate, tipo, x: X, y: Y, k}));
export const LEG: [number, number, Quem, string, "grito"?][] = [
  [0, 1.62, "p", "Essa caixa aqui tá toda errada!"],
  [1.66, 2.86, "p", "Isso aqui vai pegar fogo!"],
  [2.9, 3.85, "s", "Chegou, né, pedreiro?"],
  [4.34, 6.05, "p", "Cheguei! Cheguei desde cedo aqui."],
  [6.16, 7.66, "s", "Quero fazer uma garagenzinha aqui, viu?"],
  [9.14, 10.09, "p", "Uma garagem?"],
  [10.2, 10.8, "s", "Isso."],
  [10.86, 12.01, "p", "Então você tem carro?"],
  [12.44, 12.96, "s", "Tenho."],
  [13.0, 14.27, "p", "Qual o modelo do seu carro?"],
  [14.3, 15.01, "s", "É um Corolla."],
  [18.3, 19.35, "p", "Você tem um Corolla?"],
  [20.02, 20.41, "s", "Sim."],
  [21.92, 23.41, "p", "É de 2022 pra cá?"],
  [23.62, 24.73, "s", "É, dos mais novos."],
  [27.24, 28.41, "p", "Então você tem amante."],
  [29.74, 30.51, "s", "Como é que você sabe?"],
  [31.06, 31.85, "p", "Tem amante!"],
  [32.74, 33.86, "s", "Uma ou outra ali, né?"],
  [33.9, 34.59, "p", "Uma ou outra?"],
  [34.62, 35.05, "p", "Uma ou outra?"],
  [35.08, 36.09, "p", "Quer dizer que há várias?"],
  [36.4, 37.67, "s", "É, mas eu sou um cara honrado."],
  [39.68, 40.5, "p", "Honrado..."],
  [41.0, 42.36, "p", "Chega a dar vontade de fazer negócio"],
  [42.38, 43.7, "p", "com você, uma sociedade,"],
  [43.75, 45.0, "p", "quando a gente tá assim, honrado."],
  [45.35, 45.85, "p", "Pronto."],
  [46.2, 46.8, "s", "Como é que fica?"],
  [47.1, 49.19, "p", "Então, é isso que eu vou fazer aqui pra você."],
  [49.4, 50.87, "p", "Eu vou fazer aqui pra você."],
  [53.44, 54.89, "p", "Você tem dois celulares?"],
  [55.5, 56.55, "s", "Oxe, como é que você sabe?"],
  [59.32, 60.94, "p", "Mas você só anda com um em casa,"],
  [60.96, 61.86, "p", "dentro de casa, né?"],
  [62.02, 63.12, "s", "É, o outro tá dentro do carro."],
  [63.14, 64.33, "p", "É o iPhone em casa..."],
  [64.95, 65.95, "p", "É o iPhone?"],
  [66.02, 66.45, "s", "É."],
  [69.2, 70.03, "p", "O outro tá onde?"],
  [70.42, 71.49, "s", "Debaixo do banco do carro."],
  [71.55, 72.45, "p", "Debaixo do banco?"],
  [72.54, 74.51, "p", "Debaixo do banco do carro não pode!"],
  [74.7, 77.35, "p", "Já pensou sua mulher entrar lá e ele toca?"],
  [77.7, 78.44, "p", "Ou ela encontra?"],
  [78.46, 79.78, "p", "Tem criança? Você tem um menino..."],
  [79.84, 80.4, "p", "ou é dois?"],
  [80.68, 81.22, "s", "Dois."],
  [81.25, 83.4, "p", "Já imaginou sua mulher encontra lá?"],
  [83.44, 84.25, "p", "Seu menino acha:"],
  [84.28, 85.6, "p", "“Ó, mãe, olha o que eu achei!”"],
  [85.94, 87.44, "p", "Vai descobrir tudo."],
  [87.46, 88.02, "p", "Olha aqui, ó."],
  [88.75, 90.66, "p", "Essa caixa aqui pode eliminar."],
  [90.68, 92.35, "p", "Isso é o tamanho de que, isso aqui?"],
  [92.38, 93.55, "s", "Um telefone."],
  [96.3, 98.38, "p", "Vou fazer aqui um fundo falso."],
  [98.8, 100.58, "p", "Você vai guardar seu telefone ali dentro,"],
  [100.6, 102.43, "p", "bloqueia sinal, não vai tocar nunca!"],
  [102.92, 103.69, "s", "Muito bom."],
  [103.74, 105.0, "s", "Sou um cara que ama muito, né?"],
  [105.6, 106.31, "p", "Como é?"],
  [106.6, 107.5, "s", "Sou um cara que ama muito."],
  [107.54, 108.69, "p", "Você ama demais!"],
  [108.76, 109.78, "p", "O pessoal diz: “Ah,"],
  [109.8, 111.34, "p", "porque ele tem amante, não sei o quê...”"],
  [111.38, 112.88, "p", "Não entende que o amor que tem"],
  [112.9, 114.9, "p", "dentro de você não cabe em você."],
  [114.94, 117.21, "p", "Você tem que botar pra várias pessoas."],
  [117.7, 119.68, "p", "Aí você distribui com suas amantes."],
  [120.1, 121.96, "p", "Agora, já imaginou, sabe o quê?"],
  [124.36, 126.7, "p", "Se tua esposa começa a amar igual tu?"],
];
export const EFEITOS: Efeito[] = [{tipo: "poeira", de: 15.2, ate: 15.8, x: 600, y: 1310}, {tipo: "tremor", de: 94.25, ate: 94.4, forca: 9}, {tipo: "tremor", de: 114.95, ate: 115.2, forca: 9}];
// câmera afastada: os dois de corpo inteiro no vídeo todo, zoom de 1,05 a 1,3 (pedido em 29/12/2026)
const C = (z = 1.16, dz = 0.05): {cam: Cam; ate: Cam} => ({cam: [570, 850, z], ate: [570, 847, z + dz]});
const o = "obra" as const, P = {...em(330), ...cintL, ...colherBaixa}, S = {...em(830), ...semPapel};
const agacha = {pernas: "agacha" as const, y: 853}, pe = {pernas: "pe" as const, y: em(330).y, tronco: 0};
const caixa = {l: [-262, 285] as [number, number], ml: "apontar" as const, al: -100}, aponta = {r: [285, 0] as [number, number], mr: "punho" as const, ar: 70};
const abre = {l: [-232, -60] as [number, number], r: [232, -60] as [number, number], ml: "aberta" as const, mr: "aberta" as const, al: -20, ar: 20}, peito = {l: [20, 170] as [number, number], ml: "aberta" as const, al: 60};
const indica = {l: [-222, -80] as [number, number], ml: "apontar" as const, al: -10}, joia = {l: [-60, 180] as [number, number], ml: "joinha" as const, al: 0}, carro = {l: [-215, 260] as [number, number], ml: "apontar" as const, al: -110}, fone = {l: [-200, -60] as [number, number], ml: "punho" as const, al: 0};
export const TOMADAS: Tomada[] = [
  // GANCHO: a caixa solta faísca, ele leva o susto agachado e o dono chega andando
  {t: 0, lugar: o, ...C(1.24, 0.03), p: [{t: 0, ...P, ...agacha, ...caixa, ...cismao, dir: -0.85, ox: -0.7, oy: 0.5, tronco: -12, rot: -8}, {t: 0.45, d: 0.1, ...arregala, ...cam, ...caixa, rot: 6, tronco: -4}, {t: 0.95, d: 0.12, ...furia, dir: -0.7, ox: -0.7, oy: 0.4, rot: -9, tronco: -12}, {t: 1.35, d: 0.08, ...desespero, ...cam, l: [-232, -140], ml: "aberta", al: -20, r: [240, -120], ar: 14, tronco: 6, rot: 7}, {t: 2.0, d: 0.12, ...arregala, dir: -0.5, ox: -0.6, oy: 0.5, rot: -6}, {t: 2.36, d: 0.1, ...desespero, ...cam, rot: 7}], s: [{t: 0, ...S, ...em(1110), ...contente, ...esq, pernas: "anda"}, {t: 0.05, d: 1.55, ...em(830)}, {t: 1.72, d: 0.1, pernas: "pe", ...arregala, ...esq, ...espalmaS}]},
  {t: 2.88, lugar: o, ...C(), p: [{t: 0, ...P, ...agacha, ...bobo, ...dir, l: [-150, 200]}, {t: 3.9, d: 0.22, ...P, ...pe, ...metido, ...dir}, {t: 4.62, d: 0.12, ...debochao, ...cam, ...colherAlta, rot: -6}, {t: 5.4, d: 0.12, ...sabio, ...dir, ...indica, rot: 5}], s: [{t: 0, ...S, ...contente, ...esq, ...joia, rot: -5}, {t: 4.6, d: 0.12, ...metido, ...esq, ...semPapel, rot: 4}]},
  {t: 6.12, lugar: o, ...C(1.12), p: [{t: 0, ...P, ...bobo, ...dir}, {t: 7.1, d: 0.12, ...cismao, ...dir, rot: 6}, {t: 8.3, d: 0.12, ...encarao, ...dir}, {t: 9.1, d: 0.1, ...arregala, ...dir, ...maos, rot: -6}], s: [{t: 0, ...S, ...contente, ...cam, ...abre, rot: -5}, {t: 6.95, d: 0.14, ...metido, ...esq, ...indica, rot: 6}, {t: 7.7, d: 0.12, ...contente, ...esq, ...semPapel}, {t: 10.2, d: 0.1, ...metido, ...esq, ...joia, rot: 7}]},
  {t: 10.8, lugar: o, ...C(1.2), p: [{t: 0, ...P, ...cismao, ...dir, ...aponta, tronco: 5, rot: 6}, {t: 12.05, d: 0.12, ...debochao, ...cam, ...colherBaixa, tronco: 0, rot: -6}, {t: 12.98, d: 0.12, ...cismao, ...dir, ...queixo, rot: 7}, {t: 14.4, d: 0.12, ...encarao, ...dir}], s: [{t: 0, ...S, ...contente, ...esq}, {t: 12.42, d: 0.12, ...metido, ...cam, ...joia, rot: -6}, {t: 13.2, d: 0.14, ...contente, ...esq, ...semPapel}, {t: 14.28, d: 0.12, ...metido, ...cam, ...abre, rot: 6}]},
  // o Corolla estaciona atrás deles
  {t: 15.05, lugar: o, ...C(1.08, 0.1), p: [{t: 0, ...P, ...bobo, ...dir, oy: 0.4}, ...take(15.35, arregala, {...dir, oy: 0.4, ...maos}), {t: 16.3, d: 0.16, ...cismao, ...cam, ...cintL, ...colherBaixa, rot: -7}, {t: 17.0, d: 0.12, ...encarao, ...dir, rot: 4}, {t: 18.28, d: 0.12, ...debochao, ...dir, ...aponta, rot: 7, tronco: 5}, {t: 19.4, d: 0.12, ...cismao, ...cam, rot: -5, tronco: 0}], s: [{t: 0, ...S, ...metido, ...cam, ...abre}, {t: 16.2, d: 0.14, ...metido, ...esq, ...semPapel, rot: -5}, {t: 17.4, d: 0.12, ...bobo, ...esq}, {t: 20.0, d: 0.1, ...contente, ...esq, ...joia, rot: 7}]},
  {t: 20.5, lugar: o, ...C(1.18), p: [{t: 0, ...P, ...cismao, ...dir, rot: 5}, {t: 21.9, d: 0.12, ...sabio, ...dir, ...indica, rot: -6}, {t: 23.05, d: 0.12, ...cismao, ...dir, tronco: 6, rot: 6}, {t: 24.75, d: 0.14, ...debochao, ...cam, ...cintL, tronco: 0, rot: -6}, {t: 25.4, d: 0.12, ...seguraForte, ...cam, rot: 4}], s: [{t: 0, ...S, ...contente, ...esq}, {t: 23.6, d: 0.12, ...metido, ...cam, ...peito, rot: -7}, {t: 24.8, d: 0.14, ...contente, ...esq, ...semPapel}]},
  {t: 26.3, lugar: o, ...C(1.26, 0.06), p: [{t: 0, ...P, ...encarao, ...dir}, {t: 27.2, d: 0.12, ...debochao, ...dir, ...aponta, tronco: 8, rot: 7}, {t: 27.82, d: 0.1, ...arregala, ...dir, rot: -5}, {t: 28.6, d: 0.14, ...debochao, ...cam, ...cintL, ...colherBaixa, tronco: 0, rot: -7}, {t: 29.15, d: 0.14, ...seguraForte, dir: -0.4, ox: -0.3, ...tampaBoca, treme: 2.5, tronco: 5, rot: 5}, {t: 30.35, d: 0.12, ...cismao, ...dir, ...cintL, treme: 0, tronco: 0}], s: [{t: 0, ...S, ...contente, ...esq}, ...take(28.0, desespero, {...esq, ...abre, tronco: 7, suor: true}), {t: 28.9, d: 0.14, ...desespero, ...cam, ...tampaBoca, tronco: 0, suor: true}, {t: 29.72, d: 0.1, ...arregala, ...esq, ...abre, rot: -6, suor: true}]},
  {t: 30.6, lugar: o, ...C(1.2), p: [{t: 0, ...P, ...cismao, ...dir, rot: 5}, {t: 31.04, d: 0.12, ...furia, ...dir, ...aponta, tronco: 7, rot: -5}, {t: 31.9, d: 0.12, ...debochao, ...dir, tronco: 0, rot: 6}], s: [{t: 0, ...S, ...desespero, ...esq, suor: true}, {t: 31.5, d: 0.14, ...seguraForte, ...cam, suor: true, rot: 6}, {t: 32.7, d: 0.12, ...metido, ...cam, ...indica, rot: -7}, {t: 33.4, d: 0.12, ...metido, ...esq, rot: 5}]},
  {t: 33.88, lugar: o, ...C(1.18), p: [{t: 0, ...P, ...arregala, ...dir, ...maos, rot: -6}, {t: 34.6, d: 0.1, ...cismao, ...cam, rot: 7}, {t: 35.06, d: 0.1, ...arregala, ...dir, l: [-232, -160], ml: "aberta", al: -10, r: [240, -160], ar: 14, rot: -6}, {t: 36.15, d: 0.12, ...incredulo, ...dir, ...cintL, ...colherBaixa}], s: [{t: 0, ...S, ...contente, ...esq}, {t: 35.3, d: 0.14, ...metido, ...cam, rot: 6}, {t: 36.36, d: 0.12, ...sabio, ...cam, ...peito, rot: -5}, {t: 37.1, d: 0.12, ...metido, ...cam, oy: -0.6, rot: 5}]},
  {t: 37.68, lugar: o, ...C(1.22), p: [{t: 0, ...P, ...seguraForte, ...cam}, {t: 38.4, d: 0.14, ...cismao, ...dir, oy: -0.5, rot: 6}, {t: 39.66, d: 0.12, ...debochao, ...cam, ...maos, rot: -7}, {t: 40.95, d: 0.12, ...sabio, ...dir, ...cintL, r: [240, -40], ar: 20, rot: 6}, {t: 41.95, d: 0.12, ...gargalha, ...cam, rot: -5}], s: [{t: 0, ...S, ...metido, ...cam, ...peito, oy: -0.6}, {t: 39.7, d: 0.14, ...contente, ...esq, ...semPapel}, {t: 41.2, d: 0.14, ...metido, ...esq, ...joia, rot: 6}]},
  {t: 42.38, lugar: o, ...C(1.16), p: [{t: 0, ...P, ...debochao, ...dir, ...indica, rot: 6}, {t: 43.05, d: 0.12, ...sabio, ...cam, ...maos, rot: -5}, {t: 43.8, d: 0.12, ...metido, ...dir, rot: 6}, {t: 44.55, d: 0.12, ...debochao, ...cam, ...cintL, ...colherBaixa, rot: -6}], s: [{t: 0, ...S, ...contente, ...esq}, {t: 43.1, d: 0.14, ...apaixonado, ...cam, oy: -0.6, rot: -6}, {t: 44.6, d: 0.14, ...metido, ...cam, ...peito, rot: 5}]},
  // orçamento: ele mostra o espaço e a garagem aparece riscada a giz
  {t: 45.25, lugar: o, ...C(1.08, 0.04), p: [{t: 0, ...P, ...sabio, ...dir}, {t: 46.2, d: 0.14, ...cismao, ...dir, rot: -4}, {t: 47.1, d: 0.12, ...sabio, ...cam, ...abre, mr: "punho", rot: -5}, {t: 47.9, d: 0.14, ...metido, dir: -0.7, ox: -0.6, oy: -0.6, l: [-215, -190], ml: "aberta", al: -8, rot: -6}, {t: 48.7, d: 0.14, ...debochao, ...dir, ...cintL, r: [255, -190], ar: 20, rot: 6}, {t: 49.45, d: 0.12, ...sabio, ...cam, ...abre, mr: "punho", rot: -4}, {t: 50.35, d: 0.12, ...metido, ...dir, ...cintL, ...colherAlta, rot: 6}], s: [{t: 0, ...S, ...contente, ...esq}, {t: 46.18, d: 0.12, ...duvida, ...esq, ...espalmaS, rot: -7}, {t: 47.2, d: 0.14, ...bobo, ...cam, oy: -0.9, ...semPapel}, {t: 48.8, d: 0.14, ...apaixonado, ...cam, oy: -0.9, rot: 6}, {t: 50.4, d: 0.14, ...contente, ...esq, ...joia, rot: -5}]},
  {t: 51.2, lugar: o, ...C(1.18, 0.07), p: [{t: 0, ...P, ...pensa, ...cam, oy: -0.5, ...queixo}, {t: 52.4, d: 0.14, ...cismao, ...dir, rot: 6}, {t: 53.4, d: 0.12, ...debochao, ...dir, l: [-190, -80], ml: "dois", al: -8, rot: -6}, {t: 54.3, d: 0.12, ...cismao, ...dir, tronco: 6, rot: 7}], s: [{t: 0, ...S, ...contente, ...esq}, ...take(54.4, desespero, {...esq, suor: true}), {t: 55.48, d: 0.1, ...arregala, ...esq, ...abre, tronco: 6, rot: -6, suor: true}]},
  // morde a mão de raiva
  {t: 56.0, lugar: o, ...C(1.26, 0.05), p: [{t: 0, ...P, ...encarao, ...dir}, ...mordeMao(56.35, 57.1), {t: 57.25, d: 0.12, ...gargalha, ...cam, ...cintL, r: [255, -110], ar: 10, treme: 0, tronco: 0, rot: -6}, {t: 57.75, d: 0.12, ...debochao, ...cam, rot: 5}], s: [{t: 0, ...S, ...arregala, ...esq, ...abre, suor: true}, {t: 56.7, d: 0.14, ...desespero, ...esq, tronco: 7, suor: true}, {t: 57.6, d: 0.14, ...duvida, ...esq, ...semPapel, tronco: 0}]},
  {t: 58.75, lugar: o, ...C(1.18), p: [{t: 0, ...P, ...cismao, ...dir}, {t: 59.3, d: 0.12, ...sabio, ...dir, l: [-222, -110], ml: "apontar", al: -4, rot: 6}, {t: 60.4, d: 0.12, ...debochao, ...cam, rot: -6}, {t: 61.0, d: 0.12, ...cismao, ...dir, ...cintL, rot: 6}], s: [{t: 0, ...S, ...duvida, ...esq}, {t: 60.6, d: 0.14, ...seguraForte, ...cam, suor: true, rot: 6}, {t: 62.0, d: 0.12, ...metido, ...esq, ...carro, rot: -6}, {t: 62.7, d: 0.12, ...contente, ...cam, rot: 5}]},
  {t: 63.14, lugar: o, ...C(1.2), p: [{t: 0, ...P, ...sabio, ...cam, ...pincaL, rot: -5}, {t: 63.95, d: 0.12, ...debochao, ...dir, rot: 6}, {t: 64.95, d: 0.12, ...cismao, ...dir, ...cintL, tronco: 5, rot: -4}, {t: 66.05, d: 0.12, ...seguraForte, ...cam, tronco: 0}, {t: 66.62, d: 0.12, ...gargalha, ...cam, rot: 8}, {t: 66.95, d: 0.1, rot: -7}], s: [{t: 0, ...S, ...contente, ...esq}, {t: 65.0, d: 0.14, ...bobo, ...esq}, {t: 66.0, d: 0.1, ...contente, ...esq, ...joia, rot: 7}, {t: 66.7, d: 0.14, ...duvida, ...esq, ...semPapel, rot: -5}]},
  {t: 67.6, lugar: o, ...C(1.14), p: [{t: 0, ...P, ...seguraForte, dir: -0.4, ox: -0.3, ...tampaBoca, treme: 2.5, tronco: 5, rot: 5}, {t: 68.1, d: 0.14, ...debochao, ...dir, oy: 0.6, ...cintL, treme: 0, tronco: 0, rot: -4}, {t: 69.18, d: 0.12, ...cismao, ...dir, ...aponta, rot: 6, tronco: 5}, {t: 70.3, d: 0.12, ...encarao, ...dir, oy: 0.6, ...colherBaixa, tronco: 0}, {t: 71.52, d: 0.1, ...arregala, ...cam, ...maos, rot: -7}], s: [{t: 0, ...S, ...bobo, ...esq}, {t: 69.6, d: 0.12, ...pensa, ...cam, oy: -0.4}, {t: 70.4, d: 0.12, ...metido, ...esq, oy: 0.6, ...carro, rot: -7}, {t: 71.6, d: 0.14, ...contente, ...esq, rot: 4}]},
  {t: 72.5, lugar: o, ...C(1.26, 0.05), p: [{t: 0, ...P, ...furia, ...dir, ...aponta, tronco: 8, rot: 6}, {t: 73.3, d: 0.1, ...nojao, ...cam, l: [-215, -200], ml: "aberta", al: 10, rot: -8}, {t: 73.7, d: 0.1, ...furia, ...dir, rot: 7}, {t: 74.7, d: 0.12, ...cismao, ...cam, ...cintL, ...colherBaixa, tronco: 0, rot: -5}], s: [{t: 0, ...S, ...bobo, ...esq}, ...take(73.75, arregala, {...esq, ...abre, tronco: 6, suor: true}), {t: 75.4, d: 0.14, ...desespero, ...cam, ...tampaBoca, tronco: 0, suor: true}]},
  {t: 75.9, lugar: o, ...C(1.14), p: [{t: 0, ...P, ...sabio, ...dir, l: [-60, 210], ml: "aberta", al: 80, rot: 5}, {t: 76.62, d: 0.1, ...arregala, ...dir, oy: 0.6, ...maos, rot: -6}, {t: 77.7, d: 0.12, ...debochao, ...cam, ...cintL, ...colherBaixa, rot: 6}], s: [{t: 0, ...S, ...desespero, ...cam, suor: true}, {t: 76.7, d: 0.1, ...desespero, ...esq, oy: 0.6, ...abre, rot: -8, suor: true}, {t: 77.0, d: 0.12, rot: 7}, {t: 77.8, d: 0.12, ...desespero, ...cam, l: [-190, -230], r: [190, -230], ml: "aberta", mr: "aberta", al: 30, ar: -30, rot: -5, suor: true}]},
  {t: 78.44, lugar: o, ...C(1.2), p: [{t: 0, ...P, ...sabio, ...dir, l: [-200, 120], ml: "aberta", al: -60, rot: 5}, {t: 79.8, d: 0.12, ...cismao, ...dir, l: [-190, -80], ml: "dois", al: -8, rot: -6}, {t: 81.25, d: 0.12, ...arregala, ...cam, ...maos, rot: 7}, {t: 82.4, d: 0.12, ...cismao, ...dir, rot: -5}], s: [{t: 0, ...S, ...bobo, ...esq}, {t: 80.66, d: 0.1, ...contente, ...cam, l: [-190, -80], ml: "dois", al: -8, rot: -6}, {t: 81.6, d: 0.12, ...desespero, ...cam, oy: -0.6, ...semPapel, suor: true, rot: 5}]},
  {t: 83.42, lugar: o, ...C(1.16), p: [{t: 0, ...P, ...sabio, ...dir, rot: 5}, {t: 84.26, d: 0.1, ...apaixonado, ...cam, oy: -0.5, l: [-120, -230], ml: "punho", al: 10, rot: -8}, {t: 84.9, d: 0.12, rot: 7}, {t: 85.6, d: 0.12, ...encarao, ...dir, ...cintL}, {t: 86.42, d: 0.1, ...furia, ...dir, tronco: 6, rot: -5}, {t: 87.0, d: 0.12, ...debochao, ...cam, tronco: 0, rot: 6}], s: [{t: 0, ...S, ...desespero, ...esq, suor: true}, {t: 84.6, d: 0.12, ...arregala, ...cam, oy: -0.7, suor: true, rot: 6}, ...take(86.5, desespero, {...esq, ...abre, tronco: 6, suor: true})]},
  // a caixa da tomada: abre, mede e nasce a ideia
  {t: 87.44, lugar: o, ...C(1.12, 0.06), p: [{t: 0, ...P, ...segredo, ...cam}, {t: 87.9, d: 0.25, ...agacha, ...caixa, ...cismao, dir: -0.8, ox: -0.7, oy: 0.5, tronco: -10}, {t: 88.8, d: 0.12, ...sabio, ...cam, rot: -6}, {t: 89.6, d: 0.12, ...debochao, dir: -0.7, ox: -0.7, oy: 0.4, rot: 4}, {t: 90.7, d: 0.12, ...cismao, ...dir, tronco: 0, l: [-120, 130], r: [90, 130], ml: "aberta", al: -80, ar: 30, rot: 6}], s: [{t: 0, ...S, ...bobo, ...esq, oy: 0.4, suor: false}, {t: 88.4, d: 0.14, ...duvida, ...esq, oy: 0.7, tronco: -6}, {t: 90.0, d: 0.12, ...arregala, ...esq, oy: 0.6, tronco: 0}, {t: 91.2, d: 0.14, ...pensa, ...esq, oy: 0.4}, {t: 92.15, d: 0.2, ...metido, ...esq, ...fone, rot: -5}, {t: 92.9, d: 0.12, ...contente, ...cam, rot: 6}]},
  // morde a mão, a colher voa e cai: batida no chão em 94,25 e quiques
  {t: 93.25, lugar: o, ...C(1.14, 0.03), p: [{t: 0, ...P, ...pe, ...arregala, ...cam}, ...mordeMao(93.42, 93.72), ...jogaColher(93.85), {t: 94.3, d: 0.1, ...gargalha, dir: -0.6, ox: -0.4, pernas: "corre", tronco: -5, rot: -8}, {t: 94.6, d: 0.1, ...gargalha, ...cam, rot: 8}, {t: 94.9, d: 0.1, rot: -8}, {t: 95.2, d: 0.1, ...arregala, ...dir, oy: 0.9, pernas: "pe", tronco: 6, rot: 5}, ...levantaColher(95.7), {t: 96.1, d: 0.1, tronco: 0}], s: [{t: 0, ...S, ...contente, ...esq, ...fone}, ...take(94.25, arregala, {...esq, oy: 0.7, r: [232, -60], mr: "aberta", ar: 20, tronco: 8}), {t: 95.3, d: 0.14, ...bobo, ...esq, tronco: 0, r: [150, 340], mr: "punho", ar: 110}]},
  {t: 96.2, lugar: o, ...C(1.12, 0.05), p: [{t: 0, ...P, ...debochao, ...cam, ...colherAlta, rot: -6}, {t: 97.1, d: 0.2, ...sabio, dir: -0.75, ox: -0.7, oy: 0.6, l: [-250, 448], ml: "aberta", al: -140, ...colherBaixa, tronco: -8, rot: -4}, {t: 97.9, d: 0.12, ...metido, ...cam, rot: 6}, {t: 98.78, d: 0.12, ...sabio, ...dir, ...cintL, ...aponta, tronco: 0, rot: 5}, {t: 99.35, d: 0.14, ...arregala, ...cam, oy: -0.9, ...colherBaixa, rot: 0}, {t: 99.75, d: 0.14, ...metido, dir: -0.8, ox: -0.7, oy: 0.6, l: [-250, 448], ml: "aberta", al: -140, tronco: -8}, {t: 100.75, d: 0.12, ...debochao, ...cam, ...cintL, tronco: 0, rot: -6}, {t: 101.4, d: 0.12, ...nojao, ...dir, l: [-190, -110], ml: "apontar", al: 6, rot: 7}, {t: 101.75, d: 0.1, rot: -6}, {t: 102.1, d: 0.1, ...metido, ...cam, rot: 6}], s: [{t: 0, ...S, ...bobo, ...esq, ...fone}, {t: 97.5, d: 0.14, ...arregala, ...esq, oy: 0.4, rot: 5}, {t: 99.12, d: 0.12, l: [-150, -20], ml: "punho"}, {t: 99.3, d: 0.1, ...contente, ...esq, l: [-232, -160], ml: "aberta", al: -10, rot: -6}, {t: 100.0, d: 0.16, ...bobo, ...esq, oy: 0.4, ...semPapel}, {t: 100.8, d: 0.14, ...apaixonado, ...esq, rot: 6}]},
  {t: 102.55, lugar: o, ...C(1.2), p: [{t: 0, ...P, ...metido, ...dir}, {t: 103.9, d: 0.14, ...encarao, ...dir}, {t: 105.55, d: 0.1, ...arregala, ...dir, l: [-215, -190], ml: "aberta", al: 20, tronco: 6, rot: 7}], s: [{t: 0, ...S, ...contente, ...esq, ...joia, rot: 6}, {t: 103.72, d: 0.14, ...apaixonado, ...cam, ...peito, oy: -0.4, rot: -6}, {t: 104.6, d: 0.12, ...metido, ...esq, rot: 6}]},
  {t: 106.36, lugar: o, ...C(1.22), p: [{t: 0, ...P, ...cismao, ...dir, tronco: 4}, {t: 107.52, d: 0.12, ...debochao, ...cam, tronco: 0, rot: -6}, {t: 108.7, d: 0.12, ...nojao, ...cam, l: [-215, -60], ml: "aberta", al: -30, rot: 7}, {t: 109.8, d: 0.12, ...acelera, ...dir, ...abre, mr: "punho", rot: -6}, {t: 110.8, d: 0.12, ...nojao, ...cam, rot: 7}], s: [{t: 0, ...S, ...apaixonado, ...cam, ...peito, oy: -0.4, rot: -6}, {t: 107.6, d: 0.14, ...metido, ...esq, ...semPapel, rot: 6}, {t: 109.9, d: 0.14, ...duvida, ...cam, oy: -0.5, rot: -5}]},
  // o amor não cabe no peito, estoura e sai distribuído
  {t: 111.36, lugar: o, ...C(1.16, 0.12), p: [{t: 0, ...P, ...pensa, ...cam, ...peito, rot: -5}, {t: 112.1, d: 0.12, ...sabio, ...dir, rot: 6}, {t: 112.9, d: 0.12, ...apaixonado, ...dir, ...aponta, ...cintL, rot: -5}, {t: 113.7, d: 0.12, ...arregala, ...dir, ...maos, rot: 6}, {t: 114.4, d: 0.12, ...desespero, ...dir, tronco: -5, rot: -4}], s: [{t: 0, ...S, ...bobo, ...esq, oy: 0.6}, {t: 112.3, d: 0.14, ...apaixonado, ...cam, oy: 0.6}, {t: 113.4, d: 0.14, ...arregala, ...cam, oy: 0.8, ...abre, tronco: 4}, {t: 114.2, d: 0.14, ...seguraForte, ...cam, ...abre, treme: 3, tronco: 7}]},
  {t: 114.93, lugar: o, ...C(1.1, 0.04), p: [{t: 0, ...P, ...arregala, ...cam, ...maos, rot: -6}, {t: 115.9, d: 0.12, ...sabio, ...dir, l: [-240, -20], ml: "aberta", al: -40, rot: 6}, {t: 117.7, d: 0.12, ...debochao, ...cam, l: [-232, -140], ml: "aberta", al: -15, rot: -6}, {t: 118.4, d: 0.12, ...gargalha, ...dir, rot: 6}, {t: 119.2, d: 0.12, ...debochao, ...cam, ...cintL, ...colherBaixa, rot: -5}], s: [{t: 0, ...S, ...arregala, ...cam, ...abre, treme: 0, est: 0.14}, {t: 115.5, d: 0.16, ...apaixonado, ...cam, oy: -0.7, ...abre, rot: -6}, {t: 117.0, d: 0.14, ...apaixonado, ...esq, oy: -0.6, rot: 6}, {t: 118.4, d: 0.14, ...gargalha, ...cam, ...joia, rot: -6}]},
  {t: 119.95, lugar: o, ...C(1.2, 0.06), p: [{t: 0, ...P, ...cismao, ...dir, ...queixo}, {t: 120.7, d: 0.12, ...debochao, ...dir, ...cintL, rot: 6}, {t: 121.4, d: 0.12, ...encarao, ...dir, tronco: 6, rot: -4}, {t: 122.1, d: 0.12, ...seguraForte, ...cam, tronco: 0}, ...mordeMao(122.98, 123.42), {t: 123.55, d: 0.12, ...debochao, ...cam, ...cintL, treme: 0, tronco: 0, rot: -5}], s: [{t: 0, ...S, ...metido, ...esq, ...joia}, {t: 121.2, d: 0.14, ...contente, ...esq, ...semPapel}, {t: 122.6, d: 0.14, ...bobo, ...esq, rot: 5}, {t: 123.6, d: 0.14, ...duvida, ...esq, rot: -5}]},
  // a virada
  {t: 124.1, lugar: o, ...C(1.24, 0.1), p: [{t: 0, ...P, ...encarao, ...dir, ...aponta, tronco: 5}, {t: 125.1, d: 0.12, ...cismao, ...dir, rot: 7}, {t: 125.9, d: 0.1, ...debochao, ...dir, tronco: 9, rot: -5}, {t: 126.65, d: 0.12, ...gargalha, ...cam, tronco: 0, rot: 5}], s: [{t: 0, ...S, ...contente, ...esq}, {t: 124.75, d: 0.12, ...bobo, ...cam, oy: -0.8}, {t: 125.5, d: 0.12, ...duvida, ...cam, oy: -0.9, rot: 6}, ...take(126.0, desespero, {...cam, l: [-190, -230], r: [190, -230], ml: "aberta", mr: "aberta", al: 30, ar: -30, suor: true}), {t: 126.6, d: 0.1, rot: -7}]},
  {t: 126.95, lugar: o, ordem: ["s", "p"], ...C(1.2, 0.05), p: [{t: 0, ...P, ...debochao, ...cam}, ...joinha(127.2)], s: [{t: 0, ...S, ...desespero, ...esq, l: [-190, -230], r: [190, -230], ml: "aberta", mr: "aberta", al: 30, ar: -30, suor: true}]},
];
