"""Música e efeitos deste vídeo. Tudo preso à fala: em("fala","palavra"), ini("fala"), fim("fala"). Ver references/som.md da skill."""
def musica():
    # gancho: susto no primeiro quadro
    ac(.02,1.4,[33,45,51,57,63],110,TR);n(.02,2,33,118,TI)
    pic(ini("gancho")+.6,fim("gancho"),["Am"],v=62)
    # explicação
    bossa(ini("porque")-.1,fim("porque"),["C","Am","Dm","G"])
    # fim: cadência que termina junto com a última palavra; a vinheta entra 0,25 s depois
    q=ini("fim");ac(q,1.3,[45,52,57,60],54,SL);bossa(q+.2,fim("fim"),["F","G"],b=.45,v=62)
    q=fim("fim")+.2;ac(q,1.4,[36,48,55,60,64,72],94,PZ);n(q,1.2,84,82,GL)

def efeitos():
    # uma linha por som: poe("nome",segundo,som,volume,lado 0 a 1)
    poe("susto",0,imp(.8),.36)
    poe("passagem",ini("porque")-.42,vup(.6,400,4500),.13)
    poe("explica",ini("porque")+.05,ding(1568),.12)
    poe("passagem",ini("fim")-.42,vup(.6,400,4500),.13)
