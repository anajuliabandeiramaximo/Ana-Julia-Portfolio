// Arte do escritório em coordenadas lógicas do SVG. Tudo é montado uma vez.
const horizon = 215;
export const walkBounds = { left: 22, right: 978, top: horizon + 30, bottom: 575 };

// A mesma semente mantém os veios e prédios estáveis entre visitas.
function randomSource(seed) {
    return limit => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return Math.floor(seed / 4294967296 * limit);
    };
}

function box(x, y, width, height, fill, opacity = 1) {
    return `<rect x="${x}" y="${y}" width="${width}" height="${height}"
        fill="${fill}" opacity="${opacity}"/>`;
}

function glow(x, y, rx, ry, color, strength = 1) {
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"
        fill="url(#${color})" opacity="${strength}"/>`;
}

function gradient(id, colors, radial = false) {
    const type = radial ? 'radialGradient' : 'linearGradient';
    const stops = colors.map(([color, opacity = 1], index) =>
        `<stop offset="${index / (colors.length - 1)}" stop-color="${color}" stop-opacity="${opacity}"/>`
    );
    return `<${type} id="${id}" ${radial ? '' : 'x2="0" y2="1"'}>${stops.join('')}</${type}>`;
}

const materials = `
    <defs>
        ${gradient('plaster', [['#291735'], ['#603761'], ['#734568'], ['#362342']])}
        ${gradient('night', [['#100e2b'], ['#292064'], ['#885299'], ['#f19191']])}
        ${gradient('gold', [['#fff7b9'], ['#ffa340', .46], ['#fa652f', 0]], true)}
        ${gradient('lilac', [['#f6caff'], ['#be75ff', .48], ['#9674D4', 0]], true)}
        ${gradient('blue', [['#d8edff'], ['#888afa', .46], ['#6d5fff', 0]], true)}
        ${gradient('shade', [['#100E17', .92], ['#20112f', .58], ['#211B30', 0]], true)}
        ${gradient('edge', [['#271336', .65], ['#4d2a66', .08], ['#100E17', 0]])}
        ${gradient('beam', [['#d8c5fa', .4], ['#c594ff', .18], ['#d8c5fa', 0]])}
        ${gradient('corners', [['#211B30', 0], ['#211B30', 0], ['#160c25', .17]], true)}
        <pattern id="grain" width="89" height="51" patternUnits="userSpaceOnUse">
            <path d="M3 8h3v2H3zM22 35h2v1h-2zM62 5h1v4h-1zM41 23h4v1h-4z" fill="#fdd6ff" opacity=".13"/>
            <path d="M10 31h2v2h-2zM74 22h3v2h-3zM54 44h2v1h-2zM33 7h2v3h-2z" fill="#25142f" opacity=".24"/>
        </pattern>
        <path id="spark" d="M0 -6L1 -1L5 0L1 1L0 6L-1 1L-5 0L-1 -1Z" fill="#F8F5FF"/>
        <g id="leaf" shape-rendering="crispEdges">
            <path fill="#212138" d="M0 0H9V2H13V6H16V15H9V13H5V11H2V7H0Z"/>
            <path fill="#567038" d="M1 1H8V3H12V6H14V13H10V11H6V9H3V6H1Z"/>
            <path fill="#95a13e" d="M2 1H8V3H11V5H7V4H4V3H2Z"/>
            <path fill="#364333" d="M3 4H5V6H8V8H10V10H12V12H10V11H7V9H5V7H3Z"/>
        </g>
    </defs>`;

function walls() {
    let seams = '';
    for (let x = 39; x < 970; x += 58) {
        seams += box(x, 0, 2, horizon, '#1a1030', .35);
        seams += box(x + 2, 0, 1, horizon, '#ffb4da', .19);
    }
    return `
        <g data-sprite="background">${box(0, 0, 1000, 600, '#211B30')}</g>
        <g data-sprite="walls">
            ${box(0, 0, 1000, horizon, 'url(#plaster)')}
            ${seams}
            ${box(0, 0, 1000, horizon, 'url(#grain)')}
            ${box(0, 0, 1000, 48, 'url(#edge)')}
            ${box(0, 4, 1000, 7, '#301734')}
            ${box(0, 11, 1000, 2, '#9e6487')}
            ${box(0, horizon - 19, 1000, 19, '#301c37')}
            ${box(0, horizon - 18, 1000, 3, '#ad687c')}
            ${box(0, horizon - 14, 1000, 9, '#663755')}
            ${box(0, horizon - 8, 1000, 2, '#884962')}
            <path d="M0 0H39V215L0 243ZM1000 0H965V215L1000 243Z" fill="#2b193a"/>
            <path d="M0 218L38 194V198L0 223ZM965 194L1000 218V223L965 198Z" fill="#704464"/>
            ${glow(228, 146, 314, 218, 'blue', .65)}
            ${glow(912, 155, 165, 150, 'lilac', .52)}
        </g>`;
}

// Cada fileira fica um pouco maior em direção à câmera. As juntas alternam
// de posição, e o deslocamento das pontas acompanha um ponto de fuga central.
function floor() {
    const random = randomSource(716);
    const tones = ['#86465c', '#81465e', '#874c65', '#7c435c', '#8b5066', '#77425c'];
    let boards = '';
    for (let y = horizon; y < 600;) {
        const depth = y - horizon;
        const height = 12 + Math.floor(depth / 13);
        const spread = x => Math.round((x - 500) * height / (540 + depth));
        let x = -30 - random(145);
        while (x < 1040) {
            const end = x + 95 + random(84) + Math.round(depth * .29);
            const left = x + spread(x);
            const right = end + spread(end);
            boards += `<path d="M${x} ${y}H${end}L${right} ${y + height}H${left}Z"
                fill="${tones[random(tones.length)]}" stroke="#492743" stroke-width="1"/>`;
            boards += box(x + 2, y + 1, end - x - 5, 1, '#ee9a86', .36);
            for (let i = 0; i < 5; i++) {
                const length = 5 + random(56);
                boards += box(x + 12 + random(end - x - length - 23), y + 3 + random(height - 5),
                    length, 1 + random(2), i % 2 ? '#ffd8a1' : '#301630', .12);
            }
            x = end;
        }
        y += height;
    }
    return `
        <g data-sprite="floor" shape-rendering="crispEdges">
            ${box(0, horizon, 1000, 600 - horizon, '#593148')}
            ${boards}
            ${box(0, horizon, 1000, 600 - horizon, 'url(#grain)')}
        </g>
        ${box(0, horizon, 1000, 62, 'url(#edge)')}
        ${glow(295, 325, 300, 275, 'blue', .43)}
        ${glow(855, 410, 262, 270, 'lilac', .35)}
        <path d="M95 215H163L252 576H96ZM170 215H233L402 576H267ZM241 215H302L552 576H420Z"
            fill="url(#beam)" opacity=".64"/>
        ${glow(600, 243, 173, 91, 'gold', .35)}`;
}

// Três silhuetas sobrepostas dão escala à paisagem. As luzes são agrupadas
// por cor em caminhos SVG para evitar um elemento por apartamento.
function skyline(random) {
    let city = '';
    const lights = ['#ffc88f', '#ffa7cd', '#adb8ff'];
    ['#50357e', '#30265f', '#171536'].forEach((color, depth) => {
        const paths = ['', '', ''];
        for (let x = 56; x < 337;) {
            const width = 11 + random(21);
            const y = 74 + depth * 18 + random(33);
            city += box(x, y, width, 184 - y, color);
            city += box(x + 3, y - 4, width - 7, 4, color);
            if (random(3) === 1) {
                city += box(x + 6, y - 16, 1, 14, color);
                city += box(x + 6, y - 17, 2, 2, '#ff9eae');
            }
            for (let j = y + 4; j < 178; j += 6) {
                for (let i = x + 3; i < x + width - 2; i += 5) {
                    if (random(5) < 2) paths[random(3)] += `M${i} ${j}h2v3h-2Z`;
                }
            }
            x += width + random(3);
        }
        paths.forEach((d, i) => {
            city += `<path d="${d}" fill="${lights[i]}" opacity="${.44 + depth * .22}"/>`;
        });
    });
    return city;
}

const curtain = `
    <g id="curtain" shape-rendering="crispEdges">
        <path fill="#361d50" d="M37 8H110Q106 57 73 110L90 193H29L55 109Z"/>
        <path fill="#8055af" d="M41 9H105Q103 61 70 109L85 189H34L57 109Z"/>
        <path fill="#50357d" d="M44 10H56L62 110L45 186H36L58 108ZM68 12H80L66 109L73 187H63L62 108Z"/>
        <path fill="#bb8ae8" d="M59 9H65L63 96ZM86 10H97L70 101ZM58 117L50 189H56ZM68 115L77 188H84Z"/>
        <path fill="#edbbff" d="M103 10H106Q101 68 70 109Q97 57 103 10ZM70 115L86 186H82Z"/>
        <path fill="#542947" d="M51 104L76 108V116L51 112Z"/>
        <path fill="#eca762" d="M52 105L75 109V113L52 109ZM74 111H76V125H79V134H72V125H74Z"/>
    </g>`;

function nightWindow() {
    const random = randomSource(317);
    let stars = '';
    for (let i = 0; i < 82; i++) {
        const size = 1 + random(2);
        stars += box(65 + random(251), 13 + random(91), size, size, '#f5dbff', .45 + random(5) / 10);
    }
    const highlights = [[112, 66], [220, 33], [276, 53], [243, 82], [132, 28]];
    const sparkles = highlights.map(([x, y], i) => `
        <g class="twinkle" style="animation-delay: -${i * .83}s">
            ${glow(x, y, 11, 11, 'lilac')}
            <use href="#spark" x="${x}" y="${y}"/>
        </g>`).join('');
    return `
        <g data-sprite="window">
            ${box(49, 5, 298, 187, '#1e122c')}
            ${box(56, 11, 280, 168, 'url(#night)')}
            ${stars}${sparkles}
            ${glow(172, 55, 59, 59, 'lilac', .94)}
            <g shape-rendering="crispEdges">
                <circle cx="172" cy="55" r="23" fill="#fff7df"/>
                <path fill="#e2bddf" d="M157 42h6v-5h9v4h4v6h-5v5h-7v-4h-7Z
                    M180 37h5v4h4v8h-5v-3h-5ZM152 54h9v4h5v6h-5v7h-4v-7h-5Z
                    M179 57h7v4h5v4h-8v6h-7v-8h3ZM170 54h4v4h-4Z"/>
                ${skyline(random)}
            </g>
            <path fill="#c3baff" opacity=".08" d="M218 12H248L127 178H97ZM255 12H265L144 178H134Z"/>
            <path d="M57 84L330 65M138 11V181M206 11V181M269 11V181"
                stroke="#bb89cd" stroke-width="7"/>
            <path d="M57 83L330 64M137 11V181M205 11V181M268 11V181"
                stroke="#1e1532" stroke-width="6"/>
            ${box(42, 178, 306, 10, '#9c6999')}
            ${box(42, 178, 306, 3, '#e2b9fc')}
            ${curtain}
            <use href="#curtain" transform="translate(389 0) scale(-1 1)"/>
        </g>`;
}

// Cada ramo reutiliza uma folha, variando o tamanho e a direção.
function vine(x, y, length, scale = 1) {
    let leaves = '';
    for (let i = 0; i < length; i++) {
        const side = i % 2 ? -1 : 1;
        const size = 1 - i / (length * 2);
        const angle = (i * 19) % 46 - 23;
        leaves += `<use href="#leaf" transform="translate(0 ${i * 8})
            scale(${side * size} ${size}) rotate(${angle})"/>`;
    }
    return `<g transform="translate(${x} ${y}) scale(${scale})">
        ${box(-1, 0, 2, length * 8, '#35332b')}${leaves}
    </g>`;
}

