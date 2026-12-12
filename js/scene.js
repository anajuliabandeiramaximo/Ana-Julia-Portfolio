// 01 — Funções auxiliares para desenhar objetos no SVG.
// O cenário usa coordenadas de 0 a 1000 (X) e de 0 a 600 (Y).
import { applySprites } from './sprites.js';

const svg = document.querySelector('#scene');

function rect(x, y, w, h, fill, extra = '') {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
}
function path(d, fill, extra = '') {
    return `<path d="${d}" fill="${fill}" ${extra}/>`;
}
function text(x, y, t, size = 13, fill = '#d8c5fa') {
    return `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-family="monospace" text-anchor="middle">${t}</text>`;
}
function line(x, y, X, Y, color = '#695078') {
    return `<path d="M${x} ${y}L${X} ${Y}" stroke="${color}" fill="none"/>`;
}
function plant(x, y) {
    return `<g transform="translate(${x} ${y})">
        ${path('M0 0L-12 -31L3 -20L7 -41L14 -17L29 -29L20 0', '#638b75')}
        ${rect(-5, 0, 29, 24, '#9874a9')}
        ${rect(-8, -3, 35, 6, '#d8c5fa')}
    </g>`;
}
function desk(x, y, w) {
    return `${path(`M${x-10} ${y+10}L${x} ${y}H${x+w}L${x+w-10} ${y+10}Z`, '#b38b9e')}
        ${rect(x-10, y+10, w, 12, '#74536f')}
        ${rect(x-5, y+22, 9, 40, '#4d3657')}
        ${rect(x+w-23, y+22, 9, 40, '#4d3657')}`;
}
function monitor(x, y, w) {
    return `${rect(x, y, w, 47, '#100e17', 'stroke="#bca5e5" stroke-width="3"')}
        ${rect(x+5, y+5, w-10, 35, '#27213d')}
        ${[0, 1, 2, 3].map(i => rect(x+11+(i%2)*7, y+11+i*6, w-25-i*5, i%2 ? '#cba8e8' : '#73bbac')).join('')}
        ${rect(x+w/2-4, y+47, 8, 10, '#685581')}
        ${rect(x+w/2-15, y+56, 30, 4, '#9681b0')}`;
}
function shelf(x, y, w, kind) {
    let art = rect(x, y, w, 100, '#69476b', 'stroke="#ab82ae" stroke-width="3"');
    art += rect(x+5, y+6, w-10, 88, '#251c33');
    const colors = ['#9f76bf', '#6b9f94', '#d1a8c4', '#8f739e', '#b9a5d8'];
    for (let row = 0; row < 3; row++) {
        art += rect(x+4, y+31+row*30, w-8, 4, '#a37d9e');
        for (let i = 0; i < 5; i++) {
            const bx = x+9+i*(w-15)/5;
            const by = y+11+row*30;
            if (kind === 'books') {
                art += rect(bx, by, 9+(i%2)*3, 20, colors[i]);
            } else if (i === 1 || i === 3) {
                art += path(`M${bx} ${by+2}h15v8l-6 5v4h5v3h-12v-3h5v-4l-7-5Z`, '#e5bf69');
            } else {
                art += rect(bx, by+3, 12, 15, '#d9c7ad');
            }
        }
    }
    return art;
}
function memoryBoard() {
    let art = rect(520, 100, 166, 105, '#8f6378', 'stroke="#cba794" stroke-width="4"');
    for (let i = 0; i < 6; i++) {
        const x = 531+(i%3)*50;
        const y = 114+Math.floor(i/3)*42;
        art += rect(x, y, 37, 35, '#f2e5d9');
        art += rect(x+4, y+4, 29, 22, ['#71659b', '#b888a3', '#786c8e'][i%3]);
        art += path(`M${x+5} ${y+25}l9-12 8 7 6-9 5 14Z`, '#d3b5db');
        art += rect(x+17, y-2, 4, 4, '#f5cb75');
    }
    return art;
}
function organ() {
    let art = rect(818, 410, 134, 81, '#79506d', 'stroke="#bd9bb3" stroke-width="3"');
    art += rect(827, 433, 116, 33, '#20182e');
    for (let i = 0; i < 14; i++) art += rect(831+i*8, 438, 7, 24, '#f8f5ff');
    for (let i = 0; i < 13; i++) {
        if (![2, 6].includes(i%7)) art += rect(836+i*8, 438, 5, 13, '#211b30');
    }
    return art + rect(861, 480, 50, 8, '#bfa2ce');
}

