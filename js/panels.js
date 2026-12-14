// Componentes de leitura compartilhados pelo diálogo e pelo acesso rápido.
import { content } from './content.js';

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function links(items = []) {
    return items.filter(item => item.url?.startsWith('https://')).map(item =>
        `<a href="${escape(item.url)}" target="_blank" rel="noopener noreferrer">
            ${escape(item.label)} <span aria-hidden="true">↗</span>
        </a>`).join('');
}

// As fotos abrem em tamanho original. A prévia do certificado leva ao PDF.
function mediaLink(image, label = '') {
    return `<a class="memory-link" href="${escape(image.url || image.src)}"
        target="_blank" rel="noopener noreferrer">
        <img src="${escape(image.src)}" alt="${escape(image.alt)}" loading="lazy" decoding="async">
        ${label ? `<span>${escape(label)} ↗</span>` : ''}
    </a>`;
}

function card(item, heading) {
    const tag = heading ? 'h4' : 'h3';
    return `<article class="reading-card">
        ${item.context ? `<small>${escape(item.context)}</small>` : ''}
        <${tag}>${escape(item.title)}</${tag}>
        ${item.image ? mediaLink(item.image, 'Abrir certificado em PDF') : ''}
        ${item.highlight ? `<strong class="distinction">✦ ${escape(item.highlight)}</strong>` : ''}
        ${item.description ? `<p>${escape(item.description)}</p>` : ''}
        ${item.contribution ? `<p><strong>Minha contribuição</strong><br>${escape(item.contribution)}</p>` : ''}
        ${item.tech ? `<ul class="tags">${item.tech.map(t => `<li>${escape(t)}</li>`).join('')}</ul>` : ''}
        ${links(item.links)}
    </article>`;
}

// Só há galeria quando existem materiais cadastrados para publicação.
function projectMedia(items) {
    const figures = items.filter(file => file.src && ['image', 'video'].includes(file.type))
        .map(file => {
            const src = escape(file.src);
            const caption = file.caption ? `<figcaption>${escape(file.caption)}</figcaption>` : '';
            const media = file.type === 'video'
                ? `<video src="${src}" controls playsinline preload="metadata"
                    aria-label="${escape(file.caption)}"></video>`
                : `<img src="${src}" alt="${escape(file.alt)}" loading="lazy">`;
            return `<figure>${media}${caption}</figure>`;
        });
    return figures.length ? `<div class="project-media">${figures.join('')}</div>` : '';
}

function projectPage(project) {
    const repository = { label: 'Ver repositório no GitHub', url: project.repository };
    return `
        <article class="project-page">
            <header>
                <small>${escape(project.context)} · ${project.year}</small>
                <h3>${escape(project.title)}</h3>
                ${project.highlight ? `<strong class="distinction">✦ ${escape(project.highlight)}</strong>` : ''}
            </header>
            ${projectMedia(project.media)}
            <h4>Sobre o projeto</h4>
            <p>${escape(project.description)}</p>
            <h4>Objetivo</h4>
            <p>${escape(project.objective)}</p>
            <div class="project-work">
                <h4>Minhas contribuições</h4>
                <p>${escape(project.contribution)}</p>
            </div>
            <h4>Tecnologias utilizadas</h4>
            <ul class="tags">${project.tech.map(t => `<li>${escape(t)}</li>`).join('')}</ul>
            <footer>
                ${links([repository, ...(project.links || [])])}
                ${project.repositoryNote ? `<small>${escape(project.repositoryNote)}</small>` : ''}
            </footer>
        </article>`;
}