function garland() {
    let wire = '';
    const supports = [357, 510, 690, 856, 979];
    for (let i = 1; i < supports.length; i++) {
        const start = supports[i - 1];
        const end = supports[i];
        const sag = i === 2 ? 62 : 38;
        wire += `<path d="M${start} 9Q${(start + end) / 2} ${9 + 2 * sag} ${end} 9"
            stroke="#21132a" stroke-width="2" fill="none"/>`;
        for (let j = 1; j < 6; j++) {
            const t = j / 6;
            const x = Math.round(start + t * (end - start));
            const y = Math.round(9 + 4 * sag * t * (1 - t));
            wire += box(x - 2, y, 5, 6, '#412235');
            wire += glow(x, y + 9, 27, 28, 'gold', .88);
            wire += box(x - 3, y + 5, 6, 8, '#ffbe55');
            wire += box(x - 2, y + 6, 4, 6, '#fff7c3');
        }
    }
    return wire;
}

function pendant(x, y) {
    return `<g transform="translate(${x} 0)">
        ${box(-1, 0, 2, y, '#1a1324')}
        ${glow(0, y + 16, 84, 89, 'gold', .75)}
        <path d="M-5 ${y}h10v5h5v4h5v5h-30v-5h5v-4h5Z" fill="#4c243a" stroke="#25152a"/>
        ${box(-8, y + 6, 16, 2, '#a25742')}
        ${box(-15, y + 13, 30, 3, '#ffbc60')}
        ${box(-5, y + 16, 10, 6, '#fff5be')}
        ${glow(0, y + 19, 28, 22, 'gold')}
    </g>`;
}

