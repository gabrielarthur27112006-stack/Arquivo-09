import json
import urllib.request
import urllib.parse
from pathlib import Path
from datetime import datetime, timezone

BASE = Path(__file__).resolve().parent.parent

DATA = BASE / "data"
DATA.mkdir(exist_ok=True)

ARQUIVO = DATA / "pending.json"

TEMAS = [
    "Jeffrey Epstein",
    "Ghislaine Maxwell",
    "Watergate scandal",
    "Madeleine McCann",
    "Malaysia Airlines Flight 370",
    "Panama Papers",
    "Enron scandal",
    "Bernard Madoff",
    "Wirecard scandal",
    "Cambridge Analytica"
]

if ARQUIVO.exists():
    registros = json.loads(
        ARQUIVO.read_text(encoding="utf-8")
    )
else:
    registros = []

ids = {item["id"] for item in registros}

for tema in TEMAS:

    print("Pesquisando:", tema)

    parametros = urllib.parse.urlencode({
        "action": "query",
        "list": "search",
        "srsearch": tema,
        "srlimit": 5,
        "format": "json"
    })

    url = (
        "https://en.wikipedia.org/w/api.php?"
        + parametros
    )

    try:

        req = urllib.request.Request(
            url,
            headers={
                "User-Agent": "Arquivo09Research/1.0"
            }
        )

        with urllib.request.urlopen(
            req, timeout=30
        ) as resposta:

            dados = json.load(resposta)

        resultados = dados.get(
            "query", {}
        ).get("search", [])

        for item in resultados:

            id_caso = "wiki-" + str(item["pageid"])

            if id_caso in ids:
                continue

            registros.append({
                "id": id_caso,
                "title": item["title"],
                "topic": tema,
                "source": (
                    "https://en.wikipedia.org/?curid="
                    + str(item["pageid"])
                ),
                "reviewed": False,
                "status": "pending",
                "collected_at": datetime.now(
                    timezone.utc
                ).isoformat()
            })

            ids.add(id_caso)

    except Exception as erro:

        print("Erro:", tema, erro)

ARQUIVO.write_text(
    json.dumps(
        registros,
        ensure_ascii=False,
        indent=2
    ),
    encoding="utf-8"
)

print("Busca finalizada!")
print("Total de registros:", len(registros))