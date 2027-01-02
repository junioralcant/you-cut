# Cenas

Cada cena em `Cenas.tsx`: `{t, de, ate, mundo, frente?, treme?, passa?, suave?}`.

- `t`: segundo em que entra, de preferência `ini("fala") - 0.15`. `CENAS` vai em ordem de `t`.
- `de` e `ate`: câmera no começo e no fim, `Z(x, y, zoom)`. Sempre com algum movimento.
- `mundo(t)`: desenho que a câmera move. `frente(t)`: letreiro, chuva e tudo que fica fixo na tela.
- `treme(t)`: tremor em pixels; `bate(t, segundo, força)` para impacto.
- `passa`: `"corte"`, `"agua"` (onda) ou `"nuvem"`. `suave: true` emenda a câmera da cena anterior.

Trocar de cena ou mudar algo grande a cada 3 a 5 s. Tempo de palavra: `em("fala","palavra")`, minúscula e sem acento. Curvas: `vai(t,a,b)` suave de 0 a 1, `mola(t,a)` com quique, `mix(a,b,u)`.

## Peças (`pecas.tsx`)

Ler a assinatura com `grep -n "export const Nome" <P>/src/pecas.tsx`.

| Para | Peças |
| --- | --- |
| Céu e fundo | `Grad` (paletas `DIA`, `TARDE`, `RUIM`), `Sol`, `Nuvens`, `Rio` (morros e prédios do Rio), `Fundo` (tudo junto; tem os morros do Rio, então fora do Rio montar com `Grad`, `Sol` e `Nuvens`) |
| Água e solo | `Mar`, `Raios`, `Bolhas`, `Camadinha` (lama, terra, rocha), `Splash`, `Peixe` |
| Tempo | `Chuva`, `Vento` |
| Obra | `Pista`, `Pilar`, `Tubo`, `Balsa`, `Peso` (mola com peso), `Bota` |
| Veículos | `Fusca`, `FuscaFrente`, `Onibus`, `Navio` (aceitam `piloto`), `Carro`, `Aviao` |
| Explicar | `Seta`, `Rot` (rótulo), `Painel` + `curva` (gráfico), `Problema` (placa numerada), `Adesivo`, `Domo` (capacete de mergulho) |
| Letreiro | `Texto` (entra com quique; y de 300 a 420) |
| Festa | `Confete` |
| Marca | `Marca`: @anima.nos pintado em algo do cenário, na maior parte das cenas |

Peça nova: contorno `T` com `{...L}`, cor chapada com uma sombra e um brilho, movimento próprio sempre.

## Pedreiro

- `<Ajudante t x chao s ks />`: `chao` = y dos pés; `s` de 0.18 a 0.30 (até 0.45 se dividir a tela com algo maior). `ks` = chaves `{t, ...P.cara, ...P.direcao}`, a primeira com `corte: true`.
- Caras: `contente riso pasmo pensa sabio encara incredulo bravo pena cisma aflito orgulho susto duvida bobo malandro`. Olhar: `P.cam`, `P.dir`, `P.esq`.
- `<Rosto t x y s ks />` dentro de `piloto` põe a cabeça dele na janela. Copiar o uso do ônibus no exemplo.
- `<Pessoa q t x chao s ks />` para outras pessoas de corpo inteiro, com as mesmas caras e gestos: `q` = `"s"` engenheiro, `"m"` engenheira, `"o"` operário, `"g"` agente de trânsito. Um de cada por cena; `...P.papel` põe o laudo na mão.
- `<Generico x y s tipo medo />` só a cabeça, para janelas (`tipo` 0 a 3).
- Debaixo d'água: `Domo` na cabeça.
- Ele some sozinho quando a vinheta começa. `VEM_DE` = onde ele está na tela no fim da última cena.

## Mapa real

1. Rodar o gerador, que grava `src/mapa.json` com o contorno verdadeiro:

   ```
   python3 -I <skill>/scripts/mapa.py <P> --uf 21 --municipio 2111300 --centro=-44.22,-2.61 --obra=-44.3587,-2.763 --ilha --estrada BR-135 --de=-44.35,-3.3 --ate=-44.3028,-2.5297
   ```

   - Coordenadas em `lon,lat`, sempre com `=` por causa do sinal negativo. `--uf` e `--municipio` são códigos do IBGE.
   - `--largura` = graus de longitude na tela (0.568 cabe a ilha de São Luís; menor aproxima).
   - `--ilha` quando houver ilha inteira na área: a malha do IBGE fecha canais estreitos. `--obra`, `--estrada`, `--de` e `--ate` são opcionais.
   - Ler a distância entre a rota e a obra: precisa ser quase zero.
