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
    positionImage(image, group.getBBox(), config);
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
            image.remove();
            fallback.replaceWith(...fallback.childNodes);
            console.warn('Mantido o desenho provisório de', group.dataset.sprite);
            resolve(false);
        };
        group.append(fallback, image);
        image.setAttribute('href', config.src);
    });
}

// Chamado uma vez por montagem, antes de qualquer atualização de movimento.
export function applySprites(scene, catalog = sprites) {
    const pending = [];
    for (const group of scene.querySelectorAll('[data-sprite]')) {
        const config = catalog[group.dataset.sprite];
        if (config?.src && !group.querySelector(':scope > .sprite')) {
            pending.push(loadSprite(group, config));
        }
    }
    return Promise.all(pending);
}
