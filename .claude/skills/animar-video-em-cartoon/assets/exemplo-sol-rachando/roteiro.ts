// Exemplo: Sol rachando (reel DexhqUeOgxa), v6 de 30/12/2026. Ironia, gargalhada com som, itens na mão, café servido, noite e preto e branco
import type {Chave} from "./motor";
import type {Quem} from "./Boneco";
import {acelera, apaixonado, arregala, cam, caida, cara, cintL, cintR, cismao, contente, debochao, desespero, dir, em, encarao, esq, gargalha, longe, malandro, mao, metido, nojao, pensa, seguraForte, take, type Cam} from "./poses";
import {cuspida, jogada, joinha} from "./gestos";
import type {Clima} from "./luz";
export type Lugar = "terreno";
export type Tomada = {t: number; lugar: Lugar; p?: Chave[]; s?: Chave[]; ordem?: [Quem, Quem]; cam?: Cam; ate?: Cam; frente?: string; aperto?: number; luz?: Clima};
export type Efeito = {tipo: "tremor" | "poeira" | "acena"; de: number; ate: number; forca?: number; x?: number; y?: number; mao?: "l" | "r"; quem?: Quem};
export const CONFIG = {duracao: 34.1, fim: 34.1, modal: 31.05, modalCobre: false, assinatura: "@anima.nos", recuo: 0.785};
export const TITULO = {ate: 5.6, texto: "“Sol rachando”. Eu e meu amigo:"};
export const COR: Record<Quem, string> = {p: "#FFE14D", s: "#fff"};
// v2: quanto do balanço do corpo sobra (1 = v1)
export const CALMA = 0.4;
export const BATIDAS: number[] = [];
export const CUSPIDAS: ReturnType<typeof cuspida>[] = [];
export const JOGADA: ReturnType<typeof jogada> | null = null;
export const BALOES: {de: number; ate: number; tipo: string; x: number; y: number; k?: number}[] = [{de: 4.2, ate: 5.75, tipo: "misterio", x: 850, y: 420, k: 0.55}, {de: 6.3, ate: 7.75, tipo: "misterio", x: 350, y: 395, k: 0.55}];
// preto e branco do original, noite na palavra "noite", sol que pulsa, jato de café e vapor
export const PB = [28.93, 31.0], NOITE = [28.3, 31.0], RACHA = [0.86, 24.0];
export const JATOS = [{a: 15.05, b: 17.3, x: 583, y0: 936, y1: 1040}, {a: 24.5, b: 27.6, x: 372, y0: 1002, y1: 1082}];
export const VAPOR = [{a: 18.75, b: 20.5, x: 820, y: 640}];
export const LEG: [number, number, Quem, string, "grito"?][] = [
  [0, 1.8, "s", "Rapaz, meu amigo, que sol quente é esse?"],
  [1.92, 3.6, "p", "Rapaz, bicho, eu tô pra ficar preto, doutor."],
  [3.64, 5.8, "s", "Mas tem um negócio que resolve ligeirinho isso aqui."],
  [5.86, 7.6, "p", "Rapaz, eu não creio que é o que eu tô pensando, não."],
  [7.95, 8.9, "s", "Tu tá com os copos aí?"],
  [10.35, 11.33, "s", "Nossa, não acredito."],
  [11.34, 11.85, "p", "Êêê!", "grito"],
  [12.4, 12.82, "p", "Hummm!"],
  [12.95, 13.82, "p", "Rapaz, rapaz..."],
  [14.74, 15.98, "s", "Rapaz, tu sabe das coisas."],
  [16.02, 17.1, "p", "Essas coisas sim."],
  [17.14, 17.95, "s", "Tu sabe, não sabe?"],
  [18.02, 19.4, "p", "Eu sei. E pior..."],
  [19.7, 20.68, "p", "Pode deixar que eu mato."],
  [20.8, 22.52, "s", "Pior que eu nem gosto de tomar café assim..."],
  [22.6, 23.4, "p", "De tarde, que..."],
  [23.8, 24.7, "s", "Faz sol lindo, não faz?"],
  [24.8, 27.2, "p", "Faz, e eu acho que eu fico um pouco preto."],
  [28.32, 29.4, "p", "De noite."],
];
export const EFEITOS: Efeito[] = [{tipo: "tremor", de: 0.8, ate: 1.0, forca: 3}];
const L = (z: number, dz: number) => longe(z, dz, 545); // centro à esquerda, para o arroba da caixa d'água caber
const X = 380, S = 820;
// um pé em cima da pilha de tijolos
const pilha: Partial<Chave> = {pernas: "livre", pj: [[-222, 505], [-205, 650], [66, 700], [70, 904]], suor: true, colher: ""};
const naCoxa: Partial<Chave> = {l: [-190, 420], ml: "punho", al: 170};
const P0: Partial<Chave> = {...em(X), ...pilha}, S0: Partial<Chave> = {...em(S), suor: true, colher: ""};
const flask: Partial<Chave> = {il: "garrafa", l: [-150, 210], ml: "punho", al: 0}, serve: Partial<Chave> = {il: "garrafa", l: mao(S, 683, 838), ml: "punho", al: -108};
const oferece: Partial<Chave> = {r: mao(X, 582, 1096), mr: "punho", ar: 0}, copoL: Partial<Chave> = {il: "copo", l: [-150, 300], ml: "punho", al: 0};
const mira: Partial<Chave> = {r: [120, -262], mr: "aberta", ar: -70}; // mão fazendo sombra na testa
const gole: Partial<Chave> = {l: [-62, -8], ml: "punho", al: 28};
const delicia = cara({sob: [-40, -10, -40, 10], lid: 0.9, low: 0.2, boca: "sorriso", hum: 1, boch: 1, bs: 1.2, ruga: 0.4, est: 0.05});
// ironia (v3): ele diz uma coisa e a cara diz outra
const fingido = cara({sob: [-46, -14, -46, 14], lid: 0.34, low: 0.24, olho: 1.08, bs: 1.35, boca: "meio", hum: 1, boch: 1, ruga: 0.5, br: -8, bx: 8});
const coitado = cara({sob: [-20, -30, -20, 30], lid: 0.3, low: 0.26, bs: 1.3, boca: "meio", hum: 0.8, boch: 1, ruga: 0.7, br: -7, bx: 7}); // drama falso, com sorrisinho
const pisca = cara({sob: [12, 12, -46, -12], lid: 0.04, dl: 0.94, low: 0.18, bs: 1.35, boca: "meio", hum: 1, boch: 1, br: -10, bx: 9, inc: -5});
const barriga: Partial<Chave> = {r: [48, 300], mr: "aberta", ar: -80}; // mão na barriga de tanto rir
const abracaG: Partial<Chave> = {r: [70, 290], mr: "punho", ar: 0}; // garrafa apertada na barriga
// gargalhada: quem, de, até, força
export const RISADAS: [Quem, number, number, "original"?][] = [["p", 13.84, 14.72], ["s", 13.88, 14.72], ["s", 27.3, 28.2], ["p", 29.44, 30.98], ["s", 29.42, 30.98]];
export const TOMADAS: Tomada[] = [
  // GANCHO: os dois derretendo, o pedreiro aponta o sol e o chão racha
  {t: 0, lugar: "terreno", ...L(1.16, 0.05), p: [{t: 0, ...P0, ...nojao, ...cam, ...naCoxa, ...cintR, rot: 8, tronco: 5}, {t: 0.95, d: 0.14, r: [215, -60], mr: "aberta", ar: 25, lid: 0.5, rot: 6}],
    s: [{t: 0, ...S0, ...encarao, ...cam, ...mira, ...cintL, rot: -7, tronco: -4}, ...take(0.86, arregala, {l: [-215, -230], ml: "apontar", al: -28, dir: -0.5, ox: -0.5, oy: -1, rot: -10, tronco: 6, ag: -10}), {t: 1.4, d: 0.16, ...desespero, oy: -0.8, rot: -4, tronco: 0, ag: 24}]},
  {t: 1.9, lugar: "terreno", ...L(1.2, 0.05), p: [{t: 0, ...P0, ...desespero, ...dir, ...naCoxa, r: [215, -60], mr: "aberta", ar: 25, tronco: 8, rot: 4}, {t: 2.95, d: 0.12, ...arregala, ...dir, rot: 6, tronco: 9, r: [230, 40], ar: 15}, {t: 3.4, d: 0.16, ...desespero, r: [150, 340], mr: "punho", ar: 110, tronco: 2}],
    s: [{t: 0, ...S0, ...acelera, ...esq, ...mira, ...cintL, tronco: -5}, {t: 3.0, d: 0.14, ...cismao, ...esq, rot: -6, tronco: 6, qx: 10}]},
  {t: 3.62, lugar: "terreno", ...L(1.2, 0.05), p: [{t: 0, ...P0, ...desespero, ...dir, ...naCoxa, ...cintR, rot: 3}, {t: 4.9, d: 0.16, ...cismao, ...dir, tronco: 10, rot: 8}],
    s: [{t: 0, ...S0, ...pensa, ...cam, oy: -0.6, l: [-30, 10], ml: "punho", al: 10, ...cintR, rot: 6, tronco: 3}, {t: 4.05, d: 0.14, ...metido, ...esq, l: [-215, -200], ml: "apontar", al: -8, rot: -6, tronco: -6, ag: -10}, {t: 4.75, d: 0.14, ...debochao, ...esq, l: [-250, 60], ml: "aberta", al: -30, tronco: -12, qx: -24, rot: -8, ag: 14}, {t: 5.4, d: 0.16, ...malandro, ...cintL, tronco: -4, qx: 0, rot: 3, ag: 0}]},
  {t: 5.84, lugar: "terreno", ...L(1.22, 0.04), p: [{t: 0, ...P0, ...cismao, ...dir, ...naCoxa, ...cintR, tronco: 6, rot: 6}, {t: 6.25, d: 0.14, ...pensa, ...cam, oy: -0.7, r: [30, 10], mr: "punho", ar: -10, rot: -7, tronco: -4}, {t: 6.95, d: 0.16, ...malandro, ...dir, r: [30, 10], mr: "punho", ar: -10, rot: 4, tronco: 3}],
    s: [{t: 0, ...S0, ...malandro, ...esq, ...cintL, ...cintR}, {t: 6.7, d: 0.14, ...metido, ...esq, rot: -7, tronco: -5}]},
  {t: 7.85, lugar: "terreno", ...L(1.2, 0.05), p: [{t: 0, ...P0, ...encarao, ...dir, ...naCoxa, ...cintR}, {t: 8.8, d: 0.14, ...arregala, ...cam, rot: 5}, {t: 9.1, d: 0.2, ...contente, dir: -0.5, ox: -0.5, oy: 1, l: [-210, 470], ml: "aberta", al: 180, r: [-60, 440], mr: "aberta", ar: 190, tronco: -14, rot: -10, ag: 34}, {t: 9.62, d: 0.16, ...metido, ...dir, il: "copo", ir: "copo", l: [-215, 40], ml: "punho", al: -8, r: [225, 40], mr: "punho", ar: 8, tronco: 4, rot: 5, ag: -10, est: 0.08}],
    s: [{t: 0, ...S0, ...debochao, ...esq, ...cintR, l: [-250, 90], ml: "aberta", al: -40, tronco: -10, qx: -18, rot: -6}, {t: 8.6, d: 0.16, ...malandro, ...esq, ...cintL, tronco: 0, qx: 0}, {t: 9.68, d: 0.1, ...arregala, ...esq, tronco: 8, qx: 14, rot: 6}]},
  // pedreiro não acredita nos copos e tira a garrafa de trás das costas
  {t: 10.3, lugar: "terreno", ...L(1.2, 0.08), p: [{t: 0, ...P0, ...metido, ...dir, il: "copo", ir: "copo", l: [-215, 40], ml: "punho", al: -8, r: [225, 40], mr: "punho", ar: 8, tronco: 4, rot: 5}, {t: 11.34, d: 0.1, ...arregala, ...dir, rot: -9, tronco: -9, est: 0.16}, {t: 11.82, d: 0.14, ...apaixonado, ...dir, boca: "meio", est: 0.04, rot: 3, tronco: 1, l: [-230, -40], r: [215, 60]}],
    s: [{t: 0, ...S0, ...fingido, ...cam, l: [-230, 20], r: [230, 20], ml: "aberta", mr: "aberta", al: -15, ar: 15, tronco: 5, rot: 5}, {t: 10.85, d: 0.16, ...debochao, ...cam, l: [-60, 420], r: [130, 420], ml: "punho", mr: "punho", al: 0, ar: 180, tronco: 7, rot: -6, ag: 26}, {t: 11.2, d: 0.12, ...metido, ...esq, il: "garrafa", l: [-190, 165], ml: "punho", al: 0, ...cintR, tronco: -5, rot: 6, ag: -12}]},
  {t: 12.3, lugar: "terreno", ...L(1.24, 0.05), p: [{t: 0, ...P0, ...delicia, ...dir, il: "copo", ir: "copo", l: [-200, 190], ml: "punho", al: -8, r: [215, 190], mr: "punho", ar: 8, tronco: 6, rot: 5}, {t: 12.95, d: 0.14, ...gargalha, ...cam, tronco: -5, rot: -9}, {t: 13.84, d: 0.2, ...gargalha, ...dir, il: "copo", ir: "copo", l: [-205, 200], ml: "punho", al: -8, r: [60, 290], mr: "punho", ar: 0, tronco: 12, rot: 5}],
    s: [{t: 0, ...S0, ...metido, ...esq, ...flask, ...cintR, l: [-215, 190], tronco: 5, rot: 5}, {t: 13.0, d: 0.14, ...malandro, ...esq, rot: -6}, {t: 13.9, d: 0.2, ...gargalha, ...esq, ...flask, l: [-215, 190], ...barriga, tronco: -10, rot: -5}]},
  // serve o café: o moreno segura o copo
  {t: 14.7, lugar: "terreno", ...L(1.24, 0.1), p: [{t: 0, ...P0, ...contente, ...dir, oy: 0.6, ...copoL, ...oferece, ir: "copo", tronco: 5}, {t: 15.05, d: 0.05, ir: "cheio"}, {t: 16.02, d: 0.14, ...fingido, ...cam, rot: -8}, {t: 17.2, d: 0.14, ...metido, ...dir, rot: -4}],
    s: [{t: 0, ...S0, ...contente, ...esq, oy: 0.6, ...serve, ...cintR, tronco: -4}, {t: 15.1, d: 0.14, ...metido, ...esq, oy: 0, rot: -6}, {t: 17.12, d: 0.14, ...pisca, ...esq, rot: -7}]},
  // entrega o copo cheio; o pedreiro bebe e se queima
  {t: 17.5, lugar: "terreno", ...L(1.24, 0.05), p: [{t: 0, ...P0, ...metido, ...dir, ...copoL, ...oferece, ir: "cheio", tronco: 5}, {t: 17.75, d: 0.16, r: mao(X, 600, 985), tronco: 3, rot: -4}, {t: 18.05, d: 0.16, ir: "", ...debochao, ...dir, r: [215, 60], mr: "aberta", ar: 20, tronco: 4, rot: -5}, {t: 18.95, d: 0.14, ...pisca, ...cam, r: [205, -120], mr: "apontar", ar: 10, rot: -3, tronco: 2}],
    s: [{t: 0, ...S0, ...debochao, ...esq, il: "", ir: "garrafa", r: [200, 210], mr: "punho", ar: 0, l: [-200, 180], ml: "aberta", al: -40}, {t: 17.8, d: 0.16, l: mao(S, 625, 965), ml: "punho", al: 0, tronco: 1, qx: -8, rot: 5}, {t: 18.05, d: 0.18, il: "cheio", ...apaixonado, ...esq, l: [-190, 120], tronco: 0, qx: 0}, {t: 18.42, d: 0.16, ...delicia, ...cam, ...gole, rot: -12, tronco: 6}, {t: 18.78, d: 0.08, ...arregala, ...cam, l: [-175, 120], al: 0, rot: 5, tronco: -6, est: 0.16, treme: 3}, {t: 19.15, d: 0.18, ...delicia, ...cam, rot: -6, treme: 0}]},
  // o moreno puxa a garrafa: "pode deixar"
  {t: 19.5, lugar: "terreno", ordem: ["s", "p"], ...L(1.24, 0.04), p: [{t: 0, ...P0, ...malandro, ...dir, ...copoL, r: [230, 120], mr: "aberta", ar: 60, tronco: 3, rot: -3}, {t: 19.9, d: 0.16, r: mao(X, 640, 930), mr: "punho", ar: 30, tronco: 3, qx: 10, rot: -6}, {t: 20.15, d: 0.2, ir: "garrafa", ...metido, ...dir, r: [225, 180], ar: 0, tronco: -2, qx: 0, rot: -5}],
    s: [{t: 0, ...S0, ...delicia, ...esq, il: "cheio", l: [-150, 300], ml: "punho", al: 0, ir: "garrafa", r: [200, 210], mr: "punho", ar: 0}, {t: 19.8, d: 0.2, r: mao(S, 670, 925), ar: -14, tronco: 2, qx: -6, rot: 6}, {t: 20.15, d: 0.18, ir: "", ...cintR, tronco: 5, qx: 0, treme: 0, ...seguraForte, ...esq}]},
  // ironia: "nem gosto de café" abraçado no copo
  {t: 20.6, lugar: "terreno", ...L(1.2, 0.06), p: [{t: 0, ...P0, ...debochao, ...dir, ...copoL, ir: "garrafa", r: [225, 180], mr: "punho", ar: 0, tronco: 3, rot: 3}, {t: 22.5, d: 0.14, ...fingido, ...cam, l: [-205, 130], al: -8, rot: 8, tronco: 4}, {t: 22.95, d: 0.14, ...pisca, ...cam, rot: -6, tronco: -2}],
    s: [{t: 0, ...S0, ...fingido, ...cam, il: "cheio", l: [-170, 170], ml: "punho", al: 0, ...cintR, tronco: -4, rot: -4}, {t: 21.2, d: 0.18, ...apaixonado, ...esq, oy: 0.7, l: [-150, 110], rot: -7, tronco: 2}, {t: 21.9, d: 0.16, ...coitado, ...cam, oy: -0.8, l: [-170, 150], rot: 8, tronco: 5}, {t: 22.62, d: 0.16, ...delicia, ...cam, ...gole, ...cintR, rot: -10, tronco: 4}, {t: 23.15, d: 0.2, ...malandro, ...esq, l: [-170, 170], al: 0, rot: 6, tronco: 0}]},
  {t: 23.65, lugar: "terreno", ...L(1.2, 0.06), p: [{t: 0, ...P0, ...malandro, ...dir, ...copoL, ir: "garrafa", r: [225, 180], mr: "punho", ar: 0}, {t: 24.05, d: 0.3, l: mao(X, 372, 1140), al: 0, r: mao(X, 480, 906), mr: "punho", ar: -106, oy: 0.8, il: "copo"}],
    s: [{t: 0, ...S0, ...apaixonado, ...esq, oy: -0.9, il: "cheio", l: [-170, 170], ml: "punho", al: 0, r: [235, -210], mr: "aberta", ar: 14, tronco: 5, rot: 7, ag: -8}, {t: 24.45, d: 0.14, ...metido, ...esq, ...cintR, tronco: -7, rot: -5, ag: 0}]},
  // o moreno se serve: a câmera chega no copo enchendo
  {t: 24.8, lugar: "terreno", cam: [540, 860, 1.24], ate: [520, 885, 1.5], p: [{t: 0, ...P0, ...debochao, ...dir, oy: 0.3, l: mao(X, 372, 1140), ml: "punho", al: 0, il: "cheio", ir: "garrafa", r: mao(X, 480, 906), mr: "punho", ar: -106}, {t: 25.3, d: 0.16, ...coitado, ...cam, rot: -7}, {t: 26.75, d: 0.16, ...fingido, ...cam, rot: 4, tronco: 0}],
    s: [{t: 0, ...S0, ...contente, ...esq, il: "cheio", l: [-170, 170], ml: "punho", al: 0, ...cintR}, {t: 26.0, d: 0.16, ...seguraForte, ...cam, rot: 5}, {t: 27.3, d: 0.16, ...gargalha, ...esq, ...barriga, rot: -5, tronco: -8}]},
  {t: 27.75, lugar: "terreno", ...L(1.2, 0.02), p: [{t: 0, ...P0, ...malandro, ...cam, il: "cheio", ir: "garrafa", l: [-160, 230], ml: "punho", al: 0, r: [235, 190], mr: "punho", ar: 0}, {t: 28.28, d: 0.12, ...debochao, ...cam, rot: -9, tronco: -5, est: 0.05}],
    s: [{t: 0, ...S0, ...gargalha, ...esq, il: "cheio", l: [-170, 170], ml: "punho", al: 0, ...barriga}, {t: 28.2, d: 0.14, ...seguraForte, ...esq, rot: 5, tronco: 5}]},
  // preto e branco, como no original: os dois encaram a câmera e bebem
  {t: 28.93, lugar: "terreno", cam: [590, 850, 1.22], ate: [590, 840, 1.42], p: [{t: 0, ...P0, ...debochao, ...cam, il: "cheio", ir: "garrafa", l: [-160, 230], ml: "punho", al: 0, r: [235, 190], mr: "punho", ar: 0, suor: false, rot: -6}, {t: 29.42, d: 0.16, ...gargalha, ...dir, ...abracaG, rot: 6, tronco: 12}, {t: 30.25, d: 0.2, ...gargalha, ...cam, ...abracaG, rot: -5, tronco: 4}],
    s: [{t: 0, ...S0, ...seguraForte, ...esq, suor: false, il: "cheio", l: [-170, 170], ml: "punho", al: 0, ...cintR}, {t: 29.42, d: 0.16, ...gargalha, ...cam, ...barriga, rot: 6, tronco: 4}, {t: 30.2, d: 0.2, ...gargalha, ...esq, ...barriga, rot: -6, tronco: -12}]},
  {t: 31.0, lugar: "terreno", ordem: ["p", "s"], ...L(1.2, 0.04), p: [{t: 0, ...P0, ...contente, ...cam, il: "cheio", ir: "garrafa", l: [-160, 230], ml: "punho", al: 0, r: [235, 190], mr: "punho", ar: 0}, {t: 31.7, d: 0.16, ...delicia, ...cam, ...abracaG, boca: "meio", rot: -7}],
    s: [{t: 0, ...S0, ...contente, ...cam, il: "", ir: "cheio", r: [190, 190], mr: "punho", ar: 0, l: [-190, 200], ml: "punho", al: 0}, ...joinha(31.15)]},
];