2. Copiar `rotaEm`, `Nome` e a cena `c2` de `<skill>/assets/exemplo-mosquitos-Cenas.tsx`. No gerador, a posição da obra é `MAPA.obra`; no exemplo, `MAPA.ponte`. Sem `--ilha` ou sem `--estrada`, tirar os desenhos de `MAPA.ilha` ou `MAPA.rota`.
3. Fundo da cena: azul se houver mar; verde se a cidade for no interior.
4. Município em destaque quando o nome é dito; `suave: true` para o mapa abrir antes do letreiro; pino e rótulo fora do letreiro.
5. Crédito pequeno no quadro e na descrição: "Mapa: IBGE e © OpenStreetMap".

## Modelos no exemplo da Ponte

`grep -n "// ----------" <skill>/assets/exemplo-ponte-Cenas.tsx`: gancho com raio-X, mapa com rota, corte do solo com camadas, multidão de peças com contador, navio e avião, trena e abertura de plano, estouro na água, elevação com medidor, inauguração, tempestade, corredor em perspectiva, lente com moléculas, empuxo, ressonância com balanço, gráfico antes e depois.

## Modelos no exemplo dos Mosquitos

`grep -n "// ----------" <skill>/assets/exemplo-mosquitos-Cenas.tsx`: ponte caindo em sequência (`Desaba`), pilar doente, mapa real, bloco puxado e apertado, aço com escudo, sal nos poros, maré com régua, molha e seca, ferrugem que incha, garrafa no congelador, vistoria, interdição, decisão em equipe, implosão com plateia, ponte nova, lupa.

## Modelo de abertura

`assets/exemplo-piramides-Aberturas.tsx`, cena `abB`: `Drama` (pôr do sol com raios girando e obra cheia de gente ao fundo), chão inclinado, `Estouro`, `Pedras`, tremor forte no quadro 0 com `bate(t, 0, 24)` e um segundo susto preso a uma palavra do gancho. Som no quadro 0: impacto mais o estalo do que quebrou.

## Luz e movimento (aprovado em 27/12/2026)

O usuário gostou da luz de um lado só, "sem exagerar". Peças em `src/luz.tsx`; `Ajudante` e `Pessoa` já usam `LUZ.dia(-1)`; trocar com `luz={...}`.

1. Nível `suave` em tudo. `"forte"` em no máximo um momento por vídeo, no clímax: `LUZ.baixo(1, "forte")`.
2. A luz vem de algo que existe na cena (sol, janela, vitrine), do mesmo lado para todos os personagens: `LUZ.dia(-1)` esquerda, `LUZ.dia()` direita; também `tarde`, `noite` e `baixo`.
3. `Raios` só com janela ou sol visível, `op` até 0.2. Nada de contorno dourado forte nem tela escurecida nas bordas.
4. Diagrama, mapa, gráfico e texto ficam sem luz.
5. Fundo distante levemente desfocado (`style={{filter: "blur(3px)"}}`), personagem e assunto nítidos.
6. Gesto com peso: uma chave 0,16 s antes, recuando 16% do caminho, depois o gesto. O olho (`ox`) vira 0,13 s antes da cabeça (`dir`). Pé que bate no chão levanta `Po`.
7. `Cruza` (ônibus, lençol) esconde a troca de cena: uma ou duas vezes por vídeo.
8. Render sempre com `--gl=angle`, já nos scripts: sem a placa de vídeo os filtros enchem a memória e o disco.

Exemplo completo: `output/cartoon/na-volta-a-gente-compra-2026-12-27/src` (fora do git; pode não existir em outra máquina).

## Conferir em cada folha

- Quadro 0 já conta o gancho, com ação e letreiro, e prende mesmo parado e sem som: perigo claro, assunto enorme, fundo cheio, nada de céu azul com chão vazio. Rosto do pedreiro inteiro, com cara forte e gesto grande, e sem objeto na frente. Nada entrando do zero: letreiro e personagens já estão no lugar no quadro 0.
- Assunto maior que o pedreiro; um só rosto dele por cena; ninguém flutuando ou cortado.
- Letreiro sem cobrir rosto, rótulo sem encostar em outro texto, nada importante atrás da legenda.
- Setas e movimentos na direção da física correta.
- Rosto de ninguém tapado por placa, cancela ou letreiro; quem está na borda aparece inteiro.
- Texto na tela igual ao que é dito e escrito corretamente.
- Última cena limpa: a vinheta cresce sobre ela.
