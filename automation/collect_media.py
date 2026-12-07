
import json
import urllib.request
import urllib.parse
import html
import re
import time

from pathlib import Path
from datetime import datetime, timezone

BASE = Path(__file__).resolve().parent.parent
DATA = BASE / "data"

DATA.mkdir(exist_ok=True)

ARQUIVO = DATA / "media.json"
PENDENTES = DATA / "pending.json"

API = "https://commons.wikimedia.org/w/api.php"

TEMAS = [
    "Jeffrey Epstein",
    "Ghislaine Maxwell",
    "Watergate scandal",
    "Madeleine McCann",
    "Mary Celeste",
    "Amelia Earhart",
    "Malaysia Airlines Flight 370",
    "Bernard Madoff",
    "Enron",
    "Theranos",
    "Wirecard",
    "Panama Papers",
    "Pandora Papers",
    "Paradise Papers",
    "Operacao Lava Jato",
    "Mensalao",
    "Marielle Franco",
    "Alfred Dreyfus",
    "Amanda Knox",
    "Charles Lindbergh",
    "Alcatraz prison",
    "Isabella Stewart Gardner Museum",
    "Mona Lisa",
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

def ler_json(caminho):
    if caminho.exists():
        dados = json.loads(
            caminho.read_text(encoding="utf-8")
        )
        if isinstance(dados, list):
            return dados

    return []

def limpar_texto(texto):
    texto = re.sub(r"<[^>]+>", "", str(texto))
    return html.unescape(texto).strip()

def metadado(meta, campo):
    return limpar_texto(
        meta.get(campo, {}).get("value", "")
    )

def buscar_imagens(tema):

    parametros = urllib.parse.urlencode({
        "action": "query",
        "generator": "search",
        "gsrsearch": tema,
        "gsrnamespace": 6,
        "gsrlimit": 5,
        "prop": "imageinfo",
        "iiprop": "url|mime|extmetadata",
        "iiurlwidth": 800,
        "format": "json"
    })

    requisicao = urllib.request.Request(
        API + "?" + parametros,
        headers={
            "User-Agent":
            "Arquivo09Research/1.0 (educational archive)"
        }
    )

    with urllib.request.urlopen(
        requisicao, timeout=30
    ) as resposta:
        dados = json.load(resposta)

    paginas = dados.get(
        "query", {}
    ).get("pages", {})

    imagens = []

    for pagina in paginas.values():

        informacoes = pagina.get("imageinfo", [])

        if not informacoes:
            continue

        info = informacoes[0]

        if info.get("mime") not in [
            "image/jpeg",
            "image/png",
            "image/webp"
        ]:
            continue

        meta = info.get("extmetadata", {})

        licenca = metadado(
            meta, "LicenseShortName"
        )

        if not licenca:
            continue

        imagens.append({
            "id": "commons-" + str(pagina["pageid"]),
            "topic": tema,
            "title": pagina.get("title", ""),
            "type": "image",
            "image": info.get(
                "thumburl", info.get("url", "")
            ),
            "original": info.get("url", ""),
            "source": info.get("descriptionurl", ""),
            "author": metadado(meta, "Artist"),
            "credit": metadado(meta, "Credit"),
            "license": licenca,
            "license_url": metadado(
                meta, "LicenseUrl"
            ),
            "description": metadado(
                meta, "ImageDescription"
            ),
            "date": metadado(
                meta, "DateTimeOriginal"
            ),
            "reviewed": False,
            "status": "pending",
            "collected_at": datetime.now(
                timezone.utc
            ).isoformat()
        })

    return imagens

registros = ler_json(ARQUIVO)

ids = {
    (item["id"], item["topic"])
    for item in registros
}

for item in ler_json(PENDENTES):
    tema = item.get("topic")

    if tema and tema not in TEMAS:
        TEMAS.append(tema)

adicionadas = 0
erros = 0

for tema in TEMAS:

    print("Buscando fotografias:", tema)

    try:

        imagens = buscar_imagens(tema)

        for imagem in imagens:

            chave = (
                imagem["id"],
                imagem["topic"]
            )

            if chave in ids:
                continue

            registros.append(imagem)
            ids.add(chave)
            adicionadas += 1

    except Exception as erro:

        erros += 1
        print("Erro:", tema, erro)

    time.sleep(2)

temporario = ARQUIVO.with_suffix(".tmp")

temporario.write_text(
    json.dumps(
        registros,
        ensure_ascii=False,
        indent=2
    ),
    encoding="utf-8"
)

temporario.replace(ARQUIVO)

print("==============================")
print("COLETA DE FOTOGRAFIAS FINALIZADA")
print("Novos registros:", adicionadas)
print("Total de registros:", len(registros))
print("Buscas com erro:", erros)
print("==============================")

if erros == len(TEMAS):
    raise SystemExit("Todas as buscas falharam.")
