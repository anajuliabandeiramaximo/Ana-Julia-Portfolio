// 01 — Funções auxiliares para desenhar objetos no SVG.
// O cenário usa coordenadas de 0 a 1000 (X) e de 0 a 600 (Y).
import { environment, foreground, rug, walkBounds } from './environment.js';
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
// Materiais compartilhados pelos móveis. A luz vem do alto à esquerda.
function gradient(id, colors, vertical = false) {
    const axis = vertical ? 'x2="0%" y2="100%"' : '';
    const stops = colors.map((color, i) =>
        `<stop offset="${i / (colors.length - 1)}" stop-color="${color}"/>`
    ).join('');
    return `<linearGradient id="${id}" ${axis}>${stops}</linearGradient>`;
}
const materials = `
    ${gradient('walnut', ['#bc8091', '#955d78', '#543553'], true)}
    ${gradient('rosewood', ['#70425f', '#ab7083', '#81506b', '#593656'])}
    ${gradient('brass', ['#ae624e', '#ffdc86', '#fff1ad', '#da8b52', '#975451'])}
    ${gradient('velvet', ['#513564', '#9268a5', '#69467f', '#382648'])}
    ${gradient('glass', ['#433965', '#8274b1', '#dab6eb'], true)}
    ${gradient('dusk', ['#403776', '#bb78cb', '#ffc0a4'], true)}
    ${gradient('paper', ['#fff2d7', '#dab2b9'], true)}
    <pattern id="deskGrain" width="74" height="13" patternUnits="userSpaceOnUse">
        <path d="M0 2Q16 5 37 2T74 2M9 10Q23 7 45 9T72 10M32 6h18" fill="none" stroke="#441e43" opacity=".28"/>
        <path d="M3 6h17m34-1h10M21 11h22" stroke="#ffd4ab" opacity=".28"/>
    </pattern>
    <radialGradient id="bulb"><stop stop-color="#fffbd3"/><stop offset=".32" stop-color="#ffcc73" stop-opacity=".66"/><stop offset="1" stop-color="#ff9342" stop-opacity="0"/></radialGradient>`;

const wood = 'url(#walnut)';
const gold = 'url(#brass)';
const paper = 'url(#paper)';
const fabric = 'url(#velvet)';
const ink = '#291a36';
const edge = 'stroke="#301e3c" stroke-width="1.5" stroke-linejoin="round"';
const trim = 'stroke="#edb899" stroke-width=".85"';

function repeat(count, draw) {
    return Array.from({ length: count }, (_, i) => draw(i)).join('');
}
function oval(x, y, rx, ry, fill, extra = '') {
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
}
function group(transform, art) {
    return `<g transform="${transform}">${art}</g>`;
}
function plank(x, y, w, h) {
    return rect(x, y, w, h, wood, edge) + rect(x, y, w, h, 'url(#deskGrain)') +
        line(x+1, y+1, x+w-1, y+1, '#efb092');
}
function plant(x, y) {
    return group(`translate(${x} ${y})`, `
        ${repeat(7, i => group(`rotate(${i*21-63} 8 0) scale(1 ${1-i%3*.16})`, `
            ${path('M8 2Q-4 -23 10 -34Q20 -14 8 2', i%2 ? '#527a68' : '#86a66a', edge)}
            ${line(8, 0, 10, -29, '#c3cc88')}`))}
        ${path('M-6 0H23L20 20Q9 25 -3 20Z', fabric, edge)}
        ${rect(-8, -3, 33, 6, 'url(#glass)', edge)}
        ${path('M-4 8H22M-3 16H21M5 12l4-4 4 4-4 4Z', gold, trim)}
    `);
}

