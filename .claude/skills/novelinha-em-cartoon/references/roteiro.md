# Roteiro

Modelo aprovado: `<skill>/assets/exemplo-formatura-roteiro.py` (31 falas, 174 palavras, 61 s).

## Estrutura

| Parte | Tempo | O que acontece | Em "A formatura" |
| --- | --- | --- | --- |
| Ferida | 0 a 4 s | a frase que dói, dita na cara de quem ama | "Pai, o senhor não vai na minha formatura." |
| Motivo | 4 a 12 s | a vergonha ou a injustiça, com uma imagem concreta | "Ninguém sabe que o meu é o pipoqueiro da porta." |
| Engole | 12 a 15 s | a vítima aceita calada; o público fica do lado dela | "Tá certo... O pai finge que não te conhece." |
| Segredo | 15 a 27 s | só o público descobre o sacrifício, por um objeto | lata de recibos: "Cinco anos vendendo pipoca..." |
| Humildade | 27 a 38 s | a vítima se apaga: o objeto velho e um encontro em que ela esconde quem é | paletó do casamento; "Não, moça... eu só vendo pipoca." |
| Mentira | 38 a 45 s | quem feriu piora a situação em público | "Tá... na Europa." |
| Revelação | 45 a 53 s | alguém de fora conta a verdade | "Teve uma pessoa que pagou tudo." |
| Suspense | 53 a 55 s | sem fala: porta, objeto, rosto em choque | porta abre, sapato, rosto da Bia |
| Pergunta | 55 a 61 s | a vítima pergunta ao público e pede a parte 2 | "Eu entro... ou vou embora? Comenta parte dois." |

## Regras

- Uma frase por fala, até 10 palavras, do jeito que se fala: "tá", "pra", "cadê". Número por extenso.
- Cada fala muda algo. Se tirar a fala não muda a história, tirar.
- Segredo e virada aparecem em objeto que se entende sem som (recibo "PAGO", avental, paletó curto).
- Conferir se o desenho não desmente a fala (a aliança vendida não pode estar no dedo).
- De 3 a 5 personagens, no máximo dois ou três por tomada. Ninguém diz o próprio papel: ela diz "Pai", não "eu sou sua filha".
- Quem fere tem motivo humano (vergonha, medo), não é vilão puro: precisa sobrar perdão para a parte seguinte.
- Continuação: abre no segundo exato em que a anterior parou, sem resumo; responde à pergunta e cria outra.
- Sem marca, pessoa real, violência ou morte explícita.
- Palavra que a voz confunde com outra ganha mais texto em volta: "Uma pessoa pagou tudo" soava "apagou tudo"; virou "Teve uma pessoa que pagou tudo".

## `roteiro.py`

`F` = lista de `(id, quem, pausa depois, texto)`. Id curto, sem acento, usado nas tomadas e na trilha. `VOZ` = voz e velocidade de cada letra.

| Pausa | Quando |
| --- | --- |
| 0.05 a 0.15 | resposta na mesma conversa, ou frase seguinte da mesma pessoa |
| 0.2 a 0.4 | troca de lugar; frase que precisa pesar |
| 0.7 a 1.1 | gesto que conta história (saquinho cai, ela sai, lata abre) |
| até 2.8 | o suspense, uma vez |

Vozes em uso (Google Chirp3-HD): pai `Orus`, filha `Leda`, avó `Gacrux`, amiga `Zephyr`, diretora `Kore`. O personagem mantém a voz em todas as partes. Personagem novo leva outra voz, para não confundir de ouvido.
