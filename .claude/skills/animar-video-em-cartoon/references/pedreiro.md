# Pedreiro: personagem salvo

Aprovado em 24/12/2026. Usar em **todo** vídeo do pedreiro, sem redesenhar. O projeto já nasce com ele: `bash <skill>/scripts/novo_projeto.sh <P> <midia> pedreiro`.

## Os quatro cuidados (reforçados pelo usuário em 28/12/2026)

Valem para **todo** vídeo do pedreiro, desde a primeira versão. `node <skill>/scripts/conferir_pedreiro.mjs <P>` confere os quatro; resolver cada linha antes do render.

1. **Gancho no início.** Nos primeiros 1,5 s: três caras fortes seguidas e um gesto grande ligado à piada, com os dois em tela. No aprovado (`gancho-aprovado.jpg`) ele encara a câmera, cisma com o motoqueiro, arregala o olho e faz os chifres na palavra "gaia", enquanto o outro alisa a moto. O rascunho põe caras de partida: trocar pelo gesto da piada deste vídeo. O título não pode cobrir o gesto.
2. **Barulho da colher e de metal caindo** (lata, balde, ferramenta). Todo som desses no original tem a ação em cena, no mesmo segundo, e se ouve no vídeo pronto. Seguir "Colher e metal" abaixo.
3. **Caras fortes** (`pedreiro-caras-fortes.jpg`), dos dois personagens, trocando a cada fala.
4. **Os dois em tela, com a câmera afastada** (`camera-afastada.jpg`). Os dois de corpo inteiro o vídeo todo, com `...longe()`, p em 330 e s em 830. Zoom de 1,05 a 1,25 e até 1,35 no clímax. Em 29/12/2026 o usuário reclamou que os personagens estavam "muito próximos da câmera" e pediu como antigamente. Não usar `duo`, `medio` nem `perto`: ficaram só por causa dos exemplos antigos. De longe a cara precisa ser ainda mais forte e o gesto maior.

### Corpo e contato (aprovado em 30/12/2026, v6 do prefeito: "gostei do vídeo")

A primeira tentativa mudou só olho e boca e o usuário disse "não notei muita diferença": com a câmera afastada, detalhe de rosto não aparece. O que dá naturalidade é corpo, distância e toque. Ver `atuacao-natural.jpg` e copiar ideias de `assets/exemplo-prefeito/roteiro.ts`.

**Já vem pronto no modelo** (`atuacao.ts`, `BocaFala.tsx`), sem escrever nada: boca que muda de forma pelos sons do português, piscada irregular, olho antes do rosto e do corpo, mão em arco, quem ouve olha e reage 0,2 s depois da palavra forte, cabeça marca a palavra forte, tomada seguinte continua da pose anterior.

**O que o roteiro precisa pôr:**

1. **Toda fala mexe o tronco, com calma.** Escrever os valores normais: o modelo já reduz a 40% (`CALMA`) e deixa a passagem 1,6x mais lenta, porque em 30/12/2026 o usuário achou que os personagens estavam "se mexendo demais". Uma pose nova a cada 0,8 s ou mais; nada de `acena` nem câmera balançando. `export const CALMA = 0.6` no roteiro só se ele pedir mais movimento. Campos: `tronco` (inclina, graus), `qx` (quadril, px), `ag` (agacha; negativo estica), `om` (ombro sobe). `p` avança com `tronco` e `qx` positivos; `s` avança com negativos. Pergunta: 9 / 22 / 14. Susto para trás: -10 / -20. Riscar o chão: `ag: 54`. Nunca repetir a mesma pose por mais de 1,5 s.
2. **Preparar o gesto grande:** `arma(t)` abaixa antes e o corpo estica com `ag: -10` em `t`.
3. **Os dois andam:** `...anda(t, x)`. Aproximam na ameaça e no segredo, recuam no susto. Terminar a tomada no mesmo x em que a próxima começa (diferença menor que 200, senão vira corte).
4. **Contato pelo menos uma vez a cada 25 s**, ligado à piada. Primeiro o que o ator faz no original (a mão no ombro de quem filma vira `abraca`); depois os outros:

| Gesto | Uso | Distância e ordem |
| --- | --- | --- |
| Cutuca o peito com a colher, na sílaba forte | `...cutuca(t), recolhe(t + 0.32)` e `...levaCutucada(t)` | p 400, s 850, `ordem: ["s", "p"]` |
| O outro dá tapinha no ombro ("com certeza!") | `...tapinha(t)` no s e `...levaTapinha(t)` no p | p 400, `ordem: ["p", "s"]` |
| Mão no ombro do outro, para convencer | `...abraca(t)` e `...abracado(t)`; `...abraco` nas tomadas seguintes | p 400, s 735, `["s", "p"]` |
| Sacode pelo ombro | `...sacode(t)` e `...sacudido(t)` | igual ao anterior |
| Esquiva de braço aberto ou grito | `...esquiva(t)` no s | p 400, s 830 |
| Vira de costas, contrariado | `...viraCostas(a, b)` | sem fala dele no trecho |

5. **Um rosto não cobre o outro.** Câmera `longe(1.24, 0.04, 590)`. Quem escuta de perto se inclina pouco (`tronco` até 4) e põe a mão na orelha **de fora** (`r: [215, -190]`), nunca na frente do rosto. Gesto do `s` com a mão direita quando o pedreiro está perto.
6. **Adesivo mais alto quando estão perto:** `y: 290`; o quadro largo (ladeira) com `k: 0.66`, para não cobrir o cabelo.
7. **Todo contato tem som surdo:** em `efeitos_lista.py`, `p("tapinha no ombro", t, pano(), .42)`, `p("cutucada", t, pano(), .24)`, `p("passo", t, passo(), .14)`. Nada agudo, para não parecer a colher.
8. Susto de quem ouve em trecho sem voz: `boca: "pequena"`, senão parece fala.
9. O `s` começa de mão vazia; papel na mão só com `...papel`, e tirar (`...semPapel`) antes do `tapinha`, senão o papel tapa a boca do pedreiro.
10. As chaves de cada personagem ficam em ordem de tempo, também com gesto espalhado no meio.

`conferir_pedreiro.mjs` acusa `CORPO PARADO`, `POUCO CONTATO`, `ROSTO COBERTO` e `CHAVE FORA DE ORDEM`. O rascunho já põe corpo em toda fala e alguns contatos de partida: trocar pelos que combinam com a piada.

Os exemplos antigos (`exemplo-motoqueiro`, `exemplo-corolla`, `exemplo-toro`, `exemplo-escola`, `exemplo-pedreiro`) são de antes desta técnica. Copiar deles só desenhos; **nunca** o `Filme.tsx`, o `motor.ts` ou o `poses.ts`. Para trazer um personagem, copiar as partes do desenho para o `Boneco.tsx` do modelo; o único já pronto para trocar inteiro é o de `exemplo-prefeito`.

### Colher e metal

1. `analisar.py` já procura a colher também debaixo da voz (`achar_colher.py`, pela assinatura do metal). Lista vazia não prova que não há colher: no vídeo do motoqueiro o relatório veio vazio e havia 11 toques, e a v1 saiu sem nenhum.
2. Ver cada candidato nos quadros do original, a 12 ou mais por segundo. Batida vai para `BATIDAS`; metal caindo vai para `jogada(t, x, {toques: [...]})`.
3. `efeitos.py` soma sozinho o agudo **real** do original em cada batida e em cada toque da queda, para não sumir debaixo da voz. Não pôr `metal()` sintético por cima. Para outro volume, escrever as linhas `p("colher", t, real(t), volume)` ou `p("metal cai", t, real(t, .3), volume)` em `efeitos_lista.py`: elas substituem as automáticas.
4. Se cai uma lata ou um balde, e não a colher, desenhar o objeto em `Cenarios.tsx` e usar os mesmos segundos em `real(t, .3)`.
5. O analisador pode não marcar a queda. Se os quadros mostram a colher ou a lata caindo, medir os segundos no áudio: no vídeo do Corolla a queda em 94,25 s e quatro quiques não vieram no relatório.
6. Linha `<<< some` em `efeitos.py`: a batida ficou baixa debaixo da voz. Somar o toque real outra vez em `efeitos_lista.py`, com o nome `reforço colher` (outro nome que não `colher`, para não desligar as batidas automáticas): `a=int((t-.012)*SR);c=sosfilt(butter(4,[4500,15000],"bandpass",fs=SR,output="sos"),V[a:a+int(.17*SR)].mean(1));p("reforço colher",t-.012,c*np.linspace(1,0,len(c))**.5,1.1)`.
7. Candidato visto que não é colher: `conferir_pedreiro.mjs <P> vistos=59.51,100.56`. Em dúvida, dizer o segundo na entrega.

