---
name: novelinha-em-cartoon
description: Creates vertical family-drama episodes ("novelinha", Reels, Shorts, TikTok, 1080x1920, about 1 minute) for @anima.nos in the 2D cartoon style and fast pace of "A formatura", with an original script told in short lines, one Google voice per character, close-ups and shots of about 1.4 s, tears, serious faces, mouths without tongue, an original piano and strings score with sound effects, and an open "PARTE 2?" ending. Writes the script, generates the voices, animates in Remotion, mixes, renders and verifies the MP4. Use when the user asks for a novelinha, a drama or emotional story in episodes, the next part of "A formatura", or a video like the @consertosdonino ones. Don't use for bricklayer sketches or for redrawing an existing video with its own audio (use animar-video-em-cartoon), for science or trivia (use video-ciencia-curiosidade), for Encanto Variedades sales videos (use video-encanto-variedades), or for AI-generated 3D video.
---

# Novelinha em cartoon

Resultado: MP4 1080x1920, 30 fps, cerca de 60 s, no estilo e no ritmo de `references/estilo-aprovado.jpg` (2 quadros por segundo; abrir antes de começar).

`<skill>` = `.claude/skills/novelinha-em-cartoon`. `<P>` = pasta impressa por `novo_projeto.sh`. `PY` = `~/.cache/animar-cartoon-venv/bin/python`. Os scripts terminam com `... OK` ou `ERRO`.

## Regras do usuário

1. **Rápido.** 52 s foi "muito lento" e 40 s ainda pediu "mais rápido um pouco"; o ritmo aprovado é o da versão de 35 s. Começar já nele: vozes de 1.15 a 1.20, 0.05 a 0.3 s entre falas da mesma conversa, tomadas de 1,4 s em média, um só suspense de até 2.8 s. Para encurtar, cortar fala ou cena que não conta nada novo; não acelerar mais a voz.
2. **Mais de 1 minuto** (62 a 75 s, nunca menos de 60; pôr `LIMITE=78` em `roteiro.py`): 35 s ficou "muito curto" e em 02/01/2027 o usuário repetiu que "tem que ter mais de um minuto". História grande vira partes, uma entregue de cada vez. O tempo a mais vem de mais história (cerca de 30 falas e 40 tomadas), nunca de pausa ou voz lenta.
3. **Sem língua.** Nenhuma boca mostra língua, nem falando, nem no susto, nem no beiço triste. As bocas da skill já são assim; não trazer `Bocas.tsx` de outro projeto.
4. **2D**, no nosso motor. Sem vídeo nem imagem gerados por IA.
5. **O pai é o boneco de sempre, mas não é pedreiro**: sem colher, sem obra e sem a palavra "pedreiro". Em cada história ele tem outra profissão.
6. História própria. Vídeo de referência serve só de formato: não repetir falas, nomes nem cenas dele.
7. Cena triste: ninguém sorri, nem figurante nem foto. Lágrima só nos momentos fortes.
8. A boca só mexe em quem fala; quem ouve reage com o rosto, de boca fechada. E em quem fala ela **mexe a cada sílaba**: voz saindo com a boca parada, aberta ou fechada, é defeito (três reclamações em 31/12/2026).
9. A primeira fala é o conflito e entra até 0,15 s, com os dois em tela. Sem apresentação.
10. Luz de um lado só, suave. @anima.nos em todo cenário e enquadramento, mas discreto: pequeno, tom sobre tom, sem placa nem faixa chamativa. Legenda como na BAND: frase inteira, sem caixa, cor de quem fala e contorno preto; nunca palavra por palavra (02/01/2027). Textos entre y 270 e y 1540.
11. Termina em aberto, com o personagem perguntando e pedindo "Comenta parte dois", mais a cartela "PARTE 2?". Sem a vinheta "dá like", que quebra o clima.
12. Aqui os closes fazem parte do formato, ao contrário dos vídeos do pedreiro.
13. **Ninguém olha para a câmera** (31/12/2026), nem no close, nem falando com a plateia, nem no "Comenta parte...". Cada um olha para quem fala, para a plateia ao lado ou para o objeto. `conferir_tomadas.mjs` barra.
14. **Correr é correr** (02/01/2027): passada completa, corpo inclinado, câmera junto, freada e som no pé. Ver "Corrida" em `tomadas.md`.
15. Detalhe que é pista (tênis rasgado) fica à mostra o tempo todo no boneco, sem mudar câmera nem zoom por causa dele.
16. Mostrar e aprovar o roteiro antes de gerar voz. Personagem novo: mandar folha com 3 opções para escolher.

## Procedimento

**Etapa 1: Roteiro**

1. Rodar `bash .claude/skills/video-ciencia-curiosidade/scripts/preparar_ambiente.sh` (o ambiente é o mesmo). Com menos de 2 GB em `LIVRE`, avisar o usuário.
2. Ler `<skill>/references/roteiro.md`. Em continuação, ler também o roteiro da parte anterior (parte 1 de "A formatura": `<skill>/assets/exemplo-formatura-roteiro.py`).
3. Rodar `bash <skill>/scripts/novo_projeto.sh <tema-em-slug> [projeto-anterior]`. O segundo argumento herda elenco, cenários, corrida e peças extras de um projeto feito com esta skill. Para a parte 2 de "A formatura", omitir: o elenco dela já é o padrão.
4. Escrever `<P>/roteiro.py`, rodar `python3 <skill>/scripts/conferir_roteiro.py <P>`, corrigir cada `ERRO` e ler cada `AVISO`.
5. Mostrar ao usuário as falas com uma linha de imagem cada, a duração estimada e os personagens novos. Esperar o "ok".

