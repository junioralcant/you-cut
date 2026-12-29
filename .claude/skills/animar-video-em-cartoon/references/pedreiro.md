# Pedreiro: personagem salvo

Aprovado em 24/12/2026. Usar em **todo** vídeo do pedreiro, sem redesenhar. O projeto já nasce com ele: `bash <skill>/scripts/novo_projeto.sh <P> <midia> pedreiro`.

## Os quatro cuidados (reforçados pelo usuário em 28/12/2026)

Valem para **todo** vídeo do pedreiro, desde a primeira versão. `node <skill>/scripts/conferir_pedreiro.mjs <P>` confere os quatro; resolver cada linha antes do render.

1. **Gancho no início.** Nos primeiros 1,5 s: três caras fortes seguidas e um gesto grande ligado à piada, com os dois em tela. No aprovado (`gancho-aprovado.jpg`) ele encara a câmera, cisma com o motoqueiro, arregala o olho e faz os chifres na palavra "gaia", enquanto o outro alisa a moto. O rascunho põe caras de partida: trocar pelo gesto da piada deste vídeo. O título não pode cobrir o gesto.
2. **Barulho da colher e de metal caindo** (lata, balde, ferramenta). Todo som desses no original tem a ação em cena, no mesmo segundo, e se ouve no vídeo pronto. Seguir "Colher e metal" abaixo.
3. **Caras fortes** (`pedreiro-caras-fortes.jpg`), dos dois personagens, trocando a cada fala.
4. **Os dois em tela, com a câmera afastada** (`camera-afastada.jpg`). Os dois de corpo inteiro o vídeo todo, com `...longe()`, p em 330 e s em 830. Zoom de 1,05 a 1,25 e até 1,35 no clímax. Em 29/12/2026 o usuário reclamou que os personagens estavam "muito próximos da câmera" e pediu como antigamente. Não usar `duo`, `medio` nem `perto`: ficaram só por causa dos exemplos antigos. De longe a cara precisa ser ainda mais forte e o gesto maior.

### Colher e metal

1. `analisar.py` já procura a colher também debaixo da voz (`achar_colher.py`, pela assinatura do metal). Lista vazia não prova que não há colher: no vídeo do motoqueiro o relatório veio vazio e havia 11 toques, e a v1 saiu sem nenhum.
2. Ver cada candidato nos quadros do original, a 12 ou mais por segundo. Batida vai para `BATIDAS`; metal caindo vai para `jogada(t, x, {toques: [...]})`.
3. `efeitos.py` soma sozinho o agudo **real** do original em cada batida e em cada toque da queda, para não sumir debaixo da voz. Não pôr `metal()` sintético por cima. Para outro volume, escrever as linhas `p("colher", t, real(t), volume)` ou `p("metal cai", t, real(t, .3), volume)` em `efeitos_lista.py`: elas substituem as automáticas.
4. Se cai uma lata ou um balde, e não a colher, desenhar o objeto em `Cenarios.tsx` e usar os mesmos segundos em `real(t, .3)`.
5. O analisador pode não marcar a queda. Se os quadros mostram a colher ou a lata caindo, medir os segundos no áudio: no vídeo do Corolla a queda em 94,25 s e quatro quiques não vieram no relatório.
6. Linha `<<< some` em `efeitos.py`: a batida ficou baixa debaixo da voz. Somar o toque real outra vez em `efeitos_lista.py`, com o nome `reforço colher` (outro nome que não `colher`, para não desligar as batidas automáticas): `a=int((t-.012)*SR);c=sosfilt(butter(4,[4500,15000],"bandpass",fs=SR,output="sos"),V[a:a+int(.17*SR)].mean(1));p("reforço colher",t-.012,c*np.linspace(1,0,len(c))**.5,1.1)`.
7. Candidato visto que não é colher: `conferir_pedreiro.mjs <P> vistos=59.51,100.56`. Em dúvida, dizer o segundo na entrega.

## Economia

1. Não ler `Boneco.tsx`, `Bocas.tsx`, `motor.ts` nem `Filme.tsx`: já estão prontos. Ver `pedreiro-caras-fortes.jpg`, `pedreiro-caras.jpg` e `pedreiro-gestos.jpg` (nesta pasta) e escolher pelo nome.
2. Gerar o `roteiro.ts` com `analisar.py` e `rascunho.py` ("Caminho rápido" do `SKILL.md`) e só corrigir e, se o lugar mudar, `Cenarios.tsx`.
3. O outro personagem (`s`) é o engenheiro novato. Para outro papel, mudar em `Boneco.tsx` só os trechos de `s`; o pedreiro (`p`) não muda.

## Aparência (não mudar)

Cabelo preto espetado, cavanhaque, camisa azul listrada com faixas pretas, calça jeans, trena amarela na cintura, anel na mão esquerda, colher de pedreiro na direita.

## Caras (`src/poses.ts`)

