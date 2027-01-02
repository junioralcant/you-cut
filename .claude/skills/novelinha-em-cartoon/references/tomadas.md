# Tomadas, atuação e elenco

`src/tomadas.ts` tem `CARTELA` (segundo e texto da cartela final) e `TOMADAS`. Cada tomada vai de `t` até a próxima.

```ts
{t: I("ue") - 0.05, lugar: "sala", blur: 3, cam: [400, 672, 2.6], ate: [405, 662, 2.95], at: [
  {q: "p", k: [P(400, {...surpresa, ...dirt}), {t: W("ue", "por") - 0.1, d: 0.35, ...dor, rot: 6}]}]}
```

| Campo | Uso |
| --- | --- |
| `I(f)`, `X(f)`, `W(f, "palavra")` | início da fala, fim da fala, início da palavra |
| `cam` → `ate` | x, y e zoom no início e no fim; sempre diferentes, para a tomada não parar |
| `blur` | desfoque do fundo: 3 no close, 2 no plano médio, sem no aberto. Em um ator, desfoca só ele |
| `luz`, `lado` | `dia` (padrão), `tarde`, `noite`; lado da luz 1 ou -1 |
| `at` | atores: `q` = letra, `k` = pose inicial e mudanças `{t, d, ...}`; `d` = duração da mudança |
| `carro`, `abre`, `derrama` | carrinho de pipoca; segundo em que a porta abre; saquinho que cai `[segundo, x, y]` (repetir nas tomadas em que a pipoca segue no chão) |

## Ritmo

- Tomada de 0,6 a 2 s, média 1,4 s. Acima de 2,8 s, cortar para quem ouve.
- Cortar de 0,05 a 0,25 s antes da fala nova. Quem fala está em tela quando a fala começa; no meio dela pode cortar para a reação ou lembrança.
- Gesto entra na palavra que ele ilustra e dura de 0,14 a 0,35 s. No máximo três mudanças por ator em cada tomada.
- Alternar: plano dos dois → close de quem fala → close de quem ouve → objeto. Não repetir o mesmo enquadramento em seguida.

## Enquadramentos

| Plano | `cam` com zoom | Observação |
| --- | --- | --- |
| Dois de corpo inteiro | `[580, 910, 1.18]` a `1.3` | pai em x 270 a 370, mulher em 810 a 890 |
| Dois da cintura para cima | `[650, 745, 1.62]` a `1.9` | |
| Close do pai | `[x, 672, 2.6]` a `3.05` | mesmo x do personagem |
| Close de Bia, amiga | `[x, 712, 2.3]` a `2.6` | |
| Close da avó | `[x + 20, 772, 2.8]` a `3.2` | é mais baixa |
| Diretora no púlpito | `[560, 690, 2.2]` | `lugar: "palco"` já desenha o púlpito |

Lugares: `sala`, `rua` (faculdade), `festa` (rua enfeitada), `palco`, `plateia`, `porta`, `lata`, `sapato`, `alianca` (balcão "COMPRO OURO"). Os três últimos são detalhes sem ator. Lugar novo: componente em `Cenarios.tsx` cobrindo x de -900 a 2100 e y de -700 a 2600, nome em `Lugar` (`tipos.ts`), caso em `FundoDe` (`Filme.tsx`) e arroba com `Assinatura`.

## Atuação (`src/caras.ts`)

