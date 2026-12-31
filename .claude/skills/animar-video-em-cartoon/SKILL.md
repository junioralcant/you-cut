---
name: animar-video-em-cartoon
description: Turns a sketch into a vertical 2D cartoon video (Reels, 1080x1920) in Remotion, keeping the original audio, with SVG characters, lip sync per word, per-second acting, two full-body characters interacting in one main setting that changes with the dialogue (walls rising, doors appearing, thought bubbles) or alternating close shots, captions coloured by speaker and the @anima.nos handle painted into the scenery. Creates the project from a template, transcribes the audio, checks every caption against the speech and every speaker by voice timbre, previews frame sheets, renders and verifies the MP4. Use when the user sends a video or audio and asks to recreate it as an animation or cartoon, asks for a new episode for anima.nos, or asks for an original cartoon sketch with recorded or generated voices. Don't use for King Quest platform demos (use editar-video-da-plataforma, in the app–questions repository), for 3D motion ads, for avatar videos or for cutting existing footage.
---

# Animar vídeo em cartoon

Resultado: MP4 1080x1920, 30 fps, com personagens em SVG que falam em sincronia com o áudio.

| Formato | Como é | Quando usar |
| --- | --- | --- |
| `aberta` (padrão) | os dois de corpo inteiro e longe da câmera, interagindo num cenário só, que se transforma conforme a fala | sempre, salvo pedido contrário; aprovado em 22/12/2026 (vídeo do Astra) |
| `alternado` | um personagem grande por tomada, com troca de lugar | quando o usuário pedir personagens grandes ou closes; aprovado antes (vídeo do sargento) |
| `pedreiro` | cena aberta com o pedreiro já desenhado, com caras e gestos prontos | **todo vídeo do pedreiro**; ler `<skill>/references/pedreiro.md` antes e não redesenhar |

`<skill>` = `.claude/skills/animar-video-em-cartoon`. `<P>` = `~/Documents/YouCut/output/cartoon/<tema>-<AAAA-MM-DD>` (fora do git; projetos até 24/12/2026 estão em `~/Documents/king-quest-videos/cartoon-*`). `PY` e `PYVOZ` = os Pythons impressos na Etapa 1. Os scripts terminam com `... OK` ou `ERRO`; `SUSPEITO`, `TROCADO?` e `incerto` pedem revisão.

## Caminho rápido (vídeo do pedreiro)

**Sempre lembrar**, porque o usuário cobra em todo vídeo: gancho com cara e gesto no primeiro segundo e meio; som de metal em 0,00 s com o gesto em cena; nenhuma boca mexendo sem fala audível **e nenhuma voz saindo com a boca parada** ("Boca que mexe em toda fala"); barulho da colher e de lata ou metal caindo; escarrada e cuspida; barulho de beber com o boneco bebendo naquele segundo ("Gole no som, biquinho e gogó"); close na frase que resume a piada; resposta curta ("Ô!") na boca certa; um cenário só; caras fortes; **corpo que se mexe com calma e os dois se tocando** ("Corpo e contato"); cara de ironia quando a frase é ironia e gargalhada sempre com som ("Ironia e gargalhada"); os dois em tela, de corpo inteiro e com a câmera afastada (`longe()`). Ver "Os quatro cuidados" em `pedreiro.md`.

Usar este caminho no formato `pedreiro`; ele substitui as Etapas 2 e 3 e dá o ponto de partida da Etapa 4. Medido em 24/12/2026 contra os dois vídeos aprovados: quem fala certo em 112 de 114 legendas, 19 das 20 batidas achadas e a outra na lista "a conferir".

