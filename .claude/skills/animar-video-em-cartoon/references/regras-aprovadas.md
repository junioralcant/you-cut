# Regras aprovadas pelo usuário

Vieram das correções no vídeo do pedreiro com o engenheiro (23/12/2026, versões 1 a 8). Valem para todo vídeo, salvo pedido contrário. O código pronto está em `<skill>/assets/exemplo-pedreiro/` (compila com o modelo `aberta`); copiar de lá as peças citadas, trocando os segundos.

## Para todo vídeo

1. **Abertura de frente.** O personagem principal começa de frente, com o rosto visível, mesmo que o ator comece de costas.
2. **Efeitos sonoros desde a primeira versão** (ver "Efeitos sonoros").
3. **Balão = adesivo.** Só o objeto, com contorno branco, fio escuro e balanço leve. Nada de nuvem, bolinhas ou moldura: foi recusado como "muito feio". Peças: `Balao`, `CENTRO` e o filtro `adesivo` em `Cenarios.tsx`. O arquivo de modelo `aberta` ainda traz a nuvem antiga: trocar.
4. **Ação do ator que faz som vira ação do personagem**, no mesmo segundo: bater, jogar, derrubar, chutar, escarrar. Procurar todas antes de animar (ver "Achar as ações").
5. **Só animar o que é claro no original.** Som duvidoso não vira gesto: perguntar o segundo ao usuário. Uma escarrada animada num ruído incerto foi recusada.
6. **O som real manda.** Se o original já tem o barulho, não pôr efeito sintético por cima. Colher e metal caindo são reforçados com o próprio som do original, porque somem debaixo da voz (`efeitos.py` já faz).
7. **Gesto ou desenho novo: mandar opções em imagem antes de animar.** Uma folha só, com 3 opções por item, rotuladas (1, 2, 3 / A, B, C), salva na Mesa e aberta. Fazer numa cópia do projeto, cada opção num quadro, sem mexer em `src`.
8. **Objeto que sai da mão continua existindo.** Fica onde caiu, em todas as tomadas, até o personagem pegar de volta. Conferir a mão vazia (`colher: ""`) na primeira chave de cada tomada do intervalo.

9. **Todo detalhe que o ator faz entra na animação** (pedido em 24/12/2026: "toda animação tem que ter esses detalhes"): bater a colher na mão (no anel), escarrar, cuspir, rir, cochichar, apontar, pegar o papel, inclinar o corpo. Escarrada e cuspida são duas ações e podem estar a segundos uma da outra: achar as duas. Antes de entregar, conferir com `comparar_lado_a_lado.sh`.
10. **Toda voz tem boca.** Som curto ("é!", "hum", "né?") também: foi corrigido em 24/12/2026. `conferir_encaixe.py` lista o que falta. Ao mudar o tempo de uma palavra, conferir se o lugar antigo não ficou com voz e sem boca.
11. **Tag de título** igual à do original, no começo, até o segundo em que ela some lá: `TITULO = {ate, texto}`. Fica em y 276.
12. **Área segura:** texto e arroba entre y 270 (14%) e y 1540 (80%) em 1080x1920. O resto pode ficar atrás dos botões do Instagram, TikTok e Shorts. Se um rosto ou adesivo encostar no título, descer a câmera ou o adesivo, não subir o título.
13. **Fecho "dá like":** depois da última fala, o personagem faz joinha e pisca, sem mexer a boca, com o áudio de `assets/da-like.m4a`. O arroba sobe junto (`CONFIG.modal`). `modalCobre: true` escurece também o personagem; `false` deixa ele aceso na frente. O áudio é de terceiros: lembrar o usuário uma vez.
14. **Pose fora do comum:** folha com 3 opções antes de animar, também quando é o usuário que pede a pose. Rosto de cabeça para baixo foi recusado como "estranho".

15. **Corpo e contato** (aprovado em 30/12/2026): naturalidade vem do tronco que se inclina, dos dois se aproximando e se tocando, e da reação de quem ouve; mudar só olho e boca não se nota. No `pedreiro` está pronto (ver "Corpo e contato" em `pedreiro.md`); nos outros formatos, aplicar a mesma ideia nas poses.

