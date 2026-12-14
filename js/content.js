// Dados locais compartilhados pelos painéis e pelo acesso rápido.
// Inclua apenas links públicos e contribuições com autoria confirmada.
const name = 'Ana Julia Bandeira Maximo';
const profile = [
    'Olá, meu nome é Ana Julia. Estudo Análise e Desenvolvimento de Sistemas na Unicamp e sou técnica em Informática pelo CEMEP.',
    'Tenho interesse em desenvolvimento de software, inteligência artificial e dados. Gosto de explorar como uma interface pode ajudar alguém a aprender, seja em um jogo educativo ou em um ambiente interativo como este escritório.'
];

const distinction = '1º lugar na FEMIC 2024';
// Cada mídia recebe type, src e alt (imagem) ou caption (vídeo).
const projects = [
    {
        title: 'KidSegura', highlight: distinction, context: 'Iniciação científica · CEMEP', year: 2024,
        repository: 'https://github.com/anajuliabandeiramaximo/KidSegura',
        media: [],
        objective: 'Ajudar crianças e responsáveis a reconhecer situações de risco e a conversar sobre proteção por meio de jogos e informações acessíveis.',
        description: 'Site de conscientização e prevenção do abuso sexual infantil. O projeto reúne orientações para responsáveis e atividades educativas, como o jogo do Semáforo.',
        contribution: 'Participei da construção das interfaces, da navegação e dos jogos educativos. Também contribuí para a documentação científica e a análise dos formulários de validação e usabilidade.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Python', 'Django'],
        links: [{ label: 'KidSegura na feira online da FEMIC', url: 'https://portal.femic.com.br/projeto/66d2f23fd38de0f28548850b' }]
    },
    {
        title: 'FT Coin', context: 'Programação Orientada a Objetos I e II · Unicamp', year: 2026,
        repository: 'https://github.com/RomaoVini/FTCoin-2s2026',
        media: [],
        description: 'Sistema acadêmico para acompanhar carteiras de moedas virtuais. A aplicação registra movimentações e apresenta relatórios de saldos, custo médio, ganhos e perdas.',
        objective: 'Aplicar a programação orientada a objetos para representar carteiras e separar as regras do modelo das operações de armazenamento.',
        contribution: 'Implementei o modelo Carteira e desenvolvi a interface CarteiraDAO e sua implementação em memória. Participei da organização das classes do módulo de carteira e trabalhei em equipe com Java, Git e GitHub.',
        tech: ['Java', 'Apache Maven', 'MariaDB']
    },
    {
        title: 'Acerte a Toupeira', context: 'Programação Web · Unicamp', year: 2026,
        repository: 'https://github.com/YasminBetioli/Whack-a-Mole',
        media: [],
        objective: 'Praticar a criação de interfaces responsivas e a sincronização de eventos, pontuação e tempo em um jogo para navegador.',
        description: 'Jogo de reflexos inspirado em Whac-a-Mole. O desafio é acertar as toupeiras que aparecem no tabuleiro antes que o tempo acabe.',
        contribution: 'Trabalhei no tabuleiro, na adaptação da interface e na lógica de níveis, pontuação, temporizador e pausa. Também ajustei a geração do tabuleiro às dimensões escolhidas e a exibição do histórico de partidas.',
        tech: ['HTML', 'CSS', 'JavaScript']
    },
    {
        title: 'Portfólio da Naju', context: 'Projeto pessoal', year: 2026,
        repository: 'https://github.com/anajuliabandeiramaximo/Ana-Julia-Portfolio',
        repositoryNote: 'O repositório não estava acessível sem login na última verificação.',
        media: [],
        objective: 'Apresentar minha trajetória de duas maneiras, com exploração livre do escritório ou leitura direta pelo acesso rápido.',
        description: 'Escritório 2.5D com tutorial RPG, objetos interativos e um caminho que toca notas conforme a personagem anda.',
        contribution: 'Usei IA como apoio ao desenvolvimento iterativo, com uma abordagem de vibe coding para prototipar ideias, experimentar soluções e refinar o visual. Organizei o código em módulos e desenvolvi o projeto em etapas com Git. Integrei animações, movimento, colisões e áudio, com navegação por teclado, opção de movimento reduzido e acesso direto aos conteúdos.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Web Audio API', 'SVG', 'Git']
    }
];

