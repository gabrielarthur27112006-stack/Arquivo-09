
"use strict";

// ==========================================
// ARQUIVO 09 - BANCO DE DADOS INICIAL
// ==========================================

const registros = [

    ["Jeffrey Epstein", "Estados Unidos", 2019,
    "Investigação criminal",
    "Epstein enfrentou acusações federais de tráfico sexual de menores. Morreu sob custódia antes do julgamento federal de 2019.",
    "https://www.justice.gov/"],

    ["Ghislaine Maxwell", "Estados Unidos", 2021,
    "Investigação criminal",
    "Maxwell foi condenada por crimes federais relacionados ao recrutamento e abuso sexual de menores no contexto do caso Epstein.",
    "https://www.justice.gov/"],

    ["Watergate", "Estados Unidos", 1972,
    "Escândalo político",
    "Uma investigação sobre espionagem política e abuso de poder culminou na renúncia do presidente Richard Nixon.",
    "https://www.archives.gov/"],

    ["D. B. Cooper", "Estados Unidos", 1971,
    "Mistério",
    "Um homem conhecido como D. B. Cooper desapareceu após sequestrar uma aeronave comercial. Sua identidade permanece sem confirmação definitiva.",
    "https://www.fbi.gov/"],

    ["Mary Celeste", "Oceano Atlântico", 1872,
    "Mistério",
    "Um navio mercante foi encontrado abandonado no Atlântico. O destino de sua tripulação permanece desconhecido.",
    "https://www.britannica.com/"],

    ["Madeleine McCann", "Portugal", 2007,
    "Desaparecimento",
    "Uma criança britânica desapareceu durante férias familiares no Algarve, dando origem a uma investigação internacional.",
    "https://www.met.police.uk/"],

    ["Amelia Earhart", "Oceano Pacífico", 1937,
    "Desaparecimento",
    "A aviadora desapareceu durante uma tentativa de circunavegação aérea do planeta.",
    "https://www.archives.gov/"],

    ["Voo MH370", "Malásia", 2014,
    "Mistério",
    "O desaparecimento de uma aeronave da Malaysia Airlines motivou uma extensa investigação e operações internacionais de busca.",
    "https://www.mot.gov.my/"],

    ["Bernie Madoff", "Estados Unidos", 2008,
    "Fraude financeira",
    "Uma fraude financeira de grandes proporções foi revelada, envolvendo um esquema Ponzi mantido durante anos.",
    "https://www.sec.gov/"],

    ["Enron", "Estados Unidos", 2001,
    "Fraude financeira",
    "A empresa entrou em colapso após a revelação de irregularidades contábeis e fraudes corporativas.",
    "https://www.sec.gov/"],

    ["Elizabeth Holmes e Theranos", "Estados Unidos", 2018,
    "Fraude financeira",
    "A empresa de tecnologia médica foi investigada por declarações enganosas sobre seus equipamentos. Holmes foi posteriormente condenada.",
    "https://www.justice.gov/"],

    ["Wirecard", "Alemanha", 2020,
    "Fraude financeira",
    "A empresa de pagamentos entrou em colapso após a descoberta de graves irregularidades financeiras.",
    "https://www.bafin.de/"],

    ["Panama Papers", "Panamá", 2016,
    "Investigação internacional",
    "Uma investigação jornalística internacional revelou documentos sobre estruturas financeiras offshore.",
    "https://www.icij.org/"],

    ["Pandora Papers", "Internacional", 2021,
    "Investigação internacional",
    "Documentos financeiros analisados por jornalistas revelaram estruturas offshore associadas a pessoas de diversos países.",
    "https://www.icij.org/"],

    ["Paradise Papers", "Internacional", 2017,
    "Investigação internacional",
    "Uma investigação jornalística examinou documentos relacionados a empresas, patrimônio e operações financeiras offshore.",
    "https://www.icij.org/"],

    ["Operação Lava Jato", "Brasil", 2014,
    "Corrupção",
    "Uma série de investigações examinou esquemas de corrupção e lavagem de dinheiro. Diversas decisões judiciais foram posteriormente revistas ou anuladas.",
    "https://www.stf.jus.br/"],

    ["Mensalão", "Brasil", 2005,
    "Corrupção",
    "Um escândalo político relacionado a pagamentos ilícitos resultou em investigação e julgamento no Supremo Tribunal Federal.",
    "https://www.stf.jus.br/"],

    ["Caso Isabella Nardoni", "Brasil", 2008,
    "Investigação criminal",
    "A morte de Isabella Nardoni gerou uma investigação criminal que resultou na condenação de seu pai e de sua madrasta.",
    "https://www.tjsp.jus.br/"],

    ["Caso Eliza Samudio", "Brasil", 2010,
    "Investigação criminal",
    "O desaparecimento e homicídio de Eliza Samudio resultaram em processos criminais e condenações.",
    "https://www.tjmg.jus.br/"],

    ["Caso Escola Base", "Brasil", 1994,
    "Erro investigativo",
    "Acusações sem comprovação contra responsáveis por uma escola provocaram danos pessoais e profissionais. O caso tornou-se referência sobre irresponsabilidade na cobertura jornalística.",
    "https://www.tjsp.jus.br/"],

    ["Caso dos Irmãos Naves", "Brasil", 1937,
    "Erro investigativo",
    "Dois irmãos foram injustamente condenados em um caso que se tornou símbolo de erro judiciário brasileiro.",
    "https://www.tjmg.jus.br/"],

    ["Caso Evandro", "Brasil", 1992,
    "Investigação criminal",
    "A morte de uma criança no Paraná originou uma investigação marcada por controvérsias e denúncias de tortura durante a obtenção de confissões.",
    "https://www.tjpr.jus.br/"],

    ["Caso Celso Daniel", "Brasil", 2002,
    "Investigação criminal",
    "O homicídio do prefeito de Santo André originou investigações e processos judiciais.",
    "https://www.mpsp.mp.br/"],

    ["Caso Marielle Franco", "Brasil", 2018,
    "Investigação criminal",
    "Os homicídios da vereadora Marielle Franco e do motorista Anderson Gomes motivaram investigações sobre executores e possíveis mandantes.",
    "https://www.mpf.mp.br/"],

    ["Caso Richthofen", "Brasil", 2002,
    "Investigação criminal",
    "Os homicídios de Manfred e Marísia von Richthofen resultaram em condenações criminais.",
    "https://www.tjsp.jus.br/"],

    ["Caso Henry Borel", "Brasil", 2021,
    "Investigação criminal",
    "A morte de Henry Borel originou uma investigação criminal e debates sobre a proteção de crianças contra a violência.",
    "https://www.mprj.mp.br/"],

    ["Caso Alfred Dreyfus", "França", 1894,
    "Erro investigativo",
    "Um oficial francês foi injustamente condenado por traição. O caso revelou preconceitos e graves falhas institucionais.",
    "https://www.britannica.com/"],

    ["Caso Amanda Knox", "Itália", 2007,
    "Investigação criminal",
    "A investigação da morte de Meredith Kercher teve repercussão internacional. Amanda Knox foi definitivamente absolvida da acusação de homicídio.",
    "https://www.bbc.com/"],

    ["Caso Lindbergh", "Estados Unidos", 1932,
    "Investigação criminal",
    "O sequestro do filho do aviador Charles Lindbergh tornou-se um dos casos criminais mais conhecidos da época.",
    "https://www.fbi.gov/"],

    ["Jack, o Estripador", "Reino Unido", 1888,
    "Mistério",
    "Uma série de homicídios em Londres motivou investigações históricas. A identidade do responsável nunca foi estabelecida definitivamente.",
    "https://www.nationalarchives.gov.uk/"],

    ["Zodiac", "Estados Unidos", 1968,
    "Mistério",
    "Uma investigação criminal na Califórnia tornou-se conhecida pelas comunicações atribuídas ao responsável. Sua identidade não foi confirmada.",
    "https://www.fbi.gov/"],

    ["Dália Negra", "Estados Unidos", 1947,
    "Mistério",
    "O homicídio de Elizabeth Short tornou-se um dos casos não solucionados mais conhecidos da história criminal americana.",
    "https://www.fbi.gov/"],

    ["Passo Dyatlov", "Rússia", 1959,
    "Mistério",
    "A morte de excursionistas nos Montes Urais originou diferentes investigações e estudos sobre possíveis causas naturais.",
    "https://www.nature.com/"],

    ["Homem de Somerton", "Austrália", 1948,
    "Mistério",
    "Um homem encontrado morto em uma praia australiana permaneceu sem identificação durante décadas. Pesquisas genéticas posteriores apontaram uma possível identidade.",
    "https://www.adelaide.edu.au/"],

    ["D. B. Cooper: investigação federal", "Estados Unidos", 2016,
    "Investigação histórica",
    "O FBI encerrou a investigação ativa do desaparecimento de Cooper em 2016, preservando registros históricos sobre o caso.",
    "https://www.fbi.gov/"],

    ["Fuga de Alcatraz", "Estados Unidos", 1962,
    "Mistério",
    "O desaparecimento de três prisioneiros da penitenciária de Alcatraz originou uma investigação sobre seu destino.",
    "https://www.fbi.gov/"],

    ["Roubo do Museu Isabella Stewart Gardner", "Estados Unidos", 1990,
    "Roubo de arte",
    "Obras de arte de grande valor histórico foram roubadas de um museu em Boston, originando uma investigação de longa duração.",
    "https://www.gardnermuseum.org/"],

    ["Roubo da Mona Lisa", "França", 1911,
    "Roubo de arte",
    "A pintura de Leonardo da Vinci foi roubada do Louvre e recuperada posteriormente.",
    "https://www.louvre.fr/"],

    ["Grande Roubo do Trem", "Reino Unido", 1963,
    "Investigação criminal",
    "Um roubo ferroviário de grande repercussão resultou em uma extensa investigação policial e condenações.",
    "https://www.nationalarchives.gov.uk/"],

    ["Cambridge Analytica", "Reino Unido", 2018,
    "Privacidade digital",
    "O uso de dados pessoais em atividades de análise política provocou investigações sobre privacidade e proteção de informações.",
    "https://ico.org.uk/"],

    ["WannaCry", "Internacional", 2017,
    "Crime cibernético",
    "Uma campanha internacional de ransomware afetou organizações e serviços públicos em diversos países.",
    "https://www.cisa.gov/"],

    ["SolarWinds", "Estados Unidos", 2020,
    "Crime cibernético",
    "Um comprometimento da cadeia de fornecimento de software afetou organizações governamentais e privadas.",
    "https://www.cisa.gov/"],

    ["Colonial Pipeline", "Estados Unidos", 2021,
    "Crime cibernético",
    "Um incidente de ransomware provocou interrupções nas operações de uma importante empresa de transporte de combustíveis.",
    "https://www.fbi.gov/"],

    ["Mt. Gox", "Japão", 2014,
    "Fraude financeira",
    "O colapso de uma importante plataforma de negociação de bitcoins originou investigações e processos judiciais.",
    "https://www.justice.gov/"],

    ["FTX", "Bahamas", 2022,
    "Fraude financeira",
    "O colapso da plataforma de criptomoedas resultou em investigações criminais e na condenação de Sam Bankman-Fried nos Estados Unidos.",
    "https://www.justice.gov/"],

    ["Escândalo Volkswagen", "Alemanha", 2015,
    "Fraude corporativa",
    "Investigações identificaram irregularidades em testes de emissões de veículos a diesel.",
    "https://www.epa.gov/"],

    ["Escândalo da FIFA", "Suíça", 2015,
    "Corrupção",
    "Investigações internacionais examinaram acusações de corrupção envolvendo dirigentes e organizações do futebol.",
    "https://www.justice.gov/"],

    ["Caso Kim Philby", "Reino Unido", 1963,
    "Espionagem",
    "Um oficial da inteligência britânica foi identificado como agente soviético, tornando-se uma figura central da espionagem da Guerra Fria.",
    "https://www.mi5.gov.uk/"],

    ["Caso Aldrich Ames", "Estados Unidos", 1994,
    "Espionagem",
    "Um funcionário da CIA foi condenado por espionagem em benefício da União Soviética e posteriormente da Rússia.",
    "https://www.fbi.gov/"],

    ["Caso Robert Hanssen", "Estados Unidos", 2001,
    "Espionagem",
    "Um agente do FBI foi preso e condenado por fornecer informações sigilosas à União Soviética e à Rússia.",
    "https://www.fbi.gov/"]

];

