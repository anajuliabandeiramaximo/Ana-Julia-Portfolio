// Catálogo de arte opcional. Só cadastre arquivos que já existam.
// As chaves correspondem aos atributos data-sprite montados em scene.js.
export const sprites = {};

// A posição da âncora é uma fração da caixa, de 0 a 1.
// Por padrão, o centro da base do desenho permanece no mesmo ponto.
function positionImage(image, box, config) {
    const { width = box.width, height = box.height, anchorX = 0.5, anchorY = 1,
        offsetX = 0, offsetY = 0 } = config;
    const x = box.x + (box.width - width) * anchorX + offsetX;
    const y = box.y + (box.height - height) * anchorY + offsetY;

    image.setAttribute('x', x);
    image.setAttribute('y', y);
    image.setAttribute('width', width);
    image.setAttribute('height', height);
    image.setAttribute('preserveAspectRatio', 'xMidYMax meet');
}

// Carregamos a imagem dentro do próprio SVG, sem bloquear a entrada no jogo.
// O desenho provisório permanece no DOM para preservar animações e referências.
function loadSprite(group, config) {
    const image = document.createElementNS(group.namespaceURI, 'image');
    const fallback = document.createElementNS(group.namespaceURI, 'g');
    const sheet = group.dataset.sprite === 'character' && config.sheet;
    const asset = sheet ? characterSheet(group, image) : image;
    if (!sheet) positionImage(image, group.getBBox(), config);
    fallback.setAttribute('class', 'sprite-fallback');
    fallback.append(...group.childNodes);
    image.setAttribute('class', 'sprite');
    image.setAttribute('aria-hidden', 'true');
    image.setAttribute('visibility', 'hidden');

    return new Promise(resolve => {
        image.onload = () => {
            fallback.setAttribute('display', 'none');
            image.removeAttribute('visibility');
            resolve(true);
        };
        image.onerror = () => {
            asset.remove();
            fallback.replaceWith(...fallback.childNodes);
            console.warn('Mantido o desenho provisório de', group.dataset.sprite);
            resolve(false);
        };
        group.append(fallback, asset);
        image.setAttribute('href', config.src);
    });
}

// Chamado uma vez por montagem, antes de qualquer atualização de movimento.
export function applySprites(scene, catalog = sprites) {
    const pending = [];
    for (const group of scene.querySelectorAll('[data-sprite]')) {
        const config = catalog[group.dataset.sprite];
        if (config?.src && !group.querySelector(':scope > .sprite, :scope > .character-sheet')) {
            pending.push(loadSprite(group, config));
        }
    }
    return Promise.all(pending);
}

// Grade da futura folha PNG e ritmo da animação em unidades do escritório.
export const characterConfig = {
    width: 80, height: 120, scale: 0.6,
    anchorX: 40, anchorY: 114,
    directions: ['down', 'left', 'right', 'up'],
    idleFrames: 2, walkFrames: 6,
    speed: 150, cycleDistance: 48,
    blinkInterval: 4700, blinkDuration: 125, breathInterval: 3800
};

// A janela SVG recorta um único quadro sem recarregar a imagem.
function sheetFrame(view, direction, frame) {
    const { width, height, directions } = characterConfig;
    view.setAttribute('viewBox', `${frame*width} ${directions.indexOf(direction)*height} ${width} ${height}`);
}

function characterSheet(group, image) {
    const { width, height, anchorX, anchorY, scale, directions, idleFrames, walkFrames } = characterConfig;
    const view = document.createElementNS(group.namespaceURI, 'svg');
    view.setAttribute('x', -anchorX*scale);
    view.setAttribute('y', -anchorY*scale);
    view.setAttribute('width', width*scale);
    view.setAttribute('height', height*scale);
    view.setAttribute('overflow', 'hidden');
    view.setAttribute('class', 'character-sheet');
    image.setAttribute('width', width*(idleFrames+walkFrames));
    image.setAttribute('height', height*directions.length);
    sheetFrame(view, group.dataset.direction || 'down', Number(group.dataset.frame || 0));
    view.append(image);
    return view;
}

