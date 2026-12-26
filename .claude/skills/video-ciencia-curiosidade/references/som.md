# Trilha e efeitos

`<P>/trilha.py` tem `musica()` e `efeitos()`. As funções abaixo já existem quando ele roda; não importar nada. Exemplo completo: `<skill>/assets/exemplo-ponte-trilha.py`.

## Música

| Função | Toca |
| --- | --- |
| `n(t, dur, nota, força, inst)` | uma nota MIDI |
| `ac(t, dur, [notas], força, inst)` | acorde |
| `mel(t, batida, [(nota, batidas), ...], força, inst)` | melodia |
| `bossa(t0, t1, ["C","Am"], b=.5, v=58)` | base leve de violão e baixo, para contexto e fecho |
| `pic(t0, t1, ["Am"], v=66)` | pizzicato, para explicação e suspense leve |

Acordes: `C Am Dm G F Em E A Cm Fm Bb D`. Instrumentos: `SL` cordas, `PZ` pizzicato, `TR` cordas tremidas, `TI` tímpano, `HA` harpa, `CO` coro, `TP` trompete, `HO` trompa, `TU` tuba, `CL` clarinete, `OB` oboé, `FL` flauta, `FG` fagote, `VB` vibrafone, `XI` xilofone, `GL` glockenspiel, `GT` violão, `BX` baixo.

Uma ideia musical por cena: susto no quadro 0, base no contexto, tensão no problema, abertura na solução, cadência junto com a última palavra. Melodia sempre original; não imitar música conhecida.

## Efeitos

`poe("nome", segundo, som, volume, lado)`; lado 0 esquerda, 1 direita.

| Som | Funções |
| --- | --- |
| Transição e letreiro | `vup(d)`, `pop()`, `ding(f)`, `disco()` |
| Impacto | `imp(d)`, `som_metal(f,d)`, `trovao(d)` |
| Água | `splash(d)`, `bolha()`, `agua()` |
| Máquina e trânsito | `buzina(d)`, `bibi()`, `jato(d)`, `mola_(d)` |
| Gente e bicho | `vivas(d)`, `palmas(d)`, `grilo()`, `mu()` |
| Montar outro | `var(f0,f1,d,queda)` tom que desliza, `bp(nz(d),grave,agudo)` ruído filtrado |
| Repetir | `lac("nome", t0, t1, funcao, intervalo, volume)` |

Volume de 0.05 a 0.20; impacto até 0.35; estouro do vídeo até 0.50. Todo objeto que bate, cai, abre ou surge tem som no mesmo segundo do desenho. Transição entra 0,3 s antes do corte. De 1 a 3 efeitos por segundo de ação, menos durante a explicação.

A música baixa sozinha sob a fala e a vinheta entra sozinha no fim. O `som.py` lista o nível de cada fala: `voz` deve ficar ao menos 6 dB acima de `efeitos`.