// É possível ver o editor e uma prévia do céu da cidade em telas distintas.
function monitor(x, y, preview) {
    const display = preview ? `
        ${rect(3, 4, 65, 37, 'url(#dusk)')}
        ${oval(49, 14, 5, 5, '#fff2cf')}
        ${repeat(16, i => rect(4+i*4, 32-i*7%13, 4, 9+i*7%13, i%2 ? '#534173' : '#312648') +
            rect(5+i*4, 34-i*7%13, 1, 2, '#ffd890'))}
    ` : `
        ${rect(3, 4, 65, 37, '#1b2035')}
        ${rect(4, 5, 12, 35, '#36304a')}
        ${repeat(9, i => rect(6, 9+i*3, 4+i%5, 1, '#b492c9') +
            rect(19+i%3*4, 8+i*3.5, 9+i*5%13, 1.5, ['#e9a5ce', '#8cdac9', '#feb386'][i%3]) +
            rect(42+i%2*4, 8+i*3.5, 6+i*9%13, 1, '#ada5dc'))}
        ${rect(3, 39, 65, 2, '#597acc')}`;
    return group(`translate(${x} ${y}) skewY(${preview ? 5 : -5})`, `
        ${path('M31 44H40V55L54 59H17L31 55Z', fabric, edge)}
        ${rect(0, 0, 71, 46, '#393048', edge + ' rx="3"')}
        ${line(2, 1, 69, 1, '#cb98e7')}
        ${display}
        ${path('M24 4H34L15 41H5ZM38 4H41L22 41H19Z', '#ffffff', 'opacity=".09"')}
        ${rect(61, 43, 4, 1, '#adffd2')}
    `);
}
function workstation() {
    return `
        ${[189, 311].map(x => plank(x, 201, 30, 39) +
            repeat(2, i => plank(x+2, 204+i*17, 26, 15) + rect(x+11, 209+i*17, 8, 2, gold))).join('')}
        ${plank(179, 199, 170, 8)}
        ${group('translate(190 177) skewX(-26.5)', plank(0, 0, 170, 22))}
        ${path('M349 199L360 177V185L349 207Z', '#553150', edge)}
        ${monitor(194, 130, false)}
        ${monitor(268, 124, true)}
        ${group('translate(223 186) skewX(-24)', `
            ${rect(-5, -2, 89, 15, '#292440', edge + ' rx="3"')}
            ${repeat(3, row => repeat(14, i => rect(i*4.4, row*3.5, 3.5, 2.6,
                ['#df94c4', '#c6a1eb', '#84cbdb'][Math.floor(i/5)])))}
        `)}
        ${oval(319, 192, 10, 7, '#292440')}
        ${oval(319, 191, 5, 6, fabric, edge)}
        ${line(319, 186, 319, 190, '#a7fff6')}
        <path d="M190 188V179a10 10 0 0 1 20 0V188" fill="none" stroke="#342640" stroke-width="5"/>
        ${[191, 209].map(x => oval(x, 187, 5, 8, fabric, edge) + oval(x, 187, 2, 5, ink, trim)).join('')}
        ${oval(348, 183, 5, 5, 'none', trim)}
        ${rect(335, 176, 11, 12, paper, 'rx="3"')}
        ${oval(340.5, 176, 5.5, 2, '#642f40', trim)}
        ${text(340, 185, '♥', 8, '#b34978')}
        <!-- Cadeira giratória com costura, braços e rodízios -->
        <g transform="translate(281 220)">
            <path d="M0 -4V16M-21 21L0 15L21 21M0 15V25" stroke="#251b32" stroke-width="4" fill="none"/>
            ${[-21, 0, 21].map(x => oval(x, x ? 22 : 26, 3, 3, ink)).join('')}
            ${path('M-29 -12L-16 -24H15L22 -9V-3Q5 7 -27 -4Z', fabric, edge)}
            ${path('M-15 -8L-18 -43Q-17 -57 14 -54Q24 -52 21 -40L16 -8Q10 1 -15 -8', '#40314f', edge)}
            ${path('M-10 -10L-13 -41Q-13 -52 13 -49L15 -44L11 -11Q4 -6 -10 -10Z', fabric, trim)}
            ${path('M-12 -41Q-1 -37 15 -41M-9 -18Q2 -14 12 -18', 'none', 'stroke="#422950" stroke-width="2"')}
            ${[-29, 17].map(x => rect(x, -22, 4, 15, ink) + rect(x-3, -23, 11, 5, fabric, edge + ' rx="2"')).join('')}
        </g>`;
}

function books(count, row) {
    const colors = ['#ae6785', '#6f9a90', '#8468a5', '#d29879', '#59598b'];
    return repeat(count, i => {
        const h = 17+(i*7+row*5)%10;
        return group(`translate(${i*9} 0) rotate(${i === count-1 ? -12 : 0})`, `
            ${rect(0, -h, 8, h, colors[(i+row)%5], 'stroke="#271b38" rx="1"')}
            ${rect(1, 1-h, 1, h-2, '#fff', 'opacity=".28"')}
            ${rect(3, 4-h, 3, 5, paper)}
            ${rect(1, -4, 6, 1, gold)}`);
    });
}
function certificate() {
    return `
        ${rect(0, -25, 30, 25, '#5c3851', edge)}
        ${rect(2, -23, 26, 21, paper, trim)}
        ${rect(8, -19, 14, 2, '#87506b')}
        ${repeat(3, i => rect(5, -15+i*3, 19-i*2, 1, '#966881'))}
        ${oval(23, -7, 3, 3, '#bf5376', trim)}`;
}
function trophy() {
    return `
        <path d="M7 -22H0Q0 -12 10 -12M17 -22H24Q24 -12 14 -12" fill="none" stroke="#f8b662" stroke-width="2"/>
        ${path('M4 -26H20Q20 -12 14 -11V-6L20 -4H4L10 -6V-11Q4 -13 4 -26', gold, edge)}
        ${rect(3, -26, 18, 2, gold)}
        ${rect(3, -5, 18, 5, '#733d45', edge)}
        ${rect(8, -4, 8, 3, gold)}
        ${text(12, -16, '★', 8, '#9f5745')}`;
}
function shelf(x, y, w, kind) {
    const library = kind === 'books';
    const rows = library ? [books(8, 0), books(4, 1) +
        repeat(3, i => rect(44, -6-i*6, 30-i*2, 6, paper, 'stroke="#98628d" stroke-width="2"')), books(8, 3)] :
        [trophy() + group('translate(29 0)', certificate()) + group('translate(61 0)', certificate()),
            books(3, 1) + group('translate(31 0)', trophy()) +
            path('M63 -27L72 -10L81 -27H76L72 -19L68 -27Z', '#cb5375') + oval(72, -8, 7, 7, gold, trim) + text(72, -5, '★', 9, '#994b61'),
            books(3, 3) + group('translate(31 0)', certificate()) + group('translate(68 0)', books(2, 4))];
    return group(`translate(${x} ${y-12})`, `
        ${path(`M${w} 0l6 6v108l-6 6Z`, '#543150', edge)}
        ${rect(0, 0, w, 120, 'url(#rosewood)', edge)}
        ${rect(6, 5, w-12, 99, '#38243c', edge)}
        ${rows.map((art, i) => group(`translate(0 ${35+33*i})`,
            plank(4, 0, w-8, 5) + group('translate(10 0)', art))).join('')}
        ${plank(-2, -2, w+4, 7)}
        ${plank(5, 107, w-10, 13)}
        ${rect(w/2-8, 111, 16, 3, gold)}
        ${[1, w-9].map(left => rect(left, 120, 8, 7, ink)).join('')}`);
}

