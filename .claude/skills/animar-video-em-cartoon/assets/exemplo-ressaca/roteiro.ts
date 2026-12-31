// Exemplo: Ressaca (reel DfNBqd-yYKd), v5 de 31/12/2026. Gole no som com biquinho e gogó, close na fala forte, nuvem com raio, preto e branco
// GOLE = o som do gole; BICO = trechos de biquinho (gole e estalo do lábio); ENGOLE = pico da engolida
import type {Chave} from "./motor";
import type {Quem} from "./Boneco";
import {arregala, barriga, cam, cara, cismao, contente, cintR, coitado, debochao, delicia, desespero, dir, em, encarao, esq, fingido, gargalha, longe, malandro, mao, metido, nojao, pisca, seguraForte, take, type Cam} from "./poses";
import {cuspida, jogada, joinha} from "./gestos";
import type {Clima} from "./luz";
export type Lugar = "terreno";
export type Tomada = {t: number; lugar: Lugar; p?: Chave[]; s?: Chave[]; ordem?: [Quem, Quem]; cam?: Cam; ate?: Cam; frente?: string; aperto?: number; luz?: Clima};
export type Efeito = {tipo: "tremor" | "poeira" | "acena"; de: number; ate: number; forca?: number; x?: number; y?: number; mao?: "l" | "r"; quem?: Quem};
export const CONFIG = {duracao: 18.4, fim: 18.4, modal: 15.3, modalCobre: false, assinatura: "@anima.nos", recuo: 0.785};
export const TITULO = {ate: 7.2, texto: "“Ressaca”"};
export const COR: Record<Quem, string> = {p: "#FFE14D", s: "#fff"};
export const CALMA = 0.4;
export const BATIDAS: number[] = [];
export const CUSPIDAS: ReturnType<typeof cuspida>[] = [];
export const JOGADA: ReturnType<typeof jogada> | null = null;
export const BALOES: {de: number; ate: number; tipo: string; x: number; y: number; k?: number}[] = [];
// nuvem entra e some, segundo do raio, preto e branco do original, estrelas da dor de cabeça, sol que pulsa
export const NUVEM = [7.4, 12.6], RAIO = 10.68, PB = [12.93, 15.1], TONTO = [3.5, 7.3], GOLE = [1.93, 2.27], BICO = [[1.7, 2.32], [2.7, 2.88]], ENGOLE = 3.32, RACHA = [2.9, 3.9];
export const LEG: [number, number, Quem, string, "grito"?][] = [
  [0, 1.85, "s", "E aí, hoje é domingo ainda, bora tomar uma?"],
  [4.95, 5.75, "p", "Ô, meu Deus."],
  [6.05, 7.2, "p", "Me ajude, Jesus,"],
  [7.24, 9.28, "p", "que caia logo um tiro de cima pra baixo,"],
  [9.3, 10.64, "p", "em cima da cabeça desse menino."],
  [11.14, 12.3, "p", "Não tem limiiite!", "grito"],
  [12.34, 12.95, "p", "a gente já viu."],
];
export const EFEITOS: Efeito[] = [{tipo: "tremor", de: 10.68, ate: 10.95, forca: 7}];
const L = (z: number, dz: number) => longe(z, dz, 545);
const X = 330, S = 838;
// sentado no banco: y do pescoço mais baixo e pernas dobradas
const P0: Partial<Chave> = {...em(X), y: 852, pernas: "livre", pj: [[-128, 590], [-70, 765], [128, 590], [76, 765]], colher: "", il: "cheio"};
const S0: Partial<Chave> = {...em(S), colher: "", il: "cerveja", ml: "punho", al: 0};
const gole: Partial<Chave> = {l: [-58, -6], ml: "punho", al: 28}, colo: Partial<Chave> = {l: [-150, 330], ml: "punho", al: 0}, joelhoR: Partial<Chave> = {r: [140, 470], mr: "aberta", ar: 170};
const cerv: Partial<Chave> = {l: [-215, 150], ml: "punho", al: 0};
// ressaca: olho pesado, cara amassada
const limite = cara({sob: [-22, -30, -22, 30], lid: 0.95, low: 0.34, bs: 1.15, boca: "beico", hum: -0.8, ruga: 1, nariz: 0.5});
const sorve = cara({sob: [-26, -12, -26, 12], lid: 0.88, low: 0.25, boca: "bico", ruga: 0.8});
const cheio = cara({sob: [-12, -14, -16, 14], lid: 0.5, dl: 0.1, low: 0.3, pup: 0.8, boca: "reta", inf: 1, boch: 0.4, ruga: 0.6}); // café na bochecha, até engolir
const peito: Partial<Chave> = {l: [-120, 215], ml: "punho", al: 0};
const copoBico: Partial<Chave> = {l: [-170, 12], ml: "punho", al: 38}; // borda do copo encostada no biquinho
const morto = cara({sob: [-10, -16, -14, 16], lid: 0.56, dl: 0.12, low: 0.3, pup: 0.8, boca: "reta", hum: -0.8, ruga: 0.6, boch: 0.4});
const amassado = cara({sob: [10, 6, -26, -8], lid: 0.62, dl: 0.2, low: 0.34, pup: 0.75, boca: "torta", br: 8, bx: -8, hum: -0.8, ruga: 0.8, nariz: 0.4});
const dor = cara({sob: [14, -14, 14, 14], lid: 0.96, low: 0.3, boca: "cerrada", hum: -0.9, ruga: 1, nariz: 0.7, est: -0.03});
const suplica = cara({sob: [-30, -30, -30, 30], lid: 0.2, low: 0.2, olho: 1.1, pup: 0.9, boca: "beico", hum: -0.9, ruga: 1});
export const RISADAS: [Quem, number, number, "original"?][] = [["p", 13.1, 14.75], ["s", 13.4, 14.95]];
export const TOMADAS: Tomada[] = [
  // GANCHO: ele toma café com cara de morto e o pedreiro chega com a cerveja
  {t: 0, lugar: "terreno", ...L(1.14, 0.06), p: [{t: 0, ...P0, ...amassado, ...cam, ...peito, ...joelhoR, tronco: 6, rot: -6}, {t: 0.5, d: 0.12, ...encarao, ...dir, rot: 4}, {t: 1.05, d: 0.14, ...nojao, ...cam, rot: -5}],
    s: [{t: 0, ...S0, ...metido, ...esq, l: [-215, -40], ...cintR, tronco: -4, rot: -5}, {t: 0.5, d: 0.12, ...fingido, ...cam, l: [-220, -150], rot: 7, tronco: 5, ag: -10}, {t: 1.12, d: 0.14, ...debochao, ...esq, l: mao(S, 590, 850), al: -14, tronco: -13, qx: -24, rot: -9, ag: 14}]},
  // silêncio: ele baixa o copo e encara, com a cabeça rodando
  {t: 1.55, lugar: "terreno", cam: [345, 775, 4.3], ate: [345, 770, 4.8], p: [{t: 0, ...P0, ...amassado, dir: -0.5, ox: -0.5, oy: 0.8, ...copoBico, ...joelhoR, tronco: 4, rot: 3}, {t: 1.86, d: 0.1, ...sorve, dir: -0.6, ox: -0.5, oy: 0.6, l: [-170, -6], al: 52, tronco: -4, rot: -6}, {t: 2.27, d: 0.18, ...cheio, ...cam, ...colo, rot: 4, tronco: 6}, {t: 2.68, d: 0.1, ...cheio, ...cam, boca: "bico", rot: 1}, {t: 2.92, d: 0.12, ...cheio, ...cam, rot: 6}, {t: 3.16, d: 0.1, ...morto, ...cam, lid: 0.94, oy: -0.4, sob: [-30, -14, -30, 14], est: 0.06, rot: -4, tronco: -6}, {t: 3.44, d: 0.12, ...morto, ...cam, est: 0, rot: 3, tronco: 5}],
    s: [{t: 0, ...S0, ...debochao, ...esq, l: mao(S, 590, 850), al: -14, ...cintR, tronco: -10, rot: -6}, {t: 2.6, d: 0.14, ...pisca, ...esq, rot: 6, tronco: -4}]},
  // abre de novo: cutucada com a garrafa
  {t: 3.5, lugar: "terreno", cam: [530, 850, 1.2], ate: [520, 850, 1.28], p: [{t: 0, ...P0, ...morto, ...cam, ...colo, ...joelhoR, tronco: 4}, {t: 3.82, d: 0.1, ...arregala, ...dir, tronco: -6, qx: -14, rot: -6}, {t: 4.15, d: 0.16, ...amassado, ...dir, tronco: 2, qx: 0, rot: 5}, {t: 4.7, d: 0.16, ...dor, ...cam, r: [176, -225], mr: "aberta", ar: -40, rot: 8, tronco: 8}],
    s: [{t: 0, ...S0, ...malandro, ...esq, ...cerv, ...cintR, l: mao(S, 590, 850), al: -14}, {t: 3.66, d: 0.12, l: mao(S, 500, 935), al: -70, ...malandro, ...esq, tronco: -14, qx: -26}, {t: 4.08, d: 0.16, ...metido, ...esq, ...cerv, tronco: 0, qx: 0, rot: -4}, {t: 4.45, d: 0.14, ...fingido, ...cam, l: [-220, -40], rot: 7}]},
  // a reza
  {t: 4.85, lugar: "terreno", ...L(1.24, 0.04), p: [{t: 0, ...P0, ...dor, ...cam, ...colo, r: [176, -225], mr: "aberta", ar: -40, rot: 8, tronco: 8}, {t: 5.4, d: 0.16, ...dor, ...cam, rot: -8, tronco: 2}, {t: 6.05, d: 0.18, ...suplica, ...cam, oy: -1, r: [215, -130], mr: "aberta", ar: 10, rot: -6, tronco: -8, ag: -10}, {t: 6.7, d: 0.16, ...suplica, ...cam, oy: -1, r: [225, -190], ar: 5, rot: 5}],
    s: [{t: 0, ...S0, ...fingido, ...esq, ...cerv, ...cintR}, {t: 5.2, d: 0.16, ...malandro, ...esq, rot: -6, tronco: -5}, {t: 6.2, d: 0.14, ...cismao, ...esq, rot: 7, tronco: 5}]},
  // pede o tiro: a mão vem de cima para baixo e a nuvem chega
  {t: 7.2, lugar: "terreno", ...L(1.2, 0.03), p: [{t: 0, ...P0, ...suplica, ...cam, oy: -1, ...colo, r: [225, -190], mr: "aberta", ar: 5, rot: 4}, {t: 7.62, d: 0.14, ...cismao, ...dir, r: [225, -290], mr: "apontar", ar: 8, rot: -5, tronco: -5, ag: -10}, {t: 8.85, d: 0.12, ...nojao, ...dir, r: [240, 150], mr: "apontar", ar: 160, rot: 7, tronco: 9, ag: 12}],
    s: [{t: 0, ...S0, ...cismao, ...esq, ...cerv, ...cintR, rot: 5}, {t: 7.75, d: 0.14, ...seguraForte, ...esq, rot: -5, tronco: -5}, {t: 8.7, d: 0.14, ...cismao, ...cam, oy: -0.6, rot: 5, tronco: 3}]},
  {t: 9.3, lugar: "terreno", ...L(1.22, 0.05), p: [{t: 0, ...P0, ...debochao, ...dir, ...colo, r: mao(X, 560, 800), mr: "apontar", ar: 68, rot: 4, tronco: 9}, {t: 10.18, d: 0.12, ...metido, ...dir, rot: -5, tronco: 12}, {t: 10.72, d: 0.08, ...arregala, ...dir, r: [215, 60], mr: "aberta", ar: 20, rot: -9, tronco: -10, qx: -16}],
    s: [{t: 0, ...S0, ...encarao, ...esq, ...cerv, ...cintR, rot: 4}, {t: 9.6, d: 0.16, ...desespero, ...cam, oy: -1, l: [-215, 60], r: [215, -60], mr: "aberta", ar: 15, rot: -4, ag: 26}, {t: 10.68, d: 0.05, ...arregala, ...cam, l: [-240, -60], r: [240, -60], mr: "aberta", ar: 20, treme: 9, est: 0.16, ag: -14}, {t: 11.0, d: 0.12, ...encarao, ...cam, l: [-190, 330], r: [185, 390], mr: "aberta", ar: 170, treme: 2, est: 0, ag: 10}]},
  // "não tem limite": rosto em destaque, olho fechado, balançando a cabeça que não; o preto e branco só entra depois, como no original
  {t: 11.08, lugar: "terreno", cam: [345, 775, 3.7], ate: [345, 770, 5], p: [{t: 0, ...P0, ...limite, ...cam, ...colo, r: [225, 40], mr: "aberta", ar: 25, rot: -8, tronco: -4}, {t: 11.42, d: 0.14, ...limite, ...cam, r: [228, -40], ar: 10, rot: 10, tronco: 4, est: 0.05}, {t: 11.72, d: 0.14, ...limite, ...cam, rot: -10, tronco: 10, est: 0.05}, {t: 12.0, d: 0.14, ...limite, ...cam, rot: 10, tronco: 14}, {t: 12.32, d: 0.14, ...debochao, ...cam, ...joelhoR, rot: -4, tronco: 2}],
    s: [{t: 0, ...S0, ...encarao, ...cam, l: [-190, 330], r: [185, 390], mr: "aberta", ar: 170, treme: 2}, {t: 12.3, d: 0.2, ...encarao, ...esq, treme: 0, rot: 7}]},
  {t: 12.93, lugar: "terreno", ...L(1.28, 0.08), p: [{t: 0, ...P0, ...gargalha, ...dir, ...colo, ...barriga, rot: 4, tronco: 8}, {t: 13.9, d: 0.2, ...gargalha, ...cam, ...barriga, rot: -6, tronco: 14}, {t: 14.72, d: 0.16, ...delicia, ...cam, ...barriga, rot: 3, tronco: 5}],
    s: [{t: 0, ...S0, ...seguraForte, ...esq, l: [-200, 250], ...barriga, rot: 4}, {t: 13.4, d: 0.16, ...gargalha, ...esq, l: [-200, 250], ...barriga, rot: -5, tronco: -10}, {t: 14.2, d: 0.2, ...gargalha, ...cam, ...barriga, rot: 6, tronco: 6}]},
  {t: 15.15, lugar: "terreno", ordem: ["p", "s"], ...L(1.2, 0.04), p: [{t: 0, ...P0, ...contente, ...cam, ...colo, ...joelhoR, rot: 4}, {t: 16.4, d: 0.2, ...metido, ...cam, rot: -6}],
    s: [{t: 0, ...S0, ...metido, ...cam, il: "", ir: "cerveja", r: [205, 170], mr: "punho", ar: 0, l: [-190, 200]}, ...joinha(15.42)]},
];
