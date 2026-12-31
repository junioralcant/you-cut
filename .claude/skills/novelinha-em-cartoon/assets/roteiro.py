# (id, quem, pausa depois, texto). quem: p = pai, b = filha, v = avó, a = amiga, d = diretora
# pausa: 0.05 a 0.3 na mesma conversa; até 1.2 em troca de lugar ou gesto; UM suspense de até 2.8 (a porta)
F=[
("abre","b",0.15,"TROCAR: a frase que dói."),
("fim","p",0.3,"Comenta parte dois."),
]
INI=.1
# voz do Google (Chirp3-HD) e velocidade, no ritmo aprovado: 1.15 a 1.20
VOZ=dict(p=("Orus",1.15),b=("Leda",1.2),v=("Gacrux",1.18),a=("Zephyr",1.2),d=("Kore",1.18))