### Som no primeiro instante

Reclamação de 30/12/2026, no vídeo da Toro: "tem um barulho de colher, porém o pedreiro não bate a colher". A batida era em 0,00 s, com o começo cortado, e a busca não marcou.

1. `novo_projeto.sh` mede isso sozinho. Se imprimir `ENTRADA=0.4 s`, o áudio e o `original.mp4` do projeto já ganharam 0,4 s antes da batida: todos os segundos valem no tempo novo, sem somar nada. `ENTRADA=0.4` antes do comando força; `ENTRADA=0` desliga.
2. O gancho começa pelo gesto: ele levanta a colher durante a entrada e bate **no segundo impresso**. `BATIDAS = [0.4]` para o anel, ou `...bateLata(0.4)` com a lata tremendo, faíscas e "TIM!" (`batida-no-inicio.jpg`; a lata e o "TIM!" estão em `assets/exemplo-toro/Cenarios.tsx`). O outro só começa a falar depois.
3. Não pôr efeito sintético no primeiro segundo: confunde com a batida real. Reforçar com `p("colher na lata", t, real(t, .38), .75)`.
4. Som de "s" no início ("Essa", "Se") também é agudo e não é metal; a medida já separa. `COLHER NO GANCHO?` em `conferir_pedreiro.mjs` pede olhar os quadros; se for fala, `vistos=`.
5. A primeira palavra costuma vir esticada até 0,00 s e a boca abre antes da voz: conferir o começo dela em `palavras_brutas.json`.

### Ironia e gargalhada

Pedidos de 30/12/2026 (Sol rachando, `ironia-e-gargalhada.jpg`): "esse vídeo é cheio de ironias, quando ele fala que não gosta é porque eles gostam"; na gargalhada, "eles só rir e colocando a mão na barriga"; gargalhada sem som "não deve acontecer".

1. **Antes de escolher as caras, perguntar de cada frase: é ironia?** Ver o rosto do ator naquele segundo. Se for, a cara diz o contrário da fala: "nem gosto de café" sai com `apaixonado` no copo e `delicia` no gole, nunca com nojo. Caras: `fingido` (espanto falso), `coitado` (drama falso com sorrisinho), `pisca`, `malandro`, `delicia`, `seguraForte` em quem ouve.
2. **Achar onde os atores riem** (folha a 5 quadros por segundo nos trechos sem fala) e pôr em `RISADAS`: `["p", 13.84, 14.72]` com som nosso, ou `["p", 13.84, 14.72, "original"]` se a risada se ouve no áudio. Só fora das falas dele, de 0,7 a 1,7 s.
3. **Na gargalhada eles só riem:** nada de servir, beber ou andar. `...gargalha` com `...barriga` (mão direita na barriga); mão ocupada aperta o objeto na barriga (`r: [70, 290]`, punho). O gesto seguinte começa depois.
4. `PY <skill>/scripts/risadas.py <P>` gera a boca no ritmo do "ha ha", e `efeitos.py` mixa o som sozinho, na altura da fala, baixando a música. `tom=p:1.0,s:1.2` muda a voz de cada um. Mudou `RISADAS`, rodar de novo.
5. Fora de `RISADAS` o modelo fecha a boca de riso (vira sorriso de lado). `conferir_pedreiro.mjs` acusa `GARGALHADA MUDA` e `RISO SEM RISADA`.
6. A risada é CC BY 2.5: pôr na entrega a linha de crédito que `risadas.py` imprime.
7. **Balão de quem está pensando: só "?"** (`misterio`, em `exemplo-sol-rachando/Quintal.tsx`), com a mão no queixo. Não inventar o que ele imagina; um suco com picolé foi recusado.

### Gole no som, biquinho e gogó

Pedidos de 31/12/2026 (Ressaca, `gole-e-gogo.jpg`): o barulho de beber do original tem que ser o boneco bebendo no mesmo segundo, com biquinho, ênfase no rosto e o gogó mexendo na engolida.

