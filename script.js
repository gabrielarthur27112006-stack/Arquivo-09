// =========================================================
// 1. FUNÇÕES AJUDANTES PARA CRIAR ARTISTAS E MÚSICAS (1 LINHA)
// =========================================================
// Notas: [energia, criatividade, carisma, profundidade, ousadia, elegancia] (1 a 10)
function criarArtista(nome, cargo, wikiTitulo, notas, bio, frase) {
  return { nome, cargo, wikiTitulo, notas, bio, frase };
}

function criarMusica(titulo, artista, genero, notas, descricao) {
  return { titulo, artista, genero, notas, descricao };
}

// =========================================================
// 2. BANCO DE ARTISTAS E ATORES (ADICIONE QUANTOS QUISER!)
// =========================================================
const ARTISTAS = [
  // Michael Jackson & BTS (Todos os 7 membros!)
  criarArtista("Michael Jackson", "Rei do Pop • Cantor, Dançarino & Compositor", "Michael_Jackson", [10, 10, 10, 8, 10, 9],
    "Perfeccionista, magnético e revolucionário. Você não entra em um lugar apenas para participar — você transforma o ambiente inteiro com sua energia e criatividade.",
    "“No mundo cheio de ódio, precisamos ousar ter esperança.”"),
  criarArtista("Jungkook (BTS)", "Cantor & Dançarino • Golden Maknae do BTS", "Jungkook", [10, 8, 10, 7, 9, 8],
    "Competitivo no melhor sentido, versátil e apaixonado por desafios. Você aprende rápido e se entrega 100% em tudo o que decide fazer.",
    "“Prefiro morrer do que viver sem paixão.”"),
  criarArtista("RM (BTS)", "Líder & Rapper do BTS • Compositor", "RM_(musician)", [6, 10, 8, 10, 7, 9],
    "Reflexivo, articulado e líder nato. Você observa o mundo com profundidade, ama boas conversas e inspira as pessoas ao seu redor pela inteligência.",
    "“Mesmo que não seja perfeito, você é uma edição limitada.”"),
  criarArtista("Jin (BTS)", "Vocalista do BTS • Worldwide Handsome", "Jin_(singer)", [7, 7, 10, 7, 6, 9],
    "Bem-humorado, leal e leve. Você sabe quebrar qualquer clima tenso com carisma natural e cuida das pessoas que ama sem precisar fazer alarde.",
    "“Seu esforço só precisa ser conhecido por você.”"),
  criarArtista("Suga (BTS)", "Rapper & Produtor Musical do BTS", "Suga_(rapper)", [5, 10, 6, 10, 8, 7],
    "Reservado por fora, intenso e genial por dentro. Você fala pouco, mas quando cria ou opina, vai direto ao ponto com autenticidade absoluta.",
    "“Tudo vai ficar bem no final.”"),
  criarArtista("J-Hope (BTS)", "Dançarino Principal & Rapper do BTS", "J-Hope", [10, 9, 10, 6, 8, 8],
    "Pura luz, ritmo e disciplina. Você contagia qualquer grupo com otimismo, mas por trás do sorriso existe uma dedicação incansável.",
    "“Eu sou a sua esperança, você é a minha esperança.”"),
  criarArtista("Jimin (BTS)", "Vocalista & Dançarino Principal do BTS", "Jimin", [8, 9, 9, 9, 8, 10],
    "Sensível, expressivo e extremamente elegante. Você coloca emoção verdadeira em cada gesto e conquista as pessoas pela gentileza e intensidade.",
    "“Vá pelo seu caminho, mesmo que viva por um dia.”"),
  criarArtista("V (BTS)", "Vocalista do BTS • Cantor & Ator", "V_(singer)", [6, 10, 9, 9, 9, 10],
    "Alma vintage, artística e imprevisível. Você tem um estilo único que não segue modinhas e enxerga beleza nos detalhes que ninguém mais nota.",
    "“Roxo significa confiar e amar por muito tempo.”"),

  // Ícones Pop, R&B e Hip-Hop
  criarArtista("Beyoncé", "Cantora & Performer • Queen B", "Beyoncé", [10, 9, 10, 8, 9, 10],
    "Presença de palco avassaladora e foco inabalável. Você trabalha duro em silêncio e deixa os resultados falarem por você.",
    "“O poder não é dado a você. Você tem que tomá-lo.”"),
  criarArtista("Bruno Mars", "Cantor, Compositor & Multi-instrumentista", "Bruno_Mars", [10, 9, 10, 6, 8, 9],
    "Charme clássico com energia contagiante. Você sabe animar qualquer festa e mistura nostalgia com estilo moderno como ninguém.",
    "“Você nunca pode errar quando coloca alma na música.”"),
  criarArtista("The Weeknd", "Cantor & Produtor • Rei do Synth-Pop Noturno", "The_Weeknd", [7, 10, 8, 9, 9, 8],
    "Misterioso, noturno e cinematográfico. Você vive intensamente suas emoções e transforma experiências difíceis em força criativa.",
    "“Eu me sinto mais vivo quando as luzes da cidade se acendem.”"),
  criarArtista("Taylor Swift", "Cantora & Compositora", "Taylor_Swift", [7, 10, 9, 9, 7, 9],
    "Estratégica, detalhista e contadora de histórias. Você lembra de cada detalhe e transforma sentimentos em grandes conquistas.",
    "“Não importa o que aconteça na vida, seja bom para as pessoas.”"),
  criarArtista("Lady Gaga", "Cantora & Atriz", "Lady_Gaga", [9, 10, 9, 8, 10, 8],
    "Corajosa, teatral e 100% autêntica. Você nunca teve medo de ser diferente e defende quem você é sem pedir licença.",
    "“Não deixe ninguém destruir sua alma criativa.”"),
  criarArtista("Rihanna", "Cantora & Empresária", "Rihanna", [8, 8, 10, 7, 10, 9],
    "Autoconfiante, independente e ditadora de tendências. Você faz tudo no seu próprio tempo e com atitude inconfundível.",
    "“Brilhe como um diamante.”"),
  criarArtista("Freddie Mercury", "Vocalista do Queen • Lenda do Rock", "Freddie_Mercury", [10, 10, 10, 8, 10, 8],
    "Extravagante, apaixonado e dono de uma voz inconfundível. Você nasceu para viver em grande estilo e marcar a história.",
    "“Eu não serei uma estrela do rock. Eu serei uma lenda.”"),
  criarArtista("Billie Eilish", "Cantora & Compositora", "Billie_Eilish", [5, 10, 7, 10, 9, 6],
    "Autêntica, introspectiva e avessa a padrões. Você prefere a verdade crua do que aparências superficiais.",
    "“Seja você mesmo, mesmo que isso assuste os outros.”"),
  criarArtista("Ariana Grande", "Cantora & Atriz", "Ariana_Grande", [8, 8, 9, 7, 7, 10],
    "Doce na aparência, mas com uma força gigantesca por dentro. Você supera obstáculos com resiliência e delicadeza.",
    "“Seja gentil consigo mesmo enquanto aprende.”"),
  criarArtista("Eminem", "Rapper & Produtor", "Eminem", [9, 10, 7, 10, 10, 5],
    "Intenso, focado e movido por superação. Quando dizem que você não consegue, é aí que você dá o seu melhor.",
    "“Você pode fazer qualquer coisa que colocar na sua mente.”"),
  criarArtista("Kendrick Lamar", "Rapper & Poeta Urbano", "Kendrick_Lamar", [7, 10, 8, 10, 9, 7],
    "Profundo, consciente e visionário. Você busca significado real em tudo e não se contenta com respostas rasas.",
    "“Seja humilde, mas nunca subestime seu valor.”"),
  criarArtista("Shakira", "Cantora & Dançarina", "Shakira", [10, 9, 10, 7, 8, 8],
    "Vibrante, livre e cheia de ritmo. Você mistura culturas, ideias e energia positiva por onde passa.",
    "“A música é a linguagem universal do coração.”"),
  criarArtista("Bad Bunny", "Cantor & Ícone Global", "Bad_Bunny", [9, 9, 9, 7, 10, 7],
    "Despojado, irreverente e fiel às suas raízes. Você quebra regras antigas e cria o seu próprio caminho.",
    "“Faça o que te faz feliz sem ligar para opiniões.”"),
  criarArtista("Harry Styles", "Cantor & Ator", "Harry_Styles", [8, 9, 10, 7, 9, 9],
    "Carismático, livre e acolhedor. Você espalha gentileza e tem coragem de experimentar novos estilos sem medo.",
    "“Trate as pessoas com gentileza.”"),
  criarArtista("Adele", "Cantora & Compositora", "Adele", [5, 8, 8, 10, 6, 10],
    "Clássica, sincera e dona de um coração gigante. Você valoriza conexões verdadeiras e emoções profundas.",
    "“Seja corajoso o suficiente para sentir tudo.”"),
  criarArtista("Dua Lipa", "Cantora & Compositora", "Dua_Lipa", [9, 8, 9, 6, 8, 9],
    "Moderna, focada e cheia de energia disco-pop. Você sabe equilibrar diversão com ambição profissional.",
    "“A confiança vem de trabalhar duro no que você ama.”"),
  criarArtista("Justin Bieber", "Cantor & Compositor", "Justin_Bieber", [8, 7, 9, 8, 7, 7],
    "Espontâneo, emotivo e em constante evolução. Você aprende com os próprios passos e valoriza recomeços.",
    "“Nunca diga nunca.”"),
  criarArtista("Ed Sheeran", "Cantor & Compositor", "Ed_Sheeran", [6, 9, 8, 9, 5, 7],
    "Simples, talentoso e próximo das pessoas. Você não precisa de exageros para emocionar quem está ao seu lado.",
    "“Tudo ficará bem no final; se não está bem, ainda não chegou ao fim.”"),
  criarArtista("SZA", "Cantora & Compositora de R&B", "SZA", [6, 9, 8, 10, 8, 8],
    "Honesta, sonhadora e sensível. Você expressa dúvidas e sentimentos reais com beleza única.",
    "“Permita-se crescer no seu próprio ritmo.”"),
  criarArtista("Post Malone", "Cantor & Rapper", "Post_Malone", [8, 8, 9, 8, 8, 5],
    "Gente boa, sem frescura e leal aos amigos. Você mistura estilos diferentes e trata todo mundo de igual para igual.",
    "“Seja legal com as pessoas e faça o que ama.”"),
  criarArtista("Lisa (BLACKPINK)", "Rapper & Dançarina", "Lisa_(rapper)", [10, 8, 10, 6, 9, 9],
    "Explosiva no palco, disciplinada nos bastidores e magnética. Você domina qualquer desafio com atitude.",
    "“Acredite em você mesmo mesmo quando ninguém mais acreditar.”"),
  criarArtista("Jennie (BLACKPINK)", "Cantora & Rapper", "Jennie_(singer)", [8, 8, 9, 7, 9, 10],
    "Sofisticada, determinada e ícone de estilo. Você sabe exatamente o que quer e transmite segurança natural.",
    "“Não tenha medo de ser quem você é.”"),
  criarArtista("Anitta", "Cantora & Empresária", "Anitta_(singer)", [10, 8, 10, 6, 10, 7],
    "Ousada, estratégica e incansável. Você transforma metas impossíveis em realidade com muita coragem.",
    "“Se ninguém acredita, eu mesma vou lá e faço.”"),
  criarArtista("Alok", "DJ & Produtor Musical", "Alok_(DJ)", [9, 9, 8, 7, 7, 8],
    "Conectado, visionário e focado em unir pessoas através da energia positiva e da tecnologia.",
    "“A música conecta almas além das palavras.”"),

  // Atores & Atrizes Famosos
  criarArtista("Zendaya", "Atriz & Ícone Fashion", "Zendaya", [8, 9, 9, 8, 8, 10],
    "Versátil, inteligente e elegante sem esforço. Você se adapta a qualquer desafio e mantém os pés no chão.",
    "“A melhor coisa que você pode ser é autêntica.”"),
  criarArtista("Tom Holland", "Ator • Homem-Aranha", "Tom_Holland", [9, 7, 10, 7, 7, 7],
    "Ágil, bem-humorado e heroico. Você tem energia de sobra e conquista todo mundo com espontaneidade.",
    "“Com grandes poderes vêm grandes responsabilidades.”"),
  criarArtista("Keanu Reeves", "Ator • Matrix & John Wick", "Keanu_Reeves", [7, 8, 8, 10, 8, 8],
    "Calmo, humilde e extremamente leal. Você não busca fama vazia, mas age com honra quando precisa proteger quem importa.",
    "“Cada luta na sua vida moldou quem você é hoje.”"),
  criarArtista("Leonardo DiCaprio", "Ator & Produtor", "Leonardo_DiCaprio", [7, 9, 9, 10, 8, 9],
    "Intenso, comprometido e visionário. Você mergulha de cabeça em cada projeto para entregar algo memorável.",
    "“Se você pode fazer o que faz de melhor e ser feliz, está à frente da maioria.”"),
  criarArtista("Will Smith", "Ator & Rapper", "Will_Smith", [10, 8, 10, 7, 8, 8],
    "Carismático, motivador e cheio de histórias. Você ilumina qualquer sala e acredita no poder do esforço diário.",
    "“Não existe caminho fácil para o sucesso.”"),
  criarArtista("Robert Downey Jr.", "Ator • Homem de Ferro", "Robert_Downey_Jr.", [9, 9, 10, 8, 10, 8],
    "Rápido no raciocínio, sarcástico na medida certa e genial. Você transforma crises em grandes reviravoltas.",
    "“Às vezes você precisa correr antes de saber andar.”"),
  criarArtista("Jenna Ortega", "Atriz • Wandinha", "Jenna_Ortega", [6, 9, 7, 10, 9, 8],
    "Observadora, independente e com humor ácido. Você prefere qualidade a popularidade e tem personalidade marcante.",
    "“Não mude quem você é para caber na caixa de ninguém.”"),
  criarArtista("Timothée Chalamet", "Ator • Duna & Wonka", "Timothée_Chalamet", [7, 10, 8, 9, 8, 9],
    "Sonhador, artístico e expressivo. Você valoriza histórias profundas e tem uma sensibilidade fora do comum.",
    "“Siga sua intuição artística acima de tudo.”"),
  criarArtista("Margot Robbie", "Atriz & Produtora", "Margot_Robbie", [9, 8, 10, 7, 8, 10],
    "Radiante, determinada e criativa. Você combina charme clássico com liderança moderna.",
    "“Trabalhe duro e seja gentil com todos no set.”"),
  criarArtista("Dwayne Johnson (The Rock)", "Ator & Atleta", "Dwayne_Johnson", [10, 6, 10, 7, 8, 7],
    "Disciplinado, protetor e motivador. Você acorda cedo para vencer seus próprios limites todos os dias.",
    "“Seja a pessoa mais dedicada na sala.”"),
  criarArtista("Pedro Pascal", "Ator • The Last of Us & Mandalorian", "Pedro_Pascal", [7, 8, 10, 9, 7, 8],
    "Protetor, caloroso e com humor envolvente. As pessoas confiam em você naturalmente.",
    "“Cuidar de quem amamos é a nossa maior força.”"),
  criarArtista("Cillian Murphy", "Ator • Oppenheimer & Peaky Blinders", "Cillian_Murphy", [5, 9, 7, 10, 8, 9],
    "Focado, silencioso e estrategista. Você não gosta de barulho desnecessário, mas domina completamente o que faz.",
    "“Deixe o trabalho falar mais alto que as palavras.”")

  // 👉 QUER CHEGAR A 200 OU 300 FAMOSOS?
  // Basta copiar a linha abaixo e trocar os dados:
  // criarArtista("Nome", "Profissão", "Nome_na_Wikipedia_em_Ingles", [8, 8, 8, 8, 8, 8], "Descrição...", "“Frase...”"),
];

