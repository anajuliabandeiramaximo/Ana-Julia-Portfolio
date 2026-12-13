// Dados locais compartilhados pelos painéis e pelo acesso rápido.
// Inclua apenas links públicos e contribuições com autoria confirmada.
const name = 'Ana Julia Bandeira Maximo';
const profile = [
    'Oi! Eu sou a Naju. Estudo Análise e Desenvolvimento de Sistemas na Unicamp e sou técnica em Informática pelo CEMEP.',
    'Tenho interesse em desenvolvimento de software, inteligência artificial e dados. Gosto de explorar como uma interface pode ajudar alguém a aprender, seja em um jogo educativo ou em um ambiente interativo como este escritório.'
];

const distinction = '1º lugar na FEMIC 2024';
const projects = [
    {
        title: 'KidSegura', highlight: distinction, context: 'Iniciação científica · CEMEP · 2024',
        description: 'Site de conscientização e prevenção do abuso sexual infantil. O projeto reúne orientações para responsáveis e atividades educativas, como o jogo do Semáforo.',
        contribution: 'Participei da construção das interfaces, da navegação e dos jogos educativos. Também contribuí para a documentação científica e a análise dos formulários de validação e usabilidade.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Python', 'Django'],
        links: [{ label: 'Apresentação científica', url: 'https://feccif.com.br/feira-virtual-2024/ciencias-sociais-aplicadas/sa24073kidsegura-site-para-conscientizacao-e-prevencao-de-abusos-sexuais-na-infancia/' }]
    },
    {
        title: 'FT Coin', context: 'Projeto acadêmico',
        description: 'Projeto em Java para praticar a programação orientada a objetos.',
        tech: ['Java']
    },
    {
        title: 'Acerte a Toupeira', context: 'Programação Web · Unicamp',
        description: 'Jogo de reflexos inspirado em Whac-a-Mole. O desafio é acertar as toupeiras que aparecem no tabuleiro antes que o tempo acabe.',
        contribution: 'Trabalhei no tabuleiro, na adaptação da interface e na lógica de níveis, pontuação, temporizador e pausa.',
        tech: ['HTML', 'CSS', 'JavaScript']
    },
    {
        title: 'Portfólio da Naju', context: 'Projeto pessoal',
        description: 'Escritório 2.5D com tutorial RPG, objetos interativos e um caminho que toca notas conforme a personagem anda.',
        contribution: 'Organizei o código em módulos e desenvolvi o projeto em etapas com Git. Integrei animações, movimento, colisões e áudio, com navegação por teclado, opção de movimento reduzido e acesso direto aos conteúdos.',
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

const awards = [
    { title: distinction, context: 'Premiação', description: 'Projeto KidSegura.' },
    { title: 'Microsoft Certified: Azure AI Fundamentals', context: 'Certificação profissional', description: 'AI-900 · Setembro de 2023.' }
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
        title: 'Coordenadora de oficinas', context: 'ASAS · 2025–2026',
        description: 'Comecei como oficineira voluntária e passei a coordenar oficinas de inteligência emocional e orientação de carreira para estudantes do Ensino Fundamental da rede pública.'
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
    ['Um pouquinho de mim', 'Cozinhar e assistir a séries também fazem parte do meu tempo livre.', 'cup']
];

const memories = [
    { title: projects[0].title, caption: 'Pesquisa e desenvolvimento web no CEMEP · 2024', art: 'code' },
    { title: awards[0].title, caption: awards[0].description, art: 'star' },
    { title: 'Unicamp', caption: education[0].title, art: 'book' },
    { title: experience[0].context, caption: 'Da atuação voluntária à coordenação de oficinas.', art: 'butterfly' },
    { title: 'Bragantec', caption: 'Participação na feira científica.', art: 'pen' }
];

// A ordem dos blocos também define a leitura do currículo sem PDF.
export const content = {
    about: {
        title: 'Sobre mim', icon: '♡', summary: name,
        profile, groups: [{ heading: 'Experiências', cards: experience }]
    },
    projects: {
        title: 'Meus projetos', icon: '✦', summary: 'Pesquisa, programação e projetos pessoais.',
        groups: [{ cards: projects }]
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
        title: 'Mural de memórias', icon: '✿', summary: 'Minha trajetória acadêmica em ilustrações.', memories
    },
    hobbies: {
        title: 'Naju além do código ♡', icon: '♫', summary: 'Meu caderninho de hobbies.', pages
    },
    resume: {
        title: 'Currículo', icon: '▣', summary: 'Formação, experiências e competências.',
        name, profile, contacts,
        groups: [
            { heading: 'Experiências', cards: experience },
            { heading: 'Formação', cards: education },
            { heading: 'Conquistas', cards: awards },
            { heading: 'Habilidades', cards: skills }
        ]
    },
    contact: {
        title: 'Contato', icon: '✉', summary: 'Meus perfis profissionais.', contacts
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