1. **Achar os três sons** no trecho sem fala, porque o relatório não marca: espectro (`ffmpeg -ss A -t D -i original.mp4 -lavfi "volume=14dB,showspectrumpic=s=1600x420:stop=6000" x.png`) e quadros a 15 por segundo. Gole = chiado com bolhas; estalo do lábio = risco curto, uns 0,5 s depois; engolida = baque grave, uns 1,1 s depois.
2. **Copo parado na boca não é beber.** O copo fica no peito, sobe uns 0,35 s antes, encosta no som, o café desce no copo durante o som e a bochecha fica cheia até a engolida.
3. **Som real, sem efeito nosso por cima:** em `efeitos_lista.py`, `p("gole real", 1.9, orig(1.9, 2.27), 3.2)`, e o mesmo para o estalo e a engolida. Tirar dali cutucada, susto e grilo: passam para depois da engolida.
4. **Biquinho pequeno**, cor perto da pele (`Biquinho`). A versão grande e vermelha foi recusada: "muito exagerada".
5. **Gogó só na engolida** (`Gogo`, `queixoAlto`): o queixo levanta e mostra o pescoço, o gogó aparece no meio dele, sobe, desce e some. Fixo ou na gola da camisa foi recusado: "mal feito".
6. **Close no rosto** nesse trecho: `cam: [345, 775, 4.3], ate: [345, 770, 4.8]` numa tomada só dele, que abre de novo depois da engolida. É exceção à câmera afastada.

Código em `assets/exemplo-ressaca/`: segundos em `GOLE`, `BICO` e `ENGOLE` do `roteiro.ts`, copo em `Elenco.tsx`, pose do copo em `copoBico`.

### Ênfase na fala forte

A frase que resume a piada ("Não tem limite", mesmo vídeo) ganha tomada própria: close no rosto, legenda `"grito"` com a vogal esticada como no som ("limiiiite!"), a mesma palavra esticada em `palavras_brutas.json` para a boca acompanhar, olho fechado e cabeça balançando. Uma ou duas por vídeo. `alinhar_falas.py` pode desfazer a palavra esticada: conferir se rodar de novo. Nenhuma outra mudança (preto e branco, efeito) cai em cima dela.

O segundo do preto e branco do original se mede, não se estima pelas folhas: `ffmpeg -ss A -t D -i original.mp4 -vf "signalstats,metadata=print:key=lavfi.signalstats.SATAVG:file=-" -f null -`; é onde a saturação despenca. Se o original termina em risada, **os dois** riem, também o que levou a pior.

### Boca mexendo sem som

Reclamação de 30/12/2026: "ele ficar abrindo a boca sem falar nada". O ator resmungava a frase de costas, 27 dB abaixo das outras falas: existia, mas não se ouvia no celular, e era a piada.

1. `levantar_falas.py` acha a fala muito mais baixa que as outras, limpa o fundo e levanta só o trecho. Rodar depois das legendas prontas e antes de `juntar_final.py`; mudou legenda ou palavra desse trecho, rodar de novo.
2. Conferir no espectro ou nos quadros se é fala mesmo. Se for só passo ou vento, apagar a legenda e as palavras: a transcrição inventou.
3. Em fala baixa os segundos das palavras vêm errados. Acertar pelos sons de "s" e pelas vogais, e pôr o gesto da piada na palavra certa.
4. Fala que deve continuar baixa (cochicho de propósito): `nao=88.4`. Nesse caso usar boca pequena e corpo curvado.
5. `TROCADO?` de `conferir_falas.py` num trecho levantado pode ser efeito da limpeza: decidir pela imagem e pelo volume (quem filma está perto do microfone e nunca sai baixo).

### Voz saindo com a boca parada

O contrário do item acima, e mais grave: três reclamações em 31/12/2026. Seguir "Boca que mexe em toda fala" no `SKILL.md`, com `conferir_boca.py` antes do render e `folha_boca.py` depois.

### Escarrada, colher e resposta curta que passam batido

Em 30/12/2026, no vídeo do prefeito, o usuário cobrou três vezes: duas escarradas com cuspida, 6 das 8 batidas da colher e um "Ô!" do pedreiro que estava na boca do prefeito. O relatório veio sem nada disso. **Relatório vazio não prova que não há.**

