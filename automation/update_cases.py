
import json
import re
import time
import unicodedata
import urllib.request
import urllib.parse

from pathlib import Path
from datetime import datetime, timezone

# ==========================================
# ARQUIVO 09 - SISTEMA DE DESCOBERTA V2
# ==========================================

BASE = Path(__file__).resolve().parent.parent
DATA = BASE / "data"
DATA.mkdir(exist_ok=True)

ARQUIVO = DATA / "discovered_cases.json"
ESTADO = DATA / "discovery_state.json"

LIMITE_DIARIO = 50

API = "https://en.wikipedia.org/w/api.php"

CATEGORIAS = [
    ("Unsolved murders", "Investigacao criminal"),
    ("Missing person cases", "Desaparecimento"),
    ("Financial scandals", "Fraude financeira"),
    ("Political scandals", "Escandalo politico"),
    ("Espionage scandals", "Espionagem"),
    ("Art theft", "Roubo de arte"),
    ("Cyberattacks", "Crime cibernetico"),
    ("Wrongful convictions", "Erro judiciario"),
    ("Maritime mysteries", "Misterio maritimo"),
    ("Corruption scandals", "Corrupcao"),
    ("Aviation accidents and incidents", "Investigacao aeronautica"),
    ("Historical mysteries", "Misterio historico")
]

def carregar(arquivo, padrao):
    if arquivo.exists():
        return json.loads(
            arquivo.read_text(encoding="utf-8")
        )
    return padrao


def salvar(arquivo, dados):
    temporario = arquivo.with_suffix(".tmp")

    temporario.write_text(
        json.dumps(
            dados,
            ensure_ascii=False,
            indent=2
        ),
        encoding="utf-8"
    )

    temporario.replace(arquivo)


def normalizar(texto):
    texto = unicodedata.normalize("NFD", texto)

    texto = "".join(
        c for c in texto
        if unicodedata.category(c) != "Mn"
    )

    return re.sub(
        r"[^a-z0-9]+",
        " ",
        texto.lower()
    ).strip()


def consultar(parametros):

    parametros["format"] = "json"

    url = API + "?" + urllib.parse.urlencode(
        parametros
    )

    req = urllib.request.Request(
        url,
        headers={
            "User-Agent":
            "Arquivo09Research/2.0 (educational archive)"
        }
    )

    with urllib.request.urlopen(
        req, timeout=30
    ) as resposta:

        dados = json.load(resposta)

    if "error" in dados:
        raise RuntimeError(dados["error"])

    return dados


registros = carregar(ARQUIVO, [])

estado = carregar(
    ESTADO,
    {
        "continuacoes": {},
        "concluidas": []
    }
)

ids = {
    item["id"]
    for item in registros
}

titulos = {
    normalizar(item["title"])
    for item in registros
}

# Considerar casos ja cadastrados no JSON

existentes = carregar(
    DATA / "cases.json",
    []
)

if isinstance(existentes, list):

    for item in existentes:

        if isinstance(item, dict):

            titulo = item.get("title", "")

            if titulo:
                titulos.add(normalizar(titulo))

# Considerar os casos iniciais do JavaScript

script = BASE / "script.js"

if script.exists():

    texto = script.read_text(
        encoding="utf-8"
    )

    for titulo in re.findall(
        r'\[\s*"([^"]+)"\s*,\s*"[^"]+"\s*,\s*\d{4}',
        texto
    ):
        titulos.add(normalizar(titulo))


adicionados = 0
consultas_ok = 0
erros = 0

for categoria, tipo in CATEGORIAS:

    if adicionados >= LIMITE_DIARIO:
        break

    if categoria in estado["concluidas"]:
        continue

    print("Pesquisando categoria:", categoria)

    try:

        parametros = {
            "action": "query",
            "list": "categorymembers",
            "cmtitle": "Category:" + categoria,
            "cmtype": "page",
            "cmnamespace": 0,
            "cmlimit": min(
                10,
                LIMITE_DIARIO - adicionados
            )
        }

        continuacao = estado[
            "continuacoes"
        ].get(categoria)

        if continuacao:
            parametros.update(continuacao)

        dados = consultar(parametros)

        consultas_ok += 1

        paginas = dados.get(
            "query", {}
        ).get("categorymembers", [])

        for pagina in paginas:

            titulo = pagina["title"]

            if titulo.lower().startswith(
                ("list of", "timeline of",
                 "bibliography of", "index of")
            ):
                continue

            identificador = (
                "wiki-" + str(pagina["pageid"])
            )

            chave = normalizar(titulo)

            if identificador in ids:
                continue

            if chave in titulos:
                continue

            registro = {
                "id": identificador,
                "title": titulo,
                "category": tipo,
                "country": None,
                "year": None,
                "summary": None,
                "status": "pending_review",
                "reviewed": False,

                "photos": [],
                "objects": [],
                "testimonies": [],
                "audio": [],
                "videos": [],
                "documents": [],
                "timeline": [],
                "people": [],
                "connections": [],
                "models3d": [],
                "documentaries": [],
                "trailers": [],
                "streaming": [],

                "sources": [
                    {
                        "name": "Wikipedia",
                        "url": (
                            "https://en.wikipedia.org/?curid="
                            + str(pagina["pageid"])
                        ),
                        "type": "research_reference"
                    }
                ],

                "collected_at": datetime.now(
                    timezone.utc
                ).isoformat()
            }

            registros.append(registro)

            ids.add(identificador)
            titulos.add(chave)

            adicionados += 1

            print("Candidato encontrado:", titulo)

        if "continue" in dados:

            estado["continuacoes"][categoria] = (
                dados["continue"]
            )

        else:

            estado["concluidas"].append(categoria)

            estado["continuacoes"].pop(
                categoria, None
            )

        time.sleep(1)

    except Exception as erro:

        erros += 1

        print(
            "Erro na categoria:",
            categoria,
            erro
        )


if consultas_ok == 0 and erros > 0:
    raise RuntimeError(
        "Nenhuma consulta foi concluida."
    )

salvar(ARQUIVO, registros)
salvar(ESTADO, estado)

print("==============================")
print("ARQUIVO 09 - BUSCA FINALIZADA")
print("Novos candidatos:", adicionados)
print("Total acumulado:", len(registros))
print("Consultas concluidas:", consultas_ok)
print("Erros:", erros)
print("==============================")
