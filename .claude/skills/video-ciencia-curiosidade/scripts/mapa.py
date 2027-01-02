"""Mapa real para uma cena: baixa IBGE e OpenStreetMap, simplifica, projeta na tela e grava <projeto>/src/mapa.json.
Uso: python3 -I mapa.py <projeto> --uf 21 --municipio 2111300 --centro=-44.22,-2.59 [--largura 0.568] [--obra=lon,lat] [--ilha] [--estrada BR-135 --de=lon,lat --ate=lon,lat]
--uf: código(s) IBGE do estado, separados por vírgula. --largura: graus de longitude que cabem em 1080 px. --ilha: contorno das ilhas pelo litoral do OSM.
Saída: cont (outros municípios), muni, ilha, obra, cidade (centro pedido), rota (121 pontos iguais, de --de até --ate)."""
import argparse,heapq,json,math,sys,urllib.parse,urllib.request
A=argparse.ArgumentParser();A.add_argument("projeto");A.add_argument("--uf",required=True);A.add_argument("--municipio",required=True)
par=lambda s:tuple(float(v) for v in s.split(","))
A.add_argument("--centro",type=par,required=True);A.add_argument("--largura",type=float,default=.568);A.add_argument("--obra",type=par);A.add_argument("--ilha",action="store_true")
A.add_argument("--estrada");A.add_argument("--de",type=par);A.add_argument("--ate",type=par);a=A.parse_args()
if a.estrada and not(a.de and a.ate):sys.exit("ERRO: --estrada pede --de e --ate")
K=1080/a.largura;CX,CY=a.centro;f=lambda x,y:(540+(x-CX)*K,850+(CY-y)*K) # 850: meio da área livre entre letreiro e legenda
def baixa(url,dados=None):
    try:
        with urllib.request.urlopen(urllib.request.Request(url,data=dados,headers={"User-Agent":"map-fetch/1.0"}),timeout=60) as r:return json.load(r)
    except Exception as e:sys.exit(f"ERRO: {url.split('?')[0]}: {e}; tentar de novo em um minuto")
osm=lambda q:baixa("https://overpass-api.de/api/interpreter",urllib.parse.urlencode({"data":f"[out:json][timeout:50];{q}out geom;"}).encode())["elements"]
def dp(p,e):
    if len(p)<3:return p
    keep={0,len(p)-1};st=[(0,len(p)-1)]
    while st:
        i0,i1=st.pop();(ax,ay),(bx,by)=p[i0],p[i1];L=math.hypot(bx-ax,by-ay);m=0;k=-1
        for i in range(i0+1,i1):
            x,y=p[i];d=abs((bx-ax)*(ay-y)-(ax-x)*(by-ay))/L if L>1e-9 else math.hypot(x-ax,y-ay)
            if d>m:m,k=d,i
        if m>e:keep.add(k);st+=[(i0,k),(k,i1)]
    return [p[i] for i in sorted(keep)]
S=lambda q:"M"+" L".join(f"{x:.1f} {y:.1f}" for x,y in q)
vis=lambda q:max(x for x,_ in q)>-400 and min(x for x,_ in q)<1480 and max(y for _,y in q)>-300 and min(y for _,y in q)<2700
o={"cont":[],"muni":"","ilha":"","obra":None,"rota":[],"cidade":None}
for uf in a.uf.split(","):
    for k in baixa(f"https://servicodados.ibge.gov.br/api/v3/malhas/estados/{uf}?formato=application/vnd.geo%2Bjson&qualidade=maxima&intrarregiao=municipio")["features"]:
        g=k["geometry"];eh=k["properties"]["codarea"]==a.municipio
        for p in(g["coordinates"] if g["type"]=="MultiPolygon" else [g["coordinates"]]):
            q=[f(*v[:2]) for v in p[0]]
            if eh:o["muni"]+=S(dp(q,1.5))+"Z "
            elif vis(q):o["cont"].append(S(dp(q,1.8))+"Z")
if not o["muni"]:sys.exit(f"ERRO: município {a.municipio} não está na UF {a.uf}")
R=a.largura*.62;cx=f"({CY-R*1.5},{CX-R},{CY+R*1.2},{CX+R})"
if a.ilha:
    ch=[[(p["lon"],p["lat"]) for p in w["geometry"]] for w in osm(f'way["natural"="coastline"]{cx};')];m=True
    while m:
        m=False;st={c[0]:i for i,c in enumerate(ch) if c and c[0]!=c[-1]}
        for i,c in enumerate(ch):
            j=st.get(c[-1]) if c and c[0]!=c[-1] else None
            if j is not None and j!=i and ch[j]:ch[i]=c+ch[j][1:];ch[j]=[];m=True;break
    an=sorted([c for c in ch if c and c[0]==c[-1]],key=len,reverse=True)[:5]
    if not an:sys.exit("ERRO: nenhuma ilha inteira na área; aumentar --largura ou tirar --ilha")
    o["ilha"]=" ".join(S(dp([f(*q) for q in c],1.6))+"Z" for c in an)
if a.estrada:
    G={};B=(min(a.de[1],a.ate[1])-.1,min(a.de[0],a.ate[0])-.2,max(a.de[1],a.ate[1])+.1,max(a.de[0],a.ate[0])+.2)
    for w in osm(f'way["highway"]["ref"~"{a.estrada}"]{B};'):
        q=[(p["lon"],p["lat"]) for p in w["geometry"]]
        for u,v in zip(q,q[1:]):d=math.dist(u,v);G.setdefault(u,[]).append((v,d));G.setdefault(v,[]).append((u,d))
    if not G:sys.exit(f"ERRO: {a.estrada} não encontrada entre --de e --ate")
    s=min(G,key=lambda n:math.dist(n,a.de));H=[(0,s)];D={s:0};pr={}
    while H:
        d,u=heapq.heappop(H)
        if d>D[u]:continue
        for v,w in G[u]:
            if d+w<D.get(v,9e9):D[v]=d+w;pr[v]=u;heapq.heappush(H,(d+w,v))
    e=min(D,key=lambda n:math.dist(n,a.ate));r=[e]
    while r[-1]!=s:r.append(pr[r[-1]])
    r=r[::-1];q=[f(*v) for v in r];ac=[0]
    for u,v in zip(q,q[1:]):ac.append(ac[-1]+math.dist(u,v))
    j=0
    for i in range(121):
        t=ac[-1]*i/120
        while j<len(q)-2 and ac[j+1]<t:j+=1
        u=(t-ac[j])/((ac[j+1]-ac[j]) or 1);o["rota"].append([round(q[j][n]+(q[j+1][n]-q[j][n])*u,1) for n in(0,1)])
    print(f"rota: começa a {math.dist(r[0],a.de)*111:.1f} km e termina a {math.dist(r[-1],a.ate)*111:.1f} km dos pontos pedidos")
    if a.obra:print(f"rota passa a {min(math.dist(v,a.obra) for v in r)*111:.2f} km da obra")
if a.obra:o["obra"]=[round(v,1) for v in f(*a.obra)]
o["cidade"]=[round(v,1) for v in f(*(a.ate or a.centro))]
json.dump(o,open(f"{a.projeto}/src/mapa.json","w"));print("obra na tela:",o["obra"],"| cidade na tela:",o["cidade"],"| vizinhos:",len(o["cont"]));print("MAPA OK")