// Miniaturas ilustradas em papel fotográfico, com poses e fundos variados.
function photo(i) {
    const portrait = (x, n) => group(`translate(${x} ${n%3})`, `
        ${oval(0, 11, 6, 8, ink)}
        ${path('M-8 23Q-8 14 0 14T8 23Z', ['#875077', '#346673', '#f3caad'][n%3])}
        ${oval(0, 10, 4, 5, ['#c58059', '#f6bc95', '#96523e'][n%3])}
        ${path('M-5 10Q-5 2 0 4Q6 3 5 10L1 7Z', ink)}
        ${rect(-2, 10, 1, 1, ink)}${rect(1, 10, 1, 1, ink)}`);
    return `
        ${rect(1, 2, 34, 34, '#503041')}
        ${rect(0, 0, 34, 34, paper)}
        ${rect(2, 2, 30, 25, ['url(#dusk)', '#588393', '#745786'][i%3])}
        ${oval(26, 7, 3, 3, '#ffe3a5')}
        ${path('M2 20L10 12L16 17L24 11L32 18V27H2Z', '#443758')}
        ${i === 3 ? text(17, 22, '♫', 17, '#fff7bd') :
            [1, 4, 6].includes(i) ? portrait(17, i) : portrait(10, i) + portrait(24, i+1)}
        ${line(9, 30, 24, 30, '#ab7d8e')}
        ${oval(17, 1, 2, 2, i%2 ? gold : '#e56480')}`;
}
function memoryBoard() {
    return group('translate(520 100)', `
        ${plank(-2, -2, 170, 110)}
        ${rect(4, 4, 158, 98, '#a46964', edge)}
        ${repeat(140, i => rect(6+i*41%154, 6+i*i%93, 2, 1, '#814d54'))}
        ${repeat(8, i => group(`translate(${8+i%4*39} ${17+Math.floor(i/4)*43+i%3*2}) rotate(${[5,-6,2,-3][i%4]} 17 1)`, photo(i)))}
        ${path('M0 0Q41 24 83 0Q125 24 166 0', 'none', 'stroke="#553147" stroke-width="2"')}
        ${repeat(11, i => {
            const t = i%5/5;
            const x = i*16.6;
            const y = 3+48*t*(1-t);
            return oval(x, y, 12, 12, 'url(#bulb)') + oval(x, y, 2, 3, '#fffbd4');
        })}
        ${text(81, 59, '★', 14, '#ffe58d')}`);
}

// A costura do encosto acompanha a divisão dos assentos.
function sofa() {
    return group('translate(196 421)', `
        ${oval(53, 79, 69, 12, 'url(#shade)')}
        ${[6, 89].map(x => plank(x, 68, 11, 13)).join('')}
        ${rect(2, 0, 102, 72, fabric, edge + ' rx="12"')}
        ${[8, 54].map(x => `
            ${rect(x, 4, 44, 45, 'url(#glass)', edge + ' rx="9"')}
            ${oval(x+22, 23, 2, 2, fabric, trim)}
            ${rect(x, 43, 44, 18, fabric, edge + ' rx="5"')}
            ${line(x+5, 46, x+39, 46, '#c099d7')}`).join('')}
        ${[0, 91].map(x => rect(x, 29, 15, 41, fabric, edge + ' rx="6"') +
            rect(x, 29, 15, 19, 'url(#glass)', edge + ' rx="6"')).join('')}
        ${[18, 63].map((x, i) => group(`translate(${x} 22) rotate(${i ? 14 : -14} 12 12)`, `
            ${path('M0 0Q12 3 24 0Q21 12 24 24Q12 21 0 24Q3 12 0 0Z', i ? wood : fabric, trim)}
            ${text(12, 17, i ? '♥' : '✦', 15, '#ffe0b6')}`)).join('')}`);
}

