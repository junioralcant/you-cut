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
- `<Generico x y s tipo medo />` para qualquer outra pessoa (`tipo` 0 a 3).
- Debaixo d'água: `Domo` na cabeça.
- Ele some sozinho quando a vinheta começa. `VEM_DE` = onde ele está na tela no fim da última cena.

## Modelos no exemplo da Ponte

`grep -n "// ----------" <skill>/assets/exemplo-ponte-Cenas.tsx`: gancho com raio-X, mapa com rota, corte do solo com camadas, multidão de peças com contador, navio e avião, trena e abertura de plano, estouro na água, elevação com medidor, inauguração, tempestade, corredor em perspectiva, lente com moléculas, empuxo, ressonância com balanço, gráfico antes e depois.

## Conferir em cada folha

- Quadro 0 já conta o gancho, com ação e letreiro.
- Assunto maior que o pedreiro; um só rosto dele por cena; ninguém flutuando ou cortado.
- Letreiro sem cobrir rosto, rótulo sem encostar em outro texto, nada importante atrás da legenda.
- Setas e movimentos na direção da física correta.
- Texto na tela igual ao que é dito e escrito corretamente.
- Última cena limpa: a vinheta cresce sobre ela.