16. **Boca na hora da voz** (30/12/2026): `alinhar_falas.py` em todo vídeo, antes de `preparar_dados.py`.
17. **Ironia:** a cara diz o contrário da fala. **Gargalhada:** sempre com som, só rindo, com a mão na barriga. Ver "Ironia e gargalhada" em `pedreiro.md`.
18. **Calor:** ondinhas laranja subindo em volta dos personagens, suor e chão rachado. Feixes de raio de sol sobre os dois foram recusados ("não gostei desses raios de sol").

19. **Gole no som** (31/12/2026): barulho de beber no original = personagem bebendo naquele segundo, com biquinho pequeno, close no rosto e gogó só na engolida. Ver "Gole no som, biquinho e gogó" em `pedreiro.md`.
20. **Ênfase na fala forte:** close, legenda grande e vogal esticada na frase que resume a piada.
21. **Voz saindo = boca mexendo** (31/12/2026): abrir e fechar a cada sílaba, em toda fala, inclusive baixa, de criança ou por baixo da voz do outro. Boca aberta e imóvel é defeito igual a boca fechada. Ver "Boca que mexe em toda fala" no `SKILL.md`.
22. **Dois sentados no carro ou num banco: câmera parada**, um enquadramento só, sem aproximar nem ir de um lado para o outro ("não gostei dessa movimentação da câmera", 31/12/2026).

## Luz e movimento (aprovado em 27/12/2026)

O usuário gostou da luz de um lado só, "sem exagerar". Peças em `src/luz.tsx`; no formato `pedreiro` já vem ligada; trocar por tomada com `luz: LUZ.tarde(-1)` em `TOMADAS`. Nos outros formatos, copiar `assets/pedreiro/luz.tsx` e envolver o `Boneco` com `Luz`.

1. Nível `suave` em tudo, **inclusive no clímax**. Em 30/12/2026 ele pediu menos brilho: o contorno claro caiu para 0,12 e o halo saiu (já no modelo; não aumentar). O nível forte foi recusado em 28/12/2026 ("ficou bem exagerado, a sombra e a luz") e não existe mais em `luz.tsx`.
2. A luz vem de algo que existe na cena (sol, janela, vitrine), do mesmo lado para todos os personagens: `LUZ.dia(-1)` esquerda, `LUZ.dia()` direita; também `tarde`, `noite` e `baixo`.
3. `Raios` só com janela ou sol visível, `op` até 0.2. Nada de contorno dourado forte nem tela escurecida nas bordas.
4. Diagrama, mapa, gráfico e texto ficam sem luz.
5. Fundo distante levemente desfocado (`style={{filter: "blur(3px)"}}`), personagem e assunto nítidos.
6. Gesto com peso: uma chave 0,16 s antes, recuando 16% do caminho, depois o gesto. O olho (`ox`) vira 0,13 s antes da cabeça (`dir`). Pé que bate no chão levanta `Po`.
7. `Cruza` (ônibus, lençol) esconde a troca de cena: uma ou duas vezes por vídeo.
8. Render sempre com `--gl=angle`, já nos scripts: sem a placa de vídeo os filtros enchem a memória e o disco.

Exemplo completo: `output/cartoon/na-volta-a-gente-compra-2026-12-27/src` (fora do git; pode não existir em outra máquina).

## Vídeo do pedreiro

"Som no primeiro instante" e "Boca mexendo sem som" de `pedreiro.md` também são obrigatórios. Os quatro cuidados de `pedreiro.md` (gancho, barulho da colher e de metal caindo, caras fortes, os dois em tela com a câmera afastada) valem para todo vídeo.

O personagem está salvo: criar o projeto no formato `pedreiro` e usar as peças de `pedreiro.md` (valem mais que as de `exemplo-pedreiro`).

