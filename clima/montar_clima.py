import re
import shutil
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

ORIGEM_BASE = Path(r"F:\server\htdocs\meusite")
DESTINO_CLIMA = Path(r"D:\@ PROJETOS\supraverso\@alcool_isopropilico\github\supraverso-site\clima")


def eh_externo(url: str) -> bool:
    u = url.strip().lower()
    return (
        not u
        or u.startswith("#")
        or u.startswith("/")
        or u.startswith("http://")
        or u.startswith("https://")
        or u.startswith("//")
        or u.startswith("data:")
        or u.startswith("mailto:")
        or u.startswith("javascript:")
    )


def limpar_relativo(raw: str) -> str:
    p = raw.strip().split("?")[0].split("#")[0].strip().replace("\\", "/")
    while p.startswith("./"):
        p = p[2:]
    while p.startswith("../"):
        p = p[3:]
    return p


def caminho_dentro_de_clima(rel_limpo: str) -> str:
    """
    Reorganiza qualquer caminho local para ficar DENTRO da pasta clima/:
    - clima/script.js -> script.js
    - src/css/accordion.css -> src/css/accordion.css (mas copiado em <DESTINO_CLIMA>/src/css/accordion.css)
    """
    if rel_limpo.lower().startswith("clima/"):
        return rel_limpo[6:]
    return rel_limpo


def reescrever_html_tudo_dentro_de_clima(html: str) -> str:
    def troca(m: re.Match) -> str:
        aspas = m.group(1)
        link = m.group(2)
        val = link.strip()
        if eh_externo(val):
            return m.group(0)

        partes = re.split(r"([?#].*)", val, maxsplit=1)
        base = partes[0]
        sufixo = partes[1] if len(partes) > 1 else ""

        limpo = limpar_relativo(base)
        if not limpo:
            return m.group(0)

        novo_link = caminho_dentro_de_clima(limpo)
        prefixo = m.group(0).split(aspas, 1)[0]
        return f"{prefixo}{aspas}{novo_link}{sufixo}{aspas}"

    padrao = re.compile(r"""\b(?:src|href)\s*=\s*(["'])([^"']+)\1""", re.IGNORECASE)
    return padrao.sub(troca, html)


def main() -> None:
    origem = Path(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].strip() else ORIGEM_BASE
    destino_clima = Path(sys.argv[2]) if len(sys.argv) > 2 and sys.argv[2].strip() else DESTINO_CLIMA

    print("============================================================")
    print(" TUDO DENTRO DE CLIMA: COPIA E REORGANIZACAO")
    print("============================================================")
    print(f"Origem         : {origem}")
    print(f"Destino (tudo) : {destino_clima}")
    print("------------------------------------------------------------", flush=True)

    destino_clima.mkdir(parents=True, exist_ok=True)
    copiados = 0
    faltando = 0

    # 1. Copia tudo o que existe na pasta origem/clima para dentro de destino_clima
    src_clima = origem / "clima"
    if src_clima.exists() and src_clima.is_dir():
        print("[1/3] Copiando conteudo da pasta clima para dentro de destino/clima...", flush=True)
        for arq in sorted(src_clima.rglob("*")):
            if arq.is_file():
                rel = arq.relative_to(src_clima)
                if rel.name.lower() == "index.html":
                    continue
                alvo = destino_clima / rel
                alvo.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(arq, alvo)
                copiados += 1
                print(f"   [COPIADO] {alvo}", flush=True)
    else:
        print(f"   [AVISO] Pasta nao encontrada: {src_clima}", flush=True)

    # 2. Le clima.html e copia os arquivos linkados para DENTRO de destino_clima
    arq_clima_html = origem / "clima.html"
    if not arq_clima_html.exists():
        print(f"[ERRO] Nao encontrado: {arq_clima_html}", flush=True)
        sys.exit(1)

    html_texto = arq_clima_html.read_text(encoding="utf-8", errors="replace")

    print("[2/3] Copiando arquivos linkados no clima.html para dentro de destino/clima...", flush=True)
    padrao = re.compile(r"""\b(?:src|href)\s*=\s*["']([^"']+)["']""", re.IGNORECASE)
    vistos = set()

    for m in padrao.finditer(html_texto):
        bruto = m.group(1).strip()
        if eh_externo(bruto):
            continue
        rel_limpo = limpar_relativo(bruto)
        if not rel_limpo or rel_limpo in vistos:
            continue
        vistos.add(rel_limpo)

        arq_src = origem / rel_limpo
        rel_no_clima = caminho_dentro_de_clima(rel_limpo)
        arq_dst = destino_clima / rel_no_clima

        if not arq_src.exists() or not arq_src.is_file():
            print(f"   [FALTANDO] {arq_src}", flush=True)
            faltando += 1
            continue

        arq_dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(arq_src, arq_dst)
        copiados += 1
        print(f"   [COPIADO] {arq_dst}", flush=True)

    # 3. Gera index.html dentro de destino_clima apontando para os caminhos dentro de clima/
    print("[3/3] Gerando index.html dentro de destino/clima...", flush=True)
    html_convertido = reescrever_html_tudo_dentro_de_clima(html_texto)
    alvo_index = destino_clima / "index.html"
    alvo_index.write_text(html_convertido, encoding="utf-8")
    print(f"   [GERADO] {alvo_index}", flush=True)

    print("------------------------------------------------------------", flush=True)
    print(f"Total copiados: {copiados} | Faltando: {faltando}", flush=True)
    print(f"Tudo salvo dentro de: {destino_clima}", flush=True)
    print("============================================================", flush=True)


if __name__ == "__main__":
    main()