1. `PY <skill>/scripts/analisar.py <P> <PYVOZ>` (cerca de 25 s por vídeo de 110 s): transcreve, separa vozes, recupera falas perdidas e acha batidas, escarrada, cuspida e objeto de metal caindo (com os quiques). Ler só o que ele imprime e a folha `analise/suspeitos.jpg`.
2. Cuspida pode ser muda: a folha já traz os quadros depois da escarrada. Olhar as folhas `quadros_*.jpg` uma vez para achar o que não faz som: colher jogada, riso, apontar, cochichar, tomar o papel.
3. `python3 <skill>/scripts/rascunho.py <P> cospe=14.3 joga=64.44 levanta=67.2 riso=53.1-54.1 aponta=54.1 cochicha=94.6 "titulo=12.4:Texto da tag"` escreve `src/roteiro.ts` inteiro, com legendas, cortes, câmera, caras, gestos, título e fecho "dá like". Valor informado troca o do relatório; vazio apaga (`escarra=`). Não sobrescreve roteiro já editado.
4. Corrigir em `src/roteiro.ts` as legendas (primeiro as `// CONFERIR`; o resto também é transcrição automática), acrescentar cenário e adesivos e trocar as caras nos momentos fortes da piada. O rascunho acerta o tempo, não o humor: as caras vêm em rodízio.
5. **Boca na hora da voz** (obrigatório): com `LEG` pronto, `PYVOZ <skill>/scripts/alinhar_falas.py <P>`. Repetir se o texto ou o tempo de uma legenda mudar. `DUVIDA` = o texto não casa com o som: rever a legenda.
   **Encaixe de fala e gesto** (obrigatório): rodar `PY <skill>/scripts/preparar_dados.py <P>` e `PY <skill>/scripts/conferir_encaixe.py <P>` e resolver cada linha como em "Encaixe de fala e gesto" de `pedreiro.md`. Repetir sempre que `LEG`, palavra ou gesto mudar.
   Depois, **quem fala, a cada 0,1 s** (obrigatório): `PYVOZ <skill>/scripts/conferir_falas.py <P>`, como em "Fala na pessoa certa".
   E **a boca mexe em toda fala** (obrigatório): `python3 <skill>/scripts/conferir_boca.py <P>`, até dar `BOCA OK`. O render não sai sem isso.
6. **Fala resmungada** (obrigatório): `PY <skill>/scripts/levantar_falas.py <P>` acha fala baixa demais para ouvir e levanta só ela; depois `preparar_dados.py` de novo. Ver "Boca mexendo sem som" em `pedreiro.md`.
   **Gargalhada**: preencher `RISADAS` e rodar `PY <skill>/scripts/risadas.py <P>`, como em "Ironia e gargalhada" de `pedreiro.md`.
   Rodar `PY <skill>/scripts/juntar_final.py <P>`: põe o áudio "dá like" sob a joinha do fecho.
7. **Segunda busca** (obrigatório): `PYVOZ <skill>/scripts/segunda_busca.py <P>` e ver as folhas de `analise/busca/`. Acha escarrada debaixo da fala do outro e colher sob a voz, que o relatório perde. Ver "Escarrada, colher e resposta curta que passam batido" em `pedreiro.md`.
   Rodar `node <skill>/scripts/conferir_pedreiro.mjs <P>` (obrigatório) e resolver cada linha: gancho, colher, metal caindo, som no primeiro instante, fala baixa, corpo parado, falta de contato, rosto coberto, rosto sozinho, câmera perto, caras fracas, luz e efeitos.
8. Prévia, com quadros em 0,1, 0,6, 1,0 e 1,4 s para ver o gancho, e seguir da Etapa 5. `comparar_lado_a_lado.sh` e `folha_boca.py` (uma vez por personagem que aparece no original) continuam obrigatórios, no fim, com o MP4 pronto.

Economia: não reler scripts nem o `Boneco.tsx`; uma folha de prévia por rodada, só com os segundos alterados; quadros em tamanho grande só para o que estiver em dúvida.

## Procedimento

**Etapa 1: Preparar**

1. Rodar `bash <skill>/scripts/preparar_ambiente.sh`. Com menos de 2 GB em `LIVRE`, avisar o usuário.
2. Definir o áudio:
   - Vídeo ou áudio enviado: usar o som original, sem alterar.
   - Esquete original sem áudio: escrever o roteiro, aprovar com o usuário e pedir a gravação ou gerar as vozes. `~/Documents/king-quest-videos/cartoon-pov-2026-12-22/` tem `vozes.py` (edge-tts, só provisório) e `audio.py` (mixagem e efeitos) como ponto de partida. Voz gerada nunca pronuncia "ti/di" com T/D seco. O áudio mixado segue o mesmo fluxo.
3. Rodar `bash <skill>/scripts/novo_projeto.sh <P> <midia> aberta` (ou `alternado`; vídeo do pedreiro: `pedreiro`).

**Etapa 2: Entender a cena**

1. Ver todas as folhas `<P>/analise/quadros_*.jpg` (1 quadro por segundo). Anotar por segundo: lugar, quem aparece, gesto, expressão, objeto na mão e cortes.
2. Rodar `PY <skill>/scripts/transcrever.py <P>`. A transcrição erra em fala rápida; é rascunho.
3. Personagem que no original é só voz (quem filma) ganha corpo e contraplano próprio.

**Etapa 3: Legendas e vozes (antes de animar)**

