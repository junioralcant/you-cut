// Poses, caras e enquadramentos aprovados do pedreiro (e do engenheiro que contracena). Imagem de todas: references/pedreiro-ficha.jpg
import {SOB, type Pose} from "./motor";
import type {Quem} from "./Boneco";
export type Cam = [number, number, number];
export const E = 0.66, CHAO = 1400;
export const em = (x: number, s = E, chao = CHAO) => ({x, s, y: chao - 978 * s});
export const mao = (x: number, wx: number, wy: number, s = E, chao = CHAO): [number, number] => [(wx - x) / s, (wy - (chao - 978 * s)) / s];
export const cruzado: Partial<Pose> = {l: [96, 262], r: [-96, 226], ml: "punho", mr: "punho", al: 70, ar: -70};
export const caida: Partial<Pose> = {l: [-180, 400], r: [180, 400], ml: "punho", mr: "punho", al: 180, ar: 180};
export const cintR: Partial<Pose> = {r: [150, 340], mr: "punho", ar: 110}, cintL: Partial<Pose> = {l: [-150, 340], ml: "punho", al: -110};
export const colherBaixa: Partial<Pose> = {r: [180, 390], mr: "punho", ar: 150}, colherAlta: Partial<Pose> = {r: [255, -110], mr: "punho", ar: 16};
export const dir: Partial<Pose> = {dir: 0.85, ox: 0.5}, esq: Partial<Pose> = {dir: -0.85, ox: -0.5}, cam: Partial<Pose> = {dir: 0.1, ox: 0, oy: 0};
export const maos: Partial<Pose> = {l: [-230, 40], r: [230, 40], ml: "aberta", mr: "aberta", al: -15, ar: 15};
export const testa: Partial<Pose> = {l: [-150, -300], ml: "aberta", al: 70}, tapa: Partial<Pose> = {l: [-30, -200], ml: "aberta", al: 40}, queixo: Partial<Pose> = {l: [30, 10], ml: "punho", al: 10}, tampaBoca: Partial<Pose> = {l: [30, -62], ml: "punho", al: 40};
// caras: cada uma define o rosto inteiro, para nada sobrar da anterior
export const cara = (c: Partial<Pose>): Partial<Pose> => ({dl: 0, low: 0, br: 0, bx: 0, lid: 0.08, pup: 1, inc: 0, ruga: 0, boch: 0, nariz: 0, hum: 0, inf: 0, olho: 1, est: 0, bs: 1, veia: 0, sob: SOB.neutro, boca: "reta", ...c});
export const deboche = cara({sob: SOB.deboche, lid: 0.27, dl: 0.18, low: 0.17, boca: "meio", br: -9, bx: 9, boch: 0.8, hum: 0.6, inc: -5, ruga: 0.5});
export const cisma = cara({sob: [16, 12, -34, -10], lid: 0.34, dl: 0.12, low: 0.24, boca: "torta", br: 6, bx: -8, pup: 0.85, inc: 7, ruga: 0.7, hum: -0.3});
export const encara = cara({sob: SOB.encara, lid: 0.04, boca: "pequena", pup: 0.78, inc: 5, hum: -0.3});
export const incredulo = cara({sob: [-36, -12, -20, 6], lid: 0.3, dl: 0.08, boca: "dentes", br: -4, pup: 0.8, ruga: 1, hum: -0.4});
export const pasmo = cara({sob: [-46, -10, -46, 10], lid: 0, pup: 0.48, boca: "queixo", ruga: 1});
export const bravo = cara({sob: [16, 18, 16, -18], lid: 0.24, low: 0.14, inc: 14, boca: "cerrada", nariz: 1, hum: -0.9, pup: 0.85});
export const segura = cara({sob: [-20, -16, -20, 16], lid: 0.12, low: 0.4, inf: 1, boch: 0.5, boca: "segura", pup: 0.8});
export const riso = cara({sob: [-26, -8, -26, 8], lid: 0.62, low: 0.34, boch: 1, hum: 1, boca: "riso", ruga: 0.5});
export const malandro = cara({sob: [10, 9, -40, -12], lid: 0.36, dl: 0.12, low: 0.26, boch: 1, hum: 0.9, boca: "meio", br: -6, bx: 8, inc: -6});
export const pensa = cara({sob: [-8, -8, -28, -4], lid: 0.14, low: 0.1, boca: "bico", bx: -14, br: 8, ruga: 0.7});
export const sabio = cara({sob: [-28, -8, -28, 8], lid: 0.46, boca: "sorriso", hum: 0.6, boch: 0.6, ruga: 0.4});
export const nojo = cara({sob: [14, 16, -8, -8], lid: 0.38, dl: 0.1, low: 0.2, nariz: 1, boca: "beico", inc: 9, hum: -0.9});
export const pena = cara({sob: SOB.suplica, lid: 0.26, boca: "beico", hum: -0.7, ruga: 0.8});
export const segredo = cara({sob: [4, 6, -30, -10], lid: 0.32, dl: 0.06, low: 0.2, boca: "torta", hum: 0.4, boch: 0.5, ruga: 0.3});
export const piscada = cara({sob: [8, 10, -34, -10], lid: 0.02, dl: 0.95, low: 0.1, boca: "riso", hum: 1, boch: 1, br: -5, bx: 5});
// escarrada: puxa da garganta, cabeça para trás, tracinhos no pescoço
export const ronco: Partial<Pose> = {...cara({sob: [14, 18, 14, -18], lid: 0.5, low: 0.32, inc: 10, nariz: 1, ruga: 0.4, pup: 0.8, boca: "ronco", br: -8}), dir: -0.35, ox: 0, oy: -0.2, gogo: true};
// cuspida: junta na boca, inclina para o chão e solta
export const junta: Partial<Pose> = {...cara({sob: [16, 14, 10, -14], lid: 0.44, low: 0.2, nariz: 0.7, inf: 1, boca: "bico", br: -4}), dir: 0.4, ox: 0.2, oy: 0.8, gogo: false};
export const cospe: Partial<Pose> = {...cara({sob: [18, 18, 14, -18], lid: 0.6, low: 0.3, nariz: 1, ruga: 0.6, inc: 8, boca: "cuspe", bx: 12}), dir: 0.7, ox: 0.4, oy: 1};
// caras do engenheiro novato
export const contente = cara({lid: 0.06, low: 0.1, boca: "sorriso", hum: 0.7, sob: [-14, -6, -14, 6]});
export const bobo = cara({lid: 0.04, pup: 1.05, boca: "pequena", sob: [-22, -14, -22, 14]});
export const susto = cara({sob: SOB.susto, lid: 0, pup: 0.55, boca: "queixo", ruga: 0.8});
export const duvida = cara({sob: [10, 8, -24, -10], lid: 0.12, boca: "torta", ruga: 0.4});
export const orgulho = cara({lid: 0.36, boca: "sorriso", hum: 1, boch: 0.6, sob: [-20, -6, -20, 6]});
export const aflito = cara({sob: SOB.medo, lid: 0, pup: 0.7, boca: "cerrada", hum: -0.6});
export const papel: Partial<Pose> = {colher: "l", obj: "papel", l: [-70, 330], ml: "punho", al: -4, r: [130, 330], mr: "punho", ar: -30};
export const mostra: Partial<Pose> = {colher: "l", obj: "papel", l: [-230, 110], ml: "punho", al: -8, ...cintR};
export const semPapel: Partial<Pose> = {colher: "", ...cintL, ...cintR};
export const b0: Pose = {x: 300, y: 755, s: E, rot: 0, tronco: 0, dir: 0, ox: 0, oy: 0, lid: 0.08, pup: 1, sob: SOB.neutro, l: [-180, 400], r: [180, 400], ml: "punho", mr: "punho", al: 180, ar: 180, boca: "reta", colher: "", obj: "colher", costas: false, pernas: "pe", gloss: 0, dl: 0, low: 0, br: 0, bx: 0, giro: 0, treme: 0, suor: false, lf: true, inc: 0, ruga: 0, boch: 0, nariz: 0, hum: 0, inf: 0, cap: 9999, qx: 0, ag: 0, om: 0, olho: 1, est: 0, bs: 1, veia: 0};
export const base: Record<Quem, Pose> = {p: {...b0, ...dir, colher: "r"}, s: {...b0, x: 830, ...esq, ...semPapel}};
export const perto = (x: number, z = 2.3): {cam: Cam; ate: Cam} => ({cam: [x + 20, 725, z + 1], ate: [x + 14, 708, z + 1.6]});
export const medio = (x = 550, z = 1.45): {cam: Cam; ate: Cam} => ({cam: [x, 850, z], ate: [x, 840, z + 0.14]});
// ENQUADRAMENTO PADRÃO (pedido em 29/12/2026): os dois de corpo inteiro, p em(330) e s em(830); zoom de 1,05 a 1,25, até 1,35 no clímax
export const longe = (z = 1.16, dz = 0.05, x = 570): {cam: Cam; ate: Cam} => ({cam: [x, 850, z], ate: [x, 847, z + dz]});
// da cintura para cima: perto demais para o usuário; ficou só por causa dos exemplos antigos
export const duo = (x = 555, z = 1.8, dz = 0.22): {cam: Cam; ate: Cam} => ({cam: [x, 835, z], ate: [x, 828, z + dz]});
export const largo: {cam: Cam; ate: Cam} = {cam: [540, 820, 0.86], ate: [540, 815, 0.92]};
export const vazia: Partial<Pose> = {colher: ""};
export const CARAS = {deboche, cisma, encara, incredulo, pasmo, bravo, segura, riso, malandro, pensa, sabio, nojo, pena, segredo, piscada, ronco, junta, cospe};
export const CARAS_ENGENHEIRO = {contente, bobo, susto, duvida, orgulho, aflito};