// 02 — Objetos interativos: dados, posição, dimensões e desenho.
// O id de cada objeto deve coincidir com uma chave de content.js.
function obj(id, label, x, y, w, h, art, solid = true) {
    return { id, label, x, y, w, h, art, solid };
}
export const objects = [
    obj('formation', 'Formação', 65, 112, 94, 112, shelf(65, 112, 94, 'books')),
    obj('projects', 'Projetos', 190, 150, 150, 90, `
        ${desk(200, 192, 140)}${monitor(203, 130, 67)}${monitor(278, 139, 53)}
        ${rect(222, 189, 45, 6, '#d8c5fa')}`),
    obj('awards', 'Conquistas', 370, 112, 110, 110, shelf(370, 112, 110, 'awards')),
    obj('memories', 'Mural de memórias', 520, 100, 166, 120, memoryBoard()),
    obj('skills', 'Habilidades', 730, 136, 82, 103, `
        ${rect(735, 140, 72, 78, '#74628a', 'stroke="#bea8e3" stroke-width="3"')}
        ${rect(742, 147, 58, 47, '#10191c')}${text(771, 174, '&gt;_', 24, '#8bdf85')}
        ${rect(744, 199, 54, 11, '#332841')}${rect(744, 218, 54, 17, '#59456f')}`),
    obj('mirror', 'Espelho', 866, 105, 70, 113, `
        ${rect(869, 105, 64, 100, '#9c79c1', 'rx="29"')}
        ${rect(876, 112, 50, 86, '#675b93', 'rx="23"')}
        ${path('M884 158L915 122M882 174L920 132', 'none', 'stroke="#d8c5fa" stroke-width="4" opacity=".65"')}`, false),
    obj('about', 'Sobre mim', 70, 404, 91, 78, `
        ${desk(78, 443, 80)}${rect(89, 408, 52, 36, '#d3b2df', 'stroke="#f0def6" stroke-width="2"')}
        ${rect(95, 414, 40, 24, '#766591')}${path('M98 437l12-15 9 10 7-6 9 11Z', '#b6a8e4')}`),
    obj('hobbies', 'Caderninho', 360, 440, 85, 54, `
        ${path('M360 450L422 440L445 479L380 491Z', '#9674d4', 'stroke="#d8c5fa" stroke-width="2"')}
        ${path('M380 491L445 479V485L382 498Z', '#f8f5ff')}${text(404, 467, '♡ ✧', 20)}`),
    obj('contact', 'Contato', 475, 447, 44, 50, `
        ${rect(479, 447, 35, 48, '#3e345b', 'rx="5" stroke="#d8c5fa" stroke-width="2"')}
        ${rect(483, 453, 27, 33, '#7965a0')}${text(496, 476, '✉', 18)}`),
    obj('resume', 'Currículo', 550, 449, 65, 50, `
        ${path('M550 459H570L578 450H615V494H550Z', '#c3a071', 'stroke="#f0d2a8" stroke-width="2"')}
        ${rect(560, 465, 44, 3, '#9c785c')}${rect(560, 473, 32, 3, '#9c785c')}`),
    obj('organ', 'Órgão musical', 810, 402, 145, 105, organ())
];

// 03 — As teclas pretas ficam um semitom acima da branca à esquerda.
const whiteKeys = Array.from({ length: 18 }, (_, i) => ({
    x: 90+i*46, y: 298, w: 44, h: 81,
    midi: 60+[0, 2, 4, 5, 7, 9, 11][i%7]+12*Math.floor(i/7)
}));

const blackKeys = whiteKeys.flatMap((key, index) => {
    const next = whiteKeys[index + 1];
    if (!next || next.midi - key.midi !== 2) return [];
    return [{ x: key.x + 33, y: key.y, w: 24, h: 42, midi: key.midi + 1, black: true }];
});

// A busca pelos pés testa primeiro as pretas, que cobrem parte das brancas.
export const keys = [...blackKeys, ...whiteKeys];

