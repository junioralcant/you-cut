# Formato "cena aberta" (padrão)

Aprovado em 22/12/2026 com o vídeo do Astra (88 s, 26 tomadas). Roteiro completo, pronto para compilar com o modelo: `exemplo-cena-aberta.ts`, nesta pasta. As poses (`Chave`) estão em `atuacao.md`.

## Regras do formato

1. **Personagens longe.** Corpo inteiro, cerca de 40% da altura do quadro, com céu, telhado e chão em volta. A distância é `CONFIG.recuo` (0.785). Pedido de "mais longe": baixar o `recuo` e conferir as bordas do cenário.
2. **Os dois em cena, interagindo.** Um olha, aponta, encosta ou reage ao outro; quem ouve também atua. Posições mudam ao longo do vídeo (andar para o outro lado, chegar perto, dar a mão).
3. **Um cenário só.** Variação apenas quando a história exige, e de preferência o mesmo lugar em outra condição (a garagem em corte, à noite). Cenários demais foram recusados.
4. **O cenário anima conforme a fala.** Cada ideia concreta dita vira mudança visível no mesmo segundo: "duas paredes" = as paredes sobem; "gaveta" = ele risca e ela sai da parede.
5. **O que não está ali vira adesivo** (só o objeto, contorno branco, sem nuvem; ver `regras-aprovadas.md`), sobre a cabeça de quem pensa, só enquanto dura a fala.
6. **Objeto real citado** (carro, ferramenta, produto) é desenhado a partir de fotos de referência, reconhecível, mas em cartoon: contorno grosso e cores chapadas. Balão com nome de produto mostra o próprio produto, nunca trocadilho com o nome (golfinho no lugar do Dolphin foi recusado).
7. Planos mais próximos só de leve, em susto ou acusação. Exceção: quando a piada está num detalhe (lábios, mão, objeto), fechar nele no segundo da palavra, com o detalhe maior e brilhando, e voltar ao plano aberto na reação do outro.
8. Nada some de uma tomada para outra sem motivo: o que sai de cena quebra, cai ou é levado.

Antes de animar, montar uma tabela: segundo, fala, o que muda no cenário, o que cada um faz.

## `roteiro.ts`

- `CONFIG = {duracao, fim, assinatura, recuo}` numa única linha, com `duracao` primeiro.
- Tomada: `{t, lugar, p: [chaves], s: [chaves], ordem, cam, ate, frente, aperto}`, de 1,5 a 7 s.
  - A primeira chave de `p` e `s` já é o corte: não escrever `corte: true`. A pose não passa de uma tomada para outra; parte sempre de `base`.
  - Os segundos das chaves são do vídeo, não da tomada (a primeira pode ficar em 0).
  - `ordem: ["s", "p"]` põe o pedreiro na frente; usar quando a mão dele toca o outro.
  - `cam`/`ate` = `[centro x, centro y, zoom]` no começo e no fim. Zoom de 1 a 1.3; metade do excesso é aplicada. Close de detalhe: 5 a 6 (rosto e tronco) ou 7.5 a 9.5 (rosto), com o centro no detalhe; boca de quem está em `em(790)`: `[782, 765, 5]`.
  - `frente`: `trena` (os dois seguram) ou `gavetaClose` (gaveta aberta em primeiro plano, com `pernas: "nada"` e escala 0.8).
  - `aperto: <segundo>` balança o aperto de mão até ali.
- `...em(x)` põe o personagem de pé no chão. Afastados: x 230 e 850. Próximos: 330 e 770. Encostando: 390 e 720.
- `mao(x, pontoX, pontoY)` leva a mão a um ponto do cenário; o `x` é o mesmo do `em(x)`. Alcance de cerca de 250 px a partir do ombro.
- Atalhos: `cruzado`, `caida`, `cintL`, `cintR`, `dir`, `esq`, `cam`.
- `pernas`: `pe`, `anda`, `agacha`, `chute`, `corre`, `joelho`, `nada`. Para andar: `pernas: "anda"`, na chave seguinte `x` com `d` de 0.9 a 1.2, e depois `pernas: "pe"`.
- `obj` com `colher: "l"|"r"`: `colher`, `jornal`, `esponja`. A manchete e a foto do jornal ficam em `Boneco.tsx`.

