import {SOB, type Chave, type Pose} from "./motor";
import type {Quem} from "./Boneco";
export type Lugar = "laje";
type Cam = [number, number, number];
// p e s: atuação de cada um dentro da tomada (a primeira chave é o corte). cam/ate: centro x, centro y e zoom
export type Tomada = {t: number; lugar: Lugar; p?: Chave[]; s?: Chave[]; ordem?: [Quem, Quem]; cam?: Cam; ate?: Cam; frente?: string; aperto?: number};
export type Efeito = {tipo: "tremor" | "poeira" | "acena"; de: number; ate: number; forca?: number; x?: number; y?: number; mao?: "l" | "r"; quem?: Quem};
export const CONFIG = {duracao: 85.4, fim: 83.2, assinatura: "@anima.nos", recuo: 0.785};
export const COR: Record<Quem, string> = {p: "#fff", s: "#FFE14D"};
// segundos em que a colher bate no anel, medidos no áudio original
// cuspidas: [segundo, x do pedreiro]
export const CUSPIDAS: [number, number][] = [[14.3, 330]];
// colher jogada: solta, toques no chão (som da barra no original), chute, volta à mão
export const JOGADA = {solta: 8.1, toques: [8.43, 8.59, 8.87], chute: 15.0, pega: 15.32, mao: [428, 715], chao: [480, 1384], volta: [482, 795]};
export const BATIDAS = [15.92, 16.02, 16.14, 37.49, 44.34, 44.5, 65.13, 65.26, 68.31, 68.5, 68.65];
export const BALOES: {de: number; ate: number; tipo: string; x: number; y: number}[] = [
  {de: 7.05, ate: 8.35, tipo: "calendario", x: 270, y: 430}, {de: 23.3, ate: 25.3, tipo: "apareceu", x: 260, y: 430}, {de: 28.1, ate: 29.6, tipo: "inicio", x: 820, y: 400}, {de: 49.7, ate: 52.1, tipo: "trofeu", x: 260, y: 430},
];
// segundos em que o cenário muda, na palavra que provoca a mudança
export const TEMPOS = {quica: [0, 1.35], ensaio: [35.9, 37.3], slump: [37.35, 38.35], tudo: [38.4, 39.4], axial: [39.75, 41.35], calculos: [31.3, 35.3], certissimo: [66.45, 69.5], gloria: [52.3, 54.9], racha1: [62.6, 64.2], racha2: [68.0, 69.2], sumiu: [75.55, 81.0], culpa: 79.2, foge: [81.1, 83.4]};
export const E = 0.66, CHAO = 1400;
const em = (x: number, s = E, chao = CHAO) => ({x, s, y: chao - 978 * s});
const mao = (x: number, wx: number, wy: number, s = E, chao = CHAO): [number, number] => [(wx - x) / s, (wy - (chao - 978 * s)) / s];
const cruzado: Partial<Pose> = {l: [96, 262], r: [-96, 226], ml: "punho", mr: "punho", al: 70, ar: -70};
const caida: Partial<Pose> = {l: [-180, 400], r: [180, 400], ml: "punho", mr: "punho", al: 180, ar: 180};
const cintR: Partial<Pose> = {r: [150, 340], mr: "punho", ar: 110}, cintL: Partial<Pose> = {l: [-150, 340], ml: "punho", al: -110};
const dir: Partial<Pose> = {dir: 0.85, ox: 0.5}, esq: Partial<Pose> = {dir: -0.85, ox: -0.5}, cam: Partial<Pose> = {dir: 0.1, ox: 0, oy: 0};
// caras tiradas dos quadros do ator
const zera: Partial<Pose> = {dl: 0, low: 0, br: 0, bx: 0, lid: 0.08, pup: 1};
const deboche: Partial<Pose> = {sob: SOB.deboche, lid: 0.26, dl: 0.2, low: 0.17, boca: "meio", br: -9, bx: 9, pup: 0.95};
const cisma: Partial<Pose> = {sob: SOB.desconf, lid: 0.34, dl: 0.06, low: 0.24, boca: "torta", br: 5, bx: -6, pup: 0.85};
const encara: Partial<Pose> = {sob: SOB.encara, lid: 0.02, dl: 0, low: 0, boca: "pequena", br: 0, bx: 0, pup: 0.8};
const ronco: Partial<Pose> = {sob: SOB.bravo, lid: 0.55, dl: 0, low: 0.3, pup: 0.8, dir: -0.5, ox: 0, oy: 0, rot: -17, tronco: -4, boca: "ronco", br: -8, bx: 0, gogo: true};
const cospe: Partial<Pose> = {sob: SOB.deboche, lid: 0.5, dl: 0, low: 0.17, dir: -0.95, ox: 0.8, oy: 0, rot: 2, tronco: 0, boca: "cuspe", br: 0, bx: -14, gogo: false};
const morde: Partial<Pose> = {sob: SOB.encara, lid: 0.16, dl: 0.1, low: 0.12, boca: "labio", br: -4, bx: 4, pup: 0.9};
const lingua: Partial<Pose> = {sob: SOB.deboche, lid: 0.2, dl: 0.14, low: 0.12, boca: "lingua", br: -6, bx: 6, pup: 0.9};
const bico: Partial<Pose> = {sob: [6, 12, -30, -6], lid: 0.2, dl: 0.1, low: 0.18, boca: "bico", br: 6, bx: -5, pup: 0.9};
const espanto: Partial<Pose> = {sob: SOB.susto, lid: 0, dl: 0, low: 0, boca: "pequena", br: 0, bx: 0, pup: 0.6};
const simpatico: Partial<Pose> = {sob: SOB.neutro, lid: 0.12, dl: 0, low: 0.08, boca: "sorriso", br: 0, bx: 0, pup: 1};
const b0: Pose = {x: 300, y: 755, s: E, rot: 0, tronco: 0, dir: 0, ox: 0, oy: 0, lid: 0.08, pup: 1, sob: SOB.neutro, l: [-180, 400], r: [180, 400], ml: "punho", mr: "punho", al: 180, ar: 180, boca: "reta", colher: "", obj: "colher", costas: false, pernas: "pe", gloss: 0.3, dl: 0, low: 0, br: 0, bx: 0, giro: 0, treme: 0, suor: false, lf: true};
export const base: Record<Quem, Pose> = {p: {...b0, ...dir, colher: "r"}, s: {...b0, x: 850, ...esq, lid: 0.12, boca: "sorriso", obj: "planta", colher: "r"}};
const perto = (x: number, z = 2.1): {cam: Cam; ate: Cam} => ({cam: [x, 795, z], ate: [x, 770, z + 0.5]});
// altura da câmera que deixa a borda da laje acima da legenda
const chaoLivre = (z: number) => 1560 - 550 / (CONFIG.recuo * (1 + (z - 1) * 0.5));
const medio = (x = 540, z = 1.3): {cam: Cam; ate: Cam} => ({cam: [x, chaoLivre(z), z], ate: [x, chaoLivre(z + 0.12), z + 0.12]});
// pontos do cenário em coordenadas de um boneco girado (nx, ny = pescoço; g = giro)
const LL = (nx: number, ny: number, g: number, pts: [number, number][]) => pts.map(([x, y]) => { const c = Math.cos((g * Math.PI) / 180), q = Math.sin((g * Math.PI) / 180), dx = (x - nx) / E, dy = (y - ny) / E; return [dx * c + dy * q, -dx * q + dy * c] as [number, number]; });
const pos = (nx: number, ny: number, g: number, pj: [number, number][], l: [number, number], r: [number, number]): Partial<Pose> => ({x: nx, y: ny, s: E, giro: g, pernas: "livre", pj: LL(nx, ny, g, pj), l: LL(nx, ny, g, [l])[0], r: LL(nx, ny, g, [r])[0]});
const pezao: [number, number][] = [[488, 1220], [492, 1351], [592, 1220], [588, 1351]], dobra: [number, number][] = [[462, 1250], [492, 1351], [618, 1250], [588, 1351]];
const sobe = (y = 755): Partial<Pose> => pos(540, y, 0, pezao, [432, y + 250], [640, y + 200]), desce = (y = 815): Partial<Pose> => pos(540, y, 0, dobra, [432, y + 240], [640, y + 200]);
const maos: Partial<Pose> = {l: [-230, 40], r: [230, 40], ml: "aberta", mr: "aberta", al: -15, ar: 15};
const punhos: Partial<Pose> = {l: [40, 230], ml: "punho", al: 40, r: [190, 330], ar: 40};
const orgulho: Partial<Pose> = {sob: SOB.neutro, lid: 0.3, boca: "sorriso", rot: -6, tronco: -4};
const sua: Partial<Pose> = {sob: SOB.medo, lid: 0, pup: 0.7, boca: "cerrada", suor: true};
const queixo: Partial<Pose> = {l: [40, 60], ml: "punho", al: 10, ...cintR, ar: 150};
export const TOMADAS: Tomada[] = [
  {t: 0, lugar: "laje", cam: [540, 880, 1], ate: [540, 870, 1.1],
    p: [{t: 0, ...cisma, dir: 0.15, ox: 0.1, oy: 0.8, rot: 0, ...sobe(), al: 180, ar: 80, ml: "punho"}, {t: 0.05, d: 0.18, ...desce()}, {t: 0.3, d: 0.15, ...sobe(735)}, {t: 0.5, d: 0.18, ...desce()}, {t: 0.75, d: 0.15, ...sobe(735)}, {t: 0.95, d: 0.18, ...desce(805)}, {t: 1.0, ...encara, oy: 0.1, ox: 0, rot: 4}, {t: 1.25, d: 0.25, ...sobe()}, {t: 1.75, ...cisma, oy: 0.7, dir: -0.3, ox: -0.3, rot: -6}, {t: 2.3, ...encara, dir: 0, ox: 0, oy: 0, rot: 3}],
    s: [{t: 0, ...em(1450), pernas: "anda"}, {t: 1.7, d: 1.0, x: 930}, {t: 2.68, pernas: "pe"}]},
  {t: 2.72, lugar: "laje",
    p: [{t: 0, ...em(330), ...cisma, dir: -0.5, ox: -0.4, oy: 0.7, ...caida, r: [160, 320], ar: 80}, {t: 3.6, rot: -6, dir: -0.2}, {t: 4.35, d: 0.12, ...dir, oy: 0, rot: 0, ...espanto}, {t: 4.7, ...cisma, ...cintL, ar: 150, r: [180, 390]}],
    s: [{t: 0, ...em(860), ...simpatico, l: [-250, 60], ml: "aberta", al: -30, r: [170, 330], ar: 30}, {t: 3.7, l: [-280, 330], ml: "apontar", al: -140, oy: 0.5, rot: 5}, {t: 4.6, ...cintL, oy: 0, rot: -3}]},
  {t: 5.1, lugar: "laje",
    p: [{t: 0, ...em(260), ...cisma, ...cintL, r: [240, 340], ar: 120, oy: 0.7, rot: 6}, {t: 6.2, ...encara, oy: 0, rot: -3}, {t: 7.0, ...deboche, r: [250, 60], ar: 15}, {t: 7.9, d: 0.16, r: [255, -60], ar: 30, rot: 5}, {t: 8.1, d: 0.08, r: [280, 150], ar: 70, mr: "aberta", colher: "", oy: 0.6, rot: 9}, {t: 8.75, ...cintR, oy: 0, rot: 0}],
    s: [{t: 0, ...em(860), ...cintL, ...simpatico, r: [170, 330], ar: 30}, {t: 6.4, rot: 7}, {t: 6.7, rot: 0}, {t: 7.3, oy: -0.5, rot: -5}, {t: 8.45, d: 0.08, ...espanto, oy: 0.8, ox: -0.6, tronco: 6, rot: 0}, {t: 8.95, ...simpatico, oy: 0, tronco: 0}]},
  {t: 9.1, lugar: "laje", ...medio(550, 1.3),
    p: [{t: 0, ...em(300), ...cisma, ...cintL, ...cintR, colher: "", dir: -0.4, ox: -0.8, rot: -5}, {t: 9.6, ...dir, ...deboche, rot: 5, tronco: 4}, {t: 10.8, ...encara, tronco: 0}],
    s: [{t: 0, ...em(810), ...simpatico, l: [-240, 80], ml: "aberta", al: -30, r: [170, 330], ar: 30}, {t: 9.7, ...cintL}, {t: 10.9, rot: 8}, {t: 11.15, rot: 0}]},
  {t: 11.38, lugar: "laje",
    p: [{t: 0, ...em(270), ...espanto, l: [-60, 190], ml: "aberta", al: 40, ...cintR, colher: "", tronco: -4}, {t: 12.0, ...cisma, r: [270, 60], ar: 50, tronco: 6, ...caida, rot: 5}],
    s: [{t: 0, ...em(850), ...simpatico, ...cintL, r: [170, 330], ar: 30}, {t: 12.85, d: 0.15, ...orgulho, l: [-60, 210], ml: "aberta", al: 30, r: [240, -160], ar: 10, tronco: -7}]},
  {t: 13.6, lugar: "laje",
    p: [{t: 0, ...em(330), ...cintL, ...cintR, colher: "", ...ronco}, {t: 13.8, rot: -21}, {t: 13.92, rot: -15}, {t: 14.03, d: 0.1, ...cospe, boca: "bico", dir: -0.6, rot: -9, tronco: 5}, {t: 14.27, d: 0.06, ...cospe}, {t: 14.62, d: 0.1, boca: "torta"}, {t: 14.85, d: 0.1, ...deboche, ...dir, oy: 0.7, rot: 4}, {t: 15.0, pernas: "chute", r: [230, 60], ar: 15, mr: "aberta", d: 0.12}, {t: 15.16, pernas: "pe", oy: 0}, {t: 15.32, d: 0.08, colher: "r", mr: "punho", rot: 0, ...encara}, {t: 15.37, pernas: "anda"}, {t: 15.38, d: 0.55, x: 420, sob: SOB.desconf}, {t: 15.95, pernas: "pe"}],
    s: [{t: 0, ...em(870), ...orgulho, l: [-60, 210], ml: "aberta", al: 30, r: [240, -160], ar: 10}, {t: 13.85, ...cintL, r: [170, 330], ar: 30, rot: 0, tronco: 0, sob: SOB.desconf, boca: "pequena", lid: 0.1}, {t: 14.36, d: 0.08, ...espanto, boca: "torta", tronco: 7, rot: 5}, {t: 15.0, sob: SOB.desconf, lid: 0.2, tronco: 0, rot: 0}, {t: 15.98, d: 0.1, ...espanto, tronco: 5}]},
  {t: 16.3, lugar: "laje", ...medio(560, 1.5),
    p: [{t: 0, ...em(350), ...encara, ...maos, tronco: 5}, {t: 16.9, l: [-250, -40], r: [250, -60], rot: -5, ...espanto}, {t: 17.6, ...cisma, ...caida, ar: 150, rot: 4}],
    s: [{t: 0, ...em(800), ...simpatico, ...cintL, r: [170, 330], ar: 30}, {t: 18.0, rot: 8}, {t: 18.2, rot: 0}]},
  {t: 18.34, lugar: "laje",
    p: [{t: 0, ...em(270), ...cisma, dir: -0.9, ox: -0.8, l: [-150, -310], ml: "aberta", al: 70, ...cintR, ar: 150}, {t: 18.95, d: 0.25, dir: 0.9, ox: 0.8, oy: -0.3, rot: 5}, {t: 19.5, dir: -0.2, ox: 0, oy: 0.6}],
    s: [{t: 0, ...em(850), ...simpatico, ...cintL, r: [170, 330], ar: 30, sob: SOB.desconf, boca: "torta"}, {t: 19.85, d: 0.12, ...simpatico, l: [-230, -200], ml: "aberta", al: -5, tronco: -4}, {t: 20.3, l: [-250, -150], al: -25}, {t: 20.6, l: [-230, -200], al: 0}]},
  {t: 21.2, lugar: "laje",
    p: [{t: 0, ...em(270), ...dir, ...encara, ...caida, ar: 150}, {t: 22.1, l: [-60, 330], r: [290, 300], ar: 130, oy: 0.4, rot: 5}, {t: 22.9, ...deboche, l: [-250, -60], ml: "aberta", al: -20, r: [240, 40], ar: 20, oy: -0.4, rot: -6}, {t: 24.4, ...cisma, l: [-160, 340], ml: "punho", al: -110, r: [270, 180], ar: 60, oy: 0.2, rot: 4}],
    s: [{t: 0, ...em(850), ...simpatico, ...cintL, r: [170, 330], ar: 30}, {t: 23.2, sob: SOB.susto, boca: "pequena", lid: 0}, {t: 24.6, sob: SOB.desconf, dir: -0.3, ox: 0.6}]},
  {t: 25.35, lugar: "laje", ...medio(560, 1.35),
    p: [{t: 0, ...em(290), ...cisma, ...cintL, r: [180, 390], ar: 150}, {t: 26.3, rot: 5, ...encara}],
    s: [{t: 0, ...em(810), sob: SOB.bravo, boca: "reta", l: [-190, -30], ml: "apontar", al: -5}, {t: 25.6, l: [-240, -30], al: -20}, {t: 25.85, l: [-170, -30], al: 10}, {t: 26.1, ...orgulho, l: [-60, 210], ml: "aberta", al: 30}]},
  {t: 27.0, lugar: "laje", ...perto(320, 2.6),
    p: [{t: 0, ...em(310), ...espanto, ...dir, tronco: 8, rot: 10, l: [-225, -165], ml: "aberta", al: 20}, {t: 27.6, ...cisma, rot: 13}],
    s: [{t: 0, ...em(930), ...simpatico}]},
  {t: 28.05, lugar: "laje",
    p: [{t: 0, ...em(270), ...cisma, tronco: 6, ...cintL, r: [180, 390], ar: 150}, {t: 29.15, ...deboche, tronco: 0, ...maos}, {t: 29.9, ...cisma, l: [-240, -20], r: [240, -20], rot: -6}, {t: 30.4, ...encara, ...caida, ar: 150}],
    s: [{t: 0, ...em(850), ...orgulho, l: [-60, 210], ml: "aberta", al: 30, r: [170, 330], ar: 30}, {t: 29.3, ...simpatico, rot: 0, tronco: 0, ...cintL}]},
  {t: 30.68, lugar: "laje",
    p: [{t: 0, ...em(230), ...cisma, ...cintL, r: [180, 390], ar: 150}, {t: 31.6, oy: 0.3, rot: 5}],
    s: [{t: 0, ...em(850), ...simpatico, obj: "folha", colher: "l", l: [-110, 330], ml: "punho", al: -4, r: [110, 330], ar: 0}, {t: 31.5, l: [-130, 310], al: -8, r: [210, -120], mr: "apontar", ar: -40, rot: -4}, {t: 32.0, oy: 0.4, dir: -0.5}]},
  {t: 32.33, lugar: "laje", ...medio(540, 1.4),
    p: [{t: 0, ...em(290), ...encara, l: [-250, -200], r: [250, -160], ml: "aberta", al: -10, ar: 10}, {t: 32.9, ...cisma, l: [-190, -320], ml: "aberta", al: 40, rot: 7, ...cintR, ar: 150}, {t: 33.9, ...cam, ox: 0.4, ...maos, ...deboche, rot: -5}, {t: 34.8, ...dir, ...encara, r: [250, 80], ar: 40}],
    s: [{t: 0, ...em(820), ...simpatico, obj: "folha", colher: "l", l: [-130, 310], ml: "punho", al: -8}, {t: 33.0, sob: SOB.susto}]},
  {t: 35.4, lugar: "laje",
    p: [{t: 0, ...em(200), ...cisma, ...cintL, r: [260, 80], ar: 60}, {t: 36.5, rot: 6, r: [280, 140], ...encara}, {t: 37.3, ...deboche, r: [270, 60], rot: -5}, {t: 37.9, r: [250, -60], ar: 20}, {t: 38.4, ...cisma, ...maos, r: [240, 40], rot: 5}],
    s: [{t: 0, ...em(890), ...simpatico, ...cintL, r: [170, 330], ar: 30}, {t: 36.6, ...espanto}, {t: 37.6, ...simpatico, oy: 0.2}, {t: 38.5, rot: 8}, {t: 38.7, rot: 0}, {t: 38.9, rot: 8}, {t: 39.05, rot: 0}]},
  {t: 39.4, lugar: "laje",
    p: [{t: 0, ...em(200), ...encara, ...punhos, tronco: 4}, {t: 40.0, ...morde, r: [270, 60], ar: 60, l: [-200, 90], ml: "punho", al: 0, tronco: 0, rot: 5}, {t: 40.8, ...cisma, rot: -4}],
    s: [{t: 0, ...em(890), ...simpatico, ...cintL, r: [170, 330], ar: 30}, {t: 40.3, ...cisma, l: [-40, 60], ml: "punho", al: 10}]},
  {t: 41.35, lugar: "laje", ...medio(430, 1.8),
    p: [{t: 0, ...em(310), ...encara, ...queixo}, {t: 42.0, ...deboche, ...punhos, rot: 5}, {t: 42.6, ...maos, ...cam, ox: 0.4, rot: -5}, {t: 43.2, ...dir, ...cisma, l: [-30, 180], ml: "punho", al: 20, rot: 6}],
    s: [{t: 0, ...em(850), ...simpatico, ...cintL}]},
  {t: 44.0, lugar: "laje", ...medio(560, 1.35),
    p: [{t: 0, ...em(300), ...cisma, ...cintL, r: [180, 390], ar: 150}, {t: 44.8, ...deboche, r: [250, 60], ar: 20, tronco: 4}, {t: 45.8, ...encara, l: [40, 210], ml: "punho", al: 40}, {t: 46.4, x: 340, l: [190, 90], ml: "apontar", al: 70, ...cisma, rot: 6}],
    s: [{t: 0, ...em(810), ...orgulho, l: [-60, 210], ml: "aberta", al: 30, r: [170, 330], ar: 30}, {t: 45.0, ...simpatico, rot: 0, tronco: 0}, {t: 46.5, sob: SOB.susto, boca: "pequena", lid: 0}]},
  {t: 47.15, lugar: "laje",
    p: [{t: 0, ...em(280), ...cisma, tronco: 10, rot: 10, l: [-225, -165], ml: "aberta", al: 20, r: [180, 390], ar: 150}, {t: 47.98, d: 0.12, tronco: 6, rot: 0, ...deboche, l: [240, 90], ml: "apontar", al: 75}, {t: 48.7, ...morde, rot: -5}],
    s: [{t: 0, ...em(850), ...sua, suor: false, dir: -0.1, ox: 0.6, oy: -0.5, l: [40, 60], ml: "punho", al: 10}, {t: 48.1, d: 0.12, ...espanto, ...esq, l: [-60, 210], ml: "aberta", al: 30, tronco: 5}]},
  {t: 49.25, lugar: "laje",
    p: [{t: 0, ...em(270), ...deboche, ...cintL, r: [240, 60], ar: 15}, {t: 50.3, rot: 5, ...cisma}, {t: 51.1, ...encara, r: [290, 90], ar: 65, tronco: 5}, {t: 51.8, ...deboche, rot: -5}],
    s: [{t: 0, ...em(850), ...simpatico, ...cintL, r: [170, 330], ar: 30}, {t: 50.3, oy: -0.5}, {t: 51.4, ...orgulho, oy: 0}]},
  {t: 52.2, lugar: "laje", ...medio(560, 1.2),
    p: [{t: 0, ...em(240), ...encara, l: [-290, 60], r: [290, 60], ml: "aberta", al: -60, ar: 60}, {t: 52.9, ...deboche, l: [-270, 0], rot: 5}, {t: 53.3, r: [290, 20], ar: 60, rot: -5, ...cisma}, {t: 54.0, ...caida, ar: 150, ...deboche}],
    s: [{t: 0, ...em(850), ...orgulho, ...cintL, r: [170, 330], ar: 30}, {t: 53.0, tronco: -8, lid: 0.45}, {t: 54.05, d: 0.12, l: [-60, 190], ml: "punho", al: 40, r: [230, -200], ar: 0, tronco: -8, lid: 0.05}]},
  {t: 54.85, lugar: "laje", ...medio(560, 1.45),
    p: [{t: 0, ...em(330), ...cisma, tronco: 6, ...caida, ar: 150}, {t: 55.4, ...deboche, l: [180, 90], ml: "apontar", al: 70}, {t: 56.2, ...encara, x: 370, tronco: 10, rot: 6}],
    s: [{t: 0, ...em(800), ...orgulho, ...cintL, r: [170, 330], ar: 30}, {t: 56.3, ...sua, suor: false, x: 830, tronco: 5, rot: 0}]},
  {t: 57.1, lugar: "laje",
    p: [{t: 0, ...em(280), ...cisma, ...cintL, r: [180, 390], ar: 150}, {t: 58.45, ...encara, l: [120, -60], ml: "apontar", al: 0, tronco: 5}, {t: 58.75, l: [180, -60], al: 20}, {t: 59.0, l: [90, -60], al: -15}, {t: 59.3, l: [180, -60], al: 20}, {t: 59.7, l: [230, 80], al: 75, ...deboche, rot: 5}],
    s: [{t: 0, ...em(850), ...sua, l: [-210, 90], ml: "aberta", al: -30, r: [170, 330], ar: 30, rot: 6}, {t: 57.7, rot: -6, l: [-230, 60], dir: -0.2, ox: 0.6}, {t: 58.9, ...espanto, ...esq, rot: 0, ...cintL}, {t: 60.0, ...simpatico}, {t: 60.7, d: 0.12, ...orgulho, l: [-60, 210], ml: "aberta", al: 30}]},
  {t: 61.55, lugar: "laje",
    p: [{t: 0, ...em(270), ...deboche, dir: -0.6, ox: -0.8, ...cintL, r: [180, 390], ar: 150}, {t: 62.2, ...dir, ...cisma, oy: 0.7, r: [290, 330], ar: 120, tronco: 7}, {t: 63.3, ...morde, oy: 0.4, rot: 5}, {t: 64.0, ...deboche, oy: 0, tronco: 0, r: [230, 200], ar: 60, rot: -5}],
    s: [{t: 0, ...em(860), ...simpatico, ...cintL, r: [170, 330], ar: 30}, {t: 62.7, ...espanto, oy: 0.7}, {t: 63.3, x: 900, ...sua, l: [-200, 20], ml: "aberta", al: -10}, {t: 64.6, oy: 0, sob: SOB.suplica, l: [-220, 100], r: [220, 100], ar: 20}]},
  {t: 65.35, lugar: "laje", ...medio(560, 1.35),
    p: [{t: 0, ...em(310), ...cisma, ...punhos, tronco: 5}, {t: 65.9, ...encara, rot: 6, l: [200, 80], ml: "apontar", al: 70}, {t: 66.5, ...morde, ...cintL, rot: -4}],
    s: [{t: 0, ...em(830), ...sua, ...cintL, r: [170, 330], ar: 30}, {t: 66.4, d: 0.12, ...orgulho, suor: false, colher: "l", obj: "folha", l: [-130, 310], ml: "punho", al: -6, r: [190, -140], mr: "apontar", ar: 0}]},
  {t: 67.42, lugar: "laje",
    p: [{t: 0, ...em(210), ...cisma, ...queixo}, {t: 68.0, ...encara, l: [-170, 380], al: 180, r: [290, 330], ar: 120, oy: 0.4, tronco: 6}, {t: 68.8, ...deboche, oy: 0, l: [210, 60], ml: "apontar", al: 70, r: [180, 390], ar: 150, rot: 5}],
    s: [{t: 0, ...em(890), ...orgulho, colher: "l", obj: "folha", l: [-130, 310], ml: "punho", al: -6}, {t: 68.1, ...espanto, oy: 0.6, tronco: 0, rot: 0}, {t: 68.7, ...sua, x: 930, colher: "r", obj: "planta", r: [170, 330], ar: 30, l: [-200, 0], ml: "aberta", al: -10}]},
  {t: 69.62, lugar: "laje", ...medio(560, 1.25),
    p: [{t: 0, ...em(290), ...cisma, ...cintL, r: [180, 390], ar: 150}, {t: 70.4, ...espanto, rot: -5}, {t: 71.1, ...deboche, rot: 5}],
    s: [{t: 0, ...em(830), sob: SOB.bravo, boca: "cerrada", l: [-300, 60], ml: "apontar", al: -80, r: [170, 330], ar: 30, tronco: -5}, {t: 70.6, ...sua, l: [-230, 60], ml: "aberta", al: -30, pernas: "anda", tronco: 0}, {t: 70.62, d: 0.8, x: 960}, {t: 71.42, pernas: "pe"}]},
  {t: 71.48, lugar: "laje",
    p: [{t: 0, ...em(310), ...encara, l: [-240, -60], r: [240, -60], ml: "aberta", mr: "punho", al: -15, ar: 15}, {t: 72.0, d: 0.12, l: [-90, 200], ml: "aberta", al: 50, r: [200, 380], ar: 150, tronco: -5}, {t: 72.7, ...deboche, tronco: 5, l: [230, 60], ml: "apontar", al: 70}, {t: 73.5, ...lingua, rot: 6}, {t: 73.9, ...cisma}],
    s: [{t: 0, ...em(890), ...sua, ...cintL, r: [170, 330], ar: 30}, {t: 72.7, ...espanto}]},
  {t: 74.2, lugar: "laje", cam: [330, 760, 2.2], ate: [330, 690, 3.4],
    p: [{t: 0, ...em(320), ...encara, ...cam, tronco: 4, ...caida, ar: 150}, {t: 74.7, ...deboche, rot: 8}],
    s: [{t: 0, ...em(890), ...sua, ...cintL}]},
  {t: 75.02, lugar: "laje", cam: [330, 690, 5], ate: [330, 700, 8.6],
    p: [{t: 0, ...em(320), ...encara, ...cam, rot: -8, ...caida}], s: [{t: 0, ...em(890), ...sua}]},
  {t: 75.5, lugar: "laje",
    p: [{t: 0, ...em(290), ...encara, r: [290, 40], ar: 60, ...cintL}, {t: 76.2, ...espanto, rot: 5}, {t: 76.7, ...cisma, l: [-240, 40], r: [250, 60], ml: "aberta", al: -20, ar: 30}, {t: 77.5, ...encara, r: [300, 120], ar: 75, rot: -5}, {t: 78.2, ...cam, ox: 0, ...morde, ...maos}]},
  {t: 78.62, lugar: "laje", ...medio(480, 1.15),
    p: [{t: 0, ...em(330), ...cam, sob: SOB.suplica, boca: "triste", ...maos, tronco: 0}, {t: 79.18, d: 0.08, y: 1400 - 828 * E, pernas: "agacha", l: [-210, -190], r: [210, -190], ml: "aberta", mr: "aberta", al: 0, ar: 0, colher: "", sob: SOB.medo, treme: 3, suor: true, boca: "cerrada"}, {t: 80.2, rot: 4}, {t: 80.7, rot: -4}]},
  {t: 81.0, lugar: "laje",
    p: [{t: 0, ...em(330), y: 1400 - 828 * E, pernas: "agacha", l: [-210, -190], r: [210, -190], ml: "aberta", mr: "aberta", al: 0, ar: 0, colher: "", sob: SOB.desconf, dir: 0.6, ox: 0.8, oy: -0.4, treme: 2, suor: true, boca: "torta"}, {t: 81.6, dir: 0.9}, {t: 82.6, ...cam, sob: SOB.suplica, boca: "triste"}]},
];
export const EFEITOS: Efeito[] = [
  ...[0.22, 0.67, 1.12].flatMap((t): Efeito[] => [{tipo: "tremor", de: t, ate: t + 0.14, forca: 8}, {tipo: "poeira", de: t, ate: t + 0.4, x: 540, y: 1395}]),
  {tipo: "tremor", de: 8.43, ate: 8.53, forca: 5}, {tipo: "poeira", de: 8.43, ate: 8.75, x: 480, y: 1392},
  {tipo: "tremor", de: 62.6, ate: 63.2, forca: 9}, {tipo: "tremor", de: 68.0, ate: 68.8, forca: 14}, {tipo: "poeira", de: 68.0, ate: 68.9, x: 620, y: 1360},
  ...[560, 760, 960, 1160].map((y, i): Efeito => ({tipo: "poeira", de: 75.52 + i * 0.03, ate: 76.15 + i * 0.03, x: 850, y})),
  {tipo: "tremor", de: 79.2, ate: 79.6, forca: 22}, {tipo: "poeira", de: 79.2, ate: 79.9, x: 330, y: 1390},
];
// [início, fim, quem fala, texto, "grito" opcional]
export const LEG: [number, number, Quem, string, "grito"?][] = [
  [1.0, 2.65, "p", "Será que essa laje vai cair?"],
  [2.7, 5.0, "s", "E aí, pedreiro? Bateu a laje quando?"],
  [5.45, 6.35, "p", "Essa laje?"],
  [6.4, 6.95, "s", "Sim."],
  [7.0, 8.33, "p", "Tá com os 15 dias já."],
  [8.36, 9.6, "s", "Deu tudo certo?"],
  [9.65, 10.8, "p", "Se deu tudo certo?"],
  [10.85, 11.38, "s", "Sim."],
  [11.4, 12.8, "p", "Eu? Quem é você?"],
  [12.85, 14.0, "s", "Sou engenheiro."],
  [16.4, 17.95, "p", "Você é um engenheiro?"],
  [18.0, 18.33, "s", "Sim."],
  [18.36, 19.85, "p", "Tem engenheiro nessa obra?"],
  [19.9, 21.0, "s", "Tô aqui."],
  [21.45, 25.3, "p", "Não, você tá aqui ou você apareceu hoje aqui?"],
  [25.35, 26.9, "s", "Negativo, desde o início."],
  [27.05, 27.7, "p", "Oi?"],
  [28.1, 29.1, "s", "Desde o início."],
  [29.15, 30.65, "p", "Sim, e você quer saber o quê?"],
  [30.7, 32.3, "s", "Se deu tudo certo, se tá seguindo os cálculos."],
  [32.33, 35.35, "p", "Você quer saber se deu certo?"],
  [35.4, 37.2, "p", "Deu certo o teste de resistência,"],
  [37.25, 39.15, "p", "o teste de slump, o teste de tudo?"],
  [39.2, 41.25, "p", "Você quer saber a resistência axial?"],
  [41.3, 43.95, "p", "Você quer saber de tudo, se deu certo?"],
  [44.0, 44.75, "s", "Com certeza."],
  [44.8, 47.1, "p", "Aí se eu falar que deu certo, foi quem que fez?"],
  [47.4, 47.98, "s", "Bom..."],
  [48.0, 48.9, "p", "Foi você."],
  [49.3, 52.2, "p", "Se eu falar que deu tudo certo, você, quem foi que fez?"],
  [52.22, 54.0, "p", "Quem é o engenheirão aqui? Quem é o bichão?"],
  [54.05, 54.8, "s", "Engenheiro sou eu."],
  [54.83, 57.0, "p", "Então, se deu tudo certo, foi quem que fez?"],
  [57.25, 58.42, "s", "É, de certa forma, né?"],
  [58.45, 60.4, "p", "De certa forma não, não é você?"],
  [60.75, 61.55, "s", "Com certeza."],
  [61.6, 64.4, "p", "Agora parece que vai dar algum negocinho errado aqui."],
  [64.65, 65.38, "s", "Poxa, não."],
  [65.4, 66.4, "p", "Aí a culpa é de quem?"],
  [66.45, 67.4, "s", "Meus cálculos são corretíssimos."],
  [67.43, 69.6, "p", "Sim, aí se der errado, a culpa é de quem?"],
  [69.65, 71.45, "s", "Mas o responsável aqui é você quando eu não tô, rapaz."],
  [71.5, 74.2, "p", "É, aí a culpa é minha! Era isso que eu queria ouvir de você."],
  [74.23, 76.55, "p", "A culpa nunca é de você, que você nunca tá aqui,"],
  [76.6, 78.6, "p", "que você disse que você não tá aqui."],
  [78.65, 80.95, "p", "A culpa é sempre do coitado do pedreiro."],
  [81.1, 83.0, "p", "O engenheiro não para na obra."],
];
