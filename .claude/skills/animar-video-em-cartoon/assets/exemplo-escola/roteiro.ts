import {SOB, type Chave, type Pose} from "./motor";
import type {Quem} from "./Boneco";
export type Lugar = "terreno" | "fim";
type Cam = [number, number, number];
// p e s: atuação de cada um dentro da tomada (a primeira chave é o corte). cam/ate: centro x, centro y e zoom
export type Tomada = {t: number; lugar: Lugar; p?: Chave[]; s?: Chave[]; ordem?: [Quem, Quem]; cam?: Cam; ate?: Cam; frente?: string; aperto?: number};
export type Efeito = {tipo: "tremor" | "poeira" | "acena"; de: number; ate: number; forca?: number; x?: number; y?: number; mao?: "l" | "r"; quem?: Quem};
export const CONFIG = {duracao: 111.4, fim: 109.35, assinatura: "@anima.nos", recuo: 0.785};
export const COR: Record<Quem, string> = {p: "#fff", s: "#FFE14D"};
// segundos em que a colher bate no anel, medidos no áudio original e conferidos nos quadros
export const BATIDAS = [2.02, 2.2, 16.59, 27.02, 27.18, 48.02, 48.18, 58.16, 58.39];
// a colher é jogada na "Surpresa!", crava na terra e fica lá até o fim
export const JOGADA = {solta: 64.44, crava: 64.92, mao: [440, 620], chao: [70, 1372]};
export const BALOES: {de: number; ate: number; tipo: string; x: number; y: number; k?: number}[] = [
  {de: 4.55, ate: 5.06, tipo: "relogio", x: 790, y: 180}, {de: 12.7, ate: 14.35, tipo: "particular", x: 330, y: 220}, {de: 33.2, ate: 36.9, tipo: "festa", x: 340, y: 200, k: 1.2},
  {de: 50.2, ate: 51.58, tipo: "anos", x: 330, y: 210}, {de: 51.75, ate: 52.79, tipo: "meses", x: 760, y: 190}, {de: 61.2, ate: 62.6, tipo: "gabinete", x: 750, y: 190}, {de: 62.85, ate: 64.95, tipo: "presente", x: 740, y: 160}, {de: 91.6, ate: 94.2, tipo: "faculdade", x: 690, y: 170},
];
// cuspidas: segundo do estalo, de onde sai e onde cai no chão
export const CUSPIDAS = [{t: 7.95, de: [412, 742], cai: [585, 1392], ate: 14.36}];
// segundos em que o cenário muda, na palavra que provoca a mudança
export const TEMPOS = {giz: 1.05, placa: 23.1, inaugura: [37.75, 46.95], fita: 42.35, surpresa: [67.9, 69.3, 73.6, 75.3], termina: 78.35, parada: 79.95, some: 81.55, supor: 86.4, nunca: 88.45, lousa: [96.3, 104.62], pos: [99.4, 101.85, 102.45], dinheiro: 106.3};
export const E = 0.66, CHAO = 1400;
const em = (x: number, s = E, chao = CHAO) => ({x, s, y: chao - 978 * s});
const mao = (x: number, wx: number, wy: number, s = E, chao = CHAO): [number, number] => [(wx - x) / s, (wy - (chao - 978 * s)) / s];
const cruzado: Partial<Pose> = {l: [96, 262], r: [-96, 226], ml: "punho", mr: "punho", al: 70, ar: -70};
const caida: Partial<Pose> = {l: [-180, 400], r: [180, 400], ml: "punho", mr: "punho", al: 180, ar: 180};
const cintR: Partial<Pose> = {r: [150, 340], mr: "punho", ar: 110}, cintL: Partial<Pose> = {l: [-150, 340], ml: "punho", al: -110};
const colherBaixa: Partial<Pose> = {r: [180, 390], mr: "punho", ar: 150}, colherAlta: Partial<Pose> = {r: [255, -110], mr: "punho", ar: 16};
const dir: Partial<Pose> = {dir: 0.85, ox: 0.5}, esq: Partial<Pose> = {dir: -0.85, ox: -0.5}, cam: Partial<Pose> = {dir: 0.1, ox: 0, oy: 0};
const maos: Partial<Pose> = {l: [-230, 40], r: [230, 40], ml: "aberta", mr: "aberta", al: -15, ar: 15};
const testa: Partial<Pose> = {l: [-150, -300], ml: "aberta", al: 70}, tapa: Partial<Pose> = {l: [-30, -200], ml: "aberta", al: 40}, queixo: Partial<Pose> = {l: [30, 10], ml: "punho", al: 10}, tampaBoca: Partial<Pose> = {l: [30, -62], ml: "punho", al: 40};
// caras: cada uma define o rosto inteiro, para nada sobrar da anterior
const cara = (c: Partial<Pose>): Partial<Pose> => ({dl: 0, low: 0, br: 0, bx: 0, lid: 0.08, pup: 1, inc: 0, ruga: 0, boch: 0, nariz: 0, hum: 0, inf: 0, sob: SOB.neutro, boca: "reta", ...c});
const deboche = cara({sob: SOB.deboche, lid: 0.27, dl: 0.18, low: 0.17, boca: "meio", br: -9, bx: 9, boch: 0.8, hum: 0.6, inc: -5, ruga: 0.5});
const cisma = cara({sob: [16, 12, -34, -10], lid: 0.34, dl: 0.12, low: 0.24, boca: "torta", br: 6, bx: -8, pup: 0.85, inc: 7, ruga: 0.7, hum: -0.3});
const encara = cara({sob: SOB.encara, lid: 0.04, boca: "pequena", pup: 0.78, inc: 5, hum: -0.3});
const incredulo = cara({sob: [-36, -12, -20, 6], lid: 0.3, dl: 0.08, boca: "dentes", br: -4, pup: 0.8, ruga: 1, hum: -0.4});
const pasmo = cara({sob: [-46, -10, -46, 10], lid: 0, pup: 0.48, boca: "queixo", ruga: 1});
const bravo = cara({sob: [16, 18, 16, -18], lid: 0.24, low: 0.14, inc: 14, boca: "cerrada", nariz: 1, hum: -0.9, pup: 0.85});
const segura = cara({sob: [-20, -16, -20, 16], lid: 0.12, low: 0.4, inf: 1, boch: 0.5, boca: "segura", pup: 0.8});
const riso = cara({sob: [-26, -8, -26, 8], lid: 0.62, low: 0.34, boch: 1, hum: 1, boca: "riso", ruga: 0.5});
const malandro = cara({sob: [10, 9, -40, -12], lid: 0.36, dl: 0.12, low: 0.26, boch: 1, hum: 0.9, boca: "meio", br: -6, bx: 8, inc: -6});
const pensa = cara({sob: [-8, -8, -28, -4], lid: 0.14, low: 0.1, boca: "bico", bx: -14, br: 8, ruga: 0.7});
const sabio = cara({sob: [-28, -8, -28, 8], lid: 0.46, boca: "sorriso", hum: 0.6, boch: 0.6, ruga: 0.4});
const nojo = cara({sob: [14, 16, -8, -8], lid: 0.38, dl: 0.1, low: 0.2, nariz: 1, boca: "beico", inc: 9, hum: -0.9});
const pena = cara({sob: SOB.suplica, lid: 0.26, boca: "beico", hum: -0.7, ruga: 0.8});
const segredo = cara({sob: [4, 6, -30, -10], lid: 0.32, dl: 0.06, low: 0.2, boca: "torta", hum: 0.4, boch: 0.5, ruga: 0.3});
const piscada = cara({sob: [8, 10, -34, -10], lid: 0.02, dl: 0.95, low: 0.1, boca: "riso", hum: 1, boch: 1, br: -5, bx: 5});
// escarrada: puxa da garganta, cabeça para trás, tracinhos no pescoço
const ronco: Partial<Pose> = {...cara({sob: [14, 18, 14, -18], lid: 0.5, low: 0.32, inc: 10, nariz: 1, ruga: 0.4, pup: 0.8, boca: "ronco", br: -8}), dir: -0.35, ox: 0, oy: -0.2, gogo: true};
// cuspida: junta na boca, inclina para o chão e solta
const junta: Partial<Pose> = {...cara({sob: [16, 14, 10, -14], lid: 0.44, low: 0.2, nariz: 0.7, inf: 1, boca: "bico", br: -4}), dir: 0.4, ox: 0.2, oy: 0.8, gogo: false};
const cospe: Partial<Pose> = {...cara({sob: [18, 18, 14, -18], lid: 0.6, low: 0.3, nariz: 1, ruga: 0.6, inc: 8, boca: "cuspe", bx: 12}), dir: 0.7, ox: 0.4, oy: 1};
// caras do engenheiro novato
const contente = cara({lid: 0.06, low: 0.1, boca: "sorriso", hum: 0.7, sob: [-14, -6, -14, 6]});
const bobo = cara({lid: 0.04, pup: 1.05, boca: "pequena", sob: [-22, -14, -22, 14]});
const susto = cara({sob: SOB.susto, lid: 0, pup: 0.55, boca: "queixo", ruga: 0.8});
const duvida = cara({sob: [10, 8, -24, -10], lid: 0.12, boca: "torta", ruga: 0.4});
const orgulho = cara({lid: 0.36, boca: "sorriso", hum: 1, boch: 0.6, sob: [-20, -6, -20, 6]});
const aflito = cara({sob: SOB.medo, lid: 0, pup: 0.7, boca: "cerrada", hum: -0.6});
const papel: Partial<Pose> = {colher: "l", obj: "papel", l: [-70, 330], ml: "punho", al: -4, r: [130, 330], mr: "punho", ar: -30};
const mostra: Partial<Pose> = {colher: "l", obj: "papel", l: [-230, 110], ml: "punho", al: -8, ...cintR};
const semPapel: Partial<Pose> = {colher: "", ...cintL, ...cintR};
const b0: Pose = {x: 300, y: 755, s: E, rot: 0, tronco: 0, dir: 0, ox: 0, oy: 0, lid: 0.08, pup: 1, sob: SOB.neutro, l: [-180, 400], r: [180, 400], ml: "punho", mr: "punho", al: 180, ar: 180, boca: "reta", colher: "", obj: "colher", costas: false, pernas: "pe", gloss: 0, dl: 0, low: 0, br: 0, bx: 0, giro: 0, treme: 0, suor: false, lf: true, inc: 0, ruga: 0, boch: 0, nariz: 0, hum: 0, inf: 0, cap: 9999};
export const base: Record<Quem, Pose> = {p: {...b0, ...dir, colher: "r"}, s: {...b0, x: 830, ...esq, ...papel}};
const perto = (x: number, z = 2.3): {cam: Cam; ate: Cam} => ({cam: [x + 20, 725, z + 1], ate: [x + 14, 708, z + 1.6]});
const medio = (x = 550, z = 1.45): {cam: Cam; ate: Cam} => ({cam: [x, 850, z], ate: [x, 840, z + 0.14]});
const largo: {cam: Cam; ate: Cam} = {cam: [540, 820, 0.86], ate: [540, 815, 0.92]};
const vazia: Partial<Pose> = {colher: ""};
export const TOMADAS: Tomada[] = [
  {t: 0, lugar: "terreno", cam: [540, 860, 1], ate: [540, 860, 1.06],
    p: [{t: 0, ...em(290), ...cam, ...incredulo, r: [250, -230], ar: 10, l: [-230, 60], ml: "aberta", al: -25, rot: -5}, {t: 0.45, r: [285, -200], ar: 28, rot: 4}, {t: 0.85, ...dir, ...encara, rot: 0}, {t: 1.4, ...cisma, ...cintL}],
    s: [{t: 0, ...em(830), ...contente}, {t: 0.95, l: [-70, 330], r: [235, -170], mr: "aberta", ar: 20, tronco: 4, dir: -0.3, ox: 0.4, oy: -0.5}, {t: 1.5, r: [250, -110], ar: 40}, {t: 2.0, ...esq, oy: 0, ...papel, tronco: 0, ...contente}]},
  {t: 1.72, lugar: "terreno", ...medio(560, 1.5),
    p: [{t: 0, ...em(330), ...cisma, ...cintL, ...colherBaixa}, {t: 2.24, ...incredulo, rot: 6}, {t: 2.6, ...maos, rot: -5}, {t: 3.2, ...cisma, l: [-250, -20], r: [250, 0], rot: 5}],
    s: [{t: 0, ...em(800), ...contente, r: [235, -170], mr: "aberta", ar: 20}, {t: 2.1, ...papel}, {t: 3.0, rot: 7}, {t: 3.2, rot: 0}]},
  {t: 3.72, lugar: "terreno",
    p: [{t: 0, ...em(280), ...encara, ...cintL, ...colherBaixa, tronco: 6, rot: 5}, {t: 4.5, ...cisma, rot: -4}],
    s: [{t: 0, ...em(830), ...bobo}, {t: 4.55, ...contente, sob: SOB.susto, rot: 9}, {t: 4.75, rot: -2}, {t: 4.95, rot: 7}, {t: 5.2, rot: 0, ...contente}]},
  {t: 5.06, lugar: "terreno", ...perto(320, 2.7),
    p: [{t: 0, ...em(310), ...nojo, ...cintL, ...colherBaixa, dir: 0, ox: 0, oy: 0.3, rot: 3}, {t: 5.13, d: 0.12, ...ronco, rot: -12, tronco: -4}, {t: 5.32, d: 0.1, rot: -19, inf: 0.5, treme: 2}, {t: 5.46, d: 0.1, rot: -11, inf: 0.2, lid: 0.66}, {t: 5.6, d: 0.1, rot: -18, inf: 0.6, lid: 0.55}, {t: 5.76, d: 0.1, rot: -12, inf: 0.8}, {t: 5.88, d: 0.07, ...nojo, gogo: false, treme: 0, boca: "cerrada", inf: 0.8, rot: 2, tronco: 0, dir: 0.3}],
    s: [{t: 0, ...em(830), ...susto}]},
  {t: 5.96, lugar: "terreno", ...perto(320, 2.2),
    p: [{t: 0, ...em(310), ...cisma, ...cintL, ...colherBaixa, tronco: 6}, {t: 6.35, ...encara, rot: 8, tronco: 9}],
    s: [{t: 0, ...em(830), ...contente}]},
  {t: 6.74, lugar: "terreno", ...medio(560, 1.6),
    p: [{t: 0, ...em(330), ...encara, ...cintL, ...colherBaixa, tronco: 8, rot: 6}, {t: 6.95, d: 0.12, ...nojo, rot: 2, tronco: 0}],
    s: [{t: 0, ...em(790), ...contente, rot: 8}, {t: 6.95, rot: -3}, {t: 7.15, rot: 5}, {t: 7.35, rot: 0}]},
  {t: 7.4, lugar: "terreno", ...medio(500, 1.6),
    p: [{t: 0, ...em(280), ...junta, ...cintL, ...colherBaixa, rot: 4, tronco: 3}, {t: 7.62, d: 0.2, rot: 14, tronco: 11}, {t: 7.84, d: 0.09, rot: 8, tronco: 8}, {t: 7.93, d: 0.05, ...cospe, rot: 22, tronco: 15}, {t: 8.14, d: 0.1, boca: "labio", rot: 18, tronco: 13}],
    s: [{t: 0, ...em(830), ...bobo}, {t: 7.72, ...duvida, oy: 0.5}, {t: 7.97, d: 0.08, ...susto, dir: -0.6, ox: -0.3, oy: 0.9, tronco: 7, rot: 5}]},
  {t: 8.3, lugar: "terreno",
    p: [{t: 0, ...em(280), ...nojo, ...cintL, ...colherBaixa, dir: 0.5, ox: 0.2, oy: 0.6, rot: 10, tronco: 8}, {t: 8.5, d: 0.2, ...encara, ...colherAlta, l: [-235, 30], ml: "aberta", al: -15, tronco: 0, rot: -3, dir: 0.5}, {t: 9.1, d: 0.2, ...pensa, ...colherBaixa, dir: -0.4, ox: -0.5, oy: -0.6, rot: -6, ...queixo}, {t: 9.6, ...incredulo, dir: 0.5, ox: 0.4, oy: 0.4, rot: 3}, {t: 10.3, ...cisma, ...dir, oy: 0, ...cintL, r: [240, 110], ar: 30}],
    s: [{t: 0, ...em(830), ...susto, dir: -0.5, oy: 1, tronco: 5}, {t: 8.6, oy: 0.6, tronco: 0, ...duvida}, {t: 9.6, ...contente, oy: 0}, {t: 10.4, ...bobo, rot: 5}]},
  {t: 11.0, lugar: "terreno", ...medio(480, 1.35),
    p: [{t: 0, ...em(300), ...deboche, ...cintL, ...colherAlta}, {t: 12.0, ...cam, ...sabio, l: [-240, 30], ml: "aberta", al: -25, rot: -5}, {t: 12.9, r: [285, -60], ar: 40, rot: 4, ...deboche}, {t: 13.5, ...dir, ...malandro, l: [-90, 210], ml: "aberta", al: 40, rot: -4}],
    s: [{t: 0, ...em(800), ...bobo}, {t: 12.9, oy: -0.6, dir: -0.5}, {t: 13.9, ...duvida, oy: 0, ...esq}]},
  {t: 14.36, lugar: "terreno", ...medio(560, 1.6),
    p: [{t: 0, ...em(330), ...malandro, l: [-90, 210], ml: "aberta", al: 40, ...colherBaixa}, {t: 14.7, d: 0.1, ...encara, ...cintL, sob: [-30, -6, -30, 6]}, {t: 15.3, ...encara, rot: 5}, {t: 15.7, ...incredulo, tronco: 8, rot: 9}, {t: 16.3, ...cisma, tronco: 3, rot: 0}],
    s: [{t: 0, ...em(790), ...contente, rot: 8}, {t: 14.6, rot: -8}, {t: 14.85, rot: 6}, {t: 15.05, rot: 0}, {t: 16.35, ...orgulho}, {t: 16.62, d: 0.1, ...bobo}]},
  {t: 17.04, lugar: "terreno", ...perto(330, 2.4),
    p: [{t: 0, ...em(320), ...cisma, ...cintL, ...colherBaixa, tronco: 6}, {t: 17.45, ...encara, sob: [18, 14, -38, -12], rot: 8}],
    s: [{t: 0, ...em(830), ...bobo}]},
  {t: 18.26, lugar: "terreno", ...medio(560, 1.6),
    p: [{t: 0, ...em(330), ...encara, sob: [18, 14, -38, -12], ...cintL, ...colherBaixa, tronco: 6, rot: 6}, {t: 18.5, d: 0.12, ...bravo, boca: "beico", rot: 0, tronco: 2}],
    s: [{t: 0, ...em(790), ...contente, rot: 9}, {t: 18.5, rot: -3}, {t: 18.7, rot: 5}]},
  {t: 18.95, lugar: "terreno",
    p: [{t: 0, ...em(280), ...nojo, ...cintL, ...colherBaixa, dir: 0.2, ox: 0.1, oy: 0.6}, {t: 19.6, ...cisma, ...dir, oy: 0, r: [250, 60], ar: 35, tronco: 4}, {t: 20.3, ...incredulo, l: [-240, 10], ml: "aberta", al: -20, rot: -6}, {t: 21.5, ...encara, rot: 3}],
    s: [{t: 0, ...em(830), ...contente}, {t: 20.6, ...bobo}, {t: 21.65, ...contente, rot: 9}, {t: 21.85, rot: 0}]},
  {t: 22.3, lugar: "terreno", ...largo,
    p: [{t: 0, ...em(260), ...cisma, ...queixo, ...colherBaixa}, {t: 23.05, ...incredulo, ...cintL, r: [255, -40], ar: 40, tronco: 5}, {t: 24.0, ...nojo, rot: 6}, {t: 24.7, ...encara, tronco: 0}, {t: 25.2, ...segura, dir: 0, ox: -0.2}],
    s: [{t: 0, ...em(800), ...bobo}, {t: 23.2, dir: 0.4, ox: 0.6, ...contente}, {t: 24.0, ...esq}, {t: 24.55, ...orgulho, tronco: -5, rot: -5}]},
  {t: 25.5, lugar: "terreno", ...medio(560, 1.55),
    p: [{t: 0, ...em(330), ...cisma, ...cintL, ...colherBaixa, tronco: 5}, {t: 26.0, ...deboche, rot: 7}, {t: 27.25, ...cisma, rot: -3}, {t: 27.6, ...pensa, dir: 0.2, oy: 0.6, ox: 0}],
    s: [{t: 0, ...em(790), ...contente}, {t: 26.85, rot: 8}, {t: 27.05, d: 0.1, ...bobo, rot: 0}]},
  {t: 27.95, lugar: "terreno",
    p: [{t: 0, ...em(280), ...cam, ...incredulo, ...maos, rot: 8}, {t: 28.35, rot: -8, r: [245, -20]}, {t: 28.75, rot: 7}, {t: 29.25, ...dir, ...bravo, ...cintL, ...colherAlta, rot: 0}, {t: 29.9, ...pasmo, l: [-255, -270], ml: "aberta", al: -5, r: [255, -270], ar: 10, tronco: -4}],
    s: [{t: 0, ...em(830), ...duvida}, {t: 29.0, ...bobo}, {t: 30.0, ...susto, tronco: 5}]},
  {t: 30.9, lugar: "terreno",
    p: [{t: 0, ...em(270), ...pasmo, ...testa, r: [200, -220], ar: -30}, {t: 31.5, ...incredulo, dir: 0.6, oy: 0.4}, {t: 32.4, ...cisma, ...cintL, r: [230, 200], ar: 60, tronco: 7, ...dir, oy: 0.4}],
    s: [{t: 0, ...em(810), ...contente, ...mostra}, {t: 31.3, l: [-250, 60], al: -14}, {t: 31.6, l: [-230, 110], al: -8}]},
  {t: 33.05, lugar: "terreno", ...medio(480, 1.2),
    p: [{t: 0, ...em(290), ...cisma, l: [-240, 40], ml: "aberta", al: -30, ...colherBaixa, dir: -0.6, ox: -0.7}, {t: 33.7, ...nojo, l: [-250, -30], al: -10, r: [240, 30], ar: 30, rot: 6}, {t: 34.6, ...incredulo, ...dir, rot: -5}, {t: 35.2, ...pensa, dir: 0, ox: 0, oy: -0.7, r: [220, -90], ar: 0, rot: -7}, {t: 35.8, ...encara, l: [-280, 10], al: -45, r: [285, 10], ar: 45, ...dir, oy: 0, rot: 4}],
    s: [{t: 0, ...em(810), ...bobo}, {t: 34.2, oy: -0.7, ...duvida}, {t: 36.2, oy: 0, dir: -0.4, ox: 0.5}]},
  {t: 36.97, lugar: "terreno", ...largo,
    p: [{t: 0, ...em(240), ...cisma, ...cintL, ...colherBaixa}, {t: 37.7, ...sabio, ...cam, r: [255, -190], ar: 12, tronco: -4}, {t: 38.5, ...deboche, ...dir, rot: 5, l: [-240, 20], ml: "aberta", al: -20}, {t: 39.3, ...encara, ...colherBaixa, ...cintL}],
    s: [{t: 0, ...em(840), ...bobo}, {t: 37.9, ...susto, dir: -0.2, ox: -0.3, oy: -0.8, tronco: 5}, {t: 39.4, ...duvida, ...esq, oy: 0, tronco: 0, rot: 5}]},
  {t: 40.72, lugar: "terreno", ...largo,
    p: [{t: 0, ...em(240), ...encara, ...cintL, ...colherBaixa}, {t: 41.55, ...sabio, r: [255, -60], ar: 40, rot: -5}, {t: 42.3, d: 0.1, r: [275, 60], ar: 70, ...riso, rot: 4}, {t: 42.75, ...cam, l: [-250, -190], ml: "aberta", al: -5, r: [250, -190], ar: 8, rot: -5}, {t: 43.4, ...deboche, ...dir, ...cintL, ...colherBaixa}],
    s: [{t: 0, ...em(840), ...duvida, dir: -0.2, oy: -0.4}, {t: 42.4, ...susto}, {t: 43.7, ...bobo, ...esq, oy: 0, rot: 9}, {t: 43.95, rot: -7}, {t: 44.2, rot: 7}, {t: 44.45, rot: 0}]},
  {t: 44.7, lugar: "terreno", ...perto(330, 2.1),
    p: [{t: 0, ...em(310), ...pasmo, ...cintL, ...colherBaixa}, {t: 45.2, ...incredulo, tronco: 6, rot: 7}, {t: 46.1, ...pena, rot: -6}, {t: 46.7, ...cisma, rot: 0}],
    s: [{t: 0, ...em(830), ...bobo}]},
  {t: 46.67, lugar: "terreno", ...medio(560, 1.5),
    p: [{t: 0, ...em(330), ...cisma, ...cintL, ...colherBaixa, tronco: 6, oy: 0.7}, {t: 47.35, oy: -0.4, rot: -6, ...nojo}, {t: 47.7, oy: 0, rot: 3, ...encara}, {t: 48.5, d: 0.12, ...pasmo, rot: -4}, {t: 49.1, ...deboche, tronco: 2}],
    s: [{t: 0, ...em(790), ...bobo}, {t: 48.1, d: 0.15, ...orgulho, tronco: -7, rot: -6, r: [60, 190], mr: "aberta", ar: -40}]},
  {t: 49.5, lugar: "terreno",
    p: [{t: 0, ...em(280), ...cisma, ...queixo, ...colherBaixa, oy: 0.5}, {t: 50.05, ...sabio, oy: 0, l: [-240, -60], ml: "aberta", al: -10, rot: -4}, {t: 50.9, ...deboche, ...cintL, rot: 5}, {t: 51.65, ...encara, r: [255, -260], ar: 8, rot: 0}],
    s: [{t: 0, ...em(830), ...orgulho}, {t: 50.6, ...bobo}, {t: 51.65, ...contente, rot: -8}, {t: 51.85, rot: 6}, {t: 52.1, rot: 0, r: [240, -40], mr: "dois", ar: 8}]},
  {t: 52.8, lugar: "terreno", ...perto(330, 2.0),
    p: [{t: 0, ...em(310), ...pasmo, ...cintL, r: [255, -200], ar: 8}, {t: 53.15, ...segura, ...tampaBoca, treme: 2.5, dir: 0.2, ox: 0.3, tronco: 6}, {t: 53.6, ...riso, dir: -0.3, treme: 3, rot: 9, tronco: 10}, {t: 54.0, ...segura, treme: 1.5, ...dir, rot: 0, tronco: 3}],
    s: [{t: 0, ...em(830), ...contente}]},
  {t: 54.08, lugar: "terreno", ordem: ["s", "p"], ...medio(560, 1.7),
    p: [{t: 0, ...em(330), ...segura, ...dir, treme: 1, l: [-60, 120], ml: "aberta", al: 40, r: [225, 200], mr: "punho", ar: 70, tronco: 4}, {t: 54.2, d: 0.14, ...incredulo, ...dir, treme: 0, ...cintL, r: [285, 110], ar: 82, tronco: 9, rot: 7}, {t: 54.6, d: 0.1, r: [262, 118], ar: 78}, {t: 54.76, d: 0.1, r: [292, 108], ar: 84}, {t: 55.1, d: 0.2, ...deboche, tronco: 4, rot: 3, r: [250, 220], ar: 100}],
    s: [{t: 0, ...em(790), ...contente}, {t: 54.24, d: 0.12, ...susto, dir: -0.6, ox: -0.3, oy: 0.4, tronco: 6, rot: -3}, {t: 55.0, ...contente, tronco: 2}]},
  {t: 55.52, lugar: "terreno", ...medio(600, 1.5),
    p: [{t: 0, ...em(330), ...deboche, ...cintL, ...colherBaixa}, {t: 56.4, ...segura, dir: 0.1, ox: -0.2}, {t: 57.0, ...encara, ...dir}, {t: 57.2, ...incredulo, l: [-235, 30], r: [235, 30], ml: "aberta", al: -20, ar: 20, tronco: 6}, {t: 57.75, rot: 6, ...cisma}, {t: 58.45, d: 0.12, ...malandro, rot: -4}, {t: 58.62, r: [265, -120], ar: 14}],
    s: [{t: 0, ...em(790), ...contente, l: [-70, 330], r: [225, 40], mr: "punho", ar: 0, tronco: -4}, {t: 56.2, ...orgulho, r: [240, -60]}, {t: 57.3, ...contente, ...papel, tronco: 0}, {t: 59.0, rot: 8}, {t: 59.2, rot: 0}]},
  {t: 59.38, lugar: "terreno", ...perto(330, 2.5),
    p: [{t: 0, ...em(320), ...segredo, ...cintL, ...colherBaixa, tronco: 8, rot: 6}, {t: 60.2, ...cisma, rot: 10, oy: 0.4}, {t: 60.95, ...encara, rot: 3, oy: 0}],
    s: [{t: 0, ...em(830), ...bobo}]},
  {t: 61.12, lugar: "terreno",
    p: [{t: 0, ...em(280), ...encara, ...cintL, ...colherBaixa, tronco: 4}, {t: 61.9, ...pasmo, tronco: -4}, {t: 62.6, ...cisma, tronco: 0}, {t: 63.4, ...bravo, boca: "beico", rot: 5}, {t: 64.1, ...segura, dir: 0.4}, {t: 64.3, d: 0.1, ...cam, ...riso, r: [130, 40], ar: 40}, {t: 64.38, d: 0.08, r: [215, -200], ar: 0, l: [-250, -190], ml: "aberta", al: -10, rot: -7}, {t: 64.45, colher: "", mr: "aberta", d: 0.1, r: [255, -200], ar: 15}],
    s: [{t: 0, ...em(830), ...orgulho, r: [240, -60], mr: "apontar", ar: 25}, {t: 62.6, ...contente, r: [235, 30], mr: "aberta", ar: 10}, {t: 63.5, ...malandro, rot: -5}, {t: 64.42, d: 0.1, ...susto, ...papel, tronco: 6, rot: 0}]},
  {t: 64.95, lugar: "terreno", ...medio(560, 1.35),
    p: [{t: 0, ...em(320), ...vazia, ...incredulo, ...cintL, r: [240, 180], mr: "apontar", ar: 80, tronco: 5}, {t: 65.45, d: 0.15, r: [255, 250], mr: "punho", ar: 100, ...bravo}, {t: 65.66, d: 0.15, colher: "r", obj: "papel", r: [120, 250], ar: 4, l: [-70, 280], ml: "punho", al: 40, tronco: 0, oy: 0.7, ...cisma}, {t: 66.5, ...encara, oy: 0, rot: 5}, {t: 67.0, ...incredulo, rot: -4}],
    s: [{t: 0, ...em(800), ...bobo, ...papel, l: [-150, 280]}, {t: 65.64, d: 0.1, ...susto, ...semPapel, l: [-200, 200], ml: "aberta", al: -60}, {t: 66.4, ...aflito, r: [90, 220], mr: "punho", ar: -40, l: [-90, 220], ml: "punho", al: 40}]},
  {t: 67.48, lugar: "terreno", ...largo,
    p: [{t: 0, ...em(240), ...vazia, ...cisma, colher: "r", obj: "papel", r: [120, 270], ar: 4, ...cintL}, {t: 67.95, ...cam, ...sabio, l: [-245, -190], ml: "aberta", al: -5, rot: -5}, {t: 68.8, ...dir, ...deboche, l: [-250, -90], rot: 5}, {t: 69.5, ...encara, ...cintL}],
    s: [{t: 0, ...em(850), ...bobo, ...semPapel}, {t: 68.0, ...contente, dir: -0.3, oy: -0.7, ox: -0.3}, {t: 69.55, d: 0.12, ...riso, lid: 0.1, ...esq, oy: 0, l: [-240, -200], r: [240, -200], ml: "punho", mr: "punho", al: 0, ar: 0}, {t: 70.2, ...contente, ...cintL, ...cintR}]},
  {t: 70.35, lugar: "terreno", ...medio(560, 1.45),
    p: [{t: 0, ...em(330), ...encara, colher: "r", obj: "papel", r: [200, 260], ar: 12, ...cintL}, {t: 70.9, d: 0.12, colher: "", r: [240, 250], mr: "punho", ar: 90}, {t: 71.05, ...cisma, ...cintR, tronco: 6}, {t: 71.5, d: 0.12, ...tapa, ...pena, lid: 0.7, rot: 7}, {t: 72.35, ...incredulo, l: [-200, -190], al: 10, rot: -3}, {t: 72.95, ...encara, ...maos, tronco: 8, rot: 5}],
    s: [{t: 0, ...em(790), ...contente, ...semPapel}, {t: 70.75, l: [-230, 260], al: -90}, {t: 70.92, d: 0.12, ...papel}, {t: 71.6, ...bobo}, {t: 73.0, ...duvida}]},
  {t: 73.5, lugar: "terreno", ...largo,
    p: [{t: 0, ...em(240), ...vazia, ...encara, ...maos, tronco: 6}, {t: 74.2, ...bravo, l: [-250, -60], r: [250, -60], rot: -5}, {t: 74.9, ...cisma, ...cintL, ...cintR, rot: 6, tronco: 2}],
    s: [{t: 0, ...em(850), ...duvida, dir: -0.2, oy: -0.5}, {t: 74.8, ...bobo, ...esq, oy: 0}, {t: 75.55, ...contente, r: [240, 20], mr: "aberta", ar: 25, rot: 7}]},
  {t: 76.12, lugar: "terreno", ...perto(330, 2.2),
    p: [{t: 0, ...em(320), ...vazia, ...pena, ...cintL, ...cintR, tronco: 4, rot: -6}, {t: 76.7, ...sabio, l: [90, 60], ml: "apontar", al: -10, rot: 5}, {t: 77.1, l: [40, 60], al: 14, rot: -4}, {t: 77.6, ...segredo, l: [-220, 60], ml: "aberta", al: -20, rot: 5, dir: 0.3, ox: 0.4}],
    s: [{t: 0, ...em(830), ...bobo}]},
  {t: 78.12, lugar: "terreno", ...largo,
    p: [{t: 0, ...em(210), ...vazia, ...sabio, ...cam, ...cintL, r: [245, -170], mr: "aberta", ar: 10}, {t: 79.0, ...deboche, ...dir, rot: 5}, {t: 79.75, ...cisma, r: [240, 40], ar: 40, rot: -5}, {t: 80.3, ...nojo, ...cam, l: [-240, -10], ml: "aberta", al: -20}, {t: 81.0, ...pena, rot: 6}],
    s: [{t: 0, ...em(870), ...contente, dir: -0.3, ox: -0.3, oy: -0.7}, {t: 79.95, d: 0.12, ...susto}, {t: 80.8, ...duvida}]},
  {t: 81.2, lugar: "terreno", ...largo,
    p: [{t: 0, ...em(210), ...vazia, ...segredo, ...dir, ...cintL, r: [240, 10], mr: "aberta", ar: 30}, {t: 82.0, ...pensa, dir: 0.6, ox: 0.5, oy: -0.3, l: [-110, -300], ml: "aberta", al: 75, tronco: 6, rot: 6}, {t: 82.9, ...incredulo, ...maos, tronco: 0, ...cam, rot: -7}, {t: 83.6, ...deboche, l: [-250, -40], r: [250, -40], rot: 5}],
    s: [{t: 0, ...em(870), ...duvida, dir: -0.3, ox: -0.4, oy: -0.4}, {t: 81.7, d: 0.12, ...susto}, {t: 82.6, ...aflito, suor: true}, {t: 83.7, ...bobo, suor: false}]},
  {t: 84.15, lugar: "terreno", ...medio(560, 1.5),
    p: [{t: 0, ...em(330), ...vazia, ...encara, ...cintL, ...cintR, tronco: 6}, {t: 84.6, ...cisma, rot: 5}],
    s: [{t: 0, ...em(790), ...bobo}, {t: 84.48, d: 0.12, ...susto, tronco: -4}]},
  {t: 84.99, lugar: "terreno", ...perto(340, 2.3),
    p: [{t: 0, ...em(330), ...vazia, ...encara, ...cintL, ...cintR, tronco: 7}, {t: 84.7, ...cisma, rot: 6}, {t: 85.15, ...segredo, rot: -4, dir: 0.4}, {t: 85.7, ...cam, ...encara, sob: [16, 12, -36, -10], rot: 3}],
    s: [{t: 0, ...em(830), ...bobo}]},
  {t: 86.15, lugar: "terreno", ...largo,
    p: [{t: 0, ...em(210), ...vazia, ...sabio, ...cam, ...cintL, r: [240, 60], mr: "aberta", ar: 30}, {t: 86.5, d: 0.7, r: [245, -230], ar: 5, l: [-245, -230], ml: "aberta", al: -5}, {t: 87.65, ...encara, ...dir, l: [-240, 20], al: -20, r: [240, 20], ar: 20}, {t: 88.4, d: 0.12, ...bravo, r: [260, 190], mr: "apontar", ar: 120, tronco: 5}, {t: 89.1, ...pena, ...cintL, r: [240, 40], mr: "aberta", ar: 30, tronco: 0, rot: 6}, {t: 89.8, ...cisma, rot: 0}],
    s: [{t: 0, ...em(870), ...bobo, dir: -0.3, oy: -0.5}, {t: 86.6, ...contente}, {t: 88.5, d: 0.1, ...susto, tronco: 6}, {t: 89.5, ...aflito, ...esq, oy: 0, tronco: 0}]},
  {t: 90.2, lugar: "terreno", ...medio(560, 1.2),
    p: [{t: 0, ...em(300), ...vazia, ...deboche, ...cruzado}, {t: 91.6, ...cisma, rot: 5}, {t: 92.75, ...sabio, rot: -8}, {t: 93.1, rot: 6}, {t: 93.5, rot: -5, ...nojo}, {t: 94.0, ...deboche, rot: 0}],
    s: [{t: 0, ...em(820), ...aflito, rot: 6}, {t: 90.7, rot: -7}, {t: 91.1, rot: 5, ...pena}, {t: 91.6, rot: 0, r: [240, 20], mr: "aberta", ar: 20}, {t: 92.8, ...papel, ...bobo}]},
  {t: 94.24, lugar: "terreno", ordem: ["s", "p"], cam: [520, 790, 2.0], ate: [540, 740, 3.4],
    p: [{t: 0, ...em(370), ...vazia, ...malandro, ...cintR, l: [-215, 230], ml: "aberta", al: -30, dir: 0.5, tronco: 2}, {t: 94.6, d: 0.3, ...segredo, dir: 0.8, ox: 0.5, oy: 0.3, tronco: 8, rot: 8}, {t: 95.4, ...malandro, dir: 0.85, ox: 0.6, rot: 12, tronco: 9}, {t: 95.95, ...segredo, rot: 8}],
    s: [{t: 0, ...em(760), ...bobo}, {t: 94.7, d: 0.3, ...duvida, dir: -0.5, ox: -0.5, oy: 0.4, tronco: -4, rot: -7}, {t: 95.5, ...contente, oy: 0.3}]},
  {t: 96.22, lugar: "terreno",
    p: [{t: 0, ...em(230), ...vazia, ...sabio, ...cintL, r: [240, 0], mr: "aberta", ar: 20}, {t: 96.35, d: 0.3, r: [240, -240], ar: 5}, {t: 97.2, ...deboche, ...dir, r: [245, 40], ar: 30, rot: 5}, {t: 98.0, ...cam, ...sabio, r: [265, -110], mr: "apontar", ar: 35}, {t: 99.35, ...orgulho, r: [270, -190], ar: 35, rot: -5}, {t: 100.2, ...malandro, ...dir, r: [250, 60], mr: "apontar", ar: 75, rot: 5}],
    s: [{t: 0, ...em(850), ...bobo}, {t: 96.5, ...susto, dir: -0.4, oy: -0.7}, {t: 97.4, ...contente}, {t: 99.6, ...riso, lid: 0.05, oy: -0.5}, {t: 100.4, ...contente, ...esq, oy: 0}]},
  {t: 100.87, lugar: "terreno",
    p: [{t: 0, ...em(230), ...vazia, ...sabio, ...cintL, r: [250, 60], mr: "apontar", ar: 75}, {t: 101.8, ...cam, r: [270, -190], ar: 35, rot: -5}, {t: 102.4, ...orgulho, ...dir, rot: 4, ...maos}, {t: 103.1, ...riso, l: [-250, -170], r: [250, -170], al: 0, ar: 0, rot: -7}, {t: 103.8, ...sabio, l: [30, 0], ml: "dois", al: 20, r: [245, -20], ar: 20, rot: 4}],
    s: [{t: 0, ...em(850), ...contente}, {t: 101.9, oy: -0.8, ...bobo}, {t: 102.38, corte: true, cap: 900}, {t: 102.42, d: 0.26, cap: 0}, {t: 102.68, d: 0.08, ...susto, y: 775}, {t: 102.8, y: 754.5, ...orgulho, oy: 0}, {t: 103.4, ...riso, lid: 0.1}]},
  {t: 104.62, lugar: "fim", ordem: ["s", "p"], ...medio(540, 1.35),
    p: [{t: 0, ...em(390), ...vazia, ...malandro, dir: 0.7, ox: 0.5, r: mao(390, 604, 800), mr: "aberta", ar: 100, l: [-240, 20], ml: "aberta", al: -20, rot: 5}, {t: 105.2, ...cam, ...sabio, l: [-250, -180], al: -5, rot: -5}, {t: 105.8, ...riso, rot: 4}],
    s: [{t: 0, ...em(680), ...contente, cap: 0}, {t: 105.4, ...riso, lid: 0.05, dir: 0, ox: 0, oy: -0.5}]},
  {t: 106.2, lugar: "fim", ordem: ["s", "p"], cam: [540, 860, 1], ate: [540, 860, 1.12],
    p: [{t: 0, ...em(420), ...vazia, costas: true, pernas: "anda", r: mao(420, 650, 800), mr: "aberta", ar: 100, l: [-190, 380], ml: "punho", al: 180}, {t: 106.22, d: 2.2, x: 486, s: 0.4, y: 1180 - 978 * 0.4}, {t: 107.1, d: 0.3, l: [-250, -220], ml: "aberta", al: 0}],
    s: [{t: 0, ...em(680), costas: true, pernas: "anda", cap: 0}, {t: 106.22, d: 2.2, x: 644, s: 0.4, y: 1180 - 978 * 0.4}]},
  {t: 108.42, lugar: "fim", ordem: ["s", "p"], cam: [440, 730, 2.0], ate: [430, 715, 2.7],
    p: [{t: 0, ...em(410), ...vazia, ...cam, ...encara, sob: [12, 10, -40, -12], r: mao(410, 622, 800), mr: "aberta", ar: 100, ...caida, rot: 5}, {t: 0.01, r: mao(410, 622, 800), mr: "aberta", ar: 100}, {t: 108.98, d: 0.12, ...piscada, l: [-150, 60], ml: "dois", al: -10, rot: -7}],
    s: [{t: 0, ...em(700), ...contente, cap: 0}, {t: 108.95, ...riso, lid: 0.1}]},
];
export const EFEITOS: Efeito[] = [
  {tipo: "tremor", de: 64.92, ate: 65.05, forca: 7},
  {tipo: "tremor", de: 79.8, ate: 80.05, forca: 9}, {tipo: "tremor", de: 81.4, ate: 81.65, forca: 9}, {tipo: "tremor", de: 88.3, ate: 88.65, forca: 12},
  {tipo: "tremor", de: 102.68, ate: 102.78, forca: 6}, {tipo: "poeira", de: 47.35, ate: 47.95, x: 540, y: 1330}, {tipo: "poeira", de: 23.1, ate: 23.6, x: 1096, y: 1255},
];
// [início, fim, quem fala, texto, "grito" opcional]
export const LEG: [number, number, Quem, string, "grito"?][] = [
  [0.0, 0.9, "p", "Aqui é o quê?"],
  [0.92, 1.95, "s", "Aqui vai ser uma escola."],
  [2.2, 3.7, "p", "Aqui vai ser uma escola?"],
  [3.8, 4.5, "p", "Tem pressa?"],
  [4.6, 5.05, "s", "Tem."],
  [6.0, 6.74, "p", "Tem pressa?"],
  [6.77, 7.4, "s", "Tem."],
  [8.3, 9.25, "p", "Então quer dizer..."],
  [9.85, 11.2, "p", "Então quer dizer que,"],
  [12.15, 14.2, "p", "se tem pressa, a escola é particular."],
  [14.4, 15.3, "s", "É não."],
  [15.75, 16.3, "p", "É o quê?"],
  [16.32, 17.0, "s", "É pública."],
  [17.1, 18.2, "p", "E tem pressa?"],
  [18.3, 18.9, "s", "Tem."],
  [19.65, 21.4, "p", "Quer fazer uma escola?"],
  [21.6, 22.3, "s", "Isso."],
  [23.0, 24.4, "p", "De prefeitura?"],
  [24.5, 25.4, "s", "Exatamente."],
  [25.55, 26.75, "p", "E tá com pressa?"],
  [26.85, 27.5, "s", "Tô."],
  [28.0, 29.25, "p", "Não tô entendendo não."],
  [29.27, 30.8, "p", "E a licença da obra?"],
  [30.95, 31.9, "s", "Tá aqui."],
  [33.1, 34.6, "p", "Eu não vi vuco-vuco,"],
  [34.62, 36.95, "p", "não vi a... a fumaçada aqui."],
  [37.0, 39.33, "p", "Teve inauguração da licença da obra?"],
  [39.36, 40.7, "s", "Inaugurar a licença?"],
  [41.6, 43.7, "p", "Inaugurar licença, inaugurar licença."],
  [43.72, 44.7, "s", "Eu nunca vi isso não."],
  [44.72, 46.68, "p", "Você nunca viu inaugurar licença?"],
  [46.7, 47.08, "s", "Não."],
  [47.1, 48.0, "p", "Você é o quê?"],
  [48.15, 49.0, "s", "Engenheiro."],
  [50.1, 51.55, "p", "Cinco, seis anos de formado?"],
  [51.6, 52.8, "s", "Não, eu estou com três meses só."],
  [54.1, 55.5, "p", "Três meses de formado?"],
  [55.55, 57.1, "s", "Sim, por isso que eu quero mostrar serviço."],
  [57.2, 58.9, "p", "Você quer mostrar serviço?"],
  [59.0, 59.36, "s", "É."],
  [59.4, 61.1, "p", "Você pegou onde essa licença de obra?"],
  [61.15, 62.4, "s", "No gabinete do prefeito."],
  [62.65, 64.34, "s", "Queria até fazer uma surpresa pra ele, que ele nem..."],
  [64.36, 64.88, "p", "Surpresa!"],
  [64.9, 67.45, "p", "Mas você pegou sem ele ver e você quer fazer a obra?"],
  [67.48, 69.55, "p", "Você já quer aparecer com a obra pronta sem ele ver?"],
  [69.58, 70.3, "s", "Isso!"],
  [71.05, 73.5, "p", "Você quer fazer a obra sem o prefeito saber"],
  [73.52, 75.55, "p", "que você está fazendo a obra?"],
  [75.57, 76.15, "s", "Não tem problema."],
  [76.2, 78.15, "p", "Não é que tem problema não, meu filho,"],
  [78.18, 79.75, "p", "porque tem obra que é pra terminar,"],
  [79.78, 81.0, "p", "tem obra que não é pra terminar"],
  [81.03, 84.0, "p", "e tem obra que você olha e você não sabe nem que é uma obra."],
  [84.5, 84.98, "s", "E é?"],
  [85.0, 87.65, "p", "É, aí vamos supor que você termina isso aqui"],
  [87.68, 89.9, "p", "e essa obra não era pra terminar."],
  [90.35, 92.75, "s", "Nunca tinha visto isso não, na faculdade não ensina."],
  [92.8, 94.25, "p", "É, na faculdade não ensina."],
  [94.28, 96.2, "p", "Agora, sorte sua que eu vou ensinar aqui."],
  [96.23, 97.9, "p", "Eu vou fazer o seguinte pra você:"],
  [97.95, 100.85, "p", "aqui vai ser mesmo que um curso de pós⁠-⁠graduação pra você."],
  [100.88, 103.1, "p", "Aqui você vai sair pós⁠-⁠doc, pós⁠-⁠doutorado,"],
  [103.13, 104.5, "p", "a coisa mais linda do mundo."],
  [104.65, 106.2, "p", "Você vai mudar a sua vida aqui."],
  [106.23, 108.4, "p", "Você vai ganhar dinheiro como você nunca ganhou na vida."],
  [108.5, 109.3, "p", "Pode ser?"],
];
