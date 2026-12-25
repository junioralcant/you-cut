# Pedreiro: personagem salvo

Aprovado em 24/12/2026. Usar em **todo** vídeo do pedreiro, sem redesenhar. O projeto já nasce com ele: `bash <skill>/scripts/novo_projeto.sh <P> <midia> pedreiro`.

## Economia

1. Não ler `Boneco.tsx`, `Bocas.tsx`, `motor.ts` nem `Filme.tsx`: já estão prontos. Ver `pedreiro-caras.jpg` e `pedreiro-gestos.jpg` (nesta pasta) e escolher pelo nome.
2. Gerar o `roteiro.ts` com `analisar.py` e `rascunho.py` ("Caminho rápido" do `SKILL.md`) e só corrigir e, se o lugar mudar, `Cenarios.tsx`.
3. O outro personagem (`s`) é o engenheiro novato. Para outro papel, mudar em `Boneco.tsx` só os trechos de `s`; o pedreiro (`p`) não muda.

## Aparência (não mudar)

Cabelo preto espetado, cavanhaque, camisa azul listrada com faixas pretas, calça jeans, trena amarela na cintura, anel na mão esquerda, colher de pedreiro na direita.

## Caras (`src/poses.ts`)

- Pedreiro: `deboche`, `cisma`, `encara`, `incredulo`, `pasmo`, `bravo`, `segura`, `riso`, `malandro`, `pensa`, `sabio`, `nojo`, `pena`, `segredo`, `piscada`.
- Engenheiro: `contente`, `bobo`, `susto`, `duvida`, `orgulho`, `aflito`.
- Cara nova: `cara({...})`, que zera o que não for citado.
- Mãos: `cintL`, `cintR`, `colherBaixa`, `colherAlta`, `maos`, `testa`, `tapa`, `queixo`, `tampaBoca`, `cruzado`, `caida`, `papel`, `mostra`, `semPapel`, `vazia`.
- Olhar: `dir`, `esq`, `cam`. Posição: `em(x)`. Câmera: `perto(x, zoom)`, `medio(x, zoom)`, `largo`.

## Gestos (`src/gestos.ts`)

Recebem o segundo medido no original e entram espalhados nas chaves, depois da primeira: `p: [{t: 0, ...em(280), ...cintL, ...colherBaixa}, ...cospe(7.95)]`.

| Gesto | Uso | Precisa de |
| --- | --- | --- |
| Bate a colher na mão (anel) | `BATIDAS = [2.02, 2.2]`, um segundo por toque | mais nada; **todas** as batidas do original |
| Escarra | `escarra(início, fim)` | close `perto(320, 2.7)` |
| Cospe | `cospe(t)` | `CUSPIDAS = [cuspida(t, x)]` e `reageCuspe(t)` no outro |
| Joga a colher | `jogaColher(t)` | `JOGADA = jogada(t, x, {toques: [80.84, 81.18]})`, com os segundos do som no chão (sem `toques`, crava no chão); `...vazia` nas tomadas seguintes |
| Levanta a colher com o pé | `levantaColher(t)` | `chute: t` em `jogada(...)`; trecho sem fala dele |
| Joinha do fecho | `joinha(t)` | última tomada, `CONFIG.modal` uns 0,2 s antes; depois `juntar_final.py` |
| Aponta a colher | `apontaColher(t)` | `ordem: ["s", "p"]`, p em 330, s em 790 |
| Segura o riso | `seguraRiso(a, b)` | close |
| Morde a mão | `mordeMao(início, fim)` | close `perto(330, 2.1)`; aprovado em 25/12/2026 |
| Coça o nariz | `cocaNariz(início, fim)`, depois `{t, ...amarelo, ...cam, ...cintL}` (sorriso amarelo) | close; a boca fica do gesto, sem fala no trecho |
| Cochicha | `cochicha(t)` e `ouveSegredo(t)` | `ordem: ["s", "p"]`, p em 370, s em 760 |
| Toma o papel | `tomaPapel(t)` e `perdePapel(t)` | mão direita vazia (`...vazia`) |
| Outros | `ergueColher`, `tapaNaTesta`, `abreBracos`, `piscaOlho`, `assusta`, `recebePapel` | |

## Encaixe de fala e gesto

Pedido em 24/12/2026: mais atenção ao encaixar as falas quando há "é!", escarrada, cuspida e outros gestos. Cada som tem um dono só: ou é fala (boca e legenda) ou é gesto (cara e corpo).

1. Fazer a ordem do trecho antes de animar, com os segundos: fala → escarrada → fala → cuspida. A transcrição costuma esticar a palavra vizinha por cima do gesto ou engolir a fala curta ao lado dele.
2. A fala acaba **antes** da escarrada ou da cuspida e a próxima só começa **depois**. A legenda também: dividir a frase em duas se o gesto cai no meio dela.
3. No gesto, a boca é do gesto. O modelo já trava a boca em `ronco`, `bico` e `cuspe`, e `preparar_dados.py` corta a palavra que passa por cima (linhas `ENCAIXE`). Linha com `<<<`: a palavra inteira caiu dentro do gesto; um dos dois segundos está errado, ver nos quadros.
4. Fala curta ("é!", "né?", "hum") ganha boca, legenda e uma reação pequena: sobrancelha, cabeça para a frente.
5. Rodar `conferir_encaixe.py` e resolver cada linha:

| Linha | O que fazer |
| --- | --- |
| `VOZ SEM BOCA` | Transcrever o trecho com 1 s de folga e ver a boca do ator a 12 quadros por segundo. É fala: pôr em `palavras_brutas.json` e em `LEG`. É riso, tosse ou rabo da palavra anterior: esticar a palavra ou usar o gesto |
| `GESTO x FALA` | Dividir ou encurtar a legenda, ou corrigir o segundo do gesto |
| `GESTO SEM SOM` | O segundo da escarrada está errado, ou ela não existe |
| `SOM SEM GESTO` | Ver nos quadros; se o ator fez, animar. Se não é claro, perguntar |
| `FORA DE TEMPO` | Usar em `toques` o segundo do som |

Não descartar uma linha sem olhar. O que continuar em dúvida vai para a entrega, com o segundo.

Gesto novo aprovado num vídeo: acrescentar em `assets/pedreiro/gestos.ts` e nesta tabela, para não recriar depois.

## Cenário e adesivos

- `terreno` (obra com muro do @anima.nos) já vem pronto. `Escola modo="giz" | "pronta"` também.
- Adesivos de `BALOES`: `relogio`, `particular`, `festa`, `gabinete`, `presente`, `faculdade`, `anos`, `meses`.
- Placa de obra, lousa, faixa de inauguração, obra parada, mato com cabra, chuva de dinheiro e pôr do sol: copiar de `assets/exemplo-escola/Cenarios.tsx`. Vídeo completo aprovado: `assets/exemplo-escola/roteiro.ts`.
- Abertura ajoelhado com a cara no buraco, buraco com escada e deputado: `src-v8/` de `output/cartoon/pedreiro-DewO6BfBFjp-2026-12-24` (fora do git; pode não existir em outra máquina).