1. Preencher `LEG` em `<P>/src/roteiro.ts`: `[início, fim, quem, "texto"]`, com `"grito"` como quinto item no clímax. Os quatro primeiros itens ficam na mesma linha, entre aspas duplas. Uma frase curta por legenda, sem sobrepor. `LEG` é a única fonte de quem fala: dela saem a cor e a boca.
2. Rodar `python3 <skill>/scripts/roteiro_leg.py <P>` e corrigir os tempos.
3. Rodar ao mesmo tempo:
   - `PYVOZ <skill>/scripts/conferir_vozes.py <P>`
   - `PY <skill>/scripts/conferir_legendas.py <P> 1/2` e `... 2/2` (cerca de 1 s por legenda)
4. Resolver cada aviso:
   - `TROCADO?`: vale o timbre, não o sentido da frase. Trocar quem fala e reler o diálogo. Exige que a maioria dos rótulos já esteja certa.
   - `SUSPEITO`: rodar `PY <skill>/scripts/pontuar_hipoteses.py <P> <ini> <fim> "texto A" "texto B"` com as leituras possíveis. Diferença menor que 3 não decide.
   - "pro/para" e "tava/estava" não são erro: manter a forma falada.
5. Guardar o que continuar incerto, com o segundo exato, para perguntar na entrega. Não afirmar que ouviu o áudio.
6. Rodar `PYVOZ <skill>/scripts/alinhar_falas.py <P>` (o tempo do Whisper abre a boca antes da voz) e depois `PY <skill>/scripts/preparar_dados.py <P>`. **Repetir sempre que `LEG` mudar**, senão a boca fica no personagem antigo.
7. Rodar `PY <skill>/scripts/conferir_encaixe.py <P>` e resolver cada `VOZ SEM BOCA`: até um "é!" de 0,2 s precisa de boca e legenda.

8. Rodar `PYVOZ <skill>/scripts/conferir_falas.py <P>` e resolver como em "Fala na pessoa certa".

### Fala na pessoa certa

Reclamação de 26/12/2026: "falas desencontradas". Três falas curtas saíram na boca errada e quatro legendas entraram antes da voz, e todas as outras conferências tinham passado. `conferir_vozes.py` dá uma nota só por legenda e não vê a troca de pessoa no meio dela. `conferir_falas.py` mede a voz a cada 0,1 s (cerca de 30 s) e grava em `analise/falas/` uma folha do original por ponto.

| Linha | O que fazer |
| --- | --- |
| `TROCADO?` e `DUVIDA` | Abrir a folha: quem mexe a boca ali é quem fala. Se o rosto estiver pequeno, repetir com `--recorte x,y,largura,altura` (frações do quadro, ex.: `.45,.13,.34,.24`). Se for outra pessoa, dividir a legenda, dar a cada um a sua parte e acertar as palavras em `palavras_brutas.json` |
| `ADIANTADA legenda` | Começar a legenda no segundo informado |
| `ADIANTADA boca` | Rodar `preparar_dados.py` de novo; se continuar, corrigir a palavra |
| `ATRASADA` | A fala de um passa por cima da legenda do outro: corrigir o fim ou o dono |

- Sílaba repetida, fala de menos de 0,5 s e trecho que o Whisper traduz de um jeito diferente a cada vez são os pontos que mais erram. Transcrição estranha no meio de uma frase ("olha, não faça") costuma ser a outra pessoa falando.
- `DUVIDA` pode ser alarme falso (riso, grito, batida, vozes juntas); só descartar depois de ver a boca. Não descartar por fazer sentido no texto. O que sobrar vai para a entrega, com o segundo.
- Ao mudar o dono de uma fala, mudar também o corte da câmera, a cara e o gesto daquele segundo: quem fala está em tela e é quem se mexe.
- `renderizar.sh` e `emendar.sh` param com `ERRO` se as falas mudaram depois da última conferência. Param também enquanto houver `TROCADO?` sem resolver: corrigir o dono ou, visto que está certo, rodar com `vistos=<segundos>`. `DUVIDA` não para o render, mas precisa ser vista.

### Boca que mexe em toda fala

Em 31/12/2026 (pai e filho no carro) o usuário reclamou três vezes: "sai o áudio, mas a boca da criança não mexe". Duas versões saíram com defeito porque as conferências só viam se a boca estava **aberta**, nunca se ela **mexia**, e ninguém olhou o MP4 de perto. Causas, já corrigidas no modelo `pedreiro`: cara de "pensando" que travava a boca em bico; fala baixa com ruído de carro, que segurava a boca meio aberta por até 1,5 s; número com algarismo ("35") sem boca.