// As sombras usam as posições da própria cena para acompanhar os móveis.
function shadows(objects) {
    return objects.map(({ id, x, y, w, h }) => {
        const base = y + h;
        const wall = ['memories', 'mirror', 'awards'].includes(id);
        const small = ['contact', 'resume', 'hobbies'].includes(id);
        const depth = small ? 9 : 19;
        if (wall) return glow(x + w / 2 + 5, y + h / 2 + 9, w * .8, h * .8, 'shade');
        return `
            ${glow(x + w / 2 + 6, base, w * .83, depth * 1.4, 'shade', .87)}
            <path d="M${x} ${base}h${w}l${depth} ${depth * .6}h-${w}Z" fill="#21132c" opacity=".35"/>`;
    }).join('');
}

// O tapete é plano e não bloqueia os pés. A borda sugere pontos de linha.
export function rug(x, y) {
    return `<g transform="translate(${x} ${y})">
        ${glow(0, 7, 129, 63, 'shade')}
        <ellipse cy="4" rx="105" ry="45" fill="#583458"/>
        <ellipse rx="105" ry="45" fill="#aa699c" stroke="#d990bc" stroke-width="4" stroke-dasharray="3 2"/>
        <ellipse rx="101" ry="42" fill="#ce87b9"/>
        <ellipse rx="92" ry="36" fill="#a868a1" stroke="#fad1e4" stroke-width="2" stroke-dasharray="6 5"/>
        <ellipse rx="87" ry="33" fill="#be7cb5" stroke="#e69fc9"/>
        <ellipse rx="105" ry="45" fill="url(#grain)"/>
        <path d="M-30 0L-7 -3L0 -17L7 -3L30 0L7 3L0 17L-7 3Z" fill="#eaaad0"/>
        <use href="#spark" x="-50"/><use href="#spark" x="50"/>
    </g>`;
}