// =========================================================
// 3. BANCO DE MÚSICAS (INCLUI MICHAEL JACKSON, BTS E HITS)
// =========================================================
const MUSICAS = [
  criarMusica("Billie Jean", "Michael Jackson", "Pop / Funk Clássico", [9, 10, 10, 8, 10, 9],
    "Uma batida hipnótica e inesquecível. Assim como essa música, você tem presença marcante, ritmo próprio e deixa sua marca por onde passa."),
  criarMusica("Thriller", "Michael Jackson", "Pop / Dance Cinematográfico", [10, 10, 10, 7, 10, 8],
    "Épica, criativa e cheia de energia. Você adora transformar momentos comuns em experiências grandiosas e memoráveis."),
  criarMusica("Smooth Criminal", "Michael Jackson", "Pop / Funk / R&B", [10, 9, 9, 7, 10, 10],
    "Ágil, precisa e cheia de estilo. Você resolve desafios com elegância e atitude impecável."),
  criarMusica("Man in the Mirror", "Michael Jackson", "Pop / Soul Inspirador", [6, 9, 8, 10, 7, 9],
    "Profunda e transformadora. Você acredita que mudar o mundo começa pelas próprias atitudes."),
  criarMusica("Dynamite", "BTS", "Disco-Pop", [10, 8, 10, 6, 8, 9],
    "Explosão de alegria e brilho! Você tem o dom de levantar o astral de qualquer ambiente instantaneamente."),
  criarMusica("Fake Love", "BTS", "Emo Hip-Hop / Pop", [7, 10, 8, 10, 9, 8],
    "Intensa, verdadeira e profunda. Você não suporta falsidade e valoriza sentimentos reais acima de tudo."),
  criarMusica("Seven", "Jungkook (feat. Latto)", "UK Garage / Pop", [10, 8, 10, 6, 9, 8],
    "Leve, viciante e cheia de atitude. Quando você gosta de algo ou alguém, se dedica os sete dias da semana."),
  criarMusica("Still With You", "Jungkook (BTS)", "R&B / Lo-Fi Jazz", [4, 9, 7, 10, 6, 9],
    "Nostálgica, sensível e acolhedora. Você valoriza memórias afetivas e momentos tranquilos com quem ama."),
  criarMusica("Like Crazy", "Jimin (BTS)", "Synth-Pop", [7, 9, 9, 9, 8, 10],
    "Magnética, emotiva e sofisticada. Você vive cada sentimento com intensidade cinematográfica."),
  criarMusica("Daechwita", "Agust D (Suga)", "Trap / Hip-Hop Tradicional", [9, 10, 8, 9, 10, 7],
    "Imponente e sem medo de nada. Você constrói seu próprio império do zero e não baixa a cabeça para obstáculos."),
  criarMusica("Blinding Lights", "The Weeknd", "Synthwave / Pop", [9, 9, 9, 8, 9, 8],
    "Velocidade noturna e adrenalina pura. Você está sempre em movimento buscando algo maior."),
  criarMusica("Uptown Funk", "Mark Ronson & Bruno Mars", "Funk / Pop", [10, 8, 10, 5, 8, 9],
    "Carisma puro em forma de som! Você sabe aproveitar a vida e contagia todo mundo com bom humor."),
  criarMusica("Bohemian Rhapsody", "Queen", "Rock Operático", [9, 10, 9, 10, 10, 8],
    "Única, imprevisível e genial. Você não cabe em rótulos simples e tem várias facetas incríveis."),
  criarMusica("Crazy in Love", "Beyoncé", "R&B / Pop", [10, 8, 10, 7, 9, 9],
    "Poderosa e confiante. Quando você chega, todos percebem sua energia imediatamente."),
  criarMusica("Bad Guy", "Billie Eilish", "Electropop Alternativo", [7, 10, 7, 8, 10, 6],
    "Irreverente, criativa e fora da curva. Você adora surpreender quem acha que já te decifrou."),
  criarMusica("As It Was", "Harry Styles", "Synth-Pop", [8, 8, 9, 8, 7, 9],
    "Leve por fora, reflexiva por dentro. Você sabe seguir em frente mesmo quando as coisas mudam."),
  criarMusica("Cruel Summer", "Taylor Swift", "Pop", [9, 9, 9, 8, 8, 8],
    "Vibrante, apaixonada e intensa. Você vive cada capítulo da sua vida como uma grande história."),
  criarMusica("Lose Yourself", "Eminem", "Hip-Hop", [10, 9, 8, 10, 10, 6],
    "Foco total e superação. Quando surge uma oportunidade, você agarra com unhas e dentes."),
  criarMusica("Levitating", "Dua Lipa", "Disco-Pop", [10, 8, 9, 6, 8, 9],
    "Radiante, dançante e otimista. Você traz leveza e brilho cósmico para os dias comuns."),
  criarMusica("Sunflower", "Post Malone & Swae Lee", "Pop / Hip-Hop Melódico", [7, 8, 9, 7, 6, 7],
    "Descontraída, leal e ensolarada. Você é aquela companhia boa que deixa tudo mais leve.")
];