1. Rodar `PYVOZ <skill>/scripts/segunda_busca.py <P>` depois de pôr em `BATIDAS` as batidas certas e ver todas as folhas de `analise/busca/`. Entrou batida nova: rodar de novo. A maioria dos `COLHER?` é falsa; vale só com a colher encostando na mão no quadro.
2. **Escarrada por baixo da fala do outro.** Quem filma fala e o ator puxa o catarro calado, de lábio puxado, e logo vira o rosto ou as costas e cospe. Olhar todo trecho em que ele se vira. Em dúvida: `segunda_busca.py <P> --trecho 84 86` dá o espectro e os quadros. Escarrada é chiado cheio e contínuo de 0,3 a 0,9 s; batida é risco vertical com linhas horizontais que ficam soando. A busca também perde caso (achou 3 de 4 conhecidas; a outra só veio no `analisar.py`).
3. Cuspida coberta pela voz: usar `cospeEsq(t)` se ele cospe para longe do outro, e somar em `efeitos_lista.py` o som real de outra cuspida do mesmo vídeo. Se o segundo foi estimado, dizer na entrega.
4. **Resposta curta colada na fala** ("Fala, pedreiro!" / "Ô!" / "Aqui vai ser..."). Depois de todo chamado ou pergunta, procurar a resposta do ator nos quadros a 30 por segundo: boca aberta é ele falando, mesmo que a transcrição emende tudo ("É aqui que vai ser"). A resposta ganha dono, legenda (`"grito"` se durar menos de 0,4 s, para dar para ler) e gesto grande.
5. `TROCADO?` nunca vai para a entrega como dúvida: resolver na boca do ator. O render para enquanto houver um; se estiver certo, `conferir_falas.py <P> vistos=<segundos>`.
6. Palavra curta e isolada na transcrição ("É", "a") perto de silêncio pode ser batida ou escarrada: no mesmo vídeo o "É" de "É pra terminar?" era a colher e adiantava legenda e boca em 0,6 s.

Como ficou: `escarrada-e-resposta.jpg`.

## Economia

1. Não ler `Boneco.tsx`, `Bocas.tsx`, `BocaFala.tsx`, `atuacao.ts`, `motor.ts` nem `Filme.tsx`: já estão prontos. Ver `pedreiro-caras-fortes.jpg`, `pedreiro-caras.jpg` e `pedreiro-gestos.jpg` (nesta pasta) e escolher pelo nome.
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
| Bate a colher na lata | `bateLata(t)` | `...agacha`, p em 330 e a `Lata` de `exemplo-toro` à esquerda |
| Escarra | `escarra(início, fim)` | `longe(1.25)` |
| Cospe | `cospe(t)` | `CUSPIDAS = [cuspida(t, x)]` e `reageCuspe(t)` no outro |
| Cospe para a esquerda, longe do outro | `cospeEsq(t)` | `CUSPIDAS = [cuspidaEsq(t, x)]` |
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

Quem não está falando fica de boca fechada enquanto há voz: `calada()` em `motor.ts` troca sozinha a boca aberta de espanto; a de riso vira sorriso de lado, para a ironia não sumir. A cara forte de quem ouve vem do olho, da sobrancelha e do corpo. Resposta curta de quem filma ("Dois.", "Como é que fica?") tem dono e legenda próprios.

## Encaixe de fala e gesto

Pedido em 24/12/2026: mais atenção ao encaixar as falas quando há "é!", escarrada, cuspida e outros gestos. Cada som tem um dono só: ou é fala (boca e legenda) ou é gesto (cara e corpo).

1. Fazer a ordem do trecho antes de animar, com os segundos: fala → escarrada → fala → cuspida. A transcrição costuma esticar a palavra vizinha por cima do gesto ou engolir a fala curta ao lado dele.
2. A fala acaba **antes** da escarrada ou da cuspida e a próxima só começa **depois**. A legenda também: dividir a frase em duas se o gesto cai no meio dela.
3. No gesto, a boca é do gesto. O modelo já trava a boca em `ronco`, `cuspe` e `morde` (o `bico` cede para a fala), e `preparar_dados.py` corta a palavra que passa por cima (linhas `ENCAIXE`). Linha com `<<<`: a palavra inteira caiu dentro do gesto; um dos dois segundos está errado, ver nos quadros.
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

- **Um cenário só, o vídeo todo.** O lugar citado na fala (ladeira, consultório, obra parada) vira adesivo em cima da cabeça. Levar os dois para cada lugar foi testado e recusado em 30/12/2026 ("não gostei das mudanças de cenários"). Não propor de novo.