function greenery() {
    return [
        [8, 12], [24, 8], [51, 5], [84, 9], [99, 4],
        [341, 7], [357, 12], [374, 5], [484, 6], [499, 9],
        [687, 7], [705, 12], [722, 5], [843, 8], [859, 5], [990, 14]
    ].map(([x, length]) => vine(x, 0, length, 1.06)).join('');
}

export function environment(objects, keys) {
    const first = keys.find(key => !key.black);
    const last = keys[keys.length - 1];
    const width = last.x + last.w - first.x;
    const desk = objects.find(object => object.id === 'projects');
    return `
        <g id="environment" pointer-events="none" aria-hidden="true">
            ${materials}${walls()}${floor()}${nightWindow()}
            <g data-sprite="lights">
                ${garland()}${pendant(39, 86)}${pendant(779, 81)}${pendant(963, 52)}
            </g>
            <g data-sprite="ivy">${greenery()}</g>
            <g id="shadows">${shadows(objects)}</g>
            <g id="reflections">
                ${glow(desk.x + desk.w / 2, desk.y + desk.h, desk.w, 62, 'lilac', .48)}
                ${glow(774, 241, 97, 89, 'gold', .33)}
                ${glow(44, 276, 95, 139, 'gold', .44)}
                ${glow(958, 236, 76, 104, 'gold', .48)}
                ${glow(first.x + width / 2, first.y + first.h, width * .63, 67, 'lilac', .74)}
                ${box(first.x + 3, first.y + first.h, width, 7, '#281839', .7)}
            </g>
        </g>`;
}

export function foreground() {
    return `
        <g id="foreground" pointer-events="none" aria-hidden="true">
            ${box(0, 0, 1000, 600, 'url(#corners)')}
            <g transform="translate(0 602) scale(1 -1)">
                ${vine(8, 0, 10, 1.84)}${vine(35, 0, 5, 1.9)}
                ${vine(986, 0, 8, 2.2)}${vine(951, 0, 4, 1.65)}
            </g>
        </g>`;
}