// =========================================================
// 4. AS 20 PERGUNTAS DO QUIZ
// =========================================================
const PERGUNTAS = [
  {
    categoria: "Energia & Ritmo",
    texto: "1. Quando começa a tocar sua música favorita, qual é a sua reação imediata?",
    opcoes: [
      { texto: "Já começo a dançar ou marcar o ritmo no mesmo segundo", pontos: [10, 8, 9, 5, 9, 7] },
      { texto: "Fico prestando atenção na letra, nos instrumentos e na batida", pontos: [5, 10, 6, 10, 7, 8] },
      { texto: "Canto junto bem alto para animar quem está por perto", pontos: [9, 7, 10, 6, 8, 7] },
      { texto: "Curto em silêncio, entrando no clima cinematográfico da música", pontos: [4, 9, 7, 9, 7, 10] }
    ]
  },
  {
    categoria: "Personalidade",
    texto: "2. Como seus amigos mais próximos costumam descrever você?",
    opcoes: [
      { texto: "Cheio de energia, divertido e impossível de ignorar", pontos: [10, 7, 10, 5, 8, 7] },
      { texto: "Criativo, cheio de ideias diferentes e visão única", pontos: [7, 10, 8, 8, 9, 8] },
      { texto: "Calmo, observador e sempre com um bom conselho", pontos: [4, 8, 7, 10, 6, 9] },
      { texto: "Determinado, focado e corajoso para encarar desafios", pontos: [9, 8, 8, 8, 10, 8] }
    ]
  },
  {
    categoria: "Estilo Visual",
    texto: "3. Qual visual mais combina com a sua identidade?",
    opcoes: [
      { texto: "Algo icônico e marcante que chama atenção (jaqueta, brilho ou detalhes únicos)", pontos: [9, 10, 9, 7, 10, 9] },
      { texto: "Streetwear moderno, confortável e cheio de atitude", pontos: [8, 8, 8, 7, 9, 6] },
      { texto: "Clássico, alinhado e elegante em qualquer ocasião", pontos: [6, 7, 8, 8, 6, 10] },
      { texto: "Escuro, misterioso e minimalista", pontos: [5, 9, 6, 10, 8, 8] }
    ]
  },
  {
    categoria: "Palco & Foco",
    texto: "4. Se você tivesse que se apresentar para milhares de pessoas hoje, o que faria?",
    opcoes: [
      { texto: "Faria uma coreografia ensaiada nos mínimos detalhes para surpreender", pontos: [10, 10, 9, 8, 9, 9] },
      { texto: "Improvisaria com carisma e faria o público cantar junto", pontos: [9, 8, 10, 6, 9, 7] },
      { texto: "Criaria um show visual diferente de tudo o que já viram", pontos: [8, 10, 8, 9, 10, 8] },
      { texto: "Entregaria uma performance íntima e emocionante", pontos: [5, 9, 8, 10, 6, 10] }
    ]
  },
  {
    categoria: "Tempo Livre",
    texto: "5. Qual é o seu programa perfeito em um dia livre?",
    opcoes: [
      { texto: "Sair com amigos, ir a eventos ou fazer algo agitado", pontos: [10, 6, 10, 5, 8, 7] },
      { texto: "Criar algo novo: editar, desenhar, escrever ou testar ideias", pontos: [6, 10, 7, 9, 8, 8] },
      { texto: "Maratonar filmes, séries ou ouvir álbuns inteiros no fone", pontos: [4, 8, 6, 10, 6, 8] },
      { texto: "Treinar, jogar ou aprender uma habilidade nova", pontos: [9, 7, 8, 7, 8, 7] }
    ]
  },
  {
    categoria: "Desafios",
    texto: "6. Quando alguém diz que um objetivo seu é 'difícil demais', você:",
    opcoes: [
      { texto: "Uso isso como combustível para provar que consigo", pontos: [9, 8, 8, 8, 10, 7] },
      { texto: "Planejo em silêncio e surpreendo quando já estiver pronto", pontos: [6, 9, 7, 10, 8, 9] },
      { texto: "Busco um caminho criativo que ninguém pensou ainda", pontos: [7, 10, 8, 8, 9, 8] },
      { texto: "Levo na esportiva e sigo fazendo no meu ritmo", pontos: [6, 7, 9, 8, 6, 8] }
    ]
  },
  {
    categoria: "Cinema & Histórias",
    texto: "7. Qual gênero de filme mais prende a sua atenção?",
    opcoes: [
      { texto: "Ação, ficção científica e grandes aventuras", pontos: [10, 8, 8, 7, 9, 7] },
      { texto: "Suspense psicológico, mistério ou drama profundo", pontos: [5, 9, 6, 10, 8, 9] },
      { texto: "Comédia ou filmes leves para dar risada", pontos: [8, 7, 10, 5, 6, 7] },
      { texto: "Musicais, biografias de artistas ou romance épico", pontos: [7, 9, 9, 9, 7, 10] }
    ]
  },
  {
    categoria: "Comunicação",
    texto: "8. Em uma roda de conversa, qual costuma ser o seu papel?",
    opcoes: [
      { texto: "O que conta histórias e faz todo mundo rir", pontos: [9, 7, 10, 6, 7, 7] },
      { texto: "O que ouve tudo e depois solta a reflexão mais certeira", pontos: [4, 9, 7, 10, 7, 9] },
      { texto: "O que puxa assuntos criativos e ideias malucas", pontos: [8, 10, 8, 7, 9, 7] },
      { texto: "O que resolve problemas e organiza o grupo", pontos: [7, 7, 8, 8, 8, 9] }
    ]
  },
  {
    categoria: "Horário de Pico",
    texto: "9. Em que horário do dia você sente que sua mente funciona melhor?",
    opcoes: [
      { texto: "De manhã cedo, com energia total para produzir", pontos: [9, 7, 8, 7, 7, 9] },
      { texto: "À tarde, no meio do movimento e da ação", pontos: [9, 8, 9, 6, 8, 8] },
      { texto: "À noite, quando a cidade acende e o clima muda", pontos: [7, 9, 8, 9, 9, 8] },
      { texto: "De madrugada, no silêncio absoluto para pensar e criar", pontos: [4, 10, 6, 10, 8, 8] }
    ]
  },
  {
    categoria: "Trabalho em Equipe",
    texto: "10. Quando você faz parte de uma equipe ou grupo, você prefere:",
    opcoes: [
      { texto: "Liderar a visão geral e motivar o time", pontos: [8, 9, 9, 9, 8, 9] },
      { texto: "Cuidar da parte criativa e visual do projeto", pontos: [7, 10, 8, 8, 9, 9] },
      { texto: "Executar as tarefas mais difíceis na prática", pontos: [10, 7, 8, 7, 9, 7] },
      { texto: "Manter a harmonia e apoiar quem está precisando", pontos: [6, 7, 10, 9, 5, 9] }
    ]
  },
  {
    categoria: "Emoções",
    texto: "11. Como você lida quando está passando por um dia difícil?",
    opcoes: [
      { texto: "Coloco uma música pesada ou agitada para descarregar a energia", pontos: [10, 8, 7, 8, 10, 6] },
      { texto: "Fico na minha ouvindo músicas profundas até organizar os pensamentos", pontos: [4, 9, 6, 10, 7, 8] },
      { texto: "Converso com alguém de confiança ou procuro me distrair rindo", pontos: [7, 6, 10, 7, 6, 7] },
      { texto: "Transformo o sentimento em foco para trabalhar ou treinar mais", pontos: [9, 8, 7, 9, 9, 8] }
    ]
  },
  {
    categoria: "Sonhos & Ambição",
    texto: "12. O que mais importa para você no futuro?",
    opcoes: [
      { texto: "Deixar um legado grande e ser lembrado pelo que construí", pontos: [9, 10, 9, 9, 10, 9] },
      { texto: "Ter liberdade total para viver do meu jeito sem seguir padrões", pontos: [8, 9, 8, 8, 10, 7] },
      { texto: "Estar cercado de pessoas leais e viver momentos felizes", pontos: [7, 7, 10, 8, 6, 8] },
      { texto: "Alcançar excelência e dominar aquilo que amo fazer", pontos: [8, 9, 8, 9, 8, 10] }
    ]
  },
  {
    categoria: "Clima & Estética",
    texto: "13. Escolha um cenário que tem a sua cara:",
    opcoes: [
      { texto: "Um palco gigante com holofotes, fumaça e multidão vibrando", pontos: [10, 9, 10, 7, 10, 8] },
      { texto: "Uma cidade iluminada por néon depois da chuva", pontos: [7, 10, 7, 9, 9, 9] },
      { texto: "Um estúdio aconchegante cheio de instrumentos, livros e arte", pontos: [5, 10, 7, 10, 7, 8] },
      { texto: "Uma praia ensolarada com música boa e amigos", pontos: [9, 6, 10, 5, 7, 7] }
    ]
  },
  {
    categoria: "Perfeccionismo",
    texto: "14. Quando você termina algo que fez, qual é o seu pensamento?",
    opcoes: [
      { texto: "Ainda dá para melhorar um detalhe para ficar impecável", pontos: [8, 10, 8, 9, 8, 10] },
      { texto: "Ficou ótimo! Vamos celebrar e partir para a próxima", pontos: [10, 7, 10, 6, 8, 7] },
      { texto: "O importante é que tem a minha identidade verdadeira ali", pontos: [6, 9, 7, 10, 9, 8] },
      { texto: "Se ajudou ou divertiu alguém, já valeu a pena", pontos: [7, 7, 10, 8, 6, 8] }
    ]
  },
  {
    categoria: "Som Preferido",
    texto: "15. Qual elemento musical mais te conquista em uma faixa?",
    opcoes: [
      { texto: "Batida forte, grave pesado e ritmo que faz mexer o corpo", pontos: [10, 8, 9, 6, 9, 7] },
      { texto: "Vocal emocionante e melodia que arrepia", pontos: [6, 9, 8, 10, 7, 10] },
      { texto: "Letra inteligente, rimas rápidas ou mensagem profunda", pontos: [7, 10, 7, 10, 9, 7] },
      { texto: "Refrão chiclete e energia solar que levanta o humor", pontos: [9, 7, 10, 5, 7, 8] }
    ]
  },
  {
    categoria: "Regras",
    texto: "16. Qual é a sua relação com regras e tradições?",
    opcoes: [
      { texto: "Gosto de quebrar padrões e inventar algo totalmente novo", pontos: [9, 10, 8, 8, 10, 7] },
      { texto: "Respeito os clássicos, mas dou o meu toque moderno", pontos: [7, 9, 9, 8, 7, 10] },
      { texto: "Sigo o que faz sentido e ignoro o que limita minha criatividade", pontos: [7, 9, 7, 9, 9, 8] },
      { texto: "Valorizo organização, disciplina e respeito mútuo", pontos: [7, 6, 8, 8, 6, 10] }
    ]
  },
  {
    categoria: "Superpoder",
    texto: "17. Se pudesse escolher uma habilidade extraordinária, qual seria?",
    opcoes: [
      { texto: "Dominar qualquer dança, instrumento ou esporte instantaneamente", pontos: [10, 9, 9, 7, 9, 8] },
      { texto: "Ler as emoções das pessoas e inspirá-las com palavras", pontos: [6, 9, 10, 10, 7, 9] },
      { texto: "Viajar no tempo para viver diferentes épocas da música e do cinema", pontos: [7, 10, 8, 9, 8, 9] },
      { texto: "Ter energia infinita para realizar todos os meus projetos", pontos: [10, 8, 9, 7, 9, 8] }
    ]
  },
  {
    categoria: "Presença",
    texto: "18. Quando você entra em um lugar cheio de gente desconhecida:",
    opcoes: [
      { texto: "Logo puxo assunto e faço amizade facilmente", pontos: [9, 7, 10, 6, 8, 8] },
      { texto: "Observo o ambiente primeiro antes de me abrir", pontos: [5, 8, 6, 10, 7, 9] },
      { texto: "Mantenho minha postura confiante e deixo as pessoas virem até mim", pontos: [7, 8, 8, 8, 9, 10] },
      { texto: "Fico perto do meu grupo e curto a vibe do lugar", pontos: [7, 7, 9, 7, 6, 8] }
    ]
  },
  {
    categoria: "Inspiração",
    texto: "19. O que mais te dá orgulho em você mesmo?",
    opcoes: [
      { texto: "Minha criatividade e capacidade de imaginar coisas novas", pontos: [7, 10, 8, 9, 9, 8] },
      { texto: "Minha lealdade e o carinho que tenho por quem amo", pontos: [6, 7, 10, 9, 6, 9] },
      { texto: "Minha coragem de ser autêntico sem copiar ninguém", pontos: [8, 9, 8, 9, 10, 8] },
      { texto: "Minha força de vontade para nunca desistir", pontos: [10, 8, 8, 8, 9, 8] }
    ]
  },
  {
    categoria: "Gran Finale",
    texto: "20. Para fechar: qual frase resume melhor a sua essência?",
    opcoes: [
      { texto: "“Eu nasci para brilhar, criar e fazer história.”", pontos: [10, 10, 10, 8, 10, 9] },
      { texto: "“Minha força vem da minha verdade e da minha profundidade.”", pontos: [5, 10, 7, 10, 8, 9] },
      { texto: "“A vida é melhor quando espalhamos alegria e boa energia.”", pontos: [9, 7, 10, 6, 7, 8] },
      { texto: "“Elegância, foco e autenticidade em cada passo.”", pontos: [7, 8, 8, 8, 8, 10] }
    ]
  }
];