// CARAS FORTES (28/12/2026): olho = tamanho do olho, est = estica (+) ou achata (-) a cabeça, bs = tamanho da boca, veia = veia de raiva
export const arregala = cara({sob: [-44, -8, -44, 8], lid: 0, pup: 0.42, olho: 1.32, est: 0.08, bs: 1.25, boca: "queixo", ruga: 1});
export const furia = cara({sob: [30, 26, 30, -26], lid: 0.2, low: 0.2, inc: 20, olho: 1.12, est: -0.05, bs: 1.35, boca: "cerrada", nariz: 1, hum: -1, pup: 0.5, ruga: 1, veia: 1});
export const cismao = cara({sob: [30, 20, -52, -16], lid: 0.4, dl: 0.22, low: 0.3, inc: 8, olho: 1.1, est: -0.04, bs: 1.15, boca: "torta", br: 10, bx: -14, pup: 0.7, ruga: 1, nariz: 0.5});
export const debochao = cara({sob: [20, 12, -58, -18], lid: 0.34, dl: 0.2, low: 0.28, olho: 1.08, bs: 1.4, boca: "meio", br: -14, bx: 12, boch: 1, hum: 1, inc: -6, ruga: 0.8});
export const nojao = cara({sob: [24, 24, -18, -14], lid: 0.42, dl: 0.18, low: 0.34, nariz: 1, bs: 1.4, boca: "beico", inc: 12, hum: -1, ruga: 0.8, est: 0.05, bx: -8});
export const acelera = cara({sob: [20, 22, 20, -22], lid: 0.3, low: 0.42, inc: 12, nariz: 1, bs: 1.4, boca: "cerrada", ruga: 0.8, boch: 1, inf: 0.6, est: -0.06});
export const encarao = cara({sob: [-6, -8, -6, 8], lid: 0.02, pup: 0.36, olho: 1.24, boca: "pequena", bs: 0.9, est: 0.03});
export const gargalha = cara({sob: [-44, -12, -44, 12], lid: 0.72, low: 0.4, boch: 1, hum: 1, bs: 1.4, boca: "riso", ruga: 0.6, est: 0.05});
export const seguraForte = cara({sob: [-34, -20, -34, 20], lid: 0.06, low: 0.42, inf: 1, boch: 1, boca: "segura", bs: 1.3, pup: 0.6, olho: 1.1, est: -0.06});
export const desespero = cara({sob: [-26, -30, -26, 30], lid: 0, pup: 0.45, olho: 1.28, bs: 1.3, boca: "cerrada", hum: -1, ruga: 1});
export const metido = cara({sob: [-40, -6, -40, 6], lid: 0.5, boca: "sorriso", hum: 1, boch: 1, bs: 1.3, ruga: 0.3});
export const apaixonado = cara({sob: [-34, -14, -34, 14], lid: 0.05, low: 0.2, olho: 1.2, pup: 1.35, boca: "riso", hum: 1, boch: 1, bs: 1.2});
export const chifres: Partial<Pose> = {l: [-150, -400], r: [150, -400], ml: "apontar", mr: "apontar", al: -18, ar: 62, colher: ""};
export const tapaOuvido: Partial<Pose> = {l: [-214, -168], r: [214, -168], ml: "aberta", mr: "aberta", al: 22, ar: -22, colher: ""};
export const guidao: Partial<Pose> = {l: [-150, 170], r: [235, 130], ml: "punho", mr: "punho", al: 0, ar: 0, colher: ""};
export const naCabeca: Partial<Pose> = {l: [-236, -262], ml: "apontar", al: 84};
export const ouve: Partial<Pose> = {l: [-215, -190], ml: "aberta", al: 20};
export const pincaL: Partial<Pose> = {l: [-215, -90], ml: "pinca", al: -8};
export const espalmaS: Partial<Pose> = {l: [-290, 60], r: [290, 60], ml: "aberta", mr: "aberta", al: -22, ar: 22};
// take de desenho: achata e depois estica com o olho saltado
export const take = (t: number, c: Partial<Pose>, mais: Partial<Pose> = {}) => [{t: t - 0.14, d: 0.1, est: -0.13, lid: 0.7, rot: 0}, {t, d: 0.08, ...c, est: 0.16, ...mais}, {t: t + 0.12, d: 0.12, est: (c.est ?? 0) as number}];
// ironia (aprovadas em 30/12/2026, Sol rachando): a cara diz o contrário da fala
export const fingido = cara({sob: [-46, -14, -46, 14], lid: 0.34, low: 0.24, olho: 1.08, bs: 1.35, boca: "meio", hum: 1, boch: 1, ruga: 0.5, br: -8, bx: 8});
export const coitado = cara({sob: [-20, -30, -20, 30], lid: 0.3, low: 0.26, bs: 1.3, boca: "meio", hum: 0.8, boch: 1, ruga: 0.7, br: -7, bx: 7});
export const pisca = cara({sob: [12, 12, -46, -12], lid: 0.04, dl: 0.94, low: 0.18, bs: 1.35, boca: "meio", hum: 1, boch: 1, br: -10, bx: 9, inc: -5});
export const delicia = cara({sob: [-40, -10, -40, 10], lid: 0.9, low: 0.2, boca: "sorriso", hum: 1, boch: 1, bs: 1.2, ruga: 0.4, est: 0.05});
// mão na barriga de tanto rir: com RISADAS e a cara gargalha
export const barriga: Partial<Pose> = {r: [48, 300], mr: "aberta", ar: -80};
export const CARAS_FORTES = {fingido, coitado, pisca, arregala, furia, cismao, debochao, nojao, acelera, encarao, gargalha, seguraForte, desespero, metido, apaixonado};
