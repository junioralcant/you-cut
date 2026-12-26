"""Trilha e efeitos da Ponte Rio-Niterói (exemplo aprovado). som.py chama musica() e depois efeitos()."""
def musica():
    # gancho: susto no primeiro quadro; depois o segredo
    q=em("gancho","e");ac(.02,1.4,[33,45,51,57,63],116,TR);n(.02,2,33,124,TI);[n(.3+i*.24,.2,[33,33,36,34][i//4%4],84+i,TI) for i in range(int((q-.4)/.24))];mel(.55,.24,[(69,2),(72,1),(71,1),(75,3),(74,1),(72,1),(71,2)],94,HO)
    pic(q-.05,em("gancho","escondido")-.05,["Am"],v=62);q=em("gancho","escondido");[n(q-.1+i*.06,1.1,k,80,HA) for i,k in enumerate((57,60,64,69,72,76,81))];ac(q,1.2,[45,52,57,60],74,SL)
    # química: laboratório
    q=ini("quimica");pic(q,em("quimica","seca")-.1,["Am","Dm"],v=60,p=VB);mel(em("quimica","seca"),.16,[(63,1),(62,1),(61,2)],76,FG)
    q=em("quimica","reage")
    for i in range(18):n(q+i*.13,.5,[60,64,67,72,74,76,79,84][i%8]+(i//8)*2,60+i,GL if i%2 else VB)
    ac(q,2.4,[45,52,57,60],54,SL);q=em("quimica","pedra");ac(q,1.3,[41,48,57,60,65],96,TR);n(q,1.4,41,112,TI);ac(q+.75,1.2,[48,55,60,64],64,SL)
    # empuxo: pergunta, tuba afunda, clarinete boia, tema abre
    q=ini("empuxo");mel(q,.2,[(60,1),(62,1),(63,1),(66,3)],72,FG);q=em("empuxo","macico");[n(q+i*.13,.16,48-i*2,100,TU) for i in range(9)];q=em("empuxo","oco");[n(q+.45+i*.06,.1,60+i*2,60,CL) for i in range(9)];n(q+1.0,.6,84,60,GL)
    bossa(em("empuxo","peca")-.35,em("empuxo","empuxo")-.15,["Am","F","Dm","G"],b=.42,v=56);q=em("empuxo","empuxo");ac(q,1.0,[48,55,60,64,67],92,TR);mel(q+.1,.27,[(79,2),(76,1),(77,1),(79,2),(84,3)],80,FL);ac(q+1.0,1.6,[41,48,53,57],58,SL)
    # ritmo: valsa de balanço que cresce
    q=em("ritmo","vento");pic(ini("ritmo"),q-.1,["Am"],v=58);b=2*np.pi/4.6/3;t=q;k=0
    while t<fim("ritmo")-.1:
        a=Ab[["Am","E"][k//3%2]];n(t,.35,a[0]-12 if k%3==0 else a[1+k%3]+12,min(110,62+k*2),TU if k%3==0 else PZ)
        if k%3==0:ac(t,.4,[a[1]+12,a[3]+12],min(100,46+k*2),SL)
        t+=b;k+=1
    mel(em("ritmo","igual"),b,[(76,2),(77,1),(76,2),(72,1),(74,2),(71,1),(72,3)],76,CL)
    # corte: resolve
    q=ini("corte");ac(q,1.1,[43,50,55,59],66,SL);[n(q+.2+i*.11,.12,83-i,66,CL) for i in range(14)];q=em("corte","noventa");ac(q,1.1,[48,55,60,64,67,72],106,TP);n(q,1.4,36,114,TI)
    # 2 volta: bossa carioca
    bossa(5.65,12.68,["C","Am","Dm","G"]);mel(5.95,.25,[(79,3),(76,1),(74,2),(72,2),(76,3),(74,1),(72,4),(77,3),(74,1),(72,2),(69,2),(74,4),(71,4)],72,FL)
    # 3 lama: mistério, escorrega no "afundou"
    for i in range(int((ini("tubos")-ini("lama"))/.5)):n(13.08+i*.5,.3,[45,52,48,51][i%4]-12,84,TU);n(13.19+i*.5,.7,[69,72,75,76,75,72][i%6],62,VB)
    [n(em("lama","afundou")+i*.07,.09,64-i,88,FG) for i in range(16)];n(em("lama","afundou")+1.15,.9,33,112,TU)
    # 4 tubos: trabalho, cresce até o chão duro
    g=em("tubos","duro");pic(18.19,g-.1,["Dm","Dm","A"],v=74);[ac(em("tubos","fincar")+i*.72,.3,[38,50,57],78+i*9,HO) for i in range(3)];n(g,1.5,38,120,TI);ac(g,.8,[38,50,54,57,62],108,TR)
    pic(em("tubos","encher"),ini("quimica")-.25,["D","G","A","D"],v=70);mel(em("tubos","encher"),.2,[(74,1),(76,1),(78,2),(79,1),(78,1),(81,3)],78,CL)
    # 5 conta: um, dez, mil
    ac(em("conta","um"),.4,[48,60],84,PZ);mel(em("conta","nao"),.16,[(63,1),(62,1),(61,2)],74,FG);ac(em("conta","dez"),.4,[48,55,60,64,72],92,PZ);mel(em("conta","nao",1),.16,[(63,1),(62,1),(61,2)],74,FG)
    q=em("conta","mil");[n(q+i*.055,.07,60+i,70+i*2,XI) for i in range(22)];[n(q+i*.1,.12,43,70+i*4,TI) for i in range(12)];ac(q+1.2,1.0,[48,55,60,64,67,72],108,TR);n(q+1.2,1.5,36,120,TI)
    # 6 aperto: menor, pé ante pé
    pic(36.42,44.27,["Am","Dm","E","Am"],v=72);mel(36.31,.25,[(69,2),(72,1),(71,1),(69,2),(68,2)],70,FG);mel(40.99,.125,[(84,1),(83,1),(82,1),(81,1),(80,1),(79,1),(78,1),(77,1)],74,FL)
    q=em("aperto","espremida");ac(q,.9,[53,56,59,62],92,TR);n(q,.9,41,96,TU)
    # 7 vão: abre o plano
    ac(45.39,2.2,[41,48,57,60,64],78,SL);ac(47.42,2.2,[43,50,55,59,65],76,SL);ac(45.39,2.2,[69,72,76],64,CO);[n(45.48+i*.09,1.4,k,70,HA) for i,k in enumerate((53,57,60,64,69,72,76,81))];mel(47.54,.4,[(77,1),(76,1),(74,2.5)],78,OB)
    # 8 peça: tuba e clarinete; estouro no "boiar"
    bz=em("balsa","boiar")
    for i in range(7):n(49.03+i*.52,.3,[36,43,40,43][i%4],92,TU);n(49.3+i*.52,.14,[55,60][i%2],62,PZ)
    [n(bz-.65+i*.06,.08,88-i*2,82,FL) for i in range(10)];ac(bz,.8,[36,48,55,60,64],108,TR);n(bz,1.5,36,120,TI)
    mel(bz+.6,.13,[(72,1),(74,1),(77,2),(76,1),(79,2)],80,CL)
    # 9 sobe: tudo subindo
    e=em("sobe","ergueram");PS=(em("sobe","altura")-e)/18;pic(63.96,e,["G"],v=66)
    for i in range(18):n(e+i*PS,.14,43+i,70+i*2,PZ);n(e+i*PS,.2,55+i,56+i*2,HO);n(e+i*PS,.2,31,40+i*4,TI) if i%2==0 else 0
    h=em("sobe","altura");ac(h,1.6,[48,55,60,64,67,72],104,TR);n(h,2,36,116,TI);[n(em("sobe","predio")+i*.048,.06,72+i,74,XI) for i in range(20)]
    # 10 inauguração: fanfarra, cadência de "fim" e o tombo
    for i in range(9):n(70.71+i*.27,.2,[36,43][i%2],88,TU);n(70.84+i*.27,.12,[60,64,67][i%3],60,PZ)
    o=em("abre","abriu");mel(o-.55,.136,[(67,1),(67,1),(67,1),(72,1),(72,1),(76,1),(79,4)],106,TP);ac(o,.7,[48,55,60,64,67],98,TR);n(o,1,36,112,TI)
    f=em("abre","fim");ac(f,.4,[43,53,59,62,67],84,SL);ac(f+.42,.8,[36,48,55,60,64,72],96,SL);n(f+.42,.8,36,104,TI)
    z=em("abre","nao");n(z,2.5,33,124,TI);ac(z,1.3,[33,45,51,57,63],110,TR)
    # 11 vento
    ac(76.31,5.1,[33,45,52,57],84,TR);[n(76.41+i*.27,.2,[33,33,36,34][i//5%4],78+i,TI) for i in range(18)];mel(76.71,.27,[(69,2),(72,1),(71,1),(75,3),(74,1),(72,1),(71,1),(69,2),(68,3)],92,HO);q=em("vento","gente");ac(q,1.1,[57,63,69,75],104,SL)
    # 12 pesos: escuro, acende, balanço
    ac(88.39,2.0,[45,52,57],50,SL);mel(88.6,.33,[(69,2),(71,1),(72,2)],64,VB);q=em("pesos","depois")+.35;[n(q+i*.05,1.4,k,78,HA) for i,k in enumerate((48,55,60,64,67,72,76,79,84,88))];ac(q+.35,1.2,[60,64,67,72],70,CO)
    pic(91.89,95.7,["C","Am","F","G"],v=62);mel(92.1,.25,[(76,1),(79,1),(84,2),(83,1),(79,1),(81,2),(77,1),(76,1),(74,3)],68,VB)
    u=em("pesos","vai");[n(u+i*.07,.1,60+i*2,76,CL) for i in range(8)];u=em("pesos","puxam");[n(u+i*.07,.1,74-i*2,82,FG) for i in range(9)];ac(98.1,.5,[43,47,50,55],70,PZ)
    # 13 hoje: a bossa volta
    bossa(102.98,106.83,["C","Am"],v=62);q=em("hoje","treze");mel(103.28,.25,[(79,3),(76,1),(74,2),(72,2),(76,2),(74,1)],74,FL);ac(q,.6,[60,64,67,72,76],92,TP)
    # fim: pôr do sol, balança, calma e cadência
    q=ini("fim");ac(q,1.3,[45,52,57,60],54,SL);mel(q+.2,.3,[(72,2),(71,1),(69,2)],74,CL);q=em("fim","balancar");ac(q,.8,[44,50,56,59],78,SL);n(q,.8,32,90,TI);q=em("fim","calma");ac(q,1.0,[48,55,60,64],66,SL);[n(q+i*.07,1.2,k,80,HA) for i,k in enumerate((60,64,67,72,76,79,84))]
    q=em("fim","trinta");bossa(q-.1,fim("fim"),["F","G"],b=.45,v=62);q=fim("fim")+.2;mel(q,.16,[(79,1),(76,1),(77,1),(74,1)],82,CL);ac(q+.75,1.1,[36,48,55,60,64,72],94,PZ);ac(q+.75,1.2,[48,55,60,64],62,SL);n(q+.75,1.2,84,82,GL);n(q+.75,.9,36,96,TU)

def efeitos():
    for t in (5.61,48.8,70.56,88.06,102.88,106.99,ini("quimica")-.2,ini("ritmo")-.2):poe("passagem",t-.3,vup(.6,400,4500),.13)
    for t in (12.95,ini("empuxo")-.2):poe("mergulho",t-.3,splash(1.3),.24)
    # gancho
    d=em("gancho","e")+.1;q=T(d);env=np.minimum(1,q/.02)*np.minimum(1,(d-q)/.3);w_=nz(d);poe("trovão",.0,trovao(2),.42);poe("chuva",0,bp(nz(d),1200,8000)*env,.06);poe("vento",0,bp(w_,250,1100)*(.6+.4*np.sin(2*np.pi*.7*q))*env,.15)
    for i in range(2):poe("ponte range",.35+i*1.1,bp(np.sign(np.sin(2*np.pi*np.cumsum(70+35*np.sin(T(.9)*3.4))/S)),150,1300)*np.hanning(len(T(.9))),.11)
    poe("bibi aflito",em("gancho","cima")+.1,bibi(),.08,.3);poe("segredo",em("gancho","segura"),ding(1318),.12);a=em("gancho","escondido");poe("raio-x",a-.1,var(500,1500,.45,3,.1),.12);poe("pesos",a+.15,imp(.4),.2);[poe("molas",a+.3+i*.5,mola_(.5),.06) for i in range(2)]
    # química
    poe("curiosidade",em("quimica","curiosidade"),ding(1760),.13);poe("errado",em("quimica","seca"),bp(np.sign(np.sin(2*np.pi*130*T(.35))),100,1200)*np.minimum(1,(.35-T(.35))/.05),.14);poe("lente",em("quimica","seca")+.35,vup(.45,600,5000),.14);a=em("quimica","reage");lac("moléculas",a-.4,a+1.2,bolha,.1,.08);[poe("cristal",a+.15+i*.13,som_metal(1500+R.uniform(0,1400),.3,14),.05,R.uniform(.25,.75)) for i in range(18)];a=em("quimica","pedra");poe("vira pedra",a,imp(.8),.36);poe("pedra",a,bp(nz(.25),200,2500)*np.exp(-T(.25)*18),.15);lac("bolhas",a+.6,fim("quimica")+.2,bolha,.2,.06)
    # empuxo
    poe("cubo",ini("empuxo")-.05,imp(.35),.2);a=em("empuxo","macico");poe("maciço cai",a+.3,splash(1.1),.24);poe("bate no fundo",a+.8,imp(.7),.36);lac("sobe bolha",a+.6,a+1.6,bolha,.11,.09,.3);a=em("empuxo","oco");poe("oco cai",a+.42,splash(1),.09,.7);poe("oco boia",a+.6,mola_(.6),.07,.7);poe("seta peça",em("empuxo","baixo")-.75,var(700,300,.3,7),.12,.35);poe("seta água",em("empuxo","cima")-.7,var(300,800,.3,7),.12,.65);poe("empuxo",em("empuxo","empuxo"),ding(1568),.13)
    # ritmo
    t=em("ritmo","vento");k=0
    while t<fim("ritmo")-.3:
        v=min(1,.35+k*.13);poe("empurrão de vento",t,vup(.6,250,2200),.13*v,.25);poe("corrente do balanço",t+.65,bp(np.sign(np.sin(2*np.pi*np.cumsum(520+90*np.sin(T(.35)*9))/S)),700,2600)*np.hanning(len(T(.35))),.025*v,.6) if t>em("ritmo","igual") else 0
        if k>1:poe("ponte range",t+.3,bp(np.sign(np.sin(2*np.pi*np.cumsum(70+30*np.sin(T(.8)*3.6))/S)),150,1300)*np.hanning(len(T(.8))),.06*v)
        t+=2*np.pi/4.6;k+=1
    poe("ressonância",em("ritmo","ritmo"),ding(1318),.12);poe("balanço entra",em("ritmo","igual")-.2,pop(),.17)
    # corte
    d=1.3;poe("onda antes",ini("corte"),np.sin(2*np.pi*np.cumsum(330+130*np.sin(2*np.pi*4*T(d)))/S)*np.hanning(len(T(d)))**.4,.07,.35);poe("onda depois",em("corte","balanco")+.2,np.sin(2*np.pi*np.cumsum(330+10*np.sin(2*np.pi*4*T(d)))/S)*np.hanning(len(T(d)))**.4,.05,.65);poe("-90",em("corte","noventa"),imp(.6),.34);poe("-90 brilho",em("corte","noventa")+.05,ding(2093),.12)
    # 2
    poe("freada",7.91,bp(nz(.3),1400,3200)*np.hanning(int(S*.3)),.05,.3);poe("bibi",8.36,bibi(),.09,.3);poe("letreiro",em("volta","anos"),pop(),.17);poe("buzina balsa",em("volta","balsa")-.1,buzina(.8),.1,.4);d=1.9;poe("fusca",em("volta","da"),bp(np.sign(np.sin(2*np.pi*np.cumsum(62+26*T(d)/d)/S))*(.6+.4*np.sin(2*np.pi*31*T(d))),70,900)*np.hanning(len(T(d)))**.4,.1);poe("bibi",11.69,bibi(),.09,.65)
    # 3
    lac("bolhas",13.24,17.99,bolha,.2,.07);poe("placa",em("lama","primeiro"),imp(.4),.24);poe("lodo",15.63,bp(nz(.4),120,900)*np.exp(-T(.4)*9)+.5*var(210,90,.4,7),.26);a=em("lama","pisou");poe("pisa",a,bp(nz(.3),150,1200)*np.exp(-T(.3)*12),.22);a=em("lama","afundou");q=T(.9);poe("suga",a,bp(nz(.9),110,900)*(.5+.5*np.sin(2*np.pi*np.cumsum(14-10*q)/S))*np.exp(-q*2)+.6*var(330,60,.9,2.5),.3);[poe("blup",a+.8+i*.13,bolha(),.13) for i in range(4)]
    # 4
    a=em("tubos","fincar")
    for i in range(3):poe("bate-estaca",a+i*.72+.5,imp(.6)+.35*np.pad(som_metal(180,.5,8),(0,len(T(.6))-len(T(.5)))),.27);poe("corrente",a+i*.72,bp(nz(.45),1500,6000)*(np.sin(2*np.pi*22*T(.45))>0),.035,.4)
    a=em("tubos","duro")+.1;poe("chão duro",a,imp(1),.42);poe("sino do tubo",a,som_metal(160,1.4,3.5),.2)
    a=em("tubos","encher");d=max(1.2,fim("tubos")-a);poe("concreto",a,bp(nz(d),160,1500)*(.6+.4*np.sin(2*np.pi*7*T(d)))*np.minimum(1,T(d)/.2)*np.minimum(1,(d-T(d))/.4),.1);lac("borbulha",a,a+2.6,bolha,.16,.07)
    # 5
    a=em("conta","um");poe("tubo 1",a,splash(.8),.17);poe("balança",em("conta","nao"),mola_(.8),.12);a=em("conta","dez")
    for i in range(9):poe("tubos 10",a+i*.05,imp(.2),.09,.2+.07*i)
    a=em("conta","mil");[poe("contador",a+i*.045,var(900+i*22,900+i*22,.05,40),.045,.3+.4*(i%2)) for i in range(28)];[poe("tubos mil",a+i*.075,imp(.18),.065,.5+.4*(-1)**i) for i in range(17)];poe("chegou",35.82,ding(2093),.13)
    # 6 e 7
    poe("placa",em("aperto","segundo")-.1,imp(.4),.24);poe("buzina navio",em("aperto","navio")-.05,buzina(1.7),.2,.65);poe("avião",em("aperto","aviao")-.6,jato(),.27,.5);a=em("aperto","espremida");poe("aperta",a,np.concatenate([mola_(.35),imp(.4)]),.22)
    a=em("vao","trezentos");poe("abre",a-.9,vup(1.3,200,2600),.12);poe("trena",a,bp(nz(.5),2000,8000)*(np.sin(2*np.pi*38*T(.5))>0),.06);poe("300",a+.5,ding(1318),.12);poe("vento alto",46.56,bp(nz(3),300,900)*np.hanning(len(T(3))),.07)
    # 8
    poe("rangido",em("balsa","levar"),bp(np.sign(np.sin(2*np.pi*np.cumsum(95+30*np.sin(T(1.6)*6))/S)),250,1800)*np.hanning(len(T(1.6))),.07);a=em("balsa","boiar");poe("assobio queda",a-.6,var(1500,420,.6,.6,.1),.09);poe("TCHIBUM",a,splash(1.7),.5);poe("pulo",a+.4,mola_(.4),.1);poe("pousa",a+.8,imp(.3),.17)
    # 9
    a=em("sobe","ergueram");b=em("sobe","altura")
    t=a
    while t<b:poe("macaco",t,.7*som_metal(520,.16,22)+.5*bp(nz(.16),300,2500)*np.exp(-T(.16)*28),.1,.3+.4*(int(t*7)%2));t+=.17
    poe("motor",a,bp(np.sign(np.sin(2*np.pi*np.cumsum(55+22*T(b-a))/S)),50,500)*np.minimum(1,T(b-a)/.2),.07);poe("escorre",a,splash(1.2),.14);poe("encaixe",b,imp(.7),.33);poe("encaixe metal",b,som_metal(300,1.1,4),.15)
    a=em("sobe","predio")-.1;[poe("andar",a+i*.0475,var(420+i*38,420+i*38,.05,35),.09) for i in range(20)]
    # 10
    poe("1974",em("abre","mil"),ding(1760),.12);a=em("abre","abriu");poe("tesoura",a-.05,bp(nz(.16),2500,9000)*np.exp(-T(.16)*26),.17);poe("confete",a+.05,bp(nz(.35),400,5000)*np.exp(-T(.35)*14),.2);poe("palmas",a+.1,palmas(1.6),.13,.6);poe("vivas",a+.1,vivas(1.7),.13);poe("bibi",a+.45,bibi(),.09,.25);poe("fecha",em("abre","fim")+.1,var(900,160,.6,1.5),.1)
    a=em("abre","nao");poe("disco",a-.36,disco(),.2);poe("trovão",a,trovao(),.5)
    # 11
    d=5.9;q=T(d);env=np.minimum(1,q/.2)*np.minimum(1,(d-q)/.4);poe("chuva",75.71,bp(nz(d),1200,8000)*env,.06);w_=nz(d);poe("vento",75.71,(bp(w_,250,700)*(.5+.5*np.sin(2*np.pi*.6*q))+bp(w_,700,1500)*(.5-.5*np.sin(2*np.pi*.6*q)))*env,.15);poe("placa",76.56,imp(.4),.22);poe("raio",77.21,trovao(1.8),.27,.3);poe("raio",78.91,trovao(1.9),.32,.7)
    for i in range(4):poe("ponte range",77.41+i*1.05,bp(np.sign(np.sin(2*np.pi*np.cumsum(70+35*np.sin(T(.9)*3.4))/S)),150,1300)*np.hanning(len(T(.9))),.1)
    poe("bibi aflito",81.11,bibi(),.09,.2)
    # 12
    a=em("pesos","depois")+.35;[poe("luz",a+i*.065,.6*bp(nz(.08),600,5000)*np.exp(-T(.08)*60)+var(120,120,.08,20),.15) for i in range(8)];poe("32",em("pesos","dois"),imp(.5),.27);poe("120 t",em("pesos","escondidos"),imp(.5),.22)
    a=em("pesos","vai");poe("sobe",a,mola_(.6),.12,.35);poe("puxa",em("pesos","puxam"),mola_(.7),.14,.65);[poe("mola",a+.92*i+.2,som_metal(140,.7,6),.07) for i in range(3)]
    # 13
    poe("bibi",104.08,bibi(),.07,.7);poe("risca",em("hoje","virou"),bp(nz(.2),1500,7000)*np.hanning(len(T(.2))),.13);poe("ponte",em("hoje","treze"),ding(1568),.14);poe("13",em("hoje","treze"),imp(.4),.22)
    # fim
    a=em("fim","balancar");poe("treme",a,bp(nz(1),40,260)*np.hanning(len(T(1))),.2);poe("calma",em("fim","calma"),ding(1568),.13);poe("ondas",ini("fim"),bp(nz(3.4),250,1800)*np.hanning(len(T(3.4))),.04)
    for i in range(4):poe("molas",em("fim","trinta")+.1+i*.92,mola_(.6),.06)