- **Fortes, para os dois (usar primeiro):** `arregala`, `furia`, `cismao`, `debochao`, `nojao`, `acelera`, `encarao`, `gargalha`, `seguraForte`, `desespero`, `metido`, `apaixonado`. `...take(t, arregala)` achata e estica a cabeça, para o susto. Ajustes: `olho` (tamanho do olho), `est` (estica ou achata a cabeça), `bs` (tamanho da boca), `veia`.
- Pedreiro: `deboche`, `cisma`, `encara`, `incredulo`, `pasmo`, `bravo`, `segura`, `riso`, `malandro`, `pensa`, `sabio`, `nojo`, `pena`, `segredo`, `piscada`.
- Engenheiro: `contente`, `bobo`, `susto`, `duvida`, `orgulho`, `aflito`.
- Cara nova: `cara({...})`, que zera o que não for citado.
- Mãos: `cintL`, `cintR`, `colherBaixa`, `colherAlta`, `maos`, `testa`, `tapa`, `queixo`, `tampaBoca`, `cruzado`, `caida`, `papel`, `mostra`, `semPapel`, `vazia`, `chifres`, `tapaOuvido`, `guidao` (imita a moto), `naCabeca`, `ouve`, `pincaL`, `espalmaS`.
- Olhar: `dir`, `esq`, `cam`. Posição: `em(x)`. Câmera: `longe(zoom, avanço)`, sempre (cuidado 4).

## Gestos (`src/gestos.ts`)

Recebem o segundo medido no original e entram espalhados nas chaves, depois da primeira: `p: [{t: 0, ...em(280), ...cintL, ...colherBaixa}, ...cospe(7.95)]`.

| Gesto | Uso | Precisa de |
| --- | --- | --- |
| Bate a colher na mão (anel) | `BATIDAS = [2.02, 2.2]`, um segundo por toque | mais nada; **todas** as batidas do original |
| Escarra | `escarra(início, fim)` | `longe(1.25)` |
| Cospe | `cospe(t)` | `CUSPIDAS = [cuspida(t, x)]` e `reageCuspe(t)` no outro |
| Joga a colher | `jogaColher(t)` | `JOGADA = jogada(t, x, {toques: [80.84, 81.18]})`, com os segundos do som no chão (sem `toques`, crava no chão); `...vazia` nas tomadas seguintes |
| Levanta a colher com o pé | `levantaColher(t)` | `chute: t` em `jogada(...)`; trecho sem fala dele |
| Joinha do fecho | `joinha(t)` | última tomada, `CONFIG.modal` uns 0,2 s antes; depois `juntar_final.py` |
| Aponta a colher | `apontaColher(t)` | `ordem: ["s", "p"]`, p em 330, s em 790 |
| Segura o riso | `seguraRiso(a, b)` | `longe(1.25)` |
| Morde a mão | `mordeMao(início, fim)` | `longe(1.25)`; aprovado em 25/12/2026 |
| Coça o nariz | `cocaNariz(início, fim)`, depois `{t, ...amarelo, ...cam, ...cintL}` (sorriso amarelo) | `longe(1.25)`; a boca fica do gesto, sem fala no trecho |
| Cochicha | `cochicha(t)` e `ouveSegredo(t)` | `ordem: ["s", "p"]`, p em 370, s em 760 |
| Toma o papel | `tomaPapel(t)` e `perdePapel(t)` | mão direita vazia (`...vazia`) |
| Outros | `ergueColher`, `tapaNaTesta`, `abreBracos`, `piscaOlho`, `assusta`, `recebePapel` | |

## Boca de quem ouve

Quem não está falando fica de boca fechada enquanto há voz: `calada()` em `motor.ts` troca sozinha a boca aberta de espanto ou riso. A cara forte de quem ouve vem do olho, da sobrancelha e do corpo. Resposta curta de quem filma ("Dois.", "Como é que fica?") tem dono e legenda próprios.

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

Em seguida, rodar `conferir_falas.py` ("Fala na pessoa certa", no `SKILL.md`): ele acha a fala que está na boca da pessoa errada.

Não descartar uma linha sem olhar. O que continuar em dúvida vai para a entrega, com o segundo.

Gesto novo aprovado num vídeo: acrescentar em `assets/pedreiro/gestos.ts` e nesta tabela, para não recriar depois.

## Cenário e adesivos

- `terreno` (obra com muro do @anima.nos) já vem pronto. `Escola modo="giz" | "pronta"` também.
- Adesivos de `BALOES`: `relogio`, `particular`, `festa`, `gabinete`, `presente`, `faculdade`, `anos`, `meses`.
- Placa de obra, lousa, faixa de inauguração, obra parada, mato com cabra, chuva de dinheiro e pôr do sol: copiar de `assets/exemplo-escola/Cenarios.tsx`. Vídeo completo aprovado: `assets/exemplo-escola/roteiro.ts`.
- Motoqueiro, moto que treme e solta "TÁ!" e quintal com muro: `assets/exemplo-motoqueiro/`, vídeo completo aprovado em 28/12/2026, com gancho e efeitos. Boa referência de atuação; a câmera dele é mais perto que o padrão atual.
- Dono do Corolla: `assets/exemplo-corolla/`, roteiro completo de 29/12/2026 com efeitos, sem o MP4. É a **referência de enquadramento** e exemplo de atuação com a câmera afastada. Para reaproveitar um desenho, copiar o trecho e trocar os segundos: em `Cenarios.tsx`, caixa de tomada que solta faísca, abre e guarda o celular, carro que estaciona, auréola, coração que cresce e estoura, garagem riscada a giz e adesivos de amante, esposa, menino e iPhone; em `Boneco.tsx`, três versões de dono em `ESTILO.k`: 0 polo e óculos na cabeça, 1 coroa enxuto, 2 careca de barba. Enquadramento: `camera-afastada.jpg`.
- Abertura ajoelhado com a cara no buraco, buraco com escada e deputado: `src-v8/` de `output/cartoon/pedreiro-DewO6BfBFjp-2026-12-24` (fora do git; pode não existir em outra máquina).