| Ação | Como achar | Peças |
| --- | --- | --- |
| Bate a colher na mão (no anel) | **Todas as vezes, sem pular nenhuma**, inclusive toque duplo e batida com fala por cima. `achar_batidas.py` lista os candidatos; confirmar cada um nos quadros a 12 ou mais por segundo, e ver também os trechos em que a colher está perto da outra mão sem candidato no som | `BATIDAS` em `roteiro.ts` (um segundo por toque), `batida()` em `Filme.tsx`: traz a colher à mão, encosta no segundo exato e solta faísca. O som é o do original, reforçado por `efeitos.py` |
| Escarra | ruído rouco perto de 1.000 Hz, fora de palavra | `...ronco`: cabeça para trás, boca aberta, tracinhos na garganta; desligar depois com `gogo: false` |
| Cospe | até uns 3 s depois da escarrada, mesmo com fala no meio: estalo seco e curto (cerca de 40 ms) com o corpo inclinado; ver o cuspe caindo a 24 quadros por segundo | `...cospe` + `CUSPIDAS`: de lado, gotas e "PTU!"; o outro se inclina para trás |
| Joga ou derruba um objeto de metal | quadros mostram a mão abrindo; no áudio, tom metálico que continua soando (`analisar.py` lista queda e quiques) | `jogaColher(t)` e `jogada(t, x, {toques, chute})`: ela sai da mão uns 0,4 s antes do primeiro som, bate no chão **no instante do som**, quica nos toques e fica no chão; quem está junto se assusta |

- Mesmo que o ator jogue outra coisa (barra de ferro), o personagem joga a **colher**.
- Se ele precisa da colher logo depois, levanta com o pé e pega no ar (`chute`, `pega`), num trecho sem fala.

## Achar as ações

1. `PY <skill>/scripts/achar_batidas.py <P>` lista toques secos de metal. "s" e "t" da fala também aparecem, e batida com fala por cima pode não ser marcada como provável.
2. Para cada candidato e cada gesto suspeito, extrair 8 a 20 quadros por segundo de `original.mp4` e ver a mão e o objeto. Som e imagem precisam concordar.
3. `PY <skill>/scripts/achar_ruidos.py <P>` lista os sons fora das palavras. Ver cada um nos quadros antes de descartar: um estalo que não é a colher pode ser a cuspida, e um ruído com voz é fala sem legenda.
4. Com a primeira versão pronta, rodar `bash <skill>/scripts/comparar_lado_a_lado.sh <P> <cartoon.mp4>` e ver todas as folhas. Gesto do ator sem par no cartoon é correção antes da entrega.
5. Não confundir: três toques agudos em sequência rápida são a colher no anel, não uma cuspida.

## Efeitos sonoros

1. Criar `<P>/efeitos_lista.py`, uma linha por efeito: `p("nome", segundo, som(), volume)`. Exemplo completo: `assets/exemplo-pedreiro/efeitos_lista.py`.
2. Rodar `PY <skill>/scripts/efeitos.py <P> <base.mp4> <saida.mp4>`. A imagem é copiada; o som é refeito do original, então pode repetir sem acumular.
3. Sons prontos: `pop`, `vup`, `baque`, `passo`, `metal`, `sino`, `mola`, `estalo`, `rangido`, `giz`, `papel`, `notas`, `fanf`, `puf`, `cai`, `grilo`, `tilim`, `corre`, `triste`, `tom`, `junta`.
4. Volume de 0.2 a 0.6; até 1.0 só no clímax. Efeito baixa sozinho sob a fala. Linha com `cobre a fala?`: baixar ou mudar o segundo.
5. Conferir no MP4 final: volume perto de -14 LUFS e pico abaixo de -1 dBFS (`ffmpeg -i <mp4> -vn -af ebur128=peak=true:framelog=quiet -f null -`). Pico alto: baixar `limit` no `alimiter`.
6. Os tempos dos efeitos seguem os da animação: mudou a cena, revisar `efeitos_lista.py` no mesmo passo.
7. Não é possível ouvir o resultado: dizer isso na entrega e pedir para o usuário conferir de ouvido os pontos novos.
