PN=0
SOL=ini("ue")-.52;AB=fim("ali")+.22
PE=AB+.6;CHQ=PE+.6;SI=CHQ+.8
def arp(t,ks,b=.3,v=52,d=1.6):[n(t+i*b,d,k,v-(i%2)*6,PN) for i,k in enumerate(ks)]
A_=dict(Am=[45,52,57,60,64],F=[41,53,57,60,65],Dm=[38,50,57,62,65],E=[40,52,56,59,64],C=[48,55,60,64,67],G=[43,55,59,62,67],Em=[40,52,55,59,64])
def base(t0,t1,seq,v=52,vs=40,alvo=.25,sl=True):
    # piano em andamento constante: cada acorde ocupa uma parte igual do trecho e as notas mantêm o mesmo passo
    q=(t1-t0)/len(seq);m=max(2,round(q/alvo));b=q/m
    for i,c in enumerate(seq):
        a=A_[c];o=[a[1],a[2],a[3],a[4],a[3],a[2]];arp(t0+i*q,[o[k%6] for k in range(m)],b,v,1.);ac(t0+i*q,q,[a[0],a[2],a[3]],vs+i,SL) if sl else n(t0+i*q,q,a[0],vs,PN)
def musica():
    base(.05,SOL-.1,["Am","Am"],50,46)
    n(SOL+.42,2.2,33,70,PN);n(SOL+.42,2.2,45,56,PN)
    base(ini("doutor")-.2,ini("camisa")-.1,["Am","F"],54,40)
    base(ini("camisa")-.1,ini("cheiro")-.05,["C"],54,42)
    ch=em("cheiro","pipoca");base(ini("cheiro")-.05,ch,["Dm"],54,44);n(ch+.1,2.,38,66,PN);mel(fim("cheiro")+.08,.2,[(77,1),(76,1),(74,2)],58,VC)
    base(ini("certo")-.1,ini("conta")-.3,["Dm","E"],54,44);mel(fim("finge")+.03,.17,[(76,1),(74,1),(72,1),(71,2)],64,VC)
    base(ini("conta")-.25,ini("nao")-.05,["C"],54,44);base(ini("nao")-.05,fim("nao")+.1,["G"],50,42)
    # a lata, depois o tema em duas voltas, a segunda mais alta (a aliança)
    t=fim("nao")+.08;[n(t+.15+i*.06,1.6,k,56,HA) for i,k in enumerate((60,64,67,72,76,79,84))]
    def tema(t,L,c,f,mk):
        q=L/len(c)
        for i,(a,m) in enumerate(zip(c,mk)):
            b=A_[a];ac(t+i*q,q,[b[0],b[2],b[3],b[4]],f+i*4,SL);arp(t+i*q,[b[1],b[2],b[3],b[2]],q/4,52,.9);mel(t+i*q,q/4,m,f+6+i*3,42)
    t=ini("cinco")-.2;u=ini("alianca")-.1;tema(t,u-t,["F","G"],50,[[(72,1),(77,1),(76,2)],[(74,1),(79,1),(77,2)]])
    w=ini("souber")-.15;tema(u,w-u,["Am","F","E"],58,[[(76,1),(81,1),(79,2)],[(77,1),(81,1),(84,2)],[(83,1),(80,1),(76,2)]])
    base(w,ini("paleto")-.26,["Am","Dm"],50,42)
    # paletó
    base(ini("paleto")-.26,ini("fora")-.1,["F","C","G"],52,40);base(ini("fora")-.1,fim("nome")+.1,["Am","E"],50,40);mel(ini("unico"),.24,[(72,1),(76,1),(74,3)],54,OB)
    # do lado de fora: só piano e um fio de violoncelo
    t=fim("nome")+.12;base(t,ini("vendo")-.05,["Am","Am"],48,34);v=em("vendo","so");base(ini("vendo")-.05,fim("vendo")+.05,["F","Dm"],48,36);mel(v,.3,[(69,2),(65,1),(64,3)],62,VC)
    # festa alegre que murcha a cada mentira
    pic(ini("cade")-.15,ini("europa")-.1,["C","G"],b=.24,v=50,u=0);n(ini("europa")+.1,1.2,40,54,PN);pic(ini("faz")-.05,ini("medico")-.1,["F","C"],b=.24,v=50,u=0)
    m=em("medico","medico");[n(ini("medico")+.15+i*.28,.3,k,56,FG) for i,k in enumerate((55,54,53,52))];n(m+.3,1.2,40,64,PN)
    # a diretora: sobe devagar
    t=ini("bia")-.2;a=ini("pagou")-.1;s_=ini("saquinho")-.1;b=ini("ali")-.1
    ac(t,a-t,[45,52,57,60],44,SL);ac(a,s_-a,[41,53,57,60,65],52,SL);ac(s_,b-s_,[38,50,57,62,65,69],60,SL);mel(em("saquinho","pipoca"),.3,[(77,1),(76,1),(74,3)],60,42);ac(b,AB-b,[43,55,59,62,67],64,TR);n(b,AB-b,31,60,CB)
    # a porta: silêncio e batida
    n(AB+.05,1.4,33,104,TI);n(PE,1.2,33,96,TI);n(PE,1.,33,70,PN)
    ac(CHQ+.12,1.6,[41,48,53,57,60,65],84,SL);ac(CHQ+.12,1.6,[65,69,72,77],66,CO);n(CHQ+.12,1.4,29,96,TI);mel(CHQ+.14,.26,[(84,1),(81,1),(79,1),(77,3)],72,42)
    base(ini("pai")-.1,ini("entro")-.25,["F"],50,42)
    base(ini("entro")-.2,ini("parte")-.1,["Am","Dm"],52,44);t=ini("parte")-.1;ac(t,2.2,[40,52,56,59,64],64,SL);arp(t,[52,56,59,64,68,71],.2,60,1.6)
