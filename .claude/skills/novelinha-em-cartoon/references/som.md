# Trilha e efeitos

`<P>/trilha.py` tem `musica()` e `efeitos()`. As funções já existem quando ele roda; não importar nada. Modelo aprovado: `<skill>/assets/exemplo-formatura-trilha.py`.

- Tempo: `ini("fala")`, `fim("fala")`, `em("fala", "palavra")`. Nunca segundo escrito à mão: assim a trilha acompanha qualquer mudança de ritmo.
- Notas: `n(t, dur, nota, força, inst)`, `ac` acorde, `mel` melodia, `pic` base leve. Copiar `arp` (piano) do modelo. Instrumentos: `PN` (= 0, definido no modelo) piano, `SL` cordas, `VC` violoncelo, `TR` cordas tremidas, `CO` coro, `OB` oboé, `HA` harpa, `TI` tímpano, `CB` contrabaixo.
- Efeitos: `poe("nome", t, som, volume, lado)`. Sons: `imp(d)` batida, `passo`, `folhas` (no modelo), `som_metal(f,d,q)`, `pal(d)` estalo, `vup(d,grave,agudo)` passagem, `vivas(d)` gente, `palmas(d)`, `ding(f)`, `grilo()`, `pop()`, `bp(nz(d),grave,agudo)` ruído (tecido, papel).
- Corrida: `[passo(x, .1, .5) for x in pisa(inicio, chegada, ritmo, ini)]; freada(chegada, .05, .5)`, com `ritmo` e `ini` do `ESTILO` de quem corre (`src/corrida.ts`). O som cai no instante em que o pé toca o chão. `passo` vem do modelo.

| Momento | Música |
| --- | --- |
| Ferida | piano rápido em lá menor; corta seco no choque e fica uma nota grave |
| Segredo | o tema: cordas e melodia crescendo |
| Mentira | base alegre que murcha |
| Revelação | cordas subindo, tremidas na última frase |
| Suspense | silêncio e batida de tímpano; acorde cheio com coro no rosto em choque |
| Pergunta | piano sozinho; acorde aberto, sem resolver |

Melodia sempre original. Todo objeto que cai, abre ou surge tem som no mesmo segundo. Volume dos efeitos de 0.03 a 0.1; batida até 0.3. O `som.py` baixa a música sob a voz e lista os níveis: `voz` ao menos 6 dB acima de `efeitos` e de `música`.
