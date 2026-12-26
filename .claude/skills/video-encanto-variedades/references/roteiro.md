# `src/roteiro.json`

Tempos em segundos do vídeo final. Exemplo completo e aprovado: `assets/exemplo-roteiro.json`.

## Campos gerais

| Campo | Significado |
|---|---|
| `duracao` | fim da fala + 2,5 a 3 s, para dar tempo de ler os contatos |
| `batidas` | segundos em que a imagem dá um soco de zoom: gancho, problema, preço, chamada (3 a 5) |

## `clipes`: a mídia do cliente, em ordem, cobrindo o vídeo todo

`{"arquivo": "IMG.mov", "de": 3.92, "usa": 3.35, "ate": 7.4, "zoom": 1.02}`

- `arquivo`: nome em `fonte/`. `de`: início na origem. `usa`: segundos usados da origem. `ate`: fim no vídeo final.
- A velocidade é `usa` dividido pela duração na tela. Entre 0,55 e 0,85 fica suave em vídeo de 60 quadros por segundo; em vídeo de 30, ficar em 0,8 ou mais.
- `zoom` (opcional, 1.02): 1.10 a 1.16 ao repetir um trecho, para não parecer o mesmo.
- Foto: só `arquivo`, `ate` e `zoom`. Foto deitada é cortada nas laterais; conferir se o produto aparece.
- Trocar de clipe a cada 2 a 5 s, junto com a mudança de frase. Um corte tem de cair em `final.inicio`.

## `cenas`: uma por vez, sem sobreposição

- **selo**: `{"tipo":"selo","de":1.38,"ate":2.45,"texto":"VOLTA ÀS AULAS"}`. Até 23 letras, em maiúsculas; o tamanho se ajusta. Alternar roxo com `"claro": true` (branco). Opcionais: `rot`, `tam`.
- **icone**: `{"tipo":"icone","de":16.72,"ate":17.42,"icone":"escola","texto":"ESCOLA"}`. Para listas faladas, um por palavra. Ícones: escola, creche, escritorio, clinica, grafica, casa, loja, presente, coracao, estrela, caminhao. Usar `caminhao` só se a loja informar que entrega. Ícone novo: acrescentar um traço 40x40 em `IC`, no `Anuncio.tsx`.
- **preco**: `{"tipo":"preco","de":11.6,"bate":13.0,"ate":16.4,"produto":"CHAMEX A4 • 500 FOLHAS","rotulo":"POR APENAS","reais":"24","centavos":"00","rodape":"Menos de R$ 0,05 por folha","rodape_de":14.24}`. O nome entra em `de`, o preço explode em `bate`. `rotulo` e `rodape` são opcionais. Deixar o preço pelo menos 2,5 s na tela. Mais de um produto: uma cena de preço para cada.

Deixar respiros sem selo, de 1 a 2 s, para o produto aparecer limpo.

## `final`: cartão com logo e contatos

`{"inicio":30.1,"produto":["Chamex A4","500 folhas"],"preco":"R$ 24,00","produto_de":30.75,"slogan_de":31.5,"contatos_de":32.75}`

- `inicio`: quando a voz diz "Encanto Variedades" pela última vez. A legenda some ali, porque o cartão já traz o texto.
- `slogan_de`: quando a voz diz o slogan. `contatos_de`: pelo menos 2 s antes do fim.
- `produto`: uma ou duas linhas curtas. `preco`: retirar se houver mais de um produto.