// Só a personagem recebe estes estados. A sombra e o cristal seguem os pés.
export function createCharacter(avatar) {
    const config = characterConfig;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const part = selector => avatar.querySelector(selector);
    const pose = part('#pose');
    const torso = part('#torso');
    const dress = part('#dress');
    const locks = part('#locks');
    const back = part('#back');
    const front = part('#front');
    const profile = part('#profile');
    const eyes = avatar.querySelectorAll('.eyes');
    const feet = avatar.querySelectorAll('[data-foot]');
    const arms = avatar.querySelectorAll('[data-arm]');
    let direction = 'down';
    let distance = 0;
    let rest = 0;
    let lastPose = '';

    function translate(node, x, y) {
        node.setAttribute('transform', `translate(${x} ${y})`);
    }

    function drawPose(phase, blink, breath) {
        const side = direction === 'left' || direction === 'right';
        const stride = Math.round(8*Math.sin(phase ?? 0));
        const sway = Math.abs(stride) === 8 ? Math.sign(stride) : 0;
        const lift = Math.round(3*Math.cos(phase ?? 0));
        pose.setAttribute('transform', direction === 'left' ? 'scale(-1 1)' : 'scale(1)');
        front.style.display = direction === 'down' ? 'inline' : 'none';
        profile.style.display = side ? 'inline' : 'none';
        back.style.display = direction === 'up' ? 'inline' : 'none';
        for (const eye of eyes) eye.style.display = blink ? 'none' : 'inline';

        // O pé de apoio fica no chão durante a passagem do outro pé.
        for (const foot of feet) {
            const sign = Number(foot.dataset.foot);
            const height = phase === null ? 0 : Math.max(0, sign*lift);
            const reach = side ? sign*(2+stride) : sign*8;
            const depth = direction === 'up' ? -Math.sign(stride) : Math.sign(stride);
            translate(foot, reach, (side ? 0 : sign*depth)-height);
        }
        for (const arm of arms) {
            const sign = Number(arm.dataset.arm);
            const reach = side ? (sign < 0 ? 8 : 0)-sign*stride : sign*19;
            const swing = (direction === 'up' ? 1 : -1)*sign*stride/4;
            translate(arm, reach, side ? -Math.abs(sway) : swing);
        }
        translate(torso, 0, -breath-(phase !== null && sway ? 1 : 0));
        translate(locks, (side ? -2 : 0)-sway, 0);
        translate(back, -sway, 0);
        translate(dress, sway, 0);
    }

    return function update(dx, dy, dt, sitting = false) {
        const moved = Math.hypot(dx, dy);
        const walking = !sitting && moved > 0;
        if (sitting) direction = 'down';
        if (walking) {
            // Na diagonal livre, o perfil tem prioridade. Uma colisão pode liberar só o eixo Y.
            direction = dx ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
            distance = (distance + moved) % config.cycleDistance;
            rest = 0;
        } else {
            distance = 0;
            rest += dt*1000;
        }

        const animate = !reduced.matches;
        const step = Math.floor(distance/config.cycleDistance*config.walkFrames);
        const blink = animate && rest % config.blinkInterval >= config.blinkInterval-config.blinkDuration;
        // O colo compartilha a origem do tronco. Sentada, a pose fica fixa no estofado.
        const breath = animate && !sitting && rest % config.breathInterval > config.breathInterval*0.74 ? 1 : 0;
        const phase = animate && walking ? (step+0.5)*2*Math.PI/config.walkFrames : null;
        const frame = phase === null ? Number(blink) : config.idleFrames + step;
        const state = sitting ? 'sitting' : walking ? 'walk' : 'idle';
        const key = `${direction}-${state}-${frame}-${breath}`;
        if (lastPose === key) return;
        lastPose = key;
        Object.assign(avatar.dataset, { direction, state, frame });
        const sheet = part('.character-sheet');
        // A folha de caminhada não inclui a pose sentada.
        if (sheet && !sitting) sheetFrame(sheet, direction, frame);
        else drawPose(phase, blink, breath);
    };
}