// 04 — Fundo do escritório: piso, parede e janela.
const background = `
    <g data-sprite="background">
        ${rect(0, 0, 1000, 600, '#17111f')}
    </g>
    <g data-sprite="walls">
        ${path('M38 35H962V239L1000 298V600H0V298L38 239Z', '#362642')}
        ${rect(38, 35, 924, 204, '#392948')}
        ${Array.from({length:16}, (_, i) => line(40+i*60, 35, 40+i*60, 240, '#473453')).join('')}
        ${rect(44, 44, 912, 7, '#684e7b')}${rect(44, 231, 912, 8, '#261b32')}
    </g>`;

const floor = `
    ${path('M38 239H962L1000 298V600H0V298Z', '#60435b')}
    ${Array.from({length:13}, (_, i) => line(0, 250+i*29, 1000, 250+i*29, '#795569')).join('')}
    ${Array.from({length:20}, (_, i) => line(i*52-30, 240, i*70-165, 600, '#78566b')).join('')}
    `;
const windowArt = `
    ${rect(85, 48, 239, 70, '#130e29', 'stroke="#9a7fbd" stroke-width="5"')}
    ${Array.from({length:26}, (_, i) => rect(92+(i*37)%223, 53+(i*19)%59, i%5===0 ? 3 : 1.5, i%5===0 ? 3 : 1.5, '#d8c5fa')).join('')}
    <circle cx="269" cy="75" r="20" fill="#f1ddff"/>
    ${line(165, 50, 165, 117, '#9a7fbd')}${line(245, 50, 245, 117, '#9a7fbd')}
    ${rect(80, 117, 249, 5, '#a58abb')}`;

// 05 — Filtros SVG: criam contornos seguindo a forma dos objetos.
const definitions = `
    <defs>
        <filter id="outline" x="-25%" y="-25%" width="150%" height="150%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="a"/>
            <feFlood flood-color="#9674d4"/>
            <feComposite in2="a" operator="in" result="border"/>
            <feMerge><feMergeNode in="border"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="bright" x="-30%" y="-30%" width="160%" height="160%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="3" result="a"/>
            <feFlood flood-color="#d8c5fa"/>
            <feComposite in2="a" operator="in" result="border"/>
            <feGaussianBlur in="border" stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="border"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
    </defs>`;

// 06 — Personagem e cristal (desenhos provisórios, não os sprites finais).
const charArt = `
    <ellipse cx="0" cy="0" rx="17" ry="5" fill="#100e17" opacity=".55"/>
    <g id="avatar" data-sprite="character" shape-rendering="crispEdges">
        <!-- Cabelo preso, rosto e brincos -->
        <path fill="#211722" d="M-17 -29V-49H-14V-53H-9V-56H9V-53H14V-49H17V-29H13V-24H-18V-27H-21V-36H-17Z"/>
        <path fill="#492d35" d="M-14 -44V-49H-10V-52H-3V-50H-8V-47H-11V-44ZM4 -52H10V-50H13V-47H9V-49H4Z"/>
        <path fill="#975640" d="M-14 -40H14V-34H11V-30H7V-24H-7V-30H-11V-34H-14Z"/>
        <path fill="#bd7e60" d="M-12 -43H-8V-46H-4V-49H4V-46H8V-43H12V-35H9V-32H5V-30H-5V-32H-9V-35H-12Z"/>
        <path fill="#211722" d="M-9 -42H-4V-41H-9ZM4 -42H9V-41H4ZM-8 -39H-5V-36H-8ZM5 -39H8V-36H5Z"/>
        <path fill="#692f38" d="M-4 -35H-2V-34H2V-35H4V-33H-4Z"/>
        <path fill="#ffcf77" d="M-14 -34H-11V-31H-14ZM11 -34H14V-31H11Z"/>
        <!-- Vestido e mangas com volume. A origem continua entre os pés. -->
        <path fill="#ad6e52" d="M-22 -18H-15V-7H-21V-10H-22ZM15 -18H22V-10H21V-7H15Z"/>
        <g id="leg1">${rect(-12, -8, 8, 8, '#ad6e52')}${rect(-13, -2, 9, 4, '#161321')}</g>
        <g id="leg2">${rect(4, -8, 8, 8, '#ad6e52')}${rect(4, -2, 9, 4, '#161321')}</g>
        <path fill="#191c36" d="M-23 -16V-23H-20V-27H-15V-29H15V-27H20V-23H23V-16H17V-13H19V-6H13V-5H-13V-6H-19V-13H-17V-16Z"/>
        <path fill="#303456" d="M-21 -18V-22H-18V-25H-15V-18ZM-13 -26H13V-17H15V-12H17V-8H-16V-13H-14V-18H-13ZM16 -26H18V-23H21V-19H16Z"/>
        <path fill="#bd7e60" d="M-12 -29H12V-27H9V-25H5V-23H2V-21H-2V-23H-5V-25H-9V-27H-12Z"/>
        <path fill="none" stroke="#ffcf77" d="M-6 -29L0 -25L6 -29"/>
        <path fill="#ffcf77" d="M-1 -26H1V-23H-1Z"/>
    </g>
    <g transform="translate(0 -74)">
        <g class="crystal-float"><g class="crystal-spin" data-sprite="crystal">
            ${path('M0 -12L10 0L0 12L-10 0Z', '#65d64e')}
            ${path('M0 -12V12L-10 0Z', '#289b35')}
            ${path('M0 -12L10 0H0Z', '#a8f49b')}
        </g></g>
    </g>`;

