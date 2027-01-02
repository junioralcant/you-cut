---
name: video-ciencia-curiosidade
description: Creates original vertical science and curiosity videos (Reels, Shorts, TikTok, 1080x1920, up to 2 minutes) for @anima.nos in the approved 2D cartoon style of the Ponte Rio-Niterói video, with a strong first-second hook, the deep male Google narration (Algieba), word-by-word captions, animated diagrams, the mute bricklayer as a small helper, an original soundtrack with sound effects and the "dá like" ending. Researches and checks the facts, writes the script, generates the voice, animates in Remotion, mixes, renders and verifies the MP4. Use when the user asks for a science, engineering, history, nature or trivia video, an explainer about how something works, or a video like the Ponte Rio-Niterói one. Don't use for bricklayer sketches or for redrawing an existing video with its own audio (use animar-video-em-cartoon), for Encanto Variedades sales videos (use video-encanto-variedades), for 3D or avatar videos, or for cutting existing footage.
---

# Vídeo de ciência e curiosidade

Resultado: MP4 1080x1920, 30 fps, até 2 minutos, no estilo de `references/estilo-aprovado.jpg` (abrir antes de começar).

`<skill>` = `.claude/skills/video-ciencia-curiosidade`. `<P>` = pasta impressa por `novo_projeto.sh`. `PY` e `PYSOM` = Pythons impressos por `preparar_ambiente.sh`. Os scripts terminam com `... OK` ou `ERRO`.

## Regras aprovadas pelo usuário

**Sempre lembrar**, porque o usuário cobra em todo vídeo: gancho forte na imagem, antes de o vídeo começar (regra 15).

1. No máximo 2 minutos, com a vinheta incluída.
2. Gancho no primeiro segundo: o fato mais surpreendente na primeira frase, e a imagem já em ação no quadro 0. Sem apresentação, logo ou "você sabia".
3. O assunto é o protagonista. O pedreiro aparece em quase todas as cenas, mudo, ajudando ou reagindo, sempre menor que as estruturas. A narração não fala dele.
4. Em carro, ônibus, barco ou avião, o rosto dele vai na janela.
5. O rosto dele nunca se repete na mesma cena: os outros são `Generico`. Nenhum bicho faz papel de mascote.
6. Voz: Google Chirp3-HD **Algieba**, velocidade 1.03, fixa em `scripts/vozes.py`. Não trocar.
7. Todo vídeo termina com a vinheta "dá like" (`Vinheta`), já automática. Não alterar.
8. 2D. A versão 3D foi testada e recusada.
9. Cores vivas; tudo em SVG, sem imagem gerada por IA. Luz de um lado só, sempre suave ("Luz e movimento" em `references/cenas.md`).
10. Texto e arroba entre y 270 e y 1540. A legenda ocupa de y 1425 a y 1540: nada importante ali.
11. Música e efeitos próprios desde a primeira versão. A voz não é alterada.
12. Conteúdo original: vídeo de referência serve só de tema. Não repetir frases, ordem das cenas nem imagens dele.
13. Lugar citado pelo nome (cidade, ilha, estado) aparece com o mapa real, desenhado em SVG a partir de dados geográficos, nunca um formato inventado (`scripts/mapa.py`; ver "Mapa real" em `references/cenas.md`). O nome do lugar ou da obra entra já na primeira frase.
14. Quando a narração cita trabalho de outras pessoas (vistoria, interdição, obra, decisão), elas aparecem em cena de corpo inteiro (`Pessoa`), junto com o pedreiro.
15. A primeira imagem também é gancho. O quadro 0, parado e sem som, precisa prender sozinho: perigo ou algo prestes a dar errado, assunto enorme, chão ou câmera inclinada, céu dramático e fundo cheio. Modelo aprovado: `references/abertura-aprovada.jpg` (corda arrebenta e o bloco desce a rampa sobre o pedreiro). Vista de lado com céu azul e chão vazio foi recusada como simples demais. O pedreiro já está reagindo no quadro 0, com cara forte (`pasmo`, `susto`, `aflito`) e gesto grande, e a imagem segue mudando até 1,5 s.

## Procedimento

**Etapa 1: Pesquisa e roteiro**

1. Rodar `bash <skill>/scripts/preparar_ambiente.sh`. Com menos de 2 GB em `LIVRE`, avisar o usuário.
2. Pesquisar o tema e confirmar cada número, data e causa em pelo menos duas fontes independentes, sem contar o vídeo de referência. Fato sem fonte fica de fora. Guardar os endereços.
3. Rodar `bash <skill>/scripts/novo_projeto.sh <tema-em-slug>`.
4. Ler `<skill>/references/roteiro.md` e escrever `<P>/roteiro.py`.
5. Rodar `python3 <skill>/scripts/conferir_roteiro.py <P>` e corrigir cada `ERRO`; ler cada `AVISO`.
6. Mostrar ao usuário o texto, uma linha de imagem por fala (a da primeira descreve o quadro 0 em detalhe), a duração estimada e as fontes. Esperar a aprovação antes de gerar a voz. Pular só se o usuário já tiver aprovado o texto ou pedido o vídeo direto.