1. **Antes do render:** `python3 <skill>/scripts/conferir_boca.py <P>` (1 s). `PRESA`: trocar a cara ou o gesto daquele segundo. `TRAVADA` e `PARADA`: a palavra está esticada ou fora do lugar; acertar o tempo. `FECHADA`: a palavra não cobre a voz. Só usar `vistos=<segundos>` depois de olhar o quadro.
2. **Fala que falta.** Voz de criança ou fala baixa some debaixo da voz do outro, e a transcrição e o timbre só enxergam a mais alta. Depois de cada pergunta ou bronca, olhar a boca de quem **ouve** nos quadros do original, a 15 por segundo ou mais: se ela mexe, procurar a resposta ("Foi, pai"). Nenhum script achou essa; foi o usuário que ouviu.
3. **Palavra acertada à mão** em `analise/palavras_brutas.json` leva o dono como quarto item: `["Foi,", 1.66, 1.86, "s"]`. Assim ela pode cair por cima da fala do outro, e nem `preparar_dados.py` nem `alinhar_falas.py` mexem nela. As duas legendas não se sobrepõem: a resposta curta primeiro, a outra logo depois.
4. **Depois do render:** `PYVOZ <skill>/scripts/folha_boca.py <P> <mp4> s` (10 s por minuto de vídeo; repetir com `p`). Abrir **todas** as folhas de `out/boca/`: ator em cima, boneco embaixo, a cada 0,1 s (`references/boca-ator-e-boneco.jpg`). Boca igual em 4 ou mais quadros seguidos da mesma fala é defeito. Rosto em outro lugar da tela: `ator=` e `boneco=`.
5. Olhar também os `VER` que ela lista: o ator mexe a boca e não há palavra dele. A maioria é riso ou espanto; o resto é fala que faltou.
6. **Criança ou rosto pequeno:** `BOCA = {s: 1.2}` em `roteiro.ts` aumenta a boca só enquanto fala.
7. Reclamação de fala do usuário: medir o **vídeo inteiro**, não só o segundo que ele citou, antes de mandar outra versão.

**Etapa 4: Elenco, cenário e atuação**

1. Ler `<skill>/references/regras-aprovadas.md` (correções já pedidas pelo usuário; vale mais que os outros) e `<skill>/references/atuacao.md` (poses e limites do boneco). No formato `aberta`, ler também `<skill>/references/cena-aberta.md`, que vale mais que o outro onde os dois divergirem, e montar a tabela fala → mudança do cenário antes de animar.
2. Adaptar em `<P>/src/`: `Boneco.tsx` (roupa, cabelo, pele, acessório), `Cenarios.tsx` (lugares) e `roteiro.ts` (`aberta`: `CONFIG`, `TOMADAS`, `MUDANCAS`, `BALOES`, `EFEITOS`; `alternado`: `CONFIG`, `ELENCO`, `TOMADAS`, `EFEITOS`). Nunca editar `assets/` para um vídeo específico.
3. Reproduzir o jeito do ator: ver de perto o rosto dele nos quadros do original (deboche, desconfiança, espanto) e usar as expressões prontas de `cena-aberta.md`. Gesto repetido que faz som (bater um objeto, estalar) entra em **todas** as ocorrências, no segundo medido no áudio. Pedreiro: colher no anel, escarrada, cuspida e objeto jogado no chão seguem `regras-aprovadas.md`.
4. O vídeo sempre abre com o personagem principal de frente, com o rosto visível, mesmo que no original ele comece de costas (`costas: true` só depois da abertura). Exceção: quando a posição do ator na abertura é a piada (cara dentro do buraco), seguir o original, sem rosto de cabeça para baixo. Pose de abertura fora do comum (deitado, pendurado, caindo): mandar uma folha com 4 a 6 posições em imagem para o usuário escolher antes de animar.
5. Criar personagens próprios: roupa e gesto podem lembrar a cena, sem copiar personagem de outro estúdio nem fazer caricatura reconhecível de pessoa real.
6. Assinatura: `<Assinatura>` em **todos** os cenários, como tinta gasta na parede. Sem arroba de terceiros na imagem. Se o original tem tag de título no início, repetir o texto e tirar no mesmo segundo (`TITULO`). O arroba do fecho entra junto com o último gesto, não numa tela depois dele.

**Etapa 5: Prévia**

1. Rodar `(cd <P> && npx tsc --noEmit -p .)`.
2. Rodar `node <skill>/scripts/quadros.mjs <P> <P>/out/previa.jpg 7 <t1> <t2> ...`, com pelo menos um segundo por tomada mais o meio dos gestos. Até 21 quadros por folha.
3. Conferir: quem fala está em tela e é quem mexe a boca; mão e cotovelo naturais; rosto livre da legenda; textos entre y 270 e y 1540, a faixa que a interface das redes não cobre; arroba inteiro dentro do quadro e não coberto na maior parte das tomadas; nada de texto sobre texto.
4. Corrigir e repetir até passar.