// Os três objetos mantêm áreas de interação independentes sobre o tampo.
function coffeeTable() {
    return `
        ${oval(490, 529, 174, 21, 'url(#shade)')}
        ${[344, 619].map(x => plank(x, 500, 13, 36) + rect(x, 531, 13, 5, gold)).join('')}
        ${path('M337 505L351 426H627L641 505Z', 'url(#rosewood)', edge)}
        ${path('M337 505L351 426H627L641 505Z', 'url(#deskGrain)', trim)}
        ${plank(337, 505, 304, 12)}
        ${oval(530, 437, 16, 6, paper, edge)}
        ${oval(541, 429, 5, 5, 'none', 'stroke="#ffdbbf" stroke-width="3"')}
        ${rect(520, 422, 20, 16, paper, 'rx="6"')}
        ${oval(530, 423, 10, 4, '#733e44', trim)}
        ${text(530, 435, '♥', 10, '#af5066')}
        ${path('M527 418q-6 -6 1 -10t0 -10M533 416q6 -4 0 -9', 'none', 'stroke="#ffe4dd" opacity=".6"')}
        ${group('translate(453 455) rotate(-15)', rect(0, 0, 5, 35, gold, edge) + path('M0 35h5l-2 6Z', ink))}`;
}
function notebook() {
    return group('translate(361 451) rotate(-10) skewX(12)', `
        ${rect(0, 4, 65, 45, '#613964', edge + ' rx="3"')}
        ${rect(1, 2, 63, 45, paper, 'rx="3"')}
        ${rect(0, 0, 65, 43, 'url(#glass)', edge + ' rx="3"')}
        ${rect(8, 3, 53, 36, 'none', trim)}
        ${repeat(7, i => rect(-3, 3+i*6, 9, 3, gold, 'rx="1" stroke="#523652"'))}
        ${text(31, 31, '♥', 25, '#773c79')}
        ${text(31, 29, '♥', 23, '#f79aba')}
        ${text(46, 16, '✦', 17, '#ffe49b')}
        ${rect(53, 0, 4, 44, '#814f84')}`);
}
function phone() {
    return group('translate(486 447) skewX(-12)', `
        ${rect(0, 3, 34, 48, '#97578e', edge + ' rx="6"')}
        ${rect(0, 0, 34, 48, ink, trim + ' rx="5"')}
        ${rect(3, 5, 28, 37, 'url(#dusk)', 'rx="2"')}
        ${rect(12, 2, 10, 1, '#bf9fea')}
        ${text(17, 28, '✉', 18, '#fff3d8')}
        ${oval(25, 17, 3, 3, '#f26688')}
        ${rect(12, 44, 10, 1, paper)}`);
}
function folder() {
    return group('translate(552 445) rotate(5) skewX(-5)', `
        ${path('M4 5H26L30 0H62V47H4Z', '#ce865d', edge)}
        ${rect(9, 6, 49, 39, paper, edge)}
        ${repeat(3, i => rect(15, 9+i*3, 33-i*3, 1, '#98627c'))}
        ${path('M4 49L0 16H64L62 49Z', gold, edge)}
        ${rect(12, 21, 38, 10, paper, 'stroke="#ae6551"')}
        ${line(17, 26, 42, 26, '#97575e')}
        ${oval(53, 39, 6, 6, '#ba5360', trim)}
        ${text(53, 42, '★', 9, '#ffdaa1')}`);
}