const education = [
    { title: 'Análise e Desenvolvimento de Sistemas', context: 'Unicamp', description: 'Início em 2025, com conclusão prevista para julho de 2028.' },
    { title: 'Técnico em Informática', context: 'CEMEP', description: 'Fevereiro de 2022 a dezembro de 2024.' }
];

const courses = [
    ['Implantação de Serviços de IA em Nuvem', 40],
    ['Fundamentos em Programação Mobile em Kotlin', 120],
    ['Implantação de Serviços em Nuvem', 40],
    ['Programação de Banco de Dados', 120],
    ['Desenvolvimento em JavaScript', 60]
];

// O mural e a conquista usam a mesma prévia da página original.
const certificate = {
    src: 'assets/awards/femic-2024.png',
    alt: 'Certificado do KidSegura pelo 1º lugar em Ciências Sociais e Aplicadas na FEMIC 2024',
    url: 'assets/awards/femic-2024.pdf'
};

const awards = [
    {
        title: distinction, context: 'Premiação', description: 'Projeto KidSegura.',
        image: certificate
    },
    {
        title: 'Microsoft Certified: Azure AI Fundamentals', context: 'Certificação profissional',
        description: 'AI-900 · Setembro de 2023.',
        links: [{ label: 'Ver selo da Microsoft no Credly', url: 'https://www.credly.com/badges/781b66f9-a75c-4a1f-9a9c-53e23d32ba14' }]
    }
];
const skills = [
    { title: 'Linguagens de programação', tech: ['C', 'Java', 'Python', 'JavaScript', 'PHP', 'C#', 'Kotlin'] },
    { title: 'Desenvolvimento web', tech: ['HTML', 'CSS', 'Bootstrap', 'Django'] },
    { title: 'Bancos de dados', tech: ['SQL', 'SQL Server'] },
    { title: 'Inteligência artificial e dados', tech: ['Fundamentos de machine learning', 'IA no Microsoft Azure'] },
    { title: 'Ferramentas', tech: ['Git', 'GitHub'] },
    { title: 'Engenharia de software', tech: ['Programação orientada a objetos', 'Modularização', 'Controle de versão'] }
];

const experience = [
    {
        title: 'Oficineira Voluntária', context: 'ASAS · 2025–2026',
        description: 'Como voluntária, conduzi oficinas de inteligência emocional e orientação de carreira para estudantes do Ensino Fundamental da rede pública. Também participei da coordenação das oficinas.'
    },
    {
        title: 'Pesquisadora e desenvolvedora web', context: 'CEMEP · Fevereiro a outubro de 2024',
        description: projects[0].contribution, highlight: projects[0].title
    }
];