**Etapa 6: Render e entrega**

1. Rodar `bash <skill>/scripts/renderizar.sh <P> <P>/out/base-v<N>.mp4`. A entrega vai para `~/Desktop/<nome>-<AAAA-MM-DD>-v<N>.mp4`, sempre com número novo; os scripts não sobrescrevem.
2. Pôr os efeitos sonoros: `<P>/efeitos_lista.py` e `PY <skill>/scripts/efeitos.py <P> <base.mp4> <saida.mp4>` (ver `regras-aprovadas.md`). O arquivo entregue é o que sai daqui; renderizar antes para `<P>/out/`. A linha `VOLUME` mede o resultado: não aumentar o som depois com `volume=`, que estoura o pico.
3. Rodar `folha_boca.py` ("Boca que mexe em toda fala") e `comparar_lado_a_lado.sh <P> <mp4>` e corrigir todo gesto do ator que faltar no cartoon. Extrair de 10 a 16 quadros **do MP4 final** e ver a folha, incluindo cada trecho alterado e a tela final.
4. Abrir com `open` e responder em português, com o caminho do arquivo, o que mudou e as falas incertas com o segundo.
5. Áudio ou roteiro de terceiro: lembrar uma vez de pedir autorização ao autor e dar o crédito na legenda do post.
6. Antes de uma nova versão, copiar `src` para `src-v<N>` e continuar em `src`.
7. Correção que só muda um trecho: `bash <skill>/scripts/emendar.sh <P> <base.mp4> <saida.mp4> <início> <fim>` refaz só aqueles segundos e copia o resto e o som. Mudança em boneco, cenário ou `CONFIG` que aparece no vídeo todo: `renderizar.sh`. Nos dois casos, repetir os itens 2 e 3.

## Error Handling

- **`delayRender "fontes"`**: a fonte precisa estar embutida em `src/fontes.ts`; não voltar para `staticFile`. Se persistir, é computador carregado: repetir o mesmo `renderizar.sh`, que continua dos trechos prontos em `out/trechos-*` e roda um por vez quando a carga está alta.
- **Render interrompido** (sessão caiu, computador reiniciou): repetir o mesmo comando. O MP4 final só aparece com todos os quadros conferidos; arquivo dentro de `out/trechos-*` não serve para entrega.
- **Baixando o Chrome Headless**: o comando do Remotion rodou fora do projeto. Rodar dentro de `<P>`.
- **`pyannote ausente`** (`PYVOZ` vazio): pular `conferir_vozes.py` e `conferir_falas.py`, conferir a boca de cada fala curta nos quadros, renderizar com `SEM_VOZES=1` e avisar que quem fala foi definido só por sentido e imagem.
- **`SEM SOM` ou "legenda sem palavra"**: o tempo da legenda está errado ou a transcrição perdeu a fala. Acrescentar a palavra em `<P>/analise/palavras_brutas.json` e repetir `preparar_dados.py`.
- **"As falas estão desencontradas da boca"**: conferir primeiro se rodou `alinhar_falas.py`; depois o dono de cada fala ("Fala na pessoa certa"). O som do MP4 nunca foi a causa.
- **Boca parada com som**: no `pedreiro`, seguir "Boca que mexe em toda fala". Nos formatos `aberta` e `alternado`, `conferir_boca.py` não mede: ver a boca de cada fala na folha de `folha_boca.py`; o corte de volume é 0,012 em `falando()` de `motor.ts`, baixar se o áudio for fraco.
- **`src/voz.json` não existe** (projeto criado antes de 31/12/2026): rodar `preparar_dados.py` de novo. Para usar o motor novo num projeto antigo, copiar `atuacao.ts`, `Filme.tsx` e `riso.json` de `assets/pedreiro/`.
- **Print do usuário não abre** (`TemporaryItems/NSIRD_screencaptureui...`): o macOS já apagou o arquivo. Procurar antes capturas do mesmo minuto na Mesa (`ls -t ~/Desktop/Captura*`): a barra do QuickTime mostra o quadro (quadro ÷ 30 = segundo). Sem elas, pedir para salvar na Mesa ou dizer o segundo do vídeo; não adivinhar em silêncio.
- **Alguns segundos errados no render**: no `alternado`, conferir se há chave com `corte: true` no início da tomada; sem ela, a pose desliza da anterior. No `aberta` o corte é automático: conferir se os segundos das chaves estão dentro da tomada.
