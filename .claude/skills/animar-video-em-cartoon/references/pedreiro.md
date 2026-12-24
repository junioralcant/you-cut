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
| Joga a colher | `jogaColher(t)` | `JOGADA = jogada(t, x)`; `...vazia` nas tomadas seguintes |
| Aponta a colher | `apontaColher(t)` | `ordem: ["s", "p"]`, p em 330, s em 790 |
| Segura o riso | `seguraRiso(a, b)` | close |
| Cochicha | `cochicha(t)` e `ouveSegredo(t)` | `ordem: ["s", "p"]`, p em 370, s em 760 |
| Toma o papel | `tomaPapel(t)` e `perdePapel(t)` | mão direita vazia (`...vazia`) |
| Outros | `ergueColher`, `tapaNaTesta`, `abreBracos`, `piscaOlho`, `assusta`, `recebePapel` | |

Gesto novo aprovado num vídeo: acrescentar em `assets/pedreiro/gestos.ts` e nesta tabela, para não recriar depois.

## Cenário e adesivos

- `terreno` (obra com muro do @anima.nos) já vem pronto. `Escola modo="giz" | "pronta"` também.
- Adesivos de `BALOES`: `relogio`, `particular`, `festa`, `gabinete`, `presente`, `faculdade`, `anos`, `meses`.
- Placa de obra, lousa, faixa de inauguração, obra parada, mato com cabra, chuva de dinheiro e pôr do sol: copiar de `assets/exemplo-escola/Cenarios.tsx`. Vídeo completo aprovado: `assets/exemplo-escola/roteiro.ts`.
- Levantar a colher com o pé: `assets/exemplo-pedreiro/roteiro.ts` (`chute`, `pega`).