// =========================================================
// 5. LÓGICA DO QUIZ E BUSCA DE FOTOS REAIS
// =========================================================
let modoAtual = "completo";
let indicePergunta = 0;
let historicoRespostas = [];

const telaInicio = document.querySelector("#tela-inicio");
const telaQuiz = document.querySelector("#tela-quiz");
const telaResultado = document.querySelector("#tela-resultado");

// Iniciar pelo modo escolhido
document.querySelectorAll(".btn-modo").forEach((botao) => {
  botao.addEventListener("click", () => {
    modoAtual = botao.dataset.modo;
    indicePergunta = 0;
    historicoRespostas = [];
    mostrarTela(telaQuiz);
    renderizarPergunta();
  });
});

document.querySelector("#btn-voltar").addEventListener("click", () => {
  if (indicePergunta > 0) {
    indicePergunta--;
    historicoRespostas.pop();
    renderizarPergunta();
  } else {
    mostrarTela(telaInicio);
  }
});

document.querySelector("#btn-refazer").addEventListener("click", () => {
  mostrarTela(telaInicio);
});

function mostrarTela(telaAlvo) {
  [telaInicio, telaQuiz, telaResultado].forEach((t) => t.classList.remove("ativa"));
  telaAlvo.classList.add("ativa");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderizarPergunta() {
  const pergunta = PERGUNTAS[indicePergunta];
  document.querySelector("#contador-pergunta").textContent =
    `Pergunta ${indicePergunta + 1} de ${PERGUNTAS.length}`;
  document.querySelector("#barra-progresso").style.width =
    `${((indicePergunta + 1) / PERGUNTAS.length) * 100}%`;
  document.querySelector("#categoria-pergunta").textContent = pergunta.categoria;
  document.querySelector("#texto-pergunta").textContent = pergunta.texto;

  const listaOpcoes = document.querySelector("#lista-opcoes");
  listaOpcoes.innerHTML = "";

  pergunta.opcoes.forEach((opcao) => {
    const btn = document.createElement("button");
    btn.className = "opcao-btn";
    btn.textContent = opcao.texto;
    btn.addEventListener("click", () => {
      historicoRespostas.push(opcao.pontos);
      if (indicePergunta < PERGUNTAS.length - 1) {
        indicePergunta++;
        renderizarPergunta();
      } else {
        calcularResultado();
      }
    });
    listaOpcoes.appendChild(btn);
  });
}

function calcularAfinidade(notasUsuario, notasItem) {
  let somaDiferencas = 0;
  for (let i = 0; i < 6; i++) {
    somaDiferencas += Math.pow(notasUsuario[i] - notasItem[i], 2);
  }
  const distancia = Math.sqrt(somaDiferencas);
  const afinidade = Math.round(Math.max(68, Math.min(99, 100 - distancia * 2.3)));
  return afinidade;
}

async function buscarFotoReal(artista) {
  const img = document.querySelector("#foto-artista");
  const fallback = document.querySelector("#foto-fallback");

  // Prepara iniciais caso a foto demore ou esteja sem internet
  const iniciais = artista.nome
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
  fallback.textContent = iniciais;
  img.style.display = "none";
  fallback.style.display = "flex";

  try {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(artista.wikiTitulo)}`;
    const resposta = await fetch(url);
    const dados = await resposta.json();

    if (dados.thumbnail && dados.thumbnail.source) {
      img.src = dados.thumbnail.source;
      img.onload = () => {
        fallback.style.display = "none";
        img.style.display = "block";
      };
    }
  } catch (erro) {
    // Mantém o card estilizado com as iniciais se estiver offline
  }
}

function calcularResultado() {
  // Calcula a média das 20 respostas do usuário
  const mediaUsuario = [0, 0, 0, 0, 0, 0];
  historicoRespostas.forEach((resp) => {
    for (let i = 0; i < 6; i++) {
      mediaUsuario[i] += resp[i];
    }
  });
  for (let i = 0; i < 6; i++) {
    mediaUsuario[i] = mediaUsuario[i] / historicoRespostas.length;
  }

  // Ordena artistas e músicas por compatibilidade
  const artistasRanqueados = ARTISTAS.map((a) => ({
    ...a,
    afinidade: calcularAfinidade(mediaUsuario, a.notas)
  })).sort((a, b) => b.afinidade - a.afinidade);

  const musicasRanqueadas = MUSICAS.map((m) => ({
    ...m,
    afinidade: calcularAfinidade(mediaUsuario, m.notas)
  })).sort((a, b) => b.afinidade - a.afinidade);

  const topArtista = artistasRanqueados[0];
  const topMusica = musicasRanqueadas[0];

  // Controla quais blocos aparecem conforme o modo escolhido
  const blocoArtista = document.querySelector("#bloco-artista");
  const blocoMusica = document.querySelector("#bloco-musica");
  blocoArtista.style.display = modoAtual === "musica" ? "none" : "block";
  blocoMusica.style.display = modoAtual === "artista" ? "none" : "block";

  // Preenche Artista
  document.querySelector("#badge-compatibilidade").textContent = `${topArtista.afinidade}% de compatibilidade`;
  document.querySelector("#nome-artista").textContent = topArtista.nome;
  document.querySelector("#cargo-artista").textContent = topArtista.cargo;
  document.querySelector("#bio-artista").textContent = topArtista.bio;
  document.querySelector("#frase-artista").textContent = topArtista.frase;
  buscarFotoReal(topArtista);

  const rankingArtistas = document.querySelector("#ranking-artistas");
  rankingArtistas.innerHTML = artistasRanqueados
    .slice(1, 5)
    .map((a) => `<div class="ranking-item"><span>${a.nome}</span><strong>${a.afinidade}%</strong></div>`)
    .join("");

  // Preenche Música
  document.querySelector("#match-musica").textContent = `${topMusica.afinidade}% de sintonia musical`;
  document.querySelector("#titulo-musica").textContent = topMusica.titulo;
  document.querySelector("#autor-musica").textContent = `${topMusica.artista} • ${topMusica.genero}`;
  document.querySelector("#desc-musica").textContent = topMusica.descricao;
  document.querySelector("#link-ouvir").href =
    `https://www.youtube.com/results?search_query=${encodeURIComponent(topMusica.titulo + " " + topMusica.artista)}`;

  const rankingMusicas = document.querySelector("#ranking-musicas");
  rankingMusicas.innerHTML = musicasRanqueadas
    .slice(1, 4)
    .map((m) => `<div class="ranking-item"><span>${m.titulo} — ${m.artista}</span><strong>${m.afinidade}%</strong></div>`)
    .join("");

  // Configura botão de compartilhamento
  document.querySelector("#btn-compartilhar").onclick = async () => {
    const texto = `Fiz o quiz StarMatch (20 perguntas)!\n🎤 Meu artista gêmeo: ${topArtista.nome} (${topArtista.afinidade}%)\n🎵 Minha música: "${topMusica.titulo}" - ${topMusica.artista} (${topMusica.afinidade}%)`;

    if (navigator.share) {
      await navigator.share({ title: "StarMatch Quiz", text: texto });
    } else {
      await navigator.clipboard.writeText(texto);
      document.querySelector("#aviso-copia").textContent = "Resultado copiado! Agora é só colar no WhatsApp ou Instagram.";
    }
  };

  mostrarTela(telaResultado);
}