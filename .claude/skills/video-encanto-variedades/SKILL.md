---
name: video-encanto-variedades
description: Creates vertical sales videos (Reels, 1080x1920, about 20-40 s) for the store Encanto Variedades in the approved style of encanto-chamex-v3, with the client's own footage or photos full screen, purple logo colours, animated labels, a price burst, discreet captions that light up with the speech, music, sound effects, a closing card with logo and contacts, and the authorised cloned voice of Lukinha. Creates the project from a template, writes the script for approval, generates the voice, times captions to the speech, previews frames, renders, verifies and saves a numbered MP4 on the Desktop. Use when the user asks for a video, ad, Reels or promotion for Encanto Variedades, or sends that store's footage, photos, product or price. Don't use for other stores or brands, for cartoon videos (use animar-video-em-cartoon), for the 3D motion model of encanto-chamex-motion, or for static posts.
---

# Vídeo de venda da Encanto Variedades

O estilo está pronto e aprovado em `assets/`. Cada vídeo novo muda só **dados**: `src/roteiro.json`, `voz.txt` e `tela.txt`. Ver o resultado esperado em `references/estilo-aprovado.jpg`.

Rodar os scripts Python com `/Users/user/Documents/YouCut/.venv/bin/python`. Abaixo, `S` é a pasta `scripts/` desta skill e `P` é a pasta do projeto criado.

## Regras do cliente

1. O vídeo ou a foto que o cliente mandou é o foco, em tela cheia. O resto só enfeita.
2. Nunca colocar texto sobre texto.
3. Usar só preço, quantidade, marca, prazo e contato que o usuário passou ou que se lê no material. Nunca inventar estoque, desconto, entrega ou depoimento. Conferir toda conta (preço por unidade).
4. Cores só da logo: roxo e branco, com dourado em detalhe. Legenda e selos em amarelo foram rejeitados.
5. Legenda discreta: pequena, parada, na faixa roxa.
6. Voz sempre "Lukinha Pro", autorizada por ele. Não trocar de voz nem de plano sem avisar.
7. Gerar voz e vídeo só depois que o usuário aprovar o texto e a lista de cenas.
8. Salvar na Mesa com `-vN`, sem nunca sobrescrever versão anterior.
9. Nunca mostrar a chave da ElevenLabs nem pedir que seja colada na conversa.

## Passo 1: Reunir o que falta

Obter a mídia, o produto e o preço. Perguntar numa única mensagem só o que faltar e não der para ler no material. Os contatos vêm de `assets/marca.json`; não perguntar de novo.

A logo salva tem **gorro de Natal**. Fora de dezembro, pedir a logo sem gorro e trocar `P/public/logo.png` (quadrada). Se o usuário não tiver, avisar e seguir com a atual.

## Passo 2: Criar o projeto

```bash
bash S/novo_projeto.sh <produto-slug> <video-ou-foto> [mais mídias...]
```

Cria `~/Documents/encanto-<slug>-<data>/`, já com o anúncio do Chamex como exemplo a substituir. Converte HDR de iPhone e HEIC. Abrir as folhas `analise/*.jpg` e as fotos em `fonte/`, e anotar os trechos bons, os tremidos e os que mostram **outra marca**, preço antigo ou rosto de cliente, que ficam de fora.

## Passo 3: Texto e cenas, para aprovação

Escrever dois arquivos com a mesma fala:

- `voz.txt`: o que a voz lê. Números e siglas por extenso ("vinte e quatro reais", "A quatro"). Tags `[excited]`, `[warmly]`, `[confident]` no começo dos blocos.
- `tela.txt`: o que aparece na legenda ("24 reais", "A4"), sem tags.

Estrutura que funcionou, com 75 a 90 palavras para cerca de 33 s: pergunta que prende (até 3 s) → problema ou ocasião → loja + produto + **preço até os 14 s** → para quem serve → benefício → chamada para ir à loja → "Encanto Variedades: economia de verdade!".

Mostrar ao usuário o texto e a tabela de cenas (tempo, imagem, texto na tela) e **parar até a aprovação**.

## Passo 4: Voz

```bash
python S/voz.py P              # caracteres e saldo; não gasta
python S/voz.py P --gerar 2    # audio/voz_a.mp3 e voz_b.mp3, já masterizadas
```

Transcrever cada opção com `python S/legendas.py P audio/voz_a.mp3` e olhar as DIFERENÇAS. Descartar a que errar preço, produto ou nome da loja. "ti/di/te/de" deve soar "tchi/dji". Abrir as opções para o usuário escolher e copiar a escolhida para `audio/voz.mp3`.

## Passo 5: Roteiro nos tempos da fala

1. Rodar `python S/legendas.py P`. Ele grava `src/legendas.json` e lista o segundo de cada palavra.
2. Ler `references/roteiro.md` e preencher `src/roteiro.json`: cada selo, ícone e preço entra no segundo da palavra correspondente. O preço bate quando a voz diz o número.
3. Conferir de ouvido o tempo do preço: é onde a transcrição mais erra.

## Passo 6: Montar e olhar

```bash
python S/conferir.py P && python S/base.py P && python S/audio.py P
cd P && node quadros.mjs
```

Abrir `out/quadros.jpg` e procurar: texto cobrindo texto, texto cortado, produto escondido, outra marca visível, palavra diferente da fala. `node quadros.mjs 12.9 13.1` mostra segundos específicos. Corrigir e repetir antes de renderizar.

## Passo 7: Entregar

```bash
bash S/entregar.sh P
```

Rodar em segundo plano. Renderiza, confere quadros, tamanho, volume, travamento e tela preta, e salva em `~/Desktop/encanto-<slug>-vN.mp4`. O volume deve ficar perto de -16 LUFS. Assistir a alguns quadros do MP4 final e abrir para o usuário.

Na mensagem de entrega, dizer: o caminho, o que foi conferido, todo texto na tela que não veio do usuário e o que a loja precisa confirmar (preço, validade, contatos).

Em pedido de ajuste, mudar só o que foi pedido, repetir os passos 6 e 7 e entregar a próxima versão. Se o ajuste valer para todos os vídeos, atualizar também esta skill.

## Erros comuns

- **`conferir.py` acusa texto sobre texto**: encerrar a cena anterior no `de` da seguinte.
- **Menos de 3 GB livres**: pedir ao usuário para liberar espaço; não apagar arquivos dele.
- **Parte do render FALHOU duas vezes**: ver o log mostrado, fechar outros renders e repetir `entregar.sh`.
- **ElevenLabs HTTP 401**: chave trocada ou vencida; pedir que o usuário atualize `ELEVENLABS_API_KEY` direto no `.env`.
- **"trecho parado" no fim**: aceitável só em foto; em vídeo, revisar `usa` do clipe.
- **Falta `output/vozes/lukinha/`**: a pasta fica fora do git; sem ela não há voz. Avisar, sem substituir por outra.