// Cada modo mantém os controles no DOM e substitui somente o projeto em leitura.
function projectBrowser(root, projects) {
    const buttons = compact => projects.map(({ title }, i) => `
        <button type="button" data-project="${i}" aria-label="${escape(title)}">
            ${compact ? '' : escape(title)}
        </button>`).join('');
    root.innerHTML = `
        <nav class="project-menu" aria-label="Escolher projeto">${buttons(false)}</nav>
        <div class="project-detail"></div>
        <div class="project-pager">
            <button type="button">← Anterior</button>
            <span aria-live="polite" aria-atomic="true"></span>
            <button type="button">Próximo →</button>
        </div>
        <nav class="project-dots" aria-label="Páginas dos projetos">${buttons(true)}</nav>`;

    const menu = root.querySelector('.project-menu');
    const detail = root.querySelector('.project-detail');
    const status = root.querySelector('.project-pager span');
    const [prev, next] = root.querySelectorAll('.project-pager button');
    const choices = root.querySelectorAll('[data-project]');
    let current = -1;

    function select(index) {
        if (index < 0 || index >= projects.length || current === index) return;
        const initial = current === -1;
        current = index;
        detail.innerHTML = projectPage(projects[index]);
        for (const choice of choices) {
            if (Number(choice.dataset.project) === current) choice.setAttribute('aria-current', 'page');
            else choice.removeAttribute('aria-current');
        }
        status.textContent = `${index+1} / ${projects.length}`;
        prev.disabled = index === 0;
        next.disabled = index === projects.length-1;
        if (!initial) {
            menu.children[index].focus({ preventScroll: true });
            const panel = root.closest('dialog');
            if (panel) panel.scrollTop = 0;
            else menu.scrollIntoView({ block: 'nearest' });
        }
    }

    for (const choice of choices) choice.onclick = () => select(Number(choice.dataset.project));
    prev.onclick = () => select(current-1);
    next.onclick = () => select(current+1);
    menu.onkeydown = event => {
        const focused = Number(event.target.dataset.project ?? current);
        const destination = {
            ArrowLeft: focused-1, ArrowRight: focused+1, Home: 0, End: projects.length-1
        }[event.key];
        if (!Number.isInteger(destination)) return;
        event.preventDefault();
        if (destination === current) menu.children[current].focus();
        else select(destination);
    };
    select(0);
}


// Desenhos próprios de contorno para os adesivos e cartões do mural.
const drawings = {
    butterfly: '<path d="M48 39C4 -16 0 47 25 49C5 68 39 85 48 52C57 85 91 68 71 49C96 47 92 -16 48 39Z"/><path d="M48 32V57M48 36Q44 20 38 23M48 36Q52 20 58 23M29 35L38 44M67 35L58 44" fill="none"/>',
    music: '<path d="M33 56V21L73 13V50H68V26L38 32V56Z"/><ellipse cx="25" cy="58" rx="13" ry="9"/><ellipse cx="60" cy="51" rx="13" ry="9"/>',
    pen: '<path d="M17 68L23 47L63 7Q84 4 82 25L42 65Z"/><path d="M23 47L42 65M57 14L76 32M20 59L26 66M59 66H84"/>',
    pad: '<path d="M22 21H74Q83 22 89 55Q90 76 68 54H28Q6 76 7 55Q13 22 22 21Z"/><path d="M21 37H38M29 29V45"/><circle cx="63" cy="40" r="3"/><circle cx="74" cy="32" r="3"/>',
    cup: '<path d="M64 30Q92 27 77 48L62 52ZM16 25H67Q68 65 43 65Q17 65 16 25Z"/><path fill="none" d="M12 67H78M34 17Q25 13 34 5M49 17Q40 13 49 5"/>',
    code: '<rect x="9" y="12" width="78" height="55" rx="6"/><path fill="none" d="M10 25H86M34 35L22 45L34 55M62 35L74 45L62 55M52 33L44 57"/>',
    star: '<path d="M48 5L60 27L85 32L67 50L71 73L48 62L25 73L29 50L11 32L36 27Z"/>',
    book: '<path d="M48 24Q28 10 9 17V61Q28 54 48 68Q68 54 87 61V17Q68 10 48 24V68Z"/>'
};

function sticker(art) {
    return `<svg class="sticker" viewBox="0 0 96 80" aria-hidden="true" stroke-width="3.5"
        stroke-linejoin="round" stroke-linecap="round">${drawings[art]}</svg>`;
}

function gallery(items) {
    return `<div class="pinboard">${items.map(item => `
        <figure>
            ${mediaLink(item.image)}
            <figcaption><strong>${escape(item.title)}</strong>${escape(item.caption)}</figcaption>
        </figure>`).join('')}</div>`;
}

