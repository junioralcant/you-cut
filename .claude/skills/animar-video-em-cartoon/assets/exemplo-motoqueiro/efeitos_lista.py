# (nome, segundo, som, volume). O ronco imitado, as falas e o "Oxe" são reais: nada por cima
p("arregala",.92,mola(),.3);p("chifre",1.6,junta((0,vup(.2),.8),(.08,pop(620),.7)),.4);p("vira",2.12,vup(.15),.2)
p("chifre na cabeça",3.57,pop(480),.35);p("arregala moto",7.1,mola(),.2);p("caixa de som",11.97,pop(),.25)
p("risca garagem",16.12,giz(),.5);p("porta",17.6,vup(.18),.25)
for k in range(8):p("tijolo",20.15+k*.27,baque(),.25)
p("telhado cai",22.55,vup(.5),.3);p("telhado bate",23.1,junta((0,baque(),1),(.03,estalo(.2,7),.4)),.5)
p("apaixonado",25.82,tilim(3),.25);p("inferno",27.1,junta((0,vup(.3),.8),(.05,tom(170,90,.8,4),.7)),.45)
p("cutuca",29.4,vup(.15),.2);p("rua",33.32,pop(),.3);p("dois dedos",38.8,pop(600),.18);p("mapa",42.22,pop(),.3);p("arrudeia",47.65,vup(.5),.25)
p("cara foge",52.95,corre(9,.18),.45);p("susto",54.72,junta((0,mola(),.8),(.05,tom(700,1100,.18,2),.4)),.45)
p("nega",56.4,vup(.15),.15);p("dedos",61.85,pop(620),.18);p("cara foge",65.0,corre(8,.18),.4)
p("take oxe",68.38,vup(.12),.25);p("silêncio",69.0,grilo(),.2)
p("prateleira",71.5,giz(),.45);p("mármore",72.2,baque(),.3)
for k in range(6):p("remédio",75.35+k*.17,pop(520+k*50),.13)
p("susto remédio",75.95,mola(),.25);p("óleo",77.67,pop(),.25);p("arregala",83.66,mola(),.3)
p("pronto",88.25,grilo(),.2);p("mulherada",92.03,junta((0,pop(),.7),(.05,tilim(3),.6)),.3);p("arregala",98.95,mola(),.25);p("silêncio",101.0,tom(150,110,.6,3),.25)
p("polícia",102.37,pop(),.3)
for k in range(3):p("sirene",102.45+k*.42,junta((0,tom(620,900,.2,3),1),(.2,tom(900,620,.2,3),1)),.2)
p("vagabundo",103.0,baque(),.5);p("assinatura",104.4,notas((1047,1319,1568),.07,.8),.25)

# colher no anel: é o toque real do original, só o agudo do metal (acima de 4,5 kHz) somado de novo para sobressair da voz
for k in (58.83,59.01,59.2,78.63,99.99,100.17,100.33,103.6,103.73,103.83,103.95):
    a=int((k-.012)*SR);c=sosfilt(butter(4,[4500,15000],"bandpass",fs=SR,output="sos"),V[a:a+int(.17*SR)].mean(1));c=c*np.minimum(1,T(len(c)/SR)[:len(c)]/.002)*np.linspace(1,0,len(c))**.5
    p("colher",k-.012,c,.65 if k<79 else .45)