- `terreno` (obra com muro do @anima.nos) já vem pronto. `Escola modo="giz" | "pronta"` também.
- Adesivos de `BALOES`: `relogio`, `particular`, `festa`, `gabinete`, `presente`, `faculdade`, `anos`, `meses`.
- Placa de obra, lousa, faixa de inauguração, obra parada, mato com cabra, chuva de dinheiro e pôr do sol: copiar de `assets/exemplo-escola/Cenarios.tsx`. Vídeo completo aprovado: `assets/exemplo-escola/roteiro.ts`.
- Motoqueiro, moto que treme e solta "TÁ!" e quintal com muro: `assets/exemplo-motoqueiro/`, vídeo completo aprovado em 28/12/2026, com gancho e efeitos. Boa referência de atuação; a câmera dele é mais perto que o padrão atual.
- Dono do Corolla: `assets/exemplo-corolla/`, roteiro completo de 29/12/2026 com efeitos, sem o MP4. É a **referência de enquadramento** e exemplo de atuação com a câmera afastada. Para reaproveitar um desenho, copiar o trecho e trocar os segundos: em `Cenarios.tsx`, caixa de tomada que solta faísca, abre e guarda o celular, carro que estaciona, auréola, coração que cresce e estoura, garagem riscada a giz e adesivos de amante, esposa, menino e iPhone; em `Boneco.tsx`, três versões de dono em `ESTILO.k`: 0 polo e óculos na cabeça, 1 coroa enxuto, 2 careca de barba. Enquadramento: `camera-afastada.jpg`.
- Dono da Toro: `assets/exemplo-toro/`, 30/12/2026, sem o MP4. Tem lata que vibra, entala e tomba, picape que chega, incha e murcha, placa com o arroba, dono de boné e colete (`ESTILO.k` 1) e **chifres** que crescem na cabeça (`chif` na pose: copiar também `motor.ts` e `poses.ts`). O `PRE` desse exemplo é o jeito antigo de dar a entrada: não copiar, `novo_projeto.sh` já resolve.
- Prefeito: `assets/exemplo-prefeito/`, v6 aprovada em 30/12/2026, sem o MP4. É a **referência de atuação** (corpo e contato), com `efeitos_lista.py`. Desenhos: prefeito de faixa, em campanha ou coronel (`ESTILO.k` 0, 1, 2), hospital que sobe e murcha, risco de giz no chão, ossos, auréola e adesivos de senha, ladeira, verba, médico e crachá.
- Sol rachando: `assets/exemplo-sol-rachando/`, v6 de 30/12/2026, sem o MP4, com `efeitos_lista.py`. É a **referência de ironia, gargalhada e movimento calmo**. Copiar os arquivos por cima do modelo, junto com o `motor.ts` dele (`il` e `ir`: objeto em cada mão). Desenhos: pedreiro de folga (regata, bermuda e chinelo), moreno de cabelo cacheado e mais duplas em `ESTILO.k` (`Elenco.tsx`), garrafa de café, copo que enche (`ENCHE`, `JATOS`), sol com cara, chão que racha, caixa d'água com o arroba, ondas de calor, bananeira, noite com lua (`NOITE`) e preto e branco (`PB`).
- Ressaca: `assets/exemplo-ressaca/`, v5 de 31/12/2026, sem o MP4, com `efeitos_lista.py`. É a **referência de gole e de ênfase**. Copiar os arquivos por cima do modelo, junto com o `motor.ts` dele. Desenhos: personagem sentado no banco (`P0`: `pernas: "livre"` e `y: 852`), olheiras, garrafa de cerveja, garrafas vazias, mangueira, nuvem brava que solta raio (`NUVEM`, `RAIO`), chamuscado com fumaça, estrelas de tontura (`TONTO`) e letreiro "SLUUURP!".
- Pai e filho no carro: `assets/exemplo-pai-filho/`, v5 de 31/12/2026, sem o MP4, com `efeitos_lista.py`. É a **referência de fala sincronizada** (`palavras_brutas.json` com respostas por cima da fala do outro) e de cena **sentada com câmera parada** (`PARADA`). Copiar os `.tsx` e o `roteiro.ts` por cima do modelo. Desenhos: carro visto de frente com volante, cinto e arroba no para-brisa, fachada de escola, lousa, bilhete de suspensão (`Carro.tsx`), pai de cavanhaque e filho de uniforme (`Elenco.tsx`). Rosto de criança não leva vinco: no `Filme.tsx`, `if (q === "s") { p.boch *= 0.15; p.ruga *= 0.2; }`.
- Abertura ajoelhado com a cara no buraco, buraco com escada e deputado: `src-v8/` de `output/cartoon/pedreiro-DewO6BfBFjp-2026-12-24` (fora do git; pode não existir em outra máquina).