function organ() {
    return group('translate(815 398)', `
        ${[0, 122].map(x => plank(x, 33, 14, 72) + rect(x, 100, 14, 5, gold)).join('')}
        ${rect(12, 38, 112, 53, 'url(#rosewood)', edge)}
        ${repeat(12, i => rect(22+i*8, 60, 3, 22, ink, 'rx="1"'))}
        ${plank(4, 15, 128, 23)}
        ${plank(-2, 12, 140, 6)}
        ${[0, 1].map(i => group(`translate(68 17) scale(${i ? 1 : -1} 1)`, `
            ${path('M0 0Q12 -5 29 -2L26 -25Q9 -28 0 -23Z', paper, edge)}
            ${repeat(5, j => line(4, -18+j*2, 23, -20+j*2, '#986576'))}
            ${text(14, -10, '♫', 13, ink)}`)).join('')}
        ${repeat(17, i => rect(12+i*6.7, 25, 4, 6, i%4 ? gold : '#cb6c80', edge))}
        ${group('translate(14 36) skewX(-10)', `
            ${rect(-2, -2, 116, 22, ink)}
            ${repeat(21, i => rect(i*5.35, 0, 5, 19, paper))}
            ${repeat(20, i => [2, 6].includes(i%7) ? '' : rect(i*5.35+3, 0, 3.6, 12, ink))}`)}
        ${plank(0, 55, 136, 9)}
        ${repeat(5, i => rect(46+i*10, 87, 7, 10, gold, edge))}
        ${[35, 92].map(x => plank(x, 84, 8, 23)).join('')}
        ${rect(29, 75, 78, 13, fabric, edge + ' rx="5"')}
        ${line(34, 78, 102, 78, '#e6abcb')}`);
}
function terminal() {
    return group('translate(731 139)', `
        ${path('M2 56L10 0H78V88L69 96H2Z', fabric, edge)}
        ${rect(2, 60, 67, 36, 'url(#glass)', edge)}
        ${rect(8, 72, 55, 19, fabric, edge)}
        ${rect(28, 75, 15, 3, gold, edge)}
        ${group('translate(10 0) skewX(-7)', `
            ${rect(0, 0, 66, 49, fabric, edge + ' rx="4"')}
            ${rect(5, 5, 56, 38, '#10202a', edge + ' rx="5"')}
            ${repeat(8, i => rect(7, 9+i*4, 52, 1, '#173439'))}
            ${text(23, 24, '&gt;_', 18, '#a6fa8c')}
            ${rect(13, 30, 32, 2, '#81d899')}`)}
        ${path('M4 49H70L69 65H0Z', 'url(#glass)', edge)}
        ${repeat(3, j => repeat(8, i => rect(10+i*5-j, 52+j*3, 4, 2.5, ink)))}
        ${oval(58, 56, 4, 4, '#e98c88', edge)}`);
}
function mirror() {
    return `
        ${oval(901, 155, 34, 55, fabric, edge)}
        ${oval(901, 155, 30, 51, 'none', trim)}
        ${oval(901, 155, 27, 47, 'url(#glass)', edge)}
        ${path('M875 149L907 109L914 114L874 163ZM877 175L920 122L922 126L879 180Z', '#f9ddff', 'opacity=".38"')}
        ${[100, 210].map(y => path(`M901 ${y-7}l6 7-6 7-6-7Z`, gold, edge)).join('')}
        ${text(914, 165, '✦', 18, '#fff5df')}
        ${text(889, 138, '✦', 12, '#fff5df')}`;
}
function bouquet() {
    return plant(942, 220) + repeat(5, i =>
        group(`translate(${929+i*10} ${201-i%3*8})`, repeat(5, j =>
            group(`rotate(${j*72})`, oval(0, -5, 3.5, 5, i%2 ? paper : 'url(#glass)', 'stroke="#643e78"'))) +
            oval(0, 0, 3, 3, gold)));
}
function butterfly() {
    return [-1, 1].map(sign => group(`scale(${sign} 1)`, `
        ${path('M0 0C7 -20 21 -16 12 -3L6 0C20 1 6 17 0 3Z', 'url(#dusk)', edge)}
        ${path('M0 1L11 -9M0 1L6 6M0 0Q-1 -7 5 -9', 'none', 'stroke="#74396b"')}
        ${oval(11, -8, 2, 2, paper)}`)).join('') + oval(0, 0, 1.5, 6, ink);
}
function sideTable() {
    return `
        ${oval(115, 481, 29, 7, wood, edge)}
        ${rect(108, 453, 14, 28, 'url(#rosewood)', edge)}
        ${oval(115, 452, 46, 12, wood, edge)}
        ${oval(115, 446, 46, 12, 'url(#rosewood)', trim)}
        ${oval(92, 444, 13, 4, gold, edge)}
        ${rect(89, 424, 6, 20, gold)}
        ${oval(92, 418, 31, 31, 'url(#bulb)')}
        ${oval(92, 418, 16, 16, '#ffdf99', trim)}
        ${text(92, 426, '☾', 25, '#fff7ce')}
        ${group('translate(114 412) rotate(-6)', plank(-3, -3, 40, 40) + photo(1))}`;
}

// 02 — Objetos interativos: dados, posição, dimensões e desenho.
// O id de cada objeto deve coincidir com uma chave de content.js.
function obj(id, label, x, y, w, h, art, solid = true) {
    return { id, label, x, y, w, h, art, solid };
}
export const objects = [
    obj('formation', 'Formação', 65, 98, 94, 126, shelf(65, 112, 94, 'books')),
    obj('projects', 'Projetos', 190, 123, 150, 117, workstation()),
    obj('awards', 'Conquistas', 370, 98, 110, 124, shelf(370, 112, 110, 'awards')),
    obj('memories', 'Mural de memórias', 520, 100, 166, 120, memoryBoard()),
    obj('skills', 'Habilidades', 730, 136, 82, 103, terminal()),
    obj('mirror', 'Espelho', 866, 105, 70, 113, mirror(), false),
    obj('about', 'Sobre mim', 70, 390, 91, 92, sideTable()),
    obj('hobbies', 'Caderninho', 360, 440, 85, 54, notebook()),
    obj('contact', 'Contato', 475, 447, 44, 50, phone()),
    obj('resume', 'Currículo', 550, 449, 65, 50, folder()),
    obj('organ', 'Órgão musical', 810, 387, 145, 120, organ())
];

// 03 — Coluna ao longo da curva e profundidade entre a borda de trás e a frente.
function pointOnPath(column, depth) {
    const angle = (column-2)*Math.PI/14;
    const x = 90 + column*46 + depth*(column-9)*2.1;
    const y = 292 + 35*Math.cos(angle) + depth*(68 + 5*Math.cos(angle));
    return [x, y];
}

function makeKey(left, right, depth, midi, black = false) {
    const points = [
        pointOnPath(left, 0), pointOnPath(right, 0),
        pointOnPath(right, depth), pointOnPath(left, depth)
    ];
    return { midi, black, points };
}

const whiteKeys = Array.from({ length: 18 }, (_, i) =>
    makeKey(i, i+1, 1, 60+[0, 2, 4, 5, 7, 9, 11][i%7]+12*Math.floor(i/7))
);

const blackKeys = whiteKeys.flatMap((key, i) => {
    if (whiteKeys[i+1]?.midi !== key.midi+2) return [];
    return [makeKey(i+0.74, i+1.26, 0.56, key.midi+1, true)];
});