**Etapa 2: Voz**

1. Rodar `PY <skill>/scripts/vozes.py <P>`. Fala repetida não é cobrada de novo.
2. Ler cada `DIFERE`. Número virar algarismo, "pra" virar "para" e "tá" virar "está" é normal. Palavra trocada por outra: reescrever a fala e repetir.
3. O script define duração e vinheta em `src/tempo.json`. Se passar de 2 minutos, cortar texto; não acelerar a voz.

**Etapa 3: Cenas**

1. Ler `<skill>/references/cenas.md`.
2. Abertura primeiro: abrir `references/abertura-aprovada.jpg`, desenhar 3 opções de quadro 0 e comparar numa folha só. Ficar com a que mostra o perigo sem precisar de texto nem som. Modelo de código: `abB` em `<skill>/assets/exemplo-piramides-Aberturas.tsx`. Não repetir a mesma situação em outro vídeo.
3. Escrever `<P>/src/Cenas.tsx`. Copiar de `<skill>/assets/exemplo-ponte-Cenas.tsx` ou `exemplo-mosquitos-Cenas.tsx` só a cena mais parecida (localizar com `grep -n "// ----------"`). Prender cada movimento à palavra com `em("fala","palavra")`.
4. Rodar `(cd <P> && npx tsc --noEmit -p .)`.
5. Rodar `node <skill>/scripts/quadros.mjs <P> <P>/out/previa.jpg 7 <t1> <t2> ...`, com início, meio e fim de cada cena, até 21 quadros por folha. Conferir a lista do fim de `cenas.md`, corrigir e repetir com nome de folha novo.

**Etapa 4: Trilha**

1. Ler `<skill>/references/som.md` e escrever `<P>/trilha.py`.
2. O `finalizar.sh` toca e mixa. Para testar só o som: `PYSOM <skill>/scripts/som.py <P> <P>/out/teste-1.wav`.

**Etapa 5: Entrega**

1. Rodar `bash <skill>/scripts/finalizar.sh <P> <N>` em segundo plano (cerca de 5 min para um vídeo de 2 min). Ele renderiza e mixa ao mesmo tempo, entrega em `~/Desktop/<tema>-cartoon-<data>-v<N>.mp4`, guarda `src-v<N>` e confere o arquivo.
2. Abrir primeiro `<P>/out/final-gancho.jpg` (quadro 0, 0,5, 1 e 1,5 s) ao lado de `references/abertura-aprovada.jpg`. O quadro 0 tem que dar vontade de ver o resto sem som e sem ler a legenda, e não pode estar vazio, escuro nem com algo ainda entrando. Se não prender, refazer a abertura antes de entregar. Depois abrir `<P>/out/final-1.jpg`, `final-2.jpg` e `final-3.jpg` e ler as linhas `ouvir`, `ver` e `volume` (esperado: -14 LUFS, com 0,5 de margem). Corrigir e entregar com número novo; nunca sobrescrever.
3. Abrir o vídeo com `open` e responder em português: caminho, duração, o que conferir de ouvido (com o segundo) e as fontes.
4. Lembrar uma vez que o áudio "dá like" é de terceiro e pede autorização do autor, salvo se o usuário já souber.

**Correções**

- Texto: mudar `roteiro.py`, repetir `vozes.py`; os tempos por palavra se ajustam sozinhos, os segundos escritos à mão não.
- Só o som: `som.py` com nome novo e a imagem de `out/base-v<N>.mp4`.
- Regra nova dita pelo usuário: acrescentar em "Regras aprovadas". Peça nova aprovada: copiar para `assets/pecas.tsx`.

## Error Handling

- **`GOOGLE_TTS_API_KEY ausente`**: pedir ao usuário para preencher o `.env` do YouCut. Nunca imprimir a chave.
- **`palavra X não existe na fala Y`**: usar a palavra minúscula, sem acento nem pontuação, como em `src/falas.json`; terceiro argumento para repetição (`em("fala","agua",1)` = segunda vez).
- **`instrumentos demais ao mesmo tempo`**: tirar um instrumento do trecho.
- **`bloco N falhou`**: ler `<P>/out/blocos/N.log`. Tempo esgotado: rodar de novo com menos programas abertos.
- **Vinheta com pulo do pedreiro**: ajustar `VEM_DE` em `Cenas.tsx` para onde ele está na tela no fim; sem pedreiro na última cena, `undefined`.
- **`ver: freeze`**: trecho parado; pôr movimento contínuo. **`ver: black`**: cena vazia ou segundo errado em `t`.
- **`já existe`**: usar o próximo número.