// 07 — Montagem do cenário e eventos dos objetos.
export function renderScene(onObject) {
    // No SVG, desenhamos por último a camada que deve aparecer por cima.
    const keyboard = keys.map((key, index) => {
        const color = key.black ? '#252035' : '#f8f5ff';
        const type = key.black ? 'black-key' : 'key-tile';
        const sprite = key.black ? 'blackKey' : 'whiteKey';
        return `
            <g class="${type}" data-key="${index}" data-sprite="${sprite}" fill="${color}">
                ${rect(key.x, key.y, key.w, key.h, 'inherit', 'stroke="#5b426b" stroke-width="1"')}
            </g>`;
    });
    const whiteLayer = keyboard.slice(blackKeys.length).join('');
    const blackLayer = keyboard.slice(0, blackKeys.length).join('');
    const interactiveArt = objects.map(o => `
        <g class="object" id="obj-${o.id}" data-id="${o.id}" tabindex="0" role="button" aria-label="${o.label}">
            ${rect(o.x, o.y, o.w, o.h, 'transparent', 'class="interaction-area"')}
            <g class="asset" data-sprite="${o.id}">${o.art}</g>
            <text class="object-label" x="${o.x+o.w/2}" y="${o.y-9}" text-anchor="middle">${o.label}</text>
        </g>`).join('');

    svg.innerHTML = `
        ${definitions}
        <g id="environment">
            ${background}
            <g data-sprite="floor">${floor}</g>
            <g data-sprite="window">${windowArt}</g>
        </g>
        <g id="decorations" pointer-events="none">
            <g data-sprite="plant">${plant(32, 221)}</g>
            <g data-sprite="plant">${plant(700, 219)}</g>
            <g data-sprite="rug">
                <ellipse cx="685" cy="470" rx="104" ry="45" fill="#9774b4" opacity=".65"/>
            </g>
        </g>
        <g id="musical-path">${whiteLayer}${blackLayer}</g>
        <g id="interactive-objects">${interactiveArt}</g>
        <g data-sprite="plant" pointer-events="none">${plant(942, 220)}</g>
        <g transform="translate(950 192)">
            <g id="butterfly" class="butterfly" data-sprite="butterfly" pointer-events="none">
                <path d="M0 0Q-18 -20 -14 -2Q-12 8 0 0Q14 8 14 -2Q18 -20 0 0" fill="#d8a8f2" stroke="#6b438c"/>
                <path d="M0 -4V6" stroke="#33233d"/>
            </g>
        </g>
        <g id="player" pointer-events="none">${charArt}</g>`;

    applySprites(svg);

    svg.querySelectorAll('.object').forEach(element => {
        element.addEventListener('click', () => onObject(element.dataset.id));
        element.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onObject(element.dataset.id);
            }
        });
    });
}
