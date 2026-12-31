// Tomadas do episódio. Uma por linha: cada uma começa em t e vai até a próxima. Copiar as parecidas de assets/exemplo-formatura-tomadas.ts
import {I, LEG, W, X, type Tomada} from "./tipos";
import {cruzado} from "./poses";
import {B, dirt, dor, dura, esqd, P, surpresa} from "./caras";
export {LEG};
export const CARTELA = {t: I("fim"), texto: "PARTE 2?"};
export const TOMADAS: Tomada[] = [
  // TROCAR: 1. a frase que dói, os dois em tela
  {t: 0, lugar: "sala", blur: 3, cam: [650, 745, 1.62], ate: [690, 725, 1.86], at: [{q: "p", blur: 2.5, k: [P(430, {...dor, ...dirt}), {t: X("abre"), d: 0.2, ...surpresa}]}, {q: "b", k: [B(790, {...dura, ...esqd, ...cruzado})]}]},
  // TROCAR: 2. a resposta
  {t: I("fim") - 0.1, lugar: "sala", blur: 3, cam: [400, 672, 2.6], ate: [405, 662, 2.95], at: [{q: "p", k: [P(400, {...surpresa, ...dirt}), {t: W("fim", "parte"), d: 0.3, ...dor, rot: 6}]}]},
];