- Montadores: `P(x, {...})` pai, `B` Bia, `A` amiga, `V` avó, `Dd` diretora. `B` e `A` já põem o capelo (`beca`); sem formatura, passar `cap: 9999` (esconde) e trocar a roupa no elenco.
- Caras: `dura`, `desdem`, `vergonha`, `engole`, `triste`, `dor`, `firme`, `seria`, `surpresa`, `choque`. Não usar as de `poses.ts` com boca `sorriso`, `riso` ou `meio`.
- Rosto e corpo: `dirt`, `esqd` (para onde olha; nunca para a câmera: `frente` virou igual a `dirt`; em `choque`, a pupila é pequena, somar `ox: -1.1` ou `1.1`), `baixo` (cabeça baixa), `quieto`, `junta`, `cruzado` (mãos), `rot`, `tronco`. `gloss` de 0.5 a 1 = olho molhado e lágrima.
- Mãos: `l` e `r` = posição, `ml` e `mr` = `aberta`, `punho`, `apontar`. Objeto: `colher: "r"` com `obj: "saco" | "recibo" | "avental"`. Aqui `colher` é só o nome da mão que segura; sem `obj`, apareceria a colher de pedreiro.
- Pai: `traje: "camisa" | "avental" | "paleto"`. Outra profissão: peça nova em `pecas.tsx` e o caso em `Boneco.tsx`, como `AventalPai`.
- Quem ouve reage uma vez, na palavra que dói. Não balançar o tempo todo.

## Corrida (`src/corrida.ts`)

Aprovada em 02/01/2027 (`references/corrida-aprovada.jpg`). Quem persegue, foge ou chega com notícia urgente corre; não usar `anda` nesses casos.

- Ordem na tomada: `{...grito, ...dirt, ...CORRENDO}` → `{t, d: 1, x: destino}` → `{t: chegada, d: 0.01, ...FREIA}` → `{t: chegada + 0.16, d: 0.14, ...PAROU}`. `dirt` ou `esqd` diz para que lado corre. Não parar de corrida direto para a pose de pé.
- Velocidade: cerca de 900 a 1000 unidades de `x` por segundo com escala 0.6. Menos que isso, o pé patina.
- Perseguição: `segue: ["d", 255]` faz a câmera correr junto com o ator; zoom de 1.06 a 1.16 e uns 500 de distância entre os dois, para ninguém ser cortado na borda.
- Quem entra correndo e já falando começa perto da borda (`x` de -40 a -20), para aparecer na primeira palavra.
- `ESTILO`: uma linha por letra. Corredora levanta o joelho (`alto: 1`), quem não corre nunca 0.84, chinelo ou saia 0.55 a 0.66.
- Som: um passo por pisada, ver `som.md`.

## Detalhe que conta a história

Objeto ou roupa que é pista (tênis rasgado, remendo, mancha) fica no boneco o tempo todo, igual ao do close, inclusive nas lembranças. O usuário quer vê-lo **onde aquela parte do corpo já aparece**: não mudar câmera, zoom nem enquadramento para mostrá-lo (02/01/2027).

Tênis: `tenis: "#fff"` (sola e cadarço) e `furado: true` no elenco. Um pé tem buraco, dedo e faixa; o outro, fita e sola abrindo. Ele já sai um pouco maior para ser lido no celular. `pantufa: true` = pantufa de coelho. Detalhe novo: desenhar em `pe` ou na roupa em `Boneco.tsx` e conferir o tamanho num quadro de corpo inteiro.

## Elenco (`src/Elenco.tsx`)

`references/elenco.jpg`: 1 pai (`p`), 2 Bia (`b`), 3 amiga (`a`), 4 avó (`v`), 5 diretora (`d`). Mulher nova: uma linha em `DAMAS` (cabelo `h`, roupa `r`, cores), a cor da legenda em `COR` e a voz em `VOZ`. O corpo de homem existe só no pai; outro homem pede desenho próprio em `Boneco.tsx`, com rosto, cabelo e barba diferentes dos dele.

## Conferir na folha

1. O quadro 0 mostra o conflito, sem depender de texto.
2. Quem fala mexe a boca; os outros estão de boca fechada.
3. Nenhuma língua, nenhum sorriso.
4. Mãos e objetos não cobrem boca nem olhos; cotovelo natural; mão do pai solta ao lado do corpo, não na cintura, quando está triste.
5. Nenhuma beirada do cenário aparecendo; cabeça livre de letreiro e legenda.
6. Corrida: nenhum quadro com braço ou perna fora do lugar na freada; ver quadro a quadro (1/30 s) em volta da chegada.
7. Objeto do segredo legível em meio segundo.
8. Cartela entre y 270 e y 600, sem cobrir o rosto.
