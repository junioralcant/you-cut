"""Lê LEG de src/roteiro.ts. Uso direto: python3 roteiro_leg.py <projeto> (lista as legendas e aponta sobreposição)"""
import re, sys
sys.dont_write_bytecode = True
def ler(P):
    s = open(f"{P}/src/roteiro.ts").read(); s = s[s.index("export const LEG"):]
    L = [(float(a), float(b), q, t) for a, b, q, t in re.findall(r'\[\s*([\d.]+),\s*([\d.]+),\s*"(\w+)",\s*"((?:[^"\\]|\\.)*)"', s)]
    if not L: sys.exit("ERRO: LEG vazio em src/roteiro.ts")
    return L
if __name__ == "__main__":
    L = ler(sys.argv[1]); ruim = 0
    for i, (a, b, q, t) in enumerate(L):
        m = " <<< ERRO de tempo" if b <= a or (i and a < L[i - 1][1] - .001) else ""; ruim += bool(m)
        print(f"{a:6.2f}-{b:6.2f} {q} {t}{m}")
    sys.exit("ERRO: tempos sobrepostos" if ruim else print("LEG OK"))