function notebook(root, pages) {
    root.innerHTML = `
        <section class="journal" aria-label="Caderninho" tabindex="0">
            <div class="spread" aria-live="polite" aria-atomic="true"></div>
            <div class="page-controls">
                <button type="button">← Anterior</button>
                <span aria-hidden="true"></span>
                <button type="button">Próxima →</button>
            </div>
        </section>`;
    const [prev, next] = root.querySelectorAll('button');
    const spread = root.querySelector('.spread');
    let current = 0;

    function turn(index) {
        if (index < 0 || index >= pages.length) return;
        current = index;
        const [title, text, art] = pages[current];
        spread.innerHTML = `
            <div class="paper cover-art">
                ${sticker(art)}<h3>${escape(title)}</h3><span aria-hidden="true">♡ ✧ ♡</span>
            </div>
            <div class="paper entry">
                <span aria-hidden="true">✦</span><p>${escape(text)}</p>
                <small>Página ${current+1} de ${pages.length}</small>
            </div>`;
        root.querySelector('.page-controls span').textContent = `${current+1} / ${pages.length}`;
        // Mantém o foco ao chegar a uma extremidade do livro.
        prev.setAttribute('aria-disabled', String(current === 0));
        next.setAttribute('aria-disabled', String(current === pages.length-1));
    }

    prev.onclick = () => turn(current-1);
    next.onclick = () => turn(current+1);
    root.querySelector('.journal').onkeydown = event => {
        if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        turn(current + (event.key === 'ArrowRight' ? 1 : -1));
    };
    turn(0);
}

function organ(item) {
    const keys = item.notes.map((name, index) => {
        const label = index === 12 ? 'Dó agudo' : name.replace('♯', ' sustenido');
        return `<button data-note="${60+index}" aria-label="${escape(label)}"
            class="${name.endsWith('♯') ? 'sharp' : 'natural'}">${escape(name)}</button>`;
    });
    return `<p>${escape(item.instructions)}</p><div class="piano">${keys.join('')}</div>`;
}

// O leitor nativo e as duas ações usam o mesmo arquivo, relativo ao index.html.
function publicResume(item) {
    const url = escape(item.pdf);
    const alternative = '<p>Para ler o documento, use Abrir PDF ou Baixar currículo.</p>';
    const viewer = navigator.pdfViewerEnabled === false ? alternative : `
        <object class="resume-document" data="${url}#view=FitH" type="application/pdf"
            aria-label="Meu currículo em PDF, duas páginas">
            ${alternative}
        </object>`;

    return `
        <nav class="resume-actions" aria-label="Ações do currículo">
            <a href="${url}" target="_blank" rel="noopener noreferrer">
                <span aria-hidden="true">↗</span> Abrir PDF
            </a>
            <a class="primary" href="${url}" download="${escape(item.download)}">
                <span aria-hidden="true">↓</span> Baixar currículo
            </a>
        </nav>
        ${viewer}`;
}

export function renderSection(root, id) {
    const item = content[id];
    root.dataset.reading = id;
    if (item.projects) return projectBrowser(root, item.projects);
    if (item.pdf) {
        root.innerHTML = publicResume(item);
        return;
    }
    if (item.pages) return notebook(root, item.pages);
    if (item.memories) {
        root.innerHTML = gallery(item.memories);
        return;
    }
    if (item.notes) {
        root.innerHTML = organ(item);
        return;
    }
    if (item.quote) {
        root.innerHTML = `<blockquote>${escape(item.quote)}<footer>— ${escape(item.source)}</footer></blockquote>`;
        return;
    }

    root.innerHTML = `
        ${item.profile ? `<div class="profile">${item.profile.map(p => `<p>${escape(p)}</p>`).join('')}</div>` : ''}
        ${item.groups?.map(({ heading, cards }) => `
            ${heading ? `<h3>${escape(heading)}</h3>` : ''}
            <div class="reading-grid">${cards.map(entry => card(entry, heading)).join('')}</div>`).join('') || ''}
        ${item.courses ? `<h3>Cursos complementares · SENAI</h3>
            <ul class="courses">${item.courses.map(([title, hours]) =>
                `<li>${escape(title)} <strong>${hours} h</strong></li>`).join('')}</ul>` : ''}
        ${item.contacts ? `<nav class="channels" aria-label="Perfis profissionais">
            ${id === 'contact' ? `<div class="initials" aria-hidden="true">AJ</div><h3>${escape(item.name)}</h3>` : ''}
            ${links(item.contacts)}</nav>` : ''}`;
}