def folhas(t,k=5,g=.07):[poe("papel",t+i*.1,bp(nz(.09),1800,8000)*np.hanning(len(T(.09))),g*R.uniform(.6,1),.35+.3*R.random()) for i in range(k)]
def passo(t,g=.1,p=.5):poe("passo",t,imp(.12)+.5*pal(.12),g,p)
def efeitos():
    poe("gesto",em("vai","nao")-.05,vup(.2,700,4000),.05)
    poe("saco",SOL+.4,imp(.25)+.6*bp(nz(.25),800,5000)*np.exp(-T(.25)*22),.2);[poe("pipoca",SOL+.42+R.uniform(0,.55),pal(.05),R.uniform(.03,.09),R.uniform(.25,.7)) for _ in range(24)]
    poe("aponta",em("porta","meu")-.1,vup(.22,600,4000),.06)
    v=fim("finge")+.1;poe("avental",v,bp(nz(.4),300,3000)*np.hanning(len(T(.4))),.1);[passo(v+.03+i*.17,.1*(1-i*.15),.55+i*.1) for i in range(4)]
    [passo(ini("conta")-.28+i*.2,.05,.25) for i in range(2)];poe("mão",ini("conta")+.2,bp(nz(.12),200,1500)*np.hanning(len(T(.12))),.08)
    l=fim("nao")+.08;poe("tampa",l+.1,som_metal(560,.7,8),.13);poe("tampa cai",l+.38,som_metal(420,.8,7),.12);folhas(l+.34,6,.08);folhas(em("cinco","anos"),3,.05)
    f=em("cinco","pipoca")-.1;[poe("grilo",f+x,grilo(),.03,.8) for x in (.1,.8,1.4)];[poe("estoura",f+R.uniform(0,1.5),pop(),R.uniform(.02,.05),.6) for _ in range(9)]
    p=ini("paleto")-.33;poe("paletó",p+.15,bp(nz(.35),300,3500)*np.hanning(len(T(.35))),.09)
    c=ini("cade")-.15;poe("festa",c,vivas(3.),.045)
    b=ini("bia")-.25;poe("palmas",b-.3,palmas(.9),.08);poe("microfone",b+.1,ding(1200),.02)
    poe("burburinho",fim("pagou")+.05,vivas(1.),.035)
    poe("rangido",AB-.05,bp(np.sign(np.sin(2*np.pi*np.cumsum(80+45*np.sin(T(.55)*7))/S)),300,1800)*np.sin(np.pi*T(.55)/.55),.05);poe("porta",AB+.4,imp(.6),.22)
    passo(PE+.12,.3);poe("pipoca",PE+.4,pal(.05),.05)
    poe("susto",CHQ+.1,vup(.5,500,4000),.09);[poe("coração",CHQ+x,imp(.25),.16) for x in (.35,.55)]
    passo(SI+.05,.16);passo(SI+.35,.16);poe("cartela",ini("parte")+.05,imp(.5),.2)
    # versão de 1 minuto
    poe("abana",em("cheiro","cheira")-.1,vup(.18,600,4000),.05);poe("abana",em("cheiro","pipoca")+.05,vup(.18,600,4000),.04);poe("manga",fim("cheiro")+.15,bp(nz(.25),300,3000)*np.hanning(len(T(.25))),.08)
    al=em("alianca","a")-.05;poe("aliança",al+.24,ding(2100),.09);poe("aliança cai",al+.52,som_metal(1500,.5,12),.09);folhas(al+.6,3,.07)
    g=fim("nome")+.12;poe("festa longe",g,bp(vivas(4.),150,900),.03);[passo(g+.05+i*.19,.07,.8-i*.08) for i in range(4)];[poe("estoura",g+R.uniform(0,3.6),pop(),R.uniform(.015,.035),.55) for _ in range(9)]
    h=fim("vendo")+.1;[passo(h+i*.19,.07,.6+i*.1) for i in range(4)]
    poe("festa",ini("faz")-.1,vivas(2.4),.035);poe("burburinho",fim("saquinho")-.5,vivas(1.1),.04)