const contacts = [
    { label: 'GitHub', url: 'https://github.com/anajuliabandeiramaximo' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ana-julia-bandeira-maximo/' }
];

const pages = [
    ['Meu pequeno universo', 'Nem tudo sobre mim cabe em um currículo…', 'butterfly'],
    ['Entre notas musicais', 'Comecei a tocar órgão aos seis anos. Gosto de experimentar partituras.', 'music'],
    ['Palavras que guardo', 'Também gosto de escrever poesia e pequenos textos autorais.', 'pen'],
    ['Mundos que exploro', 'Entre os jogos que mais me interessam estão os simuladores de vida, como The Sims.', 'pad'],
    ['Um pouquinho de mim', 'Cozinhar e passar tempo com as pessoas que eu amo também fazem parte do meu tempo livre.', 'cup']
];

const memories = [
    {
        title: 'KidSegura', caption: 'Apresentação científica',
        image: { src: 'assets/projects/kidsegura/poster.jpg', alt: 'Pôster científico do KidSegura com metodologia e resultados' }
    },
    { title: distinction, caption: 'Ciências Sociais e Aplicadas', image: certificate },
    {
        title: 'Bragantec', caption: 'Feira de Ciência e Tecnologia',
        image: { src: 'assets/memories/bragantec.jpg', alt: 'Palestrante com microfone diante do painel da Bragantec' }
    },
    {
        title: 'Faculdade de Tecnologia', caption: 'Unicamp',
        image: { src: 'assets/memories/faculdade-tecnologia.jpg', alt: 'Letreiro iluminado da FT ao anoitecer' }
    },
    {
        title: 'ASAS', caption: 'Oficinas em grupo',
        image: { src: 'assets/memories/asas.jpg', alt: 'Grupo reunido em sala de aula com certificados' }
    }
];
// Os dois modos compartilham a mesma fonte de conteúdo.
export const content = {
    about: {
        title: 'Sobre mim', icon: '♡', summary: name,
        profile, groups: [{ heading: 'Experiências', cards: experience }]
    },
    projects: {
        title: 'Meus projetos', icon: '✦', summary: 'Pesquisa, programação e projetos pessoais.',
        projects
    },
    formation: {
        title: 'Formação', icon: '✎', summary: 'Trajetória acadêmica e cursos complementares.',
        groups: [{ cards: education }], courses
    },
    awards: {
        title: 'Conquistas', icon: '★', summary: 'Premiação e certificação profissional.',
        groups: [{ cards: awards }]
    },
    skills: {
        title: 'Habilidades', icon: '⌘', summary: 'Tecnologias e práticas estudadas em cursos e projetos.',
        groups: [{ cards: skills }]
    },
    memories: {
        title: 'Mural de memórias', icon: '✿', summary: 'Registros da minha trajetória acadêmica e do voluntariado.', memories
    },
    hobbies: {
        title: 'Meus gostos além do código', icon: '♫', summary: 'Meu caderninho de hobbies.', pages
    },
    resume: {
        title: 'Meu currículo', icon: '▣', summary: 'Formação, experiências e competências.',
        pdf: 'assets/documents/curriculo-publico.pdf',
        download: 'AnaJuliaBandeiraMaximo_Curriculo.pdf'
    },
    contact: {
        title: 'Contato', icon: '✉', summary: 'Meus perfis profissionais.', name, contacts
    },
    mirror: {
        title: 'Espelho', icon: '✧', quote: 'Apesar de tudo, ainda é você.', source: 'Undertale'
    },
    organ: {
        title: 'Órgão musical', icon: '♫',
        instructions: 'Toque nas teclas para ouvir. O som e o volume ficam na barra superior.',
        notes: ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si', 'Dó']
    }
};

// Ordem das seções no menu profissional (sem os easter eggs).
export const quickOrder = [
    'about', 'projects', 'formation', 'awards', 'skills',
    'memories', 'hobbies', 'resume', 'contact'
];

// Cada posição do array representa uma fala do tutorial.
export const tutorial = [
    'Oi! Que bom que você chegou! Eu sou a Naju, e este é o meu pequeno universo.',
    'Cada objeto deste escritório guarda um pedacinho da minha história. Vamos explorar?',
    'Use as setinhas ou WASD para me movimentar pelo cenário. No celular, use os botões direcionais.',
    'Ah! Percebeu o caminho de teclas? Cada passo pode se transformar em uma nota! Na parte de cima do caminho, experimente os sustenidos!',
    'Os objetos com contornos brilhantes são clicáveis. Explore meus projetos, conquistas e hobbies!',
    'Você também pode se aproximar de um objeto e pressionar E.',
    'Ajuste o volume ou silencie os sons quando quiser.',
    'Se estiver com pressa, utilize o menu de acesso rápido.',
    'Prontinho! Espero que você goste de conhecer um pouquinho mais sobre mim.'
];
