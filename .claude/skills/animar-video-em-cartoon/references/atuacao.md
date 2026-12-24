# Atuação, tomadas e cenário

Poses, ritmo, desenho e arroba valem para os dois formatos. Posições de `x`, `y`, `s`, `ELENCO`, tomadas e lugares descritos aqui são do formato `alternado`; para o `aberta`, ver `cena-aberta.md`.

Exemplo completo (103 s, 34 tomadas): `~/Documents/king-quest-videos/cartoon-pedreiro-2026-12-22/src-v6/roteiro.ts`. Lá, `PED`/`SARG` equivalem a `ELENCO.p.chaves`/`ELENCO.s.chaves`, e `TOMADAS` está no formato antigo de lista.

## Pose (`Chave`)

Cada chave traz `t` em segundos e só o que muda; o resto é herdado. A transição dura 0,2 s com leve passada do ponto; `d` muda a duração e `corte: true` troca na hora. Toda tomada começa com uma chave `corte: true` no mesmo segundo. As chaves ficam em ordem de tempo.

| Campo | Uso | Faixa |
| --- | --- | --- |
| `x`, `y`, `s` | posição do pescoço e escala | plano médio: 540, 900, 1.4–1.6; close: 540, 1100, 2.0; corpo inteiro: y 560–720, s 1.0 |
| `rot`, `tronco` | inclinação da cabeça e do corpo, em graus | -8 a 8; tronco até 12 |
| `dir` | virar o rosto | -1.15 a 1.15 |
| `ox`, `oy` | olhar | -1 a 1 |
| `lid`, `pup` | pálpebra e pupila | `lid` 0 arregalado, 0.4 tédio, 0.88 fechado; `pup` 0.35 pavor, 1 normal |
| `sob` | sobrancelha | `SOB.neutro`, `medo`, `bravo`, `susto`, `desconf`, `suplica` |
| `l`, `r` | posição da mão em relação ao pescoço | repouso [∓190, 400]; ombro alto [∓260, 60]; mãos ao alto [∓260, -300] |
| `ml`, `mr` | mão | `aberta`, `punho`, `apontar`, `dois` |
| `al`, `ar` | giro da mão em graus | 0 para cima, 180 para baixo |
| `boca` | boca quando calado | `reta`, `triste`, `cerrada`, `sorriso`, `torta`, `pequena` |
| `colher` | objeto na mão | `l`, `r`, `chao`, vazio |
| `costas`, `pernas` | de costas; `pe`, `joelho`, `corre` | |
| `treme`, `suor` | tremor (1.5–4) e gotas | |

O cotovelo é calculado. Mão a mais de ~390 do ombro estica o braço; braços cruzados: `l: [96, 262], r: [-96, 226], al: 70, ar: -70`.

A boca da fala vem de `palavras.json` e só abre com som. Piscada, respiração, balanço da câmera e movimento da cabeça ao falar são automáticos.

## Ritmo que funcionou

- Uma chave nova a cada 0,5–1,2 s, perto das palavras fortes, seguindo o gesto do ator no original.
- Reação muda de 0,5–1 s antes da resposta: pupila pequena, `cerrada`, `treme` e `suor`.
- Contraste: um personagem exagerado e outro quase parado, com `lid` 0.4–0.5.
- Tomada de 1 a 5 s. Quem fala está em tela; exceção só para reação intencional.

## `CONFIG`, `TOMADAS` e `EFEITOS`

- `CONFIG = {duracao: ..., fim: ..., assinatura: ...}` numa única linha, com `duracao` primeiro. `fim` = entrada da tela final, 2 a 2,5 s antes de `duracao`. Vídeo original com créditos no final: cortar reduzindo `duracao`.
- Tomada: `{t, lugar, quem, zoom: [1, 1.05], foco: [x, y], pan, anda, noVao}`. `foco` = para onde o zoom vai; `pan` = px/s do cenário `frente`; `anda` = passo saltitante; `noVao` = personagem atrás do vão da porta em `frente`. Para andar, combinar `pan`, `anda` e uma chave de `x` com `d` longo.
- Efeito: `{tipo, de, ate}` mais `forca`, `x`, `y` ou `mao`. `tremor` = impacto; `poeira` = queda, em `x`/`y`; `acena` = mão mexendo sem parar.
- Lugares do modelo: `frente` (fachada com porta), `dentro` (quarto escuro), `canto` (buraco no chão), `patio` (fuga ao fundo), `contraDentro` e `contraFora` (fundos do segundo personagem). Lugar novo: componente em `Cenarios.tsx`, nome em `Lugar` e linha em `Filme.tsx`.

## Desenho

- Contorno `T` (#15131C) de 8 px, cores chapadas, uma sombra só, olhos grandes encostados.
- O cenário passa 200 px do quadro em cada lado, por causa do zoom e do balanço.
- Dois personagens, `p` e `s`. Terceiro: acrescentar em `Quem`, `PELE`, `SOM`, no desenho da cabeça e da roupa e em `ELENCO`.
- Farda genérica: `TARJA` em `Boneco.tsx`, sem brasão real.

## Arroba no cenário (`<Assinatura>`)

- Tamanho 35–62, opacidade 0.55–0.7, giro de -2 a -4 graus, cor do próprio ambiente (azul desbotado, marrom, giz).
- Manter 60 px de folga até a borda de 1080 px. `x` é o centro do texto: 54 px de fonte ocupam cerca de 340 px.
- Acima ou ao lado da cabeça, nunca entre y 1250 e 1550, onde fica a legenda.
- Cenário com `pan`: segunda assinatura fora do quadro inicial, sem aparecer cortada na borda antes da hora.
- Letras comidas demais: subir o último valor do filtro `gasto` em `Filme.tsx` (5.3).
