import {SOB, type Chave, type Pose} from "./motor";
import type {Quem} from "./Boneco";
export type Lugar = "garagem" | "batida" | "fugaRe" | "fugaFrente";
type Cam = [number, number, number];
// p e s: atuação de cada um dentro da tomada (a primeira chave é o corte). cam/ate: centro x, centro y e zoom
export type Tomada = {t: number; lugar: Lugar; p?: Chave[]; s?: Chave[]; ordem?: [Quem, Quem]; cam?: Cam; ate?: Cam; frente?: "trena" | "gavetaClose"; aperto?: number};
export type Efeito = {tipo: "tremor" | "poeira" | "acena"; de: number; ate: number; forca?: number; x?: number; y?: number; mao?: "l" | "r"; quem?: Quem};
// mudanças que a garagem sofre conforme a fala. gaveta: risca em "de", abre 1 s depois, fecha em "fecha", some em "ate". portas: risca a partir de "de", prontas em "ate"
export type Mudanca = {tipo: "vagaVazia" | "paredesLaterais" | "paredeMeio" | "gaveta" | "portas" | "viatura" | "arromba"; de: number; ate: number; fecha?: number};
// pensamento que aparece sobre a cabeça; x = cabeça de quem pensa
export type Pensamento = {de: number; ate: number; tipo: "brilho" | "estrada" | "espuma" | "alma" | "lona"; x: number; y: number};
// recuo: distância da câmera (0.785 aprovado; menor = personagens mais longe)
export const CONFIG = {duracao: 88.4, fim: 86.2, assinatura: "@anima.nos", recuo: 0.785};
export const COR: Record<Quem, string> = {p: "#fff", s: "#FFE14D"};
const E = 0.66, CHAO = 1400;
const em = (x: number, s = E, chao = CHAO) => ({x, s, y: chao - 978 * s});
// mão num ponto do cenário: x do boneco, ponto x, ponto y
const mao = (x: number, wx: number, wy: number, s = E, chao = CHAO): [number, number] => [(wx - x) / s, (wy - (chao - 978 * s)) / s];
const cruzado: Partial<Pose> = {l: [96, 262], r: [-96, 226], ml: "punho", mr: "punho", al: 70, ar: -70};
const caida: Partial<Pose> = {l: [-180, 400], r: [180, 400], ml: "punho", mr: "punho", al: 180, ar: 180};
const cintR: Partial<Pose> = {r: [150, 340], mr: "punho", ar: 110}, cintL: Partial<Pose> = {l: [-150, 340], ml: "punho", al: -110};
const dir: Partial<Pose> = {dir: 0.85, ox: 0.5}, esq: Partial<Pose> = {dir: -0.85, ox: -0.5}, cam: Partial<Pose> = {dir: 0, ox: 0};
const b0: Pose = {x: 300, y: 755, s: E, rot: 0, tronco: 0, dir: 0, ox: 0, oy: 0, lid: 0.08, pup: 1, sob: SOB.neutro, l: [-180, 400], r: [180, 400], ml: "punho", mr: "punho", al: 180, ar: 180, boca: "reta", colher: "", obj: "colher", costas: false, pernas: "pe", gloss: 0, dl: 0, low: 0, br: 0, bx: 0, giro: 0, treme: 0, suor: false, lf: true};
export const base: Record<Quem, Pose> = {p: {...b0, ...dir}, s: {...b0, x: 790, ...esq, lid: 0.35, sob: [6, 4, 6, -4]}};
export const TOMADAS: Tomada[] = [
  {t: 0, lugar: "garagem",
    p: [{t: 0, x: 280, y: 1400 - 828 * E, pernas: "agacha", tronco: 14, colher: "r", r: [230, 560], ar: 160, oy: 0.8, rot: 10}, {t: 0.3, r: [300, 560]}, {t: 0.6, r: [220, 570]}, {t: 0.85, oy: -0.2, rot: 0, tronco: 4, sob: SOB.susto, boca: "pequena"}, {t: 1.25, ...em(240), pernas: "pe", tronco: 0, r: [180, 400], ar: 170, sob: SOB.neutro}],
    s: [{t: 0, ...em(1400), pernas: "anda", r: [180, 380], l: [-240, -60], ml: "aberta", al: -10}, {t: 0.02, d: 1.2, x: 850}, {t: 1.23, pernas: "pe", l: [-180, 400], ml: "punho", al: 180}, {t: 1.45, l: [-330, 40], ml: "apontar", al: -70, sob: SOB.neutro}, {t: 2.2, l: [-300, 120], ...cintR}]},
  {t: 2.85, lugar: "garagem", cam: [540, 850, 1.05], ate: [540, 845, 1.09],
    p: [{t: 0, ...em(260), colher: "l", ...cintR, sob: SOB.desconf}, {t: 3.5, dir: 0.4, ox: 0.9, r: [280, 160], mr: "aberta", ar: 50, rot: -4}, {t: 4.2, ...dir, rot: 0}, {t: 4.45, r: [250, 40], mr: "apontar", ar: 0, sob: SOB.neutro, rot: -5, boca: "sorriso"}],
    s: [{t: 0, ...em(830), ...cruzado}, {t: 4.9, rot: 5}, {t: 5.1, rot: 0}]},
  {t: 5.3, lugar: "garagem", frente: "trena",
    p: [{t: 0, ...em(210), r: mao(210, 344, 950), ar: 90, l: [-170, 380], tronco: 5, oy: 0.5, sob: SOB.desconf, lid: 0.2}, {t: 6.0, oy: 0, rot: -5, sob: SOB.neutro}, {t: 6.67, sob: SOB.suplica, tronco: 0, rot: 4, lid: 0.05}],
    s: [{t: 0, ...em(890), l: mao(890, 752, 940), al: -90, ...cintR, oy: 0.6}, {t: 6.7, oy: 0, rot: -4}]},
  {t: 7.5, lugar: "garagem",
    p: [{t: 0, ...em(240), colher: "l", ...cintR, oy: -0.6, sob: SOB.desconf, boca: "pequena"}],
    s: [{t: 0, ...em(850), dir: -0.3, ox: -0.3, ...cintL, r: [180, -60], mr: "aberta", ar: 10, boca: "sorriso", lid: 0.3, sob: SOB.neutro}, {t: 8.2, rot: -6}, {t: 8.5, rot: 3}]},
  {t: 9.02, lugar: "garagem", cam: [540, 830, 1.26], ate: [520, 820, 1.33],
    p: [{t: 0, ...em(330), colher: "l", sob: SOB.susto, lid: 0, pup: 0.65, r: [200, 200], mr: "aberta", ar: 20, tronco: 5}, {t: 9.7, boca: "cerrada", rot: 5}, {t: 10.4, boca: "pequena"}],
    s: [{t: 0, ...em(770), ...cruzado, boca: "sorriso"}, {t: 10.12, rot: 7}, {t: 10.4, rot: 0}]},
  {t: 10.75, lugar: "garagem",
    p: [{t: 0, ...em(200), colher: "l", ...cintR, oy: 0.4, ox: 0.8, sob: SOB.desconf, lid: 0.3}, {t: 11.5, oy: 0.95, rot: 8, tronco: 7}, {t: 12.2, ...esq, oy: 0.2, rot: 0, tronco: 0, boca: "torta"}, {t: 12.85, ...dir, oy: 0, lid: 0, r: [280, 260], mr: "aberta", ar: 90, sob: SOB.susto}, {t: 13.7, boca: "torta", sob: SOB.desconf, lid: 0.25}],
    s: [{t: 0, ...em(880), ...cruzado, oy: 0.5}, {t: 13.2, oy: 0, dir: 0.7, ox: 0.8, rot: 4, boca: "torta"}]},
  {t: 14.25, lugar: "garagem",
    p: [{t: 0, ...em(230), colher: "l", ...cintR, sob: SOB.desconf, lid: 0.25, boca: "torta"}],
    s: [{t: 0, ...em(850), r: [290, 60], mr: "aberta", ar: 50, ...cintL, sob: SOB.neutro}, {t: 14.9, r: [330, -20], ar: 40, dir: 0.5, ox: 0.6}]},
  {t: 15.5, lugar: "garagem", ordem: ["s", "p"], cam: [540, 840, 1.25], ate: [540, 835, 1.31],
    p: [{t: 0, ...em(330), colher: "r", obj: "jornal", r: mao(330, 545, 960), ar: 0, l: [-180, 400], sob: SOB.susto, lid: 0, pup: 0.7, tronco: 4}, {t: 16.4, rot: -5}, {t: 16.9, boca: "cerrada"}],
    s: [{t: 0, ...em(790), l: [-160, 380], r: [180, 380], oy: 0.5, sob: SOB.susto, lid: 0.05, boca: "pequena"}, {t: 16.5, oy: 0, dir: 0.5, ox: 0.8, boca: "cerrada", suor: true}]},
  {t: 17.25, lugar: "garagem",
    p: [{t: 0, ...em(240), colher: "r", obj: "jornal", r: mao(240, 400, 1010), ar: 0, sob: SOB.desconf, lid: 0.3, boca: "torta"}, {t: 19.2, colher: "", r: [180, 380], ar: 180, lid: 0.1}, {t: 19.6, r: [130, 150], mr: "aberta", ar: -30, sob: SOB.medo, pup: 0.6, suor: true, tronco: 5}, {t: 20.5, rot: -5, boca: "cerrada"}, {t: 21.4, ...cintR, sob: SOB.desconf, lid: 0.25, rot: 0, tronco: 0}],
    s: [{t: 0, ...em(850), l: [-230, 150], r: [230, 150], ml: "aberta", mr: "aberta", al: -20, ar: 20, sob: SOB.suplica, lid: 0.1}, {t: 18.4, colher: "l", obj: "esponja", ml: "punho", l: [-250, 60], al: 0, boca: "sorriso"}, {t: 19.6, sob: SOB.susto, boca: "pequena", lid: 0}, {t: 21.2, sob: SOB.suplica, suor: true, l: [-270, 20], r: [280, 180], ar: 40}, {t: 22.0, rot: 4}]},
  {t: 22.76, lugar: "garagem", ordem: ["p", "s"], cam: [540, 840, 1.06],
    s: [{t: 0, ...em(560), ...esq, r: [180, 380], l: [-240, 130], ml: "aberta", al: -30}, {t: 23.5, l: [-300, 60], al: -50}, {t: 24.12, ...cruzado, ox: -0.7}, {t: 25.2, ...cam, sob: SOB.desconf}, {t: 25.9, dir: 0.8, ox: 0.6}, {t: 27.68, rot: 6, boca: "sorriso"}, {t: 28.0, rot: 0}],
    p: [{t: 0, ...em(210), colher: "l", ...cintR, sob: SOB.desconf, lid: 0.2}, {t: 24.12, r: [240, 120], mr: "aberta", ar: 30, sob: SOB.suplica}, {t: 24.7, pernas: "anda", oy: 0.4, ...cintR}, {t: 24.72, d: 1.0, x: 880}, {t: 25.73, pernas: "pe", ...esq, oy: 0, tronco: -6, sob: SOB.desconf, lid: 0.3, l: mao(880, 720, 830), colher: "", ml: "apontar", al: -80}, {t: 26.7, rot: -6}, {t: 27.3, tronco: 0, l: [-150, 340], ml: "punho", al: -110, boca: "torta"}]},
  {t: 29.4, lugar: "garagem", ordem: ["s", "p"],
    s: [{t: 0, ...em(540), ...esq, ...cruzado}, {t: 31.3, ox: -0.8, oy: 0.4, sob: SOB.susto, lid: 0.05}, {t: 31.9, dir: 0.8, ox: 0.8, ...caida}, {t: 32.7, ...cam, oy: 0, l: [-110, 160], r: [110, 160], ml: "aberta", mr: "aberta", al: 0, ar: 0, boca: "cerrada", sob: SOB.medo}, {t: 34.5, ...esq, sob: SOB.desconf}],
    p: [{t: 0, ...em(170), colher: "r", r: [230, 60], ar: 10, sob: SOB.neutro}, {t: 30.4, r: [280, 200], ar: 60}, {t: 31.12, oy: 0.4, r: mao(170, 320, 1190), ar: 70, tronco: 6}, {t: 31.9, r: mao(170, 320, 1060)}, {t: 32.6, r: mao(170, 320, 900)}, {t: 33.34, oy: 0, r: mao(170, 320, 740), suor: true, sob: SOB.bravo}, {t: 34.48, tronco: 0, r: [230, 40], ar: 10, sob: SOB.desconf, lid: 0.25, rot: -5}]},
  {t: 35.48, lugar: "garagem",
    p: [{t: 0, ...em(230), ...cintR, l: [-250, 60], ml: "aberta", al: -20, sob: SOB.desconf}, {t: 36.3, rot: -5, lid: 0.2}, {t: 37.4, l: [-170, 380], ml: "punho", al: 180, boca: "torta", rot: 0}],
    s: [{t: 0, ...em(850), ...cruzado, oy: -0.5}, {t: 37.2, oy: 0, l: [-280, 100], ml: "aberta", al: -60, r: [280, 100], mr: "aberta", ar: 60, sob: SOB.susto, lid: 0, pup: 0.65, suor: true}, {t: 38.0, rot: 5, l: [-290, 180], r: [290, 180], boca: "cerrada"}]},
  {t: 38.85, lugar: "garagem", ordem: ["s", "p"], cam: [540, 860, 1.05], ate: [540, 840, 1.12],
    p: [{t: 0, ...em(150), pernas: "anda", ...caida}, {t: 38.86, d: 0.9, x: 380}, {t: 39.77, pernas: "pe", r: mao(380, 610, 830), mr: "aberta", ar: 70, sob: SOB.medo, tronco: 5}, {t: 40.25, l: [70, -30], ml: "aberta", al: 40, pup: 0.7}, {t: 41.3, ...esq, rot: 3}, {t: 41.85, ...dir, l: [-180, 380], ml: "punho", al: 180}, {t: 42.4, dir: 0.4, ox: 0.9, treme: 2, suor: true, boca: "cerrada", rot: 0}, {t: 43.2, dir: -0.6, ox: -0.9}, {t: 44.1, treme: 0, ...dir, sob: SOB.desconf}],
    s: [{t: 0, ...em(700), ...cruzado}, {t: 40.2, sob: SOB.desconf}, {t: 42.2, dir: 0.7, ox: 0.9, lid: 0, pup: 0.5, treme: 2.5, suor: true, ...caida, sob: SOB.susto, boca: "cerrada"}, {t: 43.1, dir: -0.6, ox: -0.9}, {t: 44.1, treme: 0, ...esq, pup: 0.8, r: [130, -90], mr: "punho", ar: -30, sob: SOB.medo, lid: 0.1}, {t: 45.4, r: [180, 380], ar: 180, l: [-230, 150], ml: "aberta", al: -20, sob: SOB.neutro, lid: 0.3}]},
  {t: 46.28, lugar: "garagem",
    p: [{t: 0, ...em(220), r: mao(220, 420, 800), mr: "aberta", ar: 40}, {t: 46.8, r: mao(220, 440, 780)}, {t: 47.1, r: mao(220, 420, 800)}, {t: 48.57, r: mao(220, 440, 850), mr: "apontar", ar: 70, sob: SOB.suplica, rot: -4}, {t: 49.0, r: mao(220, 480, 990)}, {t: 49.5, r: mao(220, 480, 960), mr: "punho", ar: 90, oy: 0.5}, {t: 50.3, r: mao(220, 470, 1060), oy: 0, rot: 4, boca: "sorriso"}],
    s: [{t: 0, ...em(860), ...cruzado, sob: SOB.susto, lid: 0.1}, {t: 47.4, sob: [6, 4, 6, -4], lid: 0.35}, {t: 48.15, rot: 7}, {t: 48.45, rot: 0}, {t: 49.7, oy: 0.7, sob: SOB.susto, lid: 0.1, boca: "pequena"}, {t: 51.0, oy: 0.3, l: mao(860, 710, 950), ml: "apontar", al: -110, sob: SOB.neutro, lid: 0.3}, {t: 51.9, oy: 0, rot: -4, l: [-200, 200], ml: "aberta", al: -20, boca: "sorriso"}]},
  {t: 52.7, lugar: "garagem", cam: [540, 830, 1.2], ate: [540, 825, 1.27],
    p: [{t: 0, ...em(300), ...cintR, l: [-180, 400], sob: SOB.desconf, lid: 0.35, boca: "torta"}, {t: 53.3, x: 340, tronco: 7, lid: 0.05, sob: SOB.susto, r: [190, 170], mr: "aberta", ar: 20}, {t: 54.2, rot: 5, sob: SOB.desconf}, {t: 55.4, lid: 0.35, boca: "reta", tronco: 4}],
    s: [{t: 0, ...em(790), ...cruzado, boca: "sorriso"}, {t: 53.6, boca: "cerrada", tronco: 5, sob: SOB.medo, lid: 0.1}, {t: 55.2, dir: 0.6, ox: 0.8, suor: true}]},
  {t: 56.3, lugar: "garagem", frente: "gavetaClose",
    p: [{t: 0, ...em(290, 0.8, 1500), pernas: "nada", oy: 0.7, r: mao(290, 470, 1000, 0.8, 1500), mr: "apontar", ar: 130, sob: SOB.suplica}, {t: 57.4, r: mao(290, 540, 980, 0.8, 1500), rot: 4}, {t: 58.0, oy: 0, r: [230, 60], mr: "aberta", ar: 30, boca: "sorriso"}],
    s: [{t: 0, ...em(800, 0.78, 1500), pernas: "nada", oy: 0.8, pup: 0.6, lid: 0, sob: SOB.susto, suor: true, l: [-100, 200], r: [100, 200], ml: "aberta", mr: "aberta", al: 20, ar: -20, boca: "cerrada"}, {t: 57.8, oy: 0, ...cam, treme: 2}]},
  {t: 58.97, lugar: "garagem", cam: [540, 845, 1.05],
    p: [{t: 0, ...em(250), colher: "l", ...cintR, sob: SOB.desconf, lid: 0.35, boca: "torta"}],
    s: [{t: 0, ...em(830), l: [-280, 110], r: [280, 110], ml: "aberta", mr: "aberta", al: -40, ar: 40, sob: SOB.medo, lid: 0.05, suor: true}, {t: 59.8, rot: 4, l: [-240, 40], al: -10, r: [240, 40], ar: 10}]},
  {t: 60.62, lugar: "garagem", ordem: ["s", "p"], cam: [540, 835, 1.26], ate: [540, 830, 1.32],
    p: [{t: 0, ...em(390), r: mao(390, 660, 800), mr: "aberta", ar: 80, sob: SOB.suplica, tronco: 4}, {t: 61.5, rot: 5, sob: SOB.desconf, lid: 0.2}, {t: 63.4, boca: "torta"}, {t: 63.8, r: [170, 330], mr: "punho", ar: 110, tronco: 0, rot: 0, lid: 0.3}],
    s: [{t: 0, ...em(720), ...caida, sob: SOB.desconf, boca: "cerrada"}, {t: 62.7, rot: 6}, {t: 63.1, rot: 0}, {t: 63.8, l: [-190, 90], ml: "aberta", al: 0, sob: SOB.neutro}]},
  {t: 65.3, lugar: "garagem",
    p: [{t: 0, ...em(150), r: [170, 340], ar: 110, boca: "sorriso"}, {t: 65.95, r: mao(150, 290, 760), mr: "apontar", ar: 60, sob: SOB.suplica}, {t: 66.6, d: 0.4, r: mao(150, 400, 730)}, {t: 67.2, d: 0.4, r: [330, 0], ar: 60, rot: -5}, {t: 68.4, r: [230, 0], mr: "dois", ar: 0}, {t: 69.65, sob: SOB.susto, lid: 0, r: [240, -80], tronco: 5}],
    s: [{t: 0, ...em(930), ...cruzado}, {t: 67.4, sob: SOB.desconf}, {t: 68.4, l: [-240, 90], ml: "aberta", al: -30, ...cintR, sob: SOB.susto, lid: 0.1}, {t: 69.3, rot: -5, boca: "pequena"}, {t: 69.9, pup: 0.6, lid: 0}]},
  {t: 70.43, lugar: "batida", ordem: ["s", "p"],
    s: [{t: 0, x: 678, y: 930, s: 0.6, pernas: "nada", ...cam, lid: 0.9, rot: 8, l: [-140, 330], r: [140, 330], boca: "pequena", sob: SOB.neutro}, {t: 71.3, rot: 5}, {t: 72.02, d: 0.12, y: 890, lid: 0, pup: 0.45, rot: 0, ...esq, sob: SOB.susto, boca: "A", l: [-250, 20], r: [230, 20], ml: "aberta", mr: "aberta", al: -40, ar: 40}, {t: 72.9, y: 905, l: [-215, -190], r: [215, -190], al: 30, ar: -30, boca: "cerrada", treme: 3, suor: true}],
    p: [{t: 0, x: -500, y: 755}, {t: 71.9, corte: true, ...em(170), pernas: "chute", tronco: -10, sob: SOB.bravo, r: [230, -20], mr: "aberta", ar: 20, l: [-120, 200], al: -20, lid: 0}, {t: 72.45, pernas: "pe", x: 200, tronco: 5, colher: "r", mr: "punho", r: [300, 110], ar: 80}, {t: 73.3, rot: -5, l: [-240, 60], ml: "aberta", al: -20}]},
  {t: 74.05, lugar: "garagem",
    p: [{t: 0, ...em(150), r: mao(150, 330, 820), mr: "apontar", ar: 60, sob: SOB.suplica}, {t: 74.8, r: [230, 0], mr: "dois", ar: 0, rot: -4}],
    s: [{t: 0, ...em(930), l: [-120, 110], ml: "punho", al: 20, r: [150, 340], ar: 110, sob: SOB.desconf, ox: -0.6}]},
  {t: 75.7, lugar: "fugaRe"},
  {t: 77.2, lugar: "garagem",
    p: [{t: 0, ...em(150), r: [170, 340], ar: 110, sob: SOB.desconf, boca: "sorriso"}, {t: 78.4, r: mao(150, 370, 800), mr: "apontar", ar: 60, sob: SOB.susto}, {t: 79.3, rot: -5, tronco: 4}],
    s: [{t: 0, ...em(930), l: [-120, 110], ml: "punho", al: 20, sob: SOB.neutro}, {t: 77.8, rot: 5, boca: "sorriso"}, {t: 78.1, rot: 0}, {t: 79.2, lid: 0.05, sob: SOB.susto, boca: "pequena"}]},
  {t: 80.03, lugar: "fugaFrente"},
  {t: 81.3, lugar: "garagem", aperto: 83.6, cam: [540, 845, 1.06], ate: [540, 840, 1.1],
    p: [{t: 0, ...em(330), r: mao(330, 540, 940), mr: "punho", ar: 90, colher: "l", sob: SOB.suplica, boca: "sorriso"}, {t: 82.4, rot: -5}, {t: 83.7, r: [170, 330], ar: 110, sob: SOB.desconf, lid: 0.3, boca: "torta", ...esq}],
    s: [{t: 0, ...em(750), l: mao(750, 552, 940), al: -90, ...cintR, boca: "sorriso", sob: SOB.neutro}, {t: 82.6, rot: 5}, {t: 83.7, l: [-170, 380], al: 180, rot: 0}]},
  {t: 84.35, lugar: "garagem", ordem: ["s", "p"], cam: [540, 800, 1.2], ate: [500, 790, 1.45],
    p: [{t: 0, ...em(360), l: [-180, 400], ...dir, sob: SOB.desconf}, {t: 84.72, d: 0.12, ...cam, x: 400, r: mao(400, 690, 810), mr: "aberta", ar: 80, sob: SOB.susto, lid: 0, pup: 0.55, l: [-230, 20], ml: "apontar", al: 10, rot: -5}, {t: 85.4, rot: 5}],
    s: [{t: 0, ...em(720), ...cintR, l: [-170, 380], boca: "sorriso"}, {t: 84.78, sob: SOB.susto, lid: 0, pup: 0.45, ...cam, ox: -0.5, boca: "cerrada", treme: 2.5, suor: true, r: [190, 380], ar: 180}]},
];
export const EFEITOS: Efeito[] = [
  {tipo: "acena", quem: "s", mao: "l", de: 18.6, ate: 22.7, forca: 30}, {tipo: "acena", quem: "p", mao: "r", de: 33.3, ate: 34.4, forca: 34},
  {tipo: "tremor", de: 71.98, ate: 72.4, forca: 20}, {tipo: "poeira", de: 71.98, ate: 72.5, x: 400, y: 1180}, {tipo: "tremor", de: 69.7, ate: 70.2, forca: 8}, {tipo: "poeira", de: 69.7, ate: 70.2, x: 381, y: 1270}, {tipo: "poeira", de: 70.0, ate: 70.42, x: 699, y: 1270}, {tipo: "tremor", de: 46.35, ate: 46.95, forca: 5}, {tipo: "tremor", de: 84.75, ate: 85.1, forca: 12},
];
export const MUDANCAS: Mudanca[] = [
  {tipo: "vagaVazia", de: 10.75, ate: 14.25}, {tipo: "paredesLaterais", de: 31.1, ate: 34.2}, {tipo: "viatura", de: 41.7, ate: 44}, {tipo: "paredeMeio", de: 46.28, ate: 47.03},
  {tipo: "gaveta", de: 48.5, fecha: 58.97, ate: 65.3}, {tipo: "portas", de: 65.9, ate: 69.68}, {tipo: "arromba", de: 71.98, ate: 72.68},
];
export const BALOES: Pensamento[] = [
  {de: 7.5, ate: 9.02, tipo: "brilho", x: 800, y: 455}, {de: 14.25, ate: 15.48, tipo: "estrada", x: 800, y: 455}, {de: 17.25, ate: 19.5, tipo: "espuma", x: 800, y: 455},
  {de: 19.6, ate: 21.15, tipo: "alma", x: 270, y: 455}, {de: 21.25, ate: 22.74, tipo: "espuma", x: 800, y: 455}, {de: 35.5, ate: 38.8, tipo: "lona", x: 250, y: 455},
];
// [início, fim, quem fala, texto, "grito" opcional]
export const LEG: [number, number, Quem, string, "grito"?][] = [
  [0.4, 1.25, "s", "Bom dia, PD!"],
  [1.27, 2.8, "s", "Essa garagem eu quero fechar, viu?"],
  [2.88, 4.42, "p", "Então, você quer fazer a garagem?"],
  [4.45, 5.25, "p", "Eu já identifiquei."],
  [5.3, 6.65, "p", "Agora eu quero saber a largura."],
  [6.67, 7.55, "p", "Qual é o seu carro?"],
  [7.6, 8.5, "s", "É um Astra."],
  [9.1, 10.0, "p", "Um Astra?"],
  [10.08, 10.7, "s", "Isso."],
  [12.88, 14.1, "p", "Cadê o carro?"],
  [14.35, 15.48, "s", "Meu primo saiu nele."],
  [15.52, 17.2, "p", "Do assalto de ontem?"],
  [17.3, 18.6, "s", "Não, só pra limpar."],
  [19.6, 20.9, "p", "Mataram gente nele?"],
  [21.3, 22.75, "s", "Não, só pra limpar o carro mesmo."],
  [22.78, 24.1, "s", "Quanto é que vai ficar aqui pra fechar?"],
  [24.14, 25.58, "p", "Então, eu quero saber aqui, pronto."],
  [25.62, 27.6, "p", "Você é um Astra mesmo, é?"],
  [27.68, 28.8, "s", "Isso, é um Astra."],
  [29.5, 31.1, "p", "Pronto, eu vou fazer o seguinte:"],
  [31.12, 33.3, "p", "posso fazer aqui duas paredes pra você entrar."],
  [33.34, 34.45, "p", "Eu tenho que fazer bem ligeiro."],
  [34.48, 35.46, "p", "Você tem pressa, né?"],
  [35.5, 37.1, "p", "Por conta de ir pra esconder ele."],
  [37.25, 38.8, "s", "Esconder o quê? Por quê?"],
  [40.25, 41.3, "p", "Por conta de..."],
  [41.85, 44.0, "p", "por conta de polícia, de coisa..."],
  [44.2, 45.45, "s", "Não, eu acho..."],
  [45.5, 46.28, "s", "Quanto é que vai ficar pra fazer?"],
  [46.3, 47.95, "p", "Essa parede aqui é da sua casa?"],
  [48.1, 48.55, "s", "Sim."],
  [48.58, 50.95, "p", "Quer que eu faça uma gaveta aqui pra guardar as coisas?"],
  [51.0, 52.6, "s", "Pra colocar as ferramentas, né?"],
  [53.3, 55.4, "p", "Ferramenta? Você chama ferramenta?"],
  [56.35, 58.95, "p", "Pra colocar suas pistolas, armas, tudo..."],
  [59.0, 60.6, "s", "Não, é só a garagem pra colocar o carro."],
  [60.64, 62.6, "p", "Então, meu filho, você não é dono de Astra?"],
  [62.7, 63.3, "s", "Sim."],
  [63.8, 65.2, "s", "Mas vai ficar quanto?"],
  [65.85, 68.3, "p", "Então você quer que eu faça com duas portas?"],
  [68.42, 69.6, "s", "Mas por que duas portas?"],
  [69.68, 70.42, "p", "Duas portas!"],
  [70.45, 71.98, "p", "A polícia chegou, cinco horas da manhã:"],
  [72.0, 72.45, "p", "PÁ!", "grito"],
  [72.48, 74.0, "p", "Bota a mão na cabeça!"],
  [74.08, 77.1, "p", "Se eu fizer com duas portas, você sai de ré!"],
  [78.5, 80.0, "p", "Se ele estiver atrás,"],
  [80.1, 81.28, "p", "você sai pela frente."],
  [81.32, 83.8, "p", "Duas portas eu faço pra você."],
  [84.75, 86.05, "p", "FALA, BANDIDO! QUER?", "grito"],
];
