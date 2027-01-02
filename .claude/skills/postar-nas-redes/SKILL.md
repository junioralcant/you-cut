---
name: postar-nas-redes
description: Publishes or schedules a finished vertical video on the three @anima.nos accounts (TikTok, Instagram Reels and YouTube Shorts) through the Chrome extension, using the sessions already signed in. Makes the upload copy under the 10 MB extension limit in 1080x1920, writes the title and description, sets date and time in GMT-3, keeps the personal Facebook share off, confirms each network and records the result in memory. Use when the user asks to post, upload, publish, schedule, reschedule or bring forward a video on the social networks. Don't use for creating or editing the video (use novelinha-em-cartoon, video-ciencia-curiosidade or animar-video-em-cartoon), for long 16:9 films, for the Encanto Variedades client accounts, or for the youcut upload command through the platform APIs.
---

# Postar nas redes

Resultado: o mesmo vídeo publicado ou agendado no TikTok, no Instagram e no YouTube, com descrição nas três e horário conferido na tela de cada uma.

`<skill>` = `.claude/skills/postar-nas-redes`.

## Regras do usuário

1. Postar ou agendar só quando o usuário pedir, e só o vídeo que ele indicou. Terminar um vídeo não é pedido para postar.
2. São três redes: TikTok, Instagram e YouTube. Pedido de menos redes vale só para aquele vídeo.
3. **Descrição nas três, sempre.** Nenhuma vai com o nome do arquivo nem vazia.
4. Mesma qualidade das postagens anteriores: 1080x1920, cópia feita por `preparar_envio.sh`. Nunca reduzir a resolução.
5. Facebook pessoal desligado em cada reel, com "Não compartilhar este reel". Nunca escolher "Parar de compartilhar todos os reels", que muda a conta.
6. YouTube: "não é para crianças".
7. Horário de Brasília (GMT-3).
8. **Capa padrão em todo vídeo** (aprovada em 02/01/2027): a primeira cena do vídeo, sem legenda, com "História do Davi" (o personagem da história) em branco pequeno e "PARTE N" em amarelo, escurecido leve embaixo. Sem o nome da série, sem close escolhido, sem fundo preto na letra. Vídeo sem partes: só o título.

## Procedimento

**Etapa 1: Definir o que vai no ar**

1. Identificar arquivo, redes e data/hora. Rodar `date`. Sem horário no pedido de agendar, perguntar. Horário já passado ou a menos de 20 minutos: avisar e perguntar antes de seguir.
2. Se houver mais de uma versão do vídeo na Mesa, usar a de número mais alto e dizer qual foi.
3. Escrever os textos:
   - **Título (só YouTube):** `Nome da série - Parte N`.
   - **Descrição:** uma ou duas frases com o conflito, sem contar o final; uma pergunta; `Comenta parte N+1!` (se o vídeo pedir isso); `#novelinha #animacao` (trocar `#novelinha` pelo tema em outros formatos).
   - **TikTok e Instagram:** a descrição começa com o título e um ponto. No YouTube, não repetir o título.
   - Exemplo aprovado: "Nasceu marcado - Parte 4. Sumiu o dinheiro da festa, e a tia acusou a Nina por causa da palavra na testa. Só o irmão acredita nela. E você, acredita? Comenta parte 5! #novelinha #animacao"
   - Usar só fatos do roteiro ou do vídeo. Não citar "Reddit" nem marcas.
4. O pedido do usuário para postar ou agendar já autoriza essas telas. Perguntar de novo só se algo fugir do pedido: outra rede, outro arquivo, outro horário, cobrança, termo novo para aceitar.

**Etapa 2: Preparar o arquivo**

1. Rodar `bash <skill>/scripts/preparar_envio.sh <video.mp4> <saida.mp4>`, com a saída na pasta `out/` do projeto (`<tema>-envio.mp4`).
2. Só seguir com `ENVIO OK`. Abrir a imagem de comparação indicada na linha `ver:` (cópia à esquerda, original à direita).

3. Gerar a capa: `.venv/bin/python <skill>/scripts/capa.py <projeto> "História do X" <N> <P>/out/capa.jpg` (N = 0 sem parte). Abrir a imagem e conferir. Título de vídeo que não seja novelinha: mostrar ao usuário antes.
4. Enviar a capa junto com o vídeo: no YouTube, em "Thumbnail"; no Instagram, na tela "Editar"; no TikTok, em "Editar capa" > "Carregar capa". Capa de vídeo já postado no TikTok só muda uma vez por dia: acertar de primeira.

**Etapa 3: Abrir as redes**

1. Carregar as ferramentas do Chrome numa única chamada de ToolSearch: `tabs_context_mcp`, `tabs_create_mcp`, `tabs_close_mcp`, `navigate`, `computer`, `find`, `file_upload`, `browser_batch`, todas com o prefixo `mcp__claude-in-chrome__`.
2. Abrir uma aba para cada rede e conferir na tela que a conta é a Anima Nós. Conta deslogada ou diferente: parar naquela rede e pedir ao usuário para entrar. Nunca digitar senha.
3. Conferir na lista de publicações se esse vídeo já foi postado ou agendado. Se sim, parar e avisar.

**Etapa 4: Enviar e preencher**

1. Ler `<skill>/references/redes.md`, que tem o caminho e as armadilhas de cada rede.
2. Enviar o arquivo com `file_upload`, uma aba por chamada, fora do `browser_batch` (o limite de 10 MB vale para o lote inteiro).
3. Preencher as três em paralelo com `browser_batch`, sempre com uma captura no fim. Clicar pelas posições da captura mais recente: o tamanho da janela muda no meio do processo.

**Etapa 5: Conferir e confirmar**

1. Antes do botão final de cada rede, ver na captura: descrição, data, hora, visibilidade pública e, no Instagram, corte 9:16 e Facebook desligado.
2. Só então clicar no botão final. Uma vez só: se a tela demorar, esperar e conferir a lista antes de repetir, para não postar duas vezes.
3. Comprovar cada rede pela tela de confirmação ou pela lista de programados, com a hora visível.
4. Fechar as abas abertas.

**Etapa 6: Registrar e responder**

1. Anotar na memória do vídeo: redes, data, hora e código do YouTube. Corrigir a linha dele em `MEMORY.md`.
2. Responder em português: o que foi postado ou agendado e quando, título e descrição usados, link do YouTube e qualquer rede que tenha ficado de fora. Não dizer que entrou no ar o que só foi agendado.

## Mudar depois

- **Antecipar ou trocar o horário:** ler "Mudar um agendamento" em `<skill>/references/redes.md`.
- **Excluir publicação:** dizer qual é e que não tem volta, e esperar o "sim" do usuário.

## Error Handling

- **`ERRO: vídeo longo demais`**: a cópia perderia qualidade. Não enviar; oferecer ao usuário subir o original à mão ou dividir em partes.
- **`ERRO: não é 1080x1920`**: o vídeo não é vertical no padrão; confirmar com o usuário se é o arquivo certo.
- **`file_upload` recusa por tamanho**: conferir se o arquivo é o `-envio.mp4` e se a chamada tem um arquivo só.
- **Verificação do TikTok ou do YouTube com problema**: não publicar naquela rede; mostrar o texto do aviso ao usuário.
- **CAPTCHA, código de verificação ou pedido de senha**: parar e deixar com o usuário.
- **Botão não responde depois de 3 tentativas**: parar naquela rede, terminar as outras e contar o que faltou.
- **Tela diferente da descrita**: seguir o que a tela mostra e, no fim, corrigir `references/redes.md`.