**Etapa 2: Elenco (só com personagem novo)**

1. Ler "Elenco" em `<skill>/references/tomadas.md` e criar 3 versões em `<P>/src/Elenco.tsx`, cada uma com letra própria. `<skill>/references/elenco.jpg` mostra as que existem.
2. Rodar `COMP=Folha node <skill>/scripts/quadros.mjs <P> <P>/out/elenco.jpg <n> 0 1 ... <2n-1>`, com `n` = número de personagens (linha 1 corpo inteiro, linha 2 close). Copiar a folha para a Mesa, esperar a escolha e apagar as outras versões.

**Etapa 3: Vozes**

1. Rodar `PY <skill>/scripts/vozes.py <P>`. Fala repetida não é cobrada de novo.
2. Ler cada `DIFERE`. Número virar algarismo e "tá" virar "está" é normal. Palavra trocada por outra ("pagou" ouvido como "apagou"): reescrever a fala e repetir.

**Etapa 4: Tomadas**

1. Ler `<skill>/references/tomadas.md` e escrever `<P>/src/tomadas.ts`, copiando de `<skill>/assets/exemplo-formatura-tomadas.ts` as tomadas parecidas. Prender todo tempo às falas com `I`, `X` e `W`; assim, mudar o texto não desalinha a imagem.
2. Rodar ao mesmo tempo `(cd <P> && npx tsc --noEmit -p .)` e `node <skill>/scripts/conferir_tomadas.mjs <P>`. Resolver cada `ERRO`.
3. Rodar `node <skill>/scripts/quadros.mjs <P> <P>/out/previa-1.jpg 7 <t1> <t2> ...`, com o meio de cada tomada e de cada gesto, até 21 por folha. Conferir a lista do fim de `tomadas.md`, corrigir e repetir com nome novo.

**Etapa 5: Som**

1. Ler `<skill>/references/som.md` e escrever `<P>/trilha.py`.

**Etapa 6: Entrega**

1. Rodar `bash <skill>/scripts/finalizar.sh <P> <N>` (1 a 2 min). Ele repete as conferências (inclusive a da boca, que barra o vídeo se houver voz com a boca parada), renderiza e mixa ao mesmo tempo, entrega em `~/Desktop/novelinha-<tema>-<data>-v<N>.mp4`, guarda `src-v<N>` e confere o arquivo. Nunca sobrescreve: correção leva número novo.
2. Abrir todas as folhas `out/final-v<N>-*.jpg` e `out/rostos-v<N>-*.jpg`. Nos rostos, conferir língua, sorriso e boca aberta de quem ouve. Ler as linhas `ouvir`, `ver` e `volume` (esperado: -14 LUFS, com 0,5 de margem).
3. Abrir o vídeo com `open` e responder em português: caminho completo, duração, o que mudou e os segundos para conferir de ouvido. Não afirmar que ouviu o resultado.

## Correções

- "Está lento": diminuir pausas até o mínimo da regra 1, encurtar cenas sem fala e depois cortar fala. Repetir as etapas 3 a 6.
- Texto ou pausa: mudar `roteiro.py` e repetir `vozes.py`; imagem e trilha acompanham.
- Regra nova dita pelo usuário: acrescentar em "Regras do usuário". Personagem, cenário ou peça aprovados: copiar para `assets/`.

## Error Handling

- **`GOOGLE_TTS_API_KEY ausente`**: pedir ao usuário para preencher o `.env` do YouCut. Nunca imprimir a chave.
- **`palavra "X" não existe na fala "Y"`**: usar a palavra minúscula, sem acento nem pontuação, como em `src/falas.json`.
- **`TRAVADA`, `PARADA` ou `FECHADA`** (`conferir_boca.py`, de animar-video-em-cartoon): naquele segundo a voz sai e a boca não mexe. Repetir `vozes.py`; se continuar, reescrever a fala. Só depois de ver o quadro e estar certo: `python3 .claude/skills/animar-video-em-cartoon/scripts/conferir_boca.py <P> vistos=<segundos>`.
- **`src/voz.json` não existe** (projeto anterior a 31/12/2026 com o motor novo): repetir `vozes.py`; fala pronta não é cobrada de novo.
- **`olha para a câmera de X a Y s`**: pôr `...dirt` ou `...esqd` (lado de quem a pessoa olha) ou olhar baixo (`oy` de 0.6 para cima). Virada de um lado para o outro em até 0.2 s passa.
- **`passa de 65 s`**: cortar texto. `LIMITE=<s>` em `roteiro.py` só se o usuário pedir episódio mais longo.
- **`começa sem <q> em cena`**: a tomada daquele segundo não tem quem fala; mostrar a pessoa no início da fala e só depois cortar para a reação.
- **`instrumentos demais ao mesmo tempo`**: tirar um instrumento do trecho.
- **`bloco N falhou`**: ler `<P>/out/blocos/N.log`. Tempo esgotado: repetir com menos programas abertos.
- **`ver: freeze`**: tomada parada; dar movimento à câmera (`cam` diferente de `ate`) ou um gesto.
- **`já existe`**: usar o próximo número.
