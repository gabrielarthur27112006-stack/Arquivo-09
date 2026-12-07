
import json
import urllib.request
import urllib.parse
import time
import re
import html

from pathlib import Path
from datetime import datetime, timezone

BASE = Path(__file__).resolve().parent.parent
DATA = BASE / "data"

DATA.mkdir(exist_ok=True)

ARQUIVO = DATA / "media.json"

TEMAS = [
    "Jeffrey Epstein",
    "Ghislaine Maxwell",
    "Watergate scandal",
    "D. B. Cooper",
    "Mary Celeste",
    "Madeleine McCann",
    "Amelia Earhart",
    "Malaysia Airlines Flight 370",
    "Bernard Madoff",
    "Enron",
    "Elizabeth Holmes",
    "Wirecard",
    "Panama Papers",
    "Pandora Papers",
    "Paradise Papers",
    "Operacao Lava Jato",
    "Mensalao",
    "Isabella Nardoni",
    "Eliza Samudio",
    "Escola Base",
    "Irmaos Naves",
    "Caso Evandro",
    "Celso Daniel",
    "Marielle Franco",
    "Richthofen",
    "Henry Borel",
    "Alfred Dreyfus",
    "Amanda Knox",
    "Lindbergh kidnapping",
    "Jack the Ripper",
    "Zodiac Killer",
    "Elizabeth Short",
    "Dyatlov Pass",
    "Somerton Man",
    "Central Park Five",
    "Alcatraz",
    "Isabella Stewart Gardner Museum",
    "Mona Lisa theft",
    "Great Train Robbery 1963",
    "Cambridge Analytica",
    "WannaCry",
    "SolarWinds",
    "Colonial Pipeline",
    "Mt Gox",
    "FTX",
    "Volkswagen emissions scandal",
    "FIFA corruption case",
    "Kim Philby",
    "Aldrich Ames",
    "Robert Hanssen"
]

def limpar(texto):
    return html.unescape(
        re.sub(r"<[^>]+>", "", str(texto))
    ).strip()

def pesquisar(tema):

    parametros = urllib.parse.urlencode({
        "action": "query",
        "generator": "search",
        "gsrsearch": tema,
        "gsrnamespace": 6,
        "gsrlimit": 5,
        "prop": "imageinfo",
        "iiprop": "url|extmetadata|mime",
        "iiurlwidth": 900,
        "format": "json"
    })

    url = (
        "https://commons.wikimedia.org/w/api.php?"
        + parametros
    )

    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Arquivo09Research/1.0"
        }
    )

    with urllib.request.urlopen(
        req, timeout=40
    ) as resposta:
        dados = json.load(resposta)

    return dados.get(
        "query", {}
    ).get("pages", {}).values()

if ARQUIVO.exists():
    registros = json.loads(
        ARQUIVO.read_text(encoding="utf-8")
    )
else:
    registros = []

ids = {item["id"] for item in registros}

adicionados = 0
buscas_ok = 0

for tema in TEMAS:

    print("Buscando imagens:", tema)

    try:

        resultados = pesquisar(tema)
        buscas_ok += 1

        for pagina in resultados:

            imagens = pagina.get("imageinfo", [])

            if not imagens:
                continue

            imagem = imagens[0]

            if imagem.get("mime") not in [
                "image/jpeg",
                "image/png",
                "image/webp"
            ]:
                continue

            meta = imagem.get("extmetadata", {})

            def campo(nome):
                return limpar(
                    meta.get(nome, {}).get("value", "")
                )

            licenca = campo("LicenseShortName")
            autor = campo("Artist")

            if not licenca or not autor:
                continue

            id_imagem = (
                str(pagina["pageid"]) + ":" + tema
            )

            if id_imagem in ids:
                continue

            registros.append({
                "id": id_imagem,
                "topic": tema,
                "type": "image",
                "title": pagina["title"],
                "url": imagem.get("url", ""),
                "thumbnail": imagem.get(
                    "thumburl", imagem.get("url", "")
                ),
                "source": imagem.get(
                    "descriptionurl", ""
                ),
                "author": autor,
                "license": licenca,
                "license_url": campo("LicenseUrl"),
                "description": campo("ImageDescription"),
                "date": campo("DateTimeOriginal"),
                "reviewed": False,
                "status": "pending",
                "collected_at": datetime.now(
                    timezone.utc
                ).isoformat()
            })

            ids.add(id_imagem)
            adicionados += 1

    except Exception as erro:
        print("Erro:", tema, erro)

    time.sleep(1)

if buscas_ok == 0:
    raise RuntimeError(
        "Nenhuma busca foi concluida."
    )

TEMP = ARQUIVO.with_suffix(".tmp")

TEMP.write_text(
    json.dumps(
        registros,
        ensure_ascii=False,
        indent=2
    ),
    encoding="utf-8"
)

TEMP.replace(ARQUIVO)

print("==========================")
print("COLETA FINALIZADA")
print("Buscas concluidas:", buscas_ok)
print("Novas imagens:", adicionados)
print("Total de registros:", len(registros))
print("==========================")