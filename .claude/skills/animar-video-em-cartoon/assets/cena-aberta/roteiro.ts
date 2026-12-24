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
export const CONFIG = {duracao: 10, fim: 8, assinatura: "@anima.nos", recuo: 0.785};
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
// expressões prontas e corpo girado (deitado, caindo): ver references/cena-aberta.md
export const deboche: Partial<Pose> = {sob: SOB.deboche, lid: 0.26, dl: 0.2, low: 0.17, boca: "meio", br: -9, bx: 9, pup: 0.95};
export const cisma: Partial<Pose> = {sob: SOB.desconf, lid: 0.34, dl: 0.06, low: 0.24, boca: "torta", br: 5, bx: -6, pup: 0.85};
export const encara: Partial<Pose> = {sob: SOB.encara, lid: 0.02, dl: 0, low: 0, boca: "pequena", br: 0, bx: 0, pup: 0.8};
export const morde: Partial<Pose> = {sob: SOB.encara, lid: 0.16, dl: 0.1, low: 0.12, boca: "labio", br: -4, bx: 4, pup: 0.9};
export const lingua: Partial<Pose> = {sob: SOB.deboche, lid: 0.2, dl: 0.14, low: 0.12, boca: "lingua", br: -6, bx: 6, pup: 0.9};
export const bico: Partial<Pose> = {sob: [6, 12, -30, -6], lid: 0.2, dl: 0.1, low: 0.18, boca: "bico", br: 6, bx: -5, pup: 0.9};
export const espanto: Partial<Pose> = {sob: SOB.susto, lid: 0, dl: 0, low: 0, boca: "pequena", br: 0, bx: 0, pup: 0.6};
export const simpatico: Partial<Pose> = {sob: SOB.neutro, lid: 0.12, dl: 0, low: 0.08, boca: "sorriso", br: 0, bx: 0, pup: 1};
// pontos do cenário em coordenadas de um boneco girado (nx, ny = pescoço; g = giro)
export const LL = (nx: number, ny: number, g: number, pts: [number, number][]) => pts.map(([x, y]) => { const c = Math.cos((g * Math.PI) / 180), q = Math.sin((g * Math.PI) / 180), dx = (x - nx) / E, dy = (y - ny) / E; return [dx * c + dy * q, -dx * q + dy * c] as [number, number]; });
export const pos = (nx: number, ny: number, g: number, pj: [number, number][], l: [number, number], r: [number, number]): Partial<Pose> => ({x: nx, y: ny, s: E, giro: g, pernas: "livre", pj: LL(nx, ny, g, pj), l: LL(nx, ny, g, [l])[0], r: LL(nx, ny, g, [r])[0]});
export const TOMADAS: Tomada[] = [
  {t: 0, lugar: "garagem",
    p: [{t: 0, ...em(240), colher: "l", ...cintR, sob: SOB.desconf}, {t: 1, r: [280, 160], mr: "aberta", ar: 50, sob: SOB.suplica}],
    s: [{t: 0, ...em(850), ...cruzado}, {t: 2, rot: 6}, {t: 2.3, rot: 0}]},
  {t: 4, lugar: "garagem", ordem: ["s", "p"], cam: [540, 840, 1.2], ate: [540, 835, 1.27],
    p: [{t: 0, ...em(330), r: mao(330, 600, 830), mr: "aberta", ar: 70}, {t: 6, ...caida, sob: SOB.susto}],
    s: [{t: 0, ...em(770), ...cintL, sob: SOB.neutro}, {t: 6, ...cam, sob: SOB.medo, suor: true}]},
];
export const EFEITOS: Efeito[] = [];
export const MUDANCAS: Mudanca[] = [{tipo: "paredesLaterais", de: 1, ate: 3.5}];
export const BALOES: Pensamento[] = [{de: 4.2, ate: 6, tipo: "brilho", x: 800, y: 455}];
// [início, fim, quem fala, texto, "grito" opcional]
export const LEG: [number, number, Quem, string, "grito"?][] = [
  [0.5, 3.5, "p", "Primeira fala."],
  [4.2, 7, "s", "Segunda fala."],
];
