# Caminho em cada rede

Testado em 02/01/2027 com agendamento para o mesmo dia. As telas mudam: seguir a captura, não a posição decorada.

## TikTok

Endereço: `https://www.tiktok.com/tiktokstudio/upload` (interface em português).

1. `find` "video file input" e `file_upload` nesse ref. Esperar "Enviado" e o selo "1080P".
2. A descrição vem com o nome do arquivo: clicar nela, `cmd+a`, `Backspace` e digitar. Deixar um espaço depois da última hashtag para fechar a sugestão.
   Capa: "Editar capa" > `find` "Carregar capa file input" > `file_upload` com a capa padrão > "Salvar" do editor. Em envio novo aceita imagem pronta (testado em 02/01/2027).
3. Rolar até "Configurações". Publicar já: "Agora". Agendar: "Programar"; na primeira vez aparece um aviso de que o TikTok guarda o vídeo até a hora; "Permitir" faz parte do agendamento pedido. Se o aviso pedir qualquer outra coisa, mostrar ao usuário.
4. Hora: abrir o campo e clicar na coluna da hora; rolar a coluna dos minutos até o valor (de 5 em 5). O campo mostra o resultado. Data: abrir o calendário e conferir o dia marcado.
5. "Quem pode ver": Todos. Fuso: "(GMT-3) Horário local".
6. Esperar as duas verificações com "Nenhum problema encontrado". Dizem levar 10 minutos, mas costumam sair em 1.
7. Botão final: "Agendar" ou "Publicar". Clicar pelo ref do `find`: a página rola uma distância diferente a cada vez e o clique por posição cai fora do botão.
8. Comprovação: a lista "Publicações" abre sozinha e mostra a data e a hora em azul.

## YouTube

Endereço: `https://studio.youtube.com` (interface em inglês; canal Anima Nos).

1. Botão de seta para cima no painel (Upload videos), `find` "file input" e `file_upload`.
2. Title: clicar, `cmd+a`, digitar. Description: clicar e digitar. O título vem com o nome do arquivo.
3. Rolar até Audience e marcar "No, it's not made for kids".
4. Clicar em "Visibility" na barra de etapas. Não é preciso passar por "Video elements".
5. Publicar já: "Public". Agendar: abrir "Schedule".
   - **Armadilha:** a sugestão é o dia seguinte às 12:00 AM (meia-noite). Trocar a data e a hora.
   - Meio-dia é **12:00 PM**. Digitar a hora não funciona: abrir a lista, `find` "12:00 PM option", `scroll_to` e clicar no ref.
   - "Time zone": "(GMT-0300) Local Time".
   - A borda vermelha com "Select a time in the future" some quando a hora fica certa.
6. Esperar "Checks complete. No issues found." e clicar em "Schedule" ou "Publish".
   - Aviso "Sorry, we were not able to save your video": pode ter salvo mesmo assim. Fechar o aviso (`key` Return, fora do lote) e ver a lista de Shorts em outra aba antes de clicar de novo.
7. Comprovação: janela "Video scheduled" com data e hora. Guardar o link `youtube.com/shorts/<código>`.

## Instagram

Endereço: `https://www.instagram.com/anima.nos/` (interface em português).

1. Ícone de criar, na barra da esquerda. Há mais de um campo de arquivo na página: usar o de dentro da janela "Criar novo post".
2. Tela "Cortar": vem em 1:1. Botão de proporção, embaixo à esquerda, e **9:16**. Conferir que as cabeças e a legenda aparecem inteiras. "Avançar".
3. Tela "Editar": enviar a capa padrão ("Selecionar do computador"), som ativado. "Avançar".
4. Tela "Novo reel": digitar a legenda e um espaço no fim. O primeiro clique depois da hashtag só fecha a sugestão; conferir se a chave seguinte virou mesmo.
5. "Compartilhar em": desligar o Facebook e escolher **"Não compartilhar este reel"**.
6. Agendar: ligar "Programar conteúdo". Escolher a data. Hora: são dois campos; `find` "Hours and Minutes spinbuttons", clicar no `ref` das horas e digitar os 2 dígitos, depois no `ref` dos minutos e digitar os 2 dígitos (digitar os 4 de uma vez falha).
7. Rolar o painel e ver data, hora e Facebook juntos numa captura. Agendando, o botão do alto muda de "Compartilhar" para "Programar": se ainda disser "Compartilhar", ele publica na hora.
8. Esperar "Seu reel foi programado." (até 30 s). Comprovação: "Ver conteúdo programado" mostra o dia e a hora.

## Mudar um agendamento

- **Instagram:** `https://www.instagram.com/scheduled_content/`, abrir o reel. "Compartilhar" publica já.
- **YouTube:** Content, abrir o vídeo, Visibility. "Public" publica já; outra data fica em "Schedule". Terminar com Done e Save.
- **TikTok:** só dá para excluir e enviar de novo. Pedir o "sim" do usuário antes de excluir.

## Trocar a capa de vídeo já postado

Usar a capa padrão (SKILL.md, regra 8). Exemplos: `~/Desktop/capas-nasceu-marcado/final/`.

- **YouTube:** `https://studio.youtube.com/video/<código>/edit`, `find` "thumbnail file input", `file_upload` com JPG 1080x1920 (menos de 2 MB), "Save" e esperar "Changes saved". Funciona em Short publicado e agendado.
- **TikTok:** lápis na lista "Publicações", "Editar capa". Só nos primeiros 7 dias e **uma vez por dia**: conferir tudo antes do "Salvar" de baixo. Não aceita imagem pronta. Vídeo agendado só depois de ir ao ar.
  1. Aba "Texto". Clicar na tira de quadros e arrastar o seletor (a largura da tira menos a do seletor equivale à duração).
  2. Primeiro quadro do vídeo. Texto **sem fundo preto** (ficou "muito forte"), letra pequena: "História do X" branco e "PARTE N" `FFE14D`, fonte "Classic".
  3. Arrastar o texto para um lugar livre, sem encostar na legenda do quadro. O arraste às vezes não pega: ver a captura e repetir.
  4. "Salvar" no editor e depois "Salvar" no fim da página. Fica "Sob revisão" por alguns minutos.
- **Instagram:** pelo computador não dá, nem no publicado nem no programado. Publicado: no celular, três pontinhos > Editar > Capa. Em reel novo, enviar a capa na tela "Editar" ("Selecionar do computador") antes de programar. Programado sem capa (com o ok do usuário): programar o novo com a capa, conferir em `/scheduled_content/` e só então excluir o antigo.
