# (nome, segundo, som, volume). As falas e a música do final são do original
trov=lambda:junta((0,estalo(.35,9),1),(0,tom(95,34,1.3,2.6,(1,.6,.3)),1),(.04,fil(ru(1.3),60,520)*np.exp(-T(1.3)*2.4),1.3))
chia=lambda d:fil(ru(d),3000,9000)*np.minimum(1,T(d)/.06)*np.exp(-T(d)*3)
p("garrafa sobe",.5,vup(.2),.14);p("oferece",1.12,vup(.2),.16)
# gole, estalo do lábio e engolida: som REAL do original levantado, sem efeito nosso por cima
p("gole real",1.9,orig(1.9,2.27),3.2);p("estalo real",2.68,orig(2.68,2.8),4);p("engole real",3.24,orig(3.24,3.42),3.5)
p("tontura",3.6,notas((1568,1319,1568,1319),.16,.4),.1)
p("garrafa no ombro",3.8,pano(),.4);p("susto",3.84,mola(),.16);p("grilo",4.4,grilo(),.11)
p("nuvem chega",7.45,vup(.6),.14);p("aponta",7.6,vup(.18),.14);p("mão desce",8.8,vup(.2),.16)
p("trovoada longe",9.9,fil(ru(.9),50,240)*np.hanning(int(.9*SR)),.3)
p("raio",10.66,trov(),.62);p("fumaça",10.95,chia(.8),.16)
p("câmera chega",11.05,vup(.22),.12);p("garrafa",14.38,vup(.16),.14)
p("volta a cor",15.1,vup(.3),.22);p("assinatura",15.36,notas((1047,1319,1568),.07,.8),.16)