// As pretas ficam por cima. O produto vetorial testa os quatro lados do tampo.
export const keys = [...blackKeys, ...whiteKeys];

export function keyAt(x, y) {
    return keys.findIndex(({ points }) => points.every(([ax, ay], i) => {
        const [bx, by] = points[(i+1)%4];
        return (bx-ax)*(y-ay) >= (by-ay)*(x-ax);
    }));
}

function polygon(points, fill, extra = '') {
    return path(`M${points.join('L')}Z`, fill, extra);
}

function drawKey({ points, black }, index) {
    // O ressalto das pretas fica dentro da área que cobre o marfim.
    const [a, b, baseRight, baseLeft] = points;
    const inset = ([x, y]) => [x, y-(black ? 4 : 0)];
    const c = inset(baseRight);
    const d = inset(baseLeft);
    const lower = ([x, y]) => [x, y+(black ? 4 : 8)];
    const type = black ? 'black-key' : 'key-tile';
    const material = black ? 'ebony' : 'ivory';
    return `
        <g class="${type}" data-key="${index}" data-sprite="${black ? 'blackKey' : 'whiteKey'}"
            fill="url(#${material})" stroke-linejoin="round">
            ${polygon([a, b, lower(b), lower(c), lower(d), d], black ? '#20162d' : '#604772', 'stroke="#332342"')}
            ${polygon([d, c, lower(c), lower(d)], black ? '#382842' : '#a589bf', 'stroke="#493256"')}
            ${polygon([a, b, c, d], 'inherit', 'stroke="#51375e" stroke-width="1.35"')}
            ${line(a[0]+2, a[1]+2, b[0]-2, b[1]+2, black ? '#ab91bc' : '#fffaff')}
            ${line(d[0]+2, d[1]-2, c[0]-2, c[1]-2, black ? '#756084' : '#fffaff')}
        </g>`;
}

function musicalPath() {
    const reflections = whiteKeys.map(({ points: [, , c, d] }) => {
        const x = (c[0]+d[0])/2;
        const y = (c[1]+d[1])/2;
        return oval(x, y+9, 53, 14, 'url(#shade)') + oval(x, y+14, 57, 27, 'url(#lilac)', 'opacity=".5"');
    }).join('');
    return `
        <g id="musical-path" pointer-events="none" aria-hidden="true">
            ${reflections}
            ${whiteKeys.map((key, i) => drawKey(key, i+blackKeys.length)).join('')}
            ${blackKeys.map(drawKey).join('')}
            <g id="notes"></g>
        </g>`;
}

// A rotação projeta os seis vértices do equador. Cada lado visível tem uma face superior e outra inferior.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');


function crystalFaces() {
    return repeat(6, () => path('M0 0', '#65d64e'));
}

let lastAngle = -1;
export function rotateCrystal(time) {
    const angle = reducedMotion.matches ? 0 : Math.floor(time/33);
    if (lastAngle === angle) return;
    lastAngle = angle;
    const faces = document.getElementById('facets').children;
    const turn = angle/120*6;
    const offset = (turn+0.5) % 1 - 0.5;
    const vertex = i => {
        const theta = (i-offset)*Math.PI/3;
        return [10*Math.cos(theta), 2.8*Math.sin(theta)];
    };
    for (let i = 0; i < 3; i++) {
        const light = Math.cos((i+0.5-offset)*Math.PI/3);
        faces[i*2].setAttribute('fill', `hsl(119 73% ${59-22*light}%)`);
        faces[i*2+1].setAttribute('fill', `hsl(138 65% ${39-14*light}%)`);
        const ridge = `L${vertex(i)}L${vertex(i+1)}Z`;
        faces[i*2].setAttribute('d', 'M0 -14'+ridge);
        faces[i*2+1].setAttribute('d', 'M0 13'+ridge);
    }
}

export function emitNote(x, y, black) {
    if (reducedMotion.matches) return;
    const notes = document.getElementById('notes');
    if (notes.childElementCount >= 3) notes.firstElementChild.remove();
    const note = document.createElementNS(svg.namespaceURI, 'text');
    note.setAttribute('x', x+24);
    note.setAttribute('y', y-12);
    note.textContent = black ? '♫' : '♪';
    notes.append(note);
    setTimeout(() => note.remove(), 750);
    document.getElementById('crystal-halo').animate(
        [{ opacity: 1 }, { opacity: 0.45 }], { duration: 360 }
    );
}

// A mesa cobre também os vãos entre os objetos. A margem dos pés é aplicada em app.js.
export const furnitureBounds = [
    { x: 196, y: 435, w: 106, h: 67 },
    { x: 337, y: 426, w: 304, h: 110 }
];

// 04 — Apenas a personagem troca de plano. A ordem de foco dos objetos é estável.
const frontObjects = objects.filter(object => object.y > walkBounds.top)
    .sort((a, b) => (a.y + a.h) - (b.y + b.h));

// Os apoios da cadeira e do banco são reservas para futuras poses.
export const seats = {
    sofa: { id: 'sofa', x: 271, y: 490, exitY: 526 },
    projects: { x: 281, y: 235 },
    organ: { x: 883, y: 502 }
};
export const sofaSeat = seats.sofa;