// Substitui um registro relacionado a Cooper
// para manter 50 casos distintos.

registros[34] = [
    "Caso dos Cinco do Central Park",
    "Estados Unidos",
    1989,
    "Erro investigativo",
    "Cinco jovens foram injustamente condenados. As condenações foram anuladas em 2002 após novas evidências.",
    "https://www.nyc.gov/"
];

// ==========================================
// CONVERSÃO DOS REGISTROS
// ==========================================

let casos = registros.map((item, index) => ({
    id: index + 1,
    title: item[0],
    country: item[1],
    year: item[2],
    category: item[3],
    summary: item[4],
    source: item[5],
    reviewed: false
}));

// ==========================================
// FAVORITOS
// ==========================================

let favoritos = [];

try {
    const dados = JSON.parse(
        localStorage.getItem("arquivo09_favoritos") || "[]"
    );

    favoritos = Array.isArray(dados) ? dados : [];
} catch {
    favoritos = [];
}

let paginaAtual = "inicio";

const $ = id => document.getElementById(id);

function escapar(valor) {
    return String(valor ?? "").replace(
        /[&<>"']/g,
        caractere => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[caractere]
    );
}

function normalizar(valor) {
    return String(valor)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function salvarFavoritos() {
    try {
        localStorage.setItem(
            "arquivo09_favoritos",
            JSON.stringify(favoritos)
        );
    } catch {
        console.warn("Não foi possível salvar os favoritos.");
    }
}

function alternarFavorito(id) {
    if (favoritos.includes(id)) {
        favoritos = favoritos.filter(item => item !== id);
    } else {
        favoritos.push(id);
    }

    salvarFavoritos();
    atualizarEstatisticas();
    renderizarCasos();
}

// ==========================================
// ESTATÍSTICAS E FILTROS
// ==========================================

function atualizarEstatisticas() {
    $("totalCasos").textContent = casos.length;

    $("totalPaises").textContent =
        new Set(casos.map(c => c.country)).size;

    $("totalCategorias").textContent =
        new Set(casos.map(c => c.category)).size;

    $("totalFavoritos").textContent =
        casos.filter(c => favoritos.includes(c.id)).length;
}

function preencherSelect(id, valores, texto) {
    const select = $(id);
    const anterior = select.value;

    select.replaceChildren(new Option(texto, ""));

    [...new Set(valores)]
        .sort((a, b) => a.localeCompare(b, "pt-BR"))
        .forEach(valor => {
            select.add(new Option(valor, valor));
        });

    if (valores.includes(anterior)) {
        select.value = anterior;
    }
}

function preencherFiltros() {
    preencherSelect(
        "categoria",
        casos.map(c => c.category),
        "Todas as categorias"
    );

    preencherSelect(
        "pais",
        casos.map(c => c.country),
        "Todos os países"
    );
}

function filtrarCasos() {
    const pesquisa = normalizar($("pesquisa").value);
    const categoria = $("categoria").value;
    const pais = $("pais").value;
    const ordem = $("ordenar").value;

    let resultado = casos.filter(caso => {
        const texto = normalizar(
            `${caso.title} ${caso.country}
            ${caso.category} ${caso.summary} ${caso.year}`
        );

        return (
            texto.includes(pesquisa) &&
            (!categoria || caso.category === categoria) &&
            (!pais || caso.country === pais) &&
            (
                paginaAtual !== "favoritos" ||
                favoritos.includes(caso.id)
            )
        );
    });

    if (ordem === "recentes") {
        resultado.sort((a, b) => b.year - a.year);
    }

    if (ordem === "antigos") {
        resultado.sort((a, b) => a.year - b.year);
    }

    if (ordem === "alfabetica") {
        resultado.sort((a, b) =>
            a.title.localeCompare(b.title, "pt-BR")
        );
    }

    return resultado;
}

// ==========================================
// CARTÕES DOS CASOS
// ==========================================

function renderizarCasos() {
    const resultado = filtrarCasos();

    $("resultados").textContent =
        `${resultado.length} registros encontrados`;

    if (!resultado.length) {
        $("listaCasos").innerHTML = `
            <div class="empty">
                Nenhum caso encontrado.
                Experimente alterar os filtros.
            </div>
        `;
        return;
    }

    $("listaCasos").innerHTML = resultado.map(caso => {
        const numero = String(caso.id).padStart(3, "0");
        const salvo = favoritos.includes(caso.id);

        return `
        <article class="case-card">

            <div class="case-cover">
                <span class="case-label">
                    DOSSIÊ Nº ${numero}
                </span>

                <span class="case-number">${numero}</span>

                <button
                    class="favorite-btn ${salvo ? "saved" : ""}"
                    data-favorito="${caso.id}"
                    aria-label="Alternar favorito"
                    aria-pressed="${salvo}">
                    ${salvo ? "♥" : "♡"}
                </button>
            </div>

            <div class="case-body">

                <div class="case-meta">
                    ${escapar(caso.country)} • ${caso.year}
                </div>

                <span class="category-tag">
                    ${escapar(caso.category)}
                </span>

                <h3>${escapar(caso.title)}</h3>

                <p>${escapar(caso.summary)}</p>

                <button
                    class="details-btn"
                    data-caso="${caso.id}">
                    ABRIR DOSSIÊ →
                </button>

            </div>

        </article>
        `;
    }).join("");
}

// ==========================================
// DOSSIÊ INDIVIDUAL
// ==========================================

function linkSeguro(url) {
    try {
        const endereco = new URL(url);

        return endereco.protocol === "https:"
            ? endereco.href
            : "";
    } catch {
        return "";
    }
}

function abrirCaso(id) {
    const caso = casos.find(item => item.id === id);

    if (!caso) return;

    const numero = String(caso.id).padStart(3, "0");
    const fonte = linkSeguro(caso.source);

    $("conteudoModal").innerHTML = `

        <span class="category-tag">
            DOSSIÊ Nº ${numero}
        </span>

        <h2 class="modal-title">
            ${escapar(caso.title)}
        </h2>

        <div class="case-meta">
            ${escapar(caso.country)} • ${caso.year}
            • ${escapar(caso.category)}
        </div>

        <section class="modal-section">
            <h3>01 — Resumo da investigação</h3>
            <p>${escapar(caso.summary)}</p>
        </section>

        <section class="modal-section">
            <h3>02 — Referência temporal</h3>
            <p>Ano de referência do registro: ${caso.year}.</p>
        </section>

        <section class="modal-section">
            <h3>03 — Documentos e evidências</h3>
            <p>
                Documentos específicos ainda não cadastrados.
                Esta seção será ampliada após verificação.
            </p>
        </section>

        <section class="modal-section">
            <h3>04 — Depoimentos e registros audiovisuais</h3>
            <p>
                Nenhum depoimento ou material audiovisual
                verificado foi cadastrado neste registro.
            </p>
        </section>

        <section class="modal-section">
            <h3>05 — Fonte para pesquisa</h3>
            <p>
                Portal de referência para localizar informações
                e documentos relacionados ao caso.
            </p>

            ${fonte ? `
                <a class="source-link"
                   href="${escapar(fonte)}"
                   target="_blank"
                   rel="noopener noreferrer">
                   Acessar portal de referência ↗
                </a>
            ` : ""}
        </section>

        <section class="modal-section">
            <h3>06 — Revisão editorial</h3>
            <p>
                ${caso.reviewed
                    ? "Registro revisado."
                    : "Resumo inicial pendente de revisão documental."}
            </p>
        </section>
    `;

    $("modalCaso").showModal();
}

$("listaCasos").addEventListener("click", evento => {
    const favorito = evento.target.closest("[data-favorito]");
    const caso = evento.target.closest("[data-caso]");

    if (favorito) {
        alternarFavorito(Number(favorito.dataset.favorito));
    }

    if (caso) {
        abrirCaso(Number(caso.dataset.caso));
    }
});

$("fecharModal").addEventListener("click", () => {
    $("modalCaso").close();
});

$("modalCaso").addEventListener("click", evento => {
    if (evento.target === $("modalCaso")) {
        $("modalCaso").close();
    }
});

// ==========================================
// NAVEGAÇÃO
// ==========================================

function navegar(pagina) {
    paginaAtual = pagina;

    document.querySelectorAll(".nav-btn").forEach(botao => {
        botao.classList.toggle(
            "active",
            botao.dataset.page === pagina
        );
    });

    $("hero").hidden = pagina !== "inicio";
    $("arquivo").hidden = pagina === "sobre";
    $("sobre").hidden = pagina !== "sobre";

    $("tituloSecao").textContent =
        pagina === "favoritos"
            ? "Meus favoritos"
            : "Investigações";

    $("pesquisa").value = "";
    $("categoria").value = "";
    $("pais").value = "";

    renderizarCasos();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.querySelectorAll(".nav-btn").forEach(botao => {
    botao.addEventListener("click", () => {
        navegar(botao.dataset.page);
    });
});

$("explorar").addEventListener("click", () => {
    $("arquivo").scrollIntoView({
        behavior: "smooth"
    });
});

$("pesquisa").addEventListener("input", renderizarCasos);
$("categoria").addEventListener("change", renderizarCasos);
$("pais").addEventListener("change", renderizarCasos);
$("ordenar").addEventListener("change", renderizarCasos);

// ==========================================
// EXPANSÃO FUTURA POR ARQUIVO JSON
// ==========================================

async function carregarCasosExternos() {

    try {
        const resposta = await fetch("data/cases.json");

        if (!resposta.ok) {
            throw new Error("Arquivo indisponível");
        }

        const novos = await resposta.json();

        if (!Array.isArray(novos)) {
            throw new Error("Formato JSON inválido");
        }

        const ids = new Set(casos.map(c => c.id));
        const titulos = new Set(
            casos.map(c => normalizar(c.title))
        );

        let adicionados = 0;

        for (const caso of novos) {

            const valido =
                Number.isSafeInteger(caso.id) &&
                caso.id > 0 &&
                typeof caso.title === "string" &&
                typeof caso.country === "string" &&
                Number.isInteger(caso.year) &&
                typeof caso.category === "string" &&
                typeof caso.summary === "string";

            if (!valido) continue;

            const titulo = normalizar(caso.title);

            if (ids.has(caso.id) || titulos.has(titulo)) {
                continue;
            }

            casos.push(caso);
            ids.add(caso.id);
            titulos.add(titulo);
            adicionados++;
        }

        preencherFiltros();
        atualizarEstatisticas();
        renderizarCasos();

        console.log(`${adicionados} novos casos adicionados.`);

    } catch (erro) {
        console.warn(
            "O acervo inicial continua disponível.",
            erro.message
        );
    }
}

// Ativaremos esta função na próxima etapa:
// carregarCasosExternos();

// ==========================================
// INICIALIZAÇÃO
// ==========================================

$("anoAtual").textContent = new Date().getFullYear();

preencherFiltros();
atualizarEstatisticas();
renderizarCasos();

console.log("ARQUIVO 09 iniciado.");
console.log(`Total de casos: ${casos.length}`);
