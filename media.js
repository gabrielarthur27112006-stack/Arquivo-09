
(() => {
    "use strict";

    let acervo = [];
    let filtrados = [];
    let limite = 24;

    const $ = id => document.getElementById(id);

    function normalizar(valor) {
        return String(valor || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase();
    }

    function urlSegura(valor) {
        try {
            const url = new URL(valor);
            return url.protocol === "https:" ? url.href : "";
        } catch {
            return "";
        }
    }

    function elemento(tag, classe, texto) {
        const el = document.createElement(tag);
        if (classe) el.className = classe;
        if (texto) el.textContent = texto;
        return el;
    }

    function link(texto, endereco) {
        const url = urlSegura(endereco);

        if (!url) return null;

        const a = elemento("a", "media-link", texto);
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";

        return a;
    }

    function categoria(item) {
        const texto = normalizar(
            `${item.type || ""} ${item.title || ""}`
        );

        if (/document|memo|report|pdf|letter|arquivo/.test(texto))
            return "documentos";

        if (/audio|recording|gravacao/.test(texto))
            return "audios";

        if (/video|film|footage/.test(texto))
            return "videos";

        return "fotografias";
    }

    function titulo(item) {
        return String(item.title || "Registro documental")
            .replace(/^File:/i, "")
            .replace(/\.(jpg|jpeg|png|webp|pdf|svg)$/i, "")
            .replace(/_/g, " ");
    }

    function abrirImagem(item) {
        const modal = $("mediaModal");
        const imagem = $("mediaModalImagem");

        imagem.src = urlSegura(
            item.original || item.image || item.thumbnail
        );

        imagem.alt = titulo(item);

        $("mediaModalTitulo").textContent = titulo(item);

        $("mediaModalDescricao").textContent =
            item.description || "Descrição indisponível.";

        $("mediaModalCredito").textContent =
            `Autor: ${item.author || "Não informado"} | ` +
            `Licença: ${item.license || "Não informada"}`;

        const fontes = $("mediaModalFonte");
        fontes.replaceChildren();

        const fonte = link("Consultar fonte original", item.source);

        if (fonte) fontes.appendChild(fonte);

        modal.showModal();
    }

    function criarCard(item) {
        const card = elemento("article", "media-card");
        const visual = elemento("div", "media-visual");

        const endereco = urlSegura(
            item.image || item.thumbnail
        );

        if (endereco) {
            const imagem = elemento("img", "media-imagem");

            imagem.src = endereco;
            imagem.alt = titulo(item);
            imagem.loading = "lazy";
            imagem.decoding = "async";

            imagem.addEventListener("error", () => {
                visual.replaceChildren(
                    elemento("span", "media-placeholder",
                        "Prévia indisponível")
                );
            });

            const botao = elemento("button", "media-expandir");

            botao.type = "button";
            botao.setAttribute("aria-label", "Ampliar imagem");

            botao.appendChild(imagem);

            botao.addEventListener("click", () => {
                abrirImagem(item);
            });

            visual.appendChild(botao);
        } else {
            visual.appendChild(
                elemento("span", "media-placeholder",
                    "Registro documental")
            );
        }

        const corpo = elemento("div", "media-corpo");

        corpo.appendChild(
            elemento("span", "media-categoria",
                item.topic || "Acervo internacional")
        );

        corpo.appendChild(
            elemento("h3", "", titulo(item))
        );

        corpo.appendChild(
            elemento("p", "media-descricao",
                item.description || "Descrição indisponível.")
        );

        corpo.appendChild(
            elemento("p", "media-credito",
                `Autor: ${item.author || "Não informado"}`)
        );

        corpo.appendChild(
            elemento("p", "media-credito",
                `Licença: ${item.license || "Não informada"}`)
        );

        corpo.appendChild(
            elemento("p", "media-credito",
                `Data: ${item.date || "Não informada"}`)
        );

        corpo.appendChild(
            elemento("span", "media-status",
                item.source
                    ? "Fonte informada • autenticidade a confirmar"
                    : "Fonte pendente")
        );

        const acoes = elemento("div", "media-acoes");

        const fonte = link("Consultar fonte", item.source);

        const original = link(
            "Arquivo original",
            item.original || item.url
        );

        const licenca = link("Licença", item.license_url);

        if (fonte) acoes.appendChild(fonte);
        if (original) acoes.appendChild(original);
        if (licenca) acoes.appendChild(licenca);

        corpo.appendChild(acoes);

        card.append(visual, corpo);

        return card;
    }

    function renderizar() {
        const grid = $("mediaGrid");
        grid.replaceChildren();

        const fragmento = document.createDocumentFragment();

        filtrados.slice(0, limite).forEach(item => {
            fragmento.appendChild(criarCard(item));
        });

        grid.appendChild(fragmento);

        $("mediaContagem").textContent =
            `${filtrados.length} registros encontrados`;

        $("mediaMais").hidden = limite >= filtrados.length;

        if (!filtrados.length) {
            grid.appendChild(
                elemento("p", "media-vazio",
                    "Nenhum registro encontrado.")
            );
        }
    }

    function filtrar() {
        const busca = normalizar($("mediaPesquisa").value);
        const tema = $("mediaTema").value;
        const tipo = $("mediaTipo").value;

        filtrados = acervo.filter(item => {
            const texto = normalizar([
                item.title,
                item.topic,
                item.description,
                item.author
            ].join(" "));

            return texto.includes(busca)
                && (!tema || item.topic === tema)
                && (!tipo || categoria(item) === tipo);
        });

        limite = 24;
        renderizar();
    }

    async function carregar() {
        try {
            const resposta = await fetch(
                "./data/media.json",
                { cache: "no-cache" }
            );

            if (!resposta.ok) {
                throw new Error(`HTTP ${resposta.status}`);
            }

            const dados = await resposta.json();

            const registros = Array.isArray(dados)
                ? dados
                : dados.media || dados.items ||
                  dados.records || dados.results || [];

            if (!Array.isArray(registros)) {
                throw new Error("Formato JSON incompatível");
            }

            const ids = new Set();

            acervo = registros.filter(item => {
                if (!item || typeof item !== "object")
                    return false;

                const chave = [
                    item.id || item.original || item.title,
                    item.topic
                ].join("|");

                if (ids.has(chave)) return false;

                ids.add(chave);
                return true;
            });

            const temas = [...new Set(
                acervo.map(item => item.topic).filter(Boolean)
            )].sort((a, b) => a.localeCompare(b, "pt-BR"));

            temas.forEach(tema => {
                const opcao = elemento("option", "", tema);
                opcao.value = tema;
                $("mediaTema").appendChild(opcao);
            });

            $("mediaTotal").textContent = acervo.length;
            $("mediaTotalTemas").textContent = temas.length;

            filtrar();

        } catch (erro) {
            $("mediaContagem").textContent =
                "Não foi possível carregar o acervo.";

            $("mediaGrid").textContent =
                "Confira o arquivo data/media.json e utilize o Live Server.";

            console.error("ARQUIVO 09:", erro);
        }
    }

    function iniciar() {
        if (!$("galeriaEvidencias")) return;

        $("mediaPesquisa").addEventListener("input", filtrar);
        $("mediaTema").addEventListener("change", filtrar);
        $("mediaTipo").addEventListener("change", filtrar);

        $("mediaMais").addEventListener("click", () => {
            limite += 24;
            renderizar();
        });

        $("mediaFechar").addEventListener("click", () => {
            $("mediaModal").close();
        });

        $("abrirGaleria").addEventListener("click", () => {
            $("galeriaEvidencias").scrollIntoView({
                behavior: "smooth"
            });
        });

        carregar();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciar);
    } else {
        iniciar();
    }
})();