### Expressões, lábios e corpo girado

- Expressões prontas, usadas com `...nome`: `deboche`, `cisma`, `encara`, `morde`, `lingua`, `bico`, `espanto`, `simpatico`. Alternar entre elas a cada fala; deboche parado perde a graça.
- Ajuste fino: `dl` (uma pálpebra mais baixa), `low` (pálpebra de baixo), `br` e `bx` (boca torta: giro e deslocamento), `sob: SOB.deboche` ou `SOB.encara`. Bocas extras: `meio`, `labio`, `lingua`, `bico`.
- `gloss`: 0 = boca comum; 0.3 = lábios discretos; 1 = carnudos, com brilho e estrelinhas. Personagem com lábios usa pelo menos 0.3 no vídeo todo, para a boca não mudar de uma cena para outra. Tirar bigode e cavanhaque dele em `Boneco.tsx`: ficam por cima dos lábios.
- `...pos(x, y, giro, [joelho1, pé1, joelho2, pé2], mãoE, mãoD)` põe o corpo girado (`giro: -90` = deitado de costas, cabeça à esquerda). `x, y` = pescoço; todos os pontos são do cenário. Exemplo: `...pos(330, 1010, -90, [[790, 830], [880, 1030], [860, 900], [960, 760]], [215, 960], [540, 960]), lf: false, rot: 62` (o `rot` levanta o rosto; sem ele a mão cobre a cara). Para mexer as pernas depois: `pj: LL(330, 1010, -90, [...])`.
- Destroços e poeira somem antes de chegar à legenda (y 1375).

### `MUDANCAS`

| `tipo` | O que faz | Tempos |
| --- | --- | --- |
| `vagaVazia` | contorno tracejado do carro na vaga | visível de `de` a `ate` |
| `paredesLaterais` | duas paredes sobem tijolo a tijolo e ficam | 2 a 3 s; mão do pedreiro acompanhando |
| `paredeMeio` | fecha o vão que sobrou | cerca de 0,75 s |
| `gaveta` | risca em `de`, abre 1 s depois, fecha em `fecha`, some em `ate` | precisa da parede pronta |
| `portas` | risca duas portas a giz a partir de `de`, prontas em `ate` | pelo menos 2,3 s; somar poeira e tremor em `ate` |
| `viatura` | passa atrás dos dois, da direita para a esquerda | cerca de 2,5 s; só `de` conta |
| `arromba` | porta voa no lugar `batida` | `de` = segundo do impacto |

Sem a linha, a mudança não acontece. Mudança nova: acrescentar o nome em `Mudanca` e desenhar em `Frontal`, em `Cenarios.tsx`, lendo o tempo com `quando("nome")`. Nunca escrever segundos dentro de `Cenarios.tsx`.

### `BALOES`

`{de, ate, tipo, x, y}`; `x` = cabeça de quem pensa (cerca de 260 ou 800), `y` = 455. Tipos: `brilho`, `estrada`, `espuma`, `alma`, `lona`, todos com o carro. Tipo novo: desenho dentro do `clipPath` de `Balao`. Com balão em cena, o arroba desce sozinho para perto da porta.

## Lugares e peças

- `garagem` (o principal), `batida` (a mesma em corte, à noite, com cama e relógio), `fugaRe` e `fugaFrente` (o carro foge por uma das portas, sem personagens).
- Peças reaproveitáveis em `Cenarios.tsx`: `Fachada`, `Rua`, `Fila` (parede que sobe), `Portao`, `Janela`, `Extintor`, `Cano`, `Blocos`, `Astra`, `Viatura`, `Espuma`.
- História em outro lugar: trocar o conteúdo de `Frontal` e manter a lógica: um lugar principal que se transforma.
- O fundo precisa cobrir de x -250 a 1330 e de y -350 a 2100 por causa do recuo.
- Legenda abaixo dos pés, em y 1415; nenhuma linha do chão pode cruzar a legenda.

## Conferir na prévia

- Cada mudança do cenário no começo, no meio e no fim, no segundo da palavra que a provoca.
- Mão encostando no que deveria (parede, gaveta, trena, ombro) e cotovelo para baixo.
- Balão sem cobrir rosto e inteiro no quadro; arroba visível; nada vazio nas bordas.