export function positionPlayer(x, y, sitting = false) {
    const player = document.getElementById('player');
    player.setAttribute('transform', `translate(${x} ${y})`);
    if (sitting) {
        // O assento fica atrás da saia e as pernas caem sobre a borda frontal.
        document.getElementById('front-furniture').after(player);
        return;
    }
    const next = frontObjects.find(object => y < object.y + object.h);
    // O sofá e a mesa entram no mesmo plano que o primeiro item do tampo.
    const reference = next ? document.getElementById(
        next.id === 'hobbies' ? 'front-furniture' : 'obj-' + next.id
    ) : null;
    if (player.nextElementSibling !== reference) {
        player.parentNode.insertBefore(player, reference);
    }
}

// 05 — Filtros SVG: criam contornos seguindo a forma dos objetos.
const definitions = `
    <defs>
        ${materials}
        ${gradient('ivory', ['#ac8dc2', '#e9d6fc', '#fff4ef', '#dec4ef'], true)}
        ${gradient('ebony', ['#251833', '#584169', '#251831'])}
        <radialGradient id="jade">
            <stop stop-color="#afff94"/><stop offset="1" stop-color="#65d64e" stop-opacity="0"/>
        </radialGradient>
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

// 06 — Pixel art provisória. Cada parte móvel usa a mesma origem entre os pés.
function foot(side) {
    return `<g data-foot="${side}">
        ${rect(-4, -11, 8, 10, '#ad6e52')}
        ${rect(-5, -3, 10, 5, '#161321')}
        ${rect(-3, -3, 5, 1, '#303456')}
    </g>`;
}

function arm(side) {
    return `<g data-arm="${side}">
        <path fill="#ad6e52" d="M-4 -19H3V-8H-3V-10H-4Z"/>
        <path fill="#bd7e60" d="M-3 -16H1V-10H-3Z"/>
        <path fill="#191c36" d="M-4 -16V-24H-2V-27H4V-16Z"/>
        <path fill="#303456" d="M-3 -18V-23H-1V-25H2V-18Z"/>
    </g>`;
}

const charArt = `
    <ellipse id="foot-shadow" cx="0" cy="0" rx="27" ry="8" fill="url(#shade)"/>
    <g id="avatar" data-sprite="character" shape-rendering="crispEdges" aria-hidden="true">
        <g id="pose">
            ${foot(-1)}${foot(1)}
            <g id="torso">
                <g id="locks">
                    <path fill="#211722" d="M-17 -44H16V-32H19V-20H16V-16H-18V-19H-21V-31H-17Z"/>
                    <path fill="#492d35" d="M-17 -33H-15V-23H-17V-20H-19V-29H-17ZM14 -33H16V-27H17V-21H14Z"/>
                </g>
                ${arm(-1)}
                <g id="dress">
                    <path fill="#191c36" d="M-17 -16V-26H-15V-29H15V-26H17V-13H19V-6H13V-5H-13V-6H-19V-13H-17Z"/>
                    <path fill="#303456" d="M-13 -26H13V-17H15V-12H17V-8H-16V-13H-14V-18H-13Z"/>
                    <path fill="#191c36" d="M-9 -8v-4h2v-5h1v9ZM7 -8v-8h1v4h2v4Z"/>
                </g>
                ${arm(1)}
                <path fill="#211722" d="M-17 -29V-49H-14V-53H-9V-56H9V-53H14V-49H17V-29Z"/>
                <path fill="#492d35" d="M-14 -44V-49H-10V-52H-3V-50H-8V-47H-11V-44ZM4 -52H10V-50H13V-47H9V-49H4Z"/>
                <g id="lap" display="none">
                    <!-- A saia cobre os joelhos dobrados. Só as pontas dos sapatos
                         aparecem sob a barra, acima da base do estofado. -->
                    ${oval(0, -9, 19, 5, 'url(#shade)')}
                    ${[-1, 1].map(sign => group(`scale(${sign} 1)`, `
                        ${path('M1 -10H9V-5H11V-2H9V-1H2V-3H1Z', '#161321')}
                        ${rect(3, -5, 5, 1, '#303456')}`)).join('')}
                    ${path('M-15 -28H15V-17H17V-10H14V-7H10V-6H-10V-7H-14V-10H-17V-17H-15Z', '#191c36')}
                    ${path('M-13 -26H13V-16H15V-11H12V-9H8V-8H-8V-9H-12V-11H-15V-16H-13Z', '#303456')}
                    ${path('M-9 -14H-7V-11H-5V-9H-9ZM-1 -13H1V-8H-1ZM7 -14H9V-9H5V-11H7Z', '#191c36')}
                    ${[-1, 1].map(sign => group(`scale(${sign} 1)`, `
                        ${path('M13 -27H17V-24H19V-17H13Z', '#191c36')}
                        ${path('M14 -25H16V-23H18V-19H14Z', '#303456')}
                        ${path('M13 -19H18V-15H14V-13H5V-14H2V-17H10V-18H13Z', '#bd7e60')}
                        ${rect(10, -18, 2, 5, '#ffcf77')}`)).join('')}
                </g>
                <g id="front">
                    <path fill="#bd7e60" d="M-12 -29H12V-27H9V-25H5V-23H2V-21H-2V-23H-5V-25H-9V-27H-12Z"/>
                    <path fill="none" stroke="#ffcf77" d="M-6 -29L0 -25L6 -29"/>
                    <path fill="#ffcf77" d="M-1 -26H1V-23H-1Z"/>
                    <path fill="#975640" d="M-14 -40H14V-34H11V-30H7V-27H-7V-30H-11V-34H-14Z"/>
                    <path fill="#bd7e60" d="M-12 -43H-8V-46H-4V-49H4V-46H8V-43H12V-35H9V-32H5V-30H-5V-32H-9V-35H-12Z"/>
                    <path fill="#211722" d="M-9 -42H-4V-41H-9ZM4 -42H9V-41H4ZM-8 -39H-5V-38H-8ZM5 -39H8V-38H5Z"/>
                    <path class="eyes" fill="#211722" d="M-8 -38H-5V-36H-8ZM5 -38H8V-36H5Z"/>
                    <path fill="#692f38" d="M-4 -35H-2V-34H2V-35H4V-33H-4Z"/>
                    <path fill="#ffcf77" d="M-14 -34H-11V-31H-14ZM11 -34H14V-31H11Z"/>
                </g>
                <g id="profile" display="none">
                    <path fill="#975640" d="M-3 -38H16V-32H13V-28H8V-25H4V-30H-3Z"/>
                    <path fill="#bd7e60" d="M-3 -38H2V-42H7V-47H13V-44H16V-37H18V-34H15V-31H6V-34H-3Z"/>
                    <path fill="#211722" d="M9 -42h6v1H9ZM11 -39h3v1h-3Z"/>
                    <path class="eyes" fill="#211722" d="M11 -38h3v2h-3Z"/>
                    <path fill="#692f38" d="M12 -34h4v1h-4Z"/>
                    <path fill="#ffcf77" d="M-1 -35h3v4h-3ZM8 -27h2v3h2v2H9v-2H8Z"/>
                    <path fill="#211722" d="M-16 -39H-5V-26H-8V-19H-17V-23H-19V-33H-16Z"/>
                    <path fill="#492d35" d="M-12 -40h2v10h-2v6h-2v-9h2Z"/>
                </g>
                <g id="back" display="none">
                    <path fill="#211722" d="M-16 -42H16V-34H18V-24H15V-19H10V-16H-7V-18H-13V-21H-17Z"/>
                    <path fill="#492d35" d="M-13 -39h2v10h2v7h-3v-4h-1ZM10 -44h2v14h-2v6H8v-9h2ZM-5 -34h2v9h2v4h-3v-5h-1Z"/>
                </g>
            </g>
        </g>
    </g>
    <g id="gem" transform="translate(0 -74)">
        <g class="crystal-float">
            ${oval(0, 0, 21, 22, 'url(#jade)', 'id="crystal-halo" opacity=".45"')}
            <g data-sprite="crystal"><g id="facets">${crystalFaces()}</g></g>
        </g>
    </g>`;

// 07 — Montagem do cenário e eventos dos objetos.
export function renderScene(onObject) {
    // No SVG, desenhamos por último a camada que deve aparecer por cima.
    const interactiveArt = objects.map(o => `
        ${o.id === 'hobbies' ? `
            <g id="front-furniture" pointer-events="none" aria-hidden="true">
                <g id="obj-sofa" class="object" data-id="sofa" tabindex="0" role="button"
                    aria-label="Sentar" pointer-events="all">
                    <g class="asset" data-sprite="sofa">${sofa()}</g>
                    <text class="object-label" x="249" y="412" text-anchor="middle">Sentar</text>
                </g>
                <g id="coffee-table" data-sprite="coffeeTable">${coffeeTable()}</g>
            </g>` : ''}
        <g class="object" id="obj-${o.id}" data-id="${o.id}" tabindex="0" role="button" aria-label="${o.label}">
            ${rect(o.x, o.y, o.w, o.h, 'transparent', 'class="interaction-area"')}
            <g class="asset" data-sprite="${o.id}">${o.art}</g>
            <text class="object-label" x="${o.x+o.w/2}" y="${o.y-9}" text-anchor="middle">${o.label}</text>
        </g>`).join('');

    svg.innerHTML = `
        ${definitions}
        ${environment(objects)}
        <g id="decorations" pointer-events="none">
            <g data-sprite="plant">${plant(32, 221)}</g>
            <g data-sprite="plant">${plant(700, 219)}</g>
            <g data-sprite="rug">
                ${rug(701, 465)}
            </g>
        </g>
        ${musicalPath()}
        <g id="interactive-objects">
            ${interactiveArt}
            <g id="player" pointer-events="none">${charArt}</g>
        </g>
        <g data-sprite="plant" pointer-events="none">${bouquet()}</g>
        <g transform="translate(951 167)">
            <g id="butterfly" class="butterfly" data-sprite="butterfly" pointer-events="none">
                ${butterfly()}
            </g>
        </g>
        ${foreground()}`;

    lastAngle = -1;
    rotateCrystal(0);
    applySprites(svg);

    svg.querySelectorAll('.object').forEach(element => {
        element.addEventListener('click', () => onObject(element.dataset.id));
        element.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                if (!event.repeat) onObject(element.dataset.id);
            }
        });
    });
}
