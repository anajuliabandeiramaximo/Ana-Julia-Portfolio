// Conteúdo compartilhado pelo escritório e pelo acesso rápido.
// Edite os textos aqui, sem precisar mudar a lógica do jogo.
export const content = {
    about: {
        title: 'Sobre mim', icon: '♡',
        summary: 'Minha trajetória e meus interesses na tecnologia.',
        html: `
            <p>Oi! Eu sou a Naju, estudante de Análise e Desenvolvimento de Sistemas na Unicamp e técnica em Informática pelo CEMEP.</p>
            <p>Tenho interesse em desenvolvimento de software, inteligência artificial e dados.</p>`
    },
    projects: {
        title: 'Meus projetos', icon: '✦',
        summary: 'Projetos acadêmicos, pessoais e experiências práticas.',
        html: `
            <article class="quick-block">
                <h3>KidSegura · 2024</h3>
                <p>Projeto de iniciação científica voltado à conscientização e prevenção de abusos sexuais na infância. Contribuí para interfaces, navegação, funcionalidades educativas, documentação e análise de usabilidade.</p>
                <p class="tech">HTML · CSS · JavaScript · Bootstrap · Python · Django</p>
                <a href="https://feccif.com.br/feira-virtual-2024/ciencias-sociais-aplicadas/sa24073kidsegura-site-para-conscientizacao-e-prevencao-de-abusos-sexuais-na-infancia/" target="_blank" rel="noopener noreferrer">Apresentação científica ↗</a>
            </article>
            <article class="quick-block">
                <h3>Acerte a Toupeira</h3>
                <p>Jogo acadêmico de programação web. Detalhes e imagens a revisar.</p>
            </article>
            <article class="quick-block">
                <h3>FT Coin</h3>
                <p>Projeto acadêmico em Java. Contribuições individuais a revisar antes da publicação.</p>
            </article>`
    },
    formation: {
        title: 'Formação', icon: '✎',
        summary: 'Formação acadêmica e cursos complementares.',
        html: `
            <article class="quick-block"><h3>Unicamp — ADS</h3><p>2025 · previsão de conclusão: julho de 2028.</p></article>
            <article class="quick-block"><h3>CEMEP — Técnico em Informática</h3><p>2022–2024.</p></article>
            <article class="quick-block"><h3>Cursos complementares</h3><p>SENAI: IA em nuvem, Kotlin, serviços em nuvem, SQL Server e JavaScript.</p></article>`
    },
    awards: {
        title: 'Conquistas', icon: '★',
        summary: 'Premiações e certificações.',
        html: `
            <article class="quick-block"><h3>1º lugar — FEMIC 2024</h3><p>Projeto KidSegura.</p></article>
            <article class="quick-block"><h3>Microsoft Certified: Azure AI Fundamentals</h3><p>AI-900 · setembro de 2023.</p></article>`
    },
    skills: {
        title: 'Habilidades', icon: '⌘',
        summary: 'Tecnologias estudadas e utilizadas em projetos.',
        html: `
            <article class="quick-block"><h3>Programação</h3><p>C, Java, Python, JavaScript, PHP, C# e Kotlin — experiências acadêmicas e cursos.</p></article>
            <article class="quick-block"><h3>Web e dados</h3><p>HTML, CSS, Bootstrap, Django, SQL Server e Git.</p></article>
            <article class="quick-block"><h3>IA e nuvem</h3><p>Fundamentos de Azure e machine learning.</p></article>`
    },
    memories: {
        title: 'Mural de memórias', icon: '✿',
        summary: 'Experiências e momentos importantes da minha trajetória.',
        html: `
            <article class="quick-block"><h3>ASAS · 2025–2026</h3><p>De oficineira voluntária a coordenadora de oficinas de inteligência emocional e orientação de carreira.</p></article>
            <article class="quick-block"><h3>KidSegura · 2024</h3><p>Pesquisa e desenvolvimento web no CEMEP.</p></article>
            <article class="quick-block"><h3>Bragantec</h3><p>Espaço reservado para registros acadêmicos autorizados.</p></article>
            <p class="small">As fotografias reais serão incluídas após revisão e autorização.</p>`
    },
    hobbies: {
        title: 'Naju além do código ♡', icon: '♫',
        summary: 'Meus interesses fora da programação.',
        html: `
            <div class="scrap">
                <p><em>Nem tudo sobre mim cabe em um currículo...</em></p>
                <h3>♫ Música</h3><p>Minha história com o órgão musical começou aos seis anos.</p>
                <h3>✎ Escrita</h3><p>Poesia e pequenos textos autorais.</p>
                <h3>✧ Jogos</h3><p>Simuladores de vida, como The Sims.</p>
                <h3>♡ Outros interesses</h3><p>Culinária, séries e curiosidades.</p>
            </div>`
    },
    resume: {
        title: 'Currículo', icon: '▣',
        summary: 'Versão pública do currículo.',
        html: `<p>A versão pública do currículo será disponibilizada após revisão dos dados pessoais.</p>`
    },
    contact: {
        title: 'Contato', icon: '✉',
        summary: 'Links profissionais.',
        html: `
            <p><a href="https://github.com/anajuliabandeiramaximo" target="_blank" rel="noopener noreferrer">GitHub ↗</a></p>
            <p><a href="https://www.linkedin.com/in/ana-julia-bandeira-maximo/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></p>`
    },
    mirror: {
        title: 'Espelho', icon: '✧', summary: 'Uma pequena referência a Undertale.',
        html: `<p>Apesar de tudo, ainda é você.</p><p class="small">— Undertale</p>`
    },
    organ: {
        title: 'Órgão musical', icon: '♫', summary: 'Instrumento interativo.',
        html: `
            <p>Toque nas teclas para ouvir. O som e o volume ficam na barra superior.</p>
            <div class="piano">
                ${['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si', 'Dó']
                    .map((name, index) => {
                        const sharp = name.endsWith('♯');
                        const label = index === 12 ? 'Dó agudo' : name.replace('♯', ' sustenido');
                        return `<button data-note="${60 + index}" aria-label="${label}"
                            class="${sharp ? 'sharp' : 'natural'}">${name}</button>`;
                    }).join('')}
            </div>`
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
