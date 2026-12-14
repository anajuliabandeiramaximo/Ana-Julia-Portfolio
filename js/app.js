// 01 — Importações e estado geral da aplicação.
import { createCharacter, characterConfig } from './sprites.js';
import { walkBounds } from './environment.js';
import {
    furnitureBounds, objects, keys, keyAt, emitNote, rotateCrystal,
    sofaSeat, renderScene, positionPlayer
} from './scene.js';
import { unlockAudio, toggleAudio, setVolume, playNote } from './audio.js';
import { renderSection } from './panels.js';
import { content, quickOrder, tutorial as lines } from './content.js';
import { playIntro, stopIntro } from './intro.js';

// Atalho para document.getElementById.
const $ = id => document.getElementById(id);
const intro = $('intro');
const tutorial = $('tutorial');
const panel = $('panel');
const game = $('game');
const professional = $('professional');

const held = new Set();       // Direções pressionadas.
const visited = new Set();    // Objetos explorados (sem repetições).
let x = 500, y = 388;        // Posição inicial dos pés da personagem.
let step = 0;
let lastTime = 0;
let previousKey = -1;
let near = null;
let sitting = false;
let wasNearButterfly = false;
let timer;
let typing = false;
let activeQuickSection = 'about';

const store = {
    get(key) {
        try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
        try { localStorage.setItem(key, value); } catch { /* Armazenamento indisponível. */ }
    }
};
const direction = {
    w: 'up', arrowup: 'up', s: 'down', arrowdown: 'down',
    a: 'left', arrowleft: 'left', d: 'right', arrowright: 'right'
};

// 02 — Navegação entre a abertura, o jogo e o modo profissional.
function clearMovement() {
    held.clear();
    updateCharacter(0, 0, 0, sitting);
}
function active() {
    return intro.hidden && !tutorial.open && !panel.open && !game.hidden;
}
function setMode(pro) {
    clearMovement();
    setSettings(false);
    stopIntro();
    intro.hidden = true;
    $('hud').inert = false;
    $('main').inert = false;
    game.hidden = pro;
    professional.hidden = !pro;
    if (!pro) professional.querySelectorAll('[data-reading="projects"] video').forEach(video => video.pause());
    if (tutorial.open) {
        clearInterval(timer);
        clearHighlights();
        tutorial.close();
    }
    if (panel.open) panel.close();
    if (pro) {
        renderQuickSection(activeQuickSection);
        $('back-game').focus();
    } else {
        $('scene').focus();
    }
}
function showIntro() {
    setMode(false);
    intro.hidden = false;
    $('hud').inert = true;
    $('main').inert = true;
    playIntro();
}

// 03 — Tutorial RPG: cada fala é uma posição no array lines.
function showTutorial() {
    setMode(false);
    step = 0;
    tutorial.showModal();
    showLine();
    $('next').focus();
}
// A ordem acompanha as nove falas de content.js.
const tutorialTargets = [
    '#player', '#obj-memories', '#player', '.key-tile',
    '#obj-projects, #obj-awards, #obj-hobbies', '#obj-projects',
    '#audio, #settings', '#quick', '#player'
];

function clearHighlights() {
    document.querySelectorAll('.guided').forEach(item => item.classList.remove('guided'));
}

function showLine() {
    clearInterval(timer);
    const line = lines[step];
    clearHighlights();
    document.querySelectorAll(tutorialTargets[step]).forEach(item => item.classList.add('guided'));
    $('dialogue').dataset.line = line;
    $('spoken-line').textContent = line;
    let i = 0;
    typing = true;
    $('typed-line').textContent = '';
    $('tutorial-count').textContent = `${step+1}/${lines.length}`;
    $('prev').disabled = step === 0;
    $('next').textContent = step === lines.length-1 ? 'Explorar ▸' : 'Continuar ▸';

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        $('typed-line').textContent = line;
        typing = false;
        return;
    }
    timer = setInterval(() => {
        i += 1;
        $('typed-line').textContent = line.slice(0, i);
        if (i >= line.length) {
            clearInterval(timer);
            typing = false;
        }
    }, 17);
}
function finishTutorial() {
    clearHighlights();
    clearInterval(timer);
    typing = false;
    store.set('naju-tutorial', 'done');
    tutorial.close();
    clearMovement();
}
function advance() {
    // Um clique durante a digitação completa o texto; o próximo avança.
    if (typing) {
        clearInterval(timer);
        $('typed-line').textContent = lines[step];
        typing = false;
        return;
    }
    if (step === lines.length-1) {
        finishTutorial();
    } else {
        step++;
        showLine();
    }
}

// 04 — Painéis dos objetos interativos.
function toggleSeat() {
    sitting = !sitting;
    clearMovement();
    x = sofaSeat.x;
    y = sitting ? sofaSeat.y : sofaSeat.exitY;
    positionPlayer(x, y, sitting);
    const action = sitting ? 'Levantar' : 'Sentar';
    $('obj-sofa').setAttribute('aria-label', action);
    $('obj-sofa').querySelector('.object-label').style.display = sitting ? 'none' : '';
    checkMusicalKey();
    checkNearbyObjects(true);
}

function openObject(id) {
    if (!active()) return;
    if (id === 'sofa') {
        toggleSeat();
        return;
    }
    if (!content[id]) return;
    clearMovement();
    visited.add(id);
    $('progress').textContent = `${visited.size} de ${objects.length} objetos explorados`;
    $('panel-title').textContent = content[id].title;
    renderSection($('panel-content'), id);
    panel.showModal();
    panel.scrollTop = 0;
    const journal = panel.querySelector('.journal');
    (journal || $('close')).focus({ preventScroll: true });
}

// 05 — Acesso rápido: cria o menu e exibe apenas uma seção por vez.
function renderQuickNav() {
    $('quick-nav').innerHTML = quickOrder.map(id => {
        const item = content[id];
        return `<button class="quick-tab" data-section="${id}" type="button">
            <span class="quick-tab-icon" aria-hidden="true">${item.icon}</span>
            <span class="quick-tab-text">${item.title}</span>
        </button>`;
    }).join('');
    $('quick-nav').querySelectorAll('.quick-tab').forEach(button => {
        button.addEventListener('click', () => {
            renderQuickSection(button.dataset.section);
            const journal = $('quick-body').querySelector('.journal');
            (journal || $('quick-title')).focus();
            $('quick-title').scrollIntoView({ block: 'nearest' });
        });
    });
}
function renderQuickSection(id) {
    const item = content[id];
    if (!item || !quickOrder.includes(id)) return;
    activeQuickSection = id;
    $('quick-kicker').textContent = item.title.toUpperCase();
    $('quick-title').textContent = item.title;
    $('quick-subtitle').textContent = item.summary || '';
    renderSection($('quick-body'), id);
    $('quick-nav').querySelectorAll('.quick-tab').forEach(button => {
        const selected = button.dataset.section === id;
        button.classList.toggle('is-active', selected);
        if (selected) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
    });
}

// 06 — Eventos de botões, diálogos e áudio.
// O navegador recebe o gesto de entrada antes do primeiro passo musical.
$('start').onclick = () => {
    unlockAudio();
    // A ajuda continua disponível mesmo após concluir ou pular as falas.
    if (store.get('naju-tutorial') === 'done') {
        setMode(false);
        return;
    }
    showTutorial();
};
$('quick').onclick = () => setMode(true);
$('intro-quick').onclick = () => setMode(true);
$('back-game').onclick = () => {
    unlockAudio();
    setMode(false);
};
$('help').onclick = () => {
    unlockAudio();
    showTutorial();
};
$('home').onclick = event => { event.preventDefault(); showIntro(); };
$('skip').onclick = finishTutorial;
$('prev').onclick = () => { if (step > 0) { step--; showLine(); } };
$('next').onclick = advance;
$('dialogue').onclick = advance;
$('close').onclick = () => panel.close();

tutorial.addEventListener('cancel', event => {
    event.preventDefault();
    finishTutorial();
});
panel.addEventListener('click', event => {
    if (event.target === panel) panel.close();
    const note = event.target.closest('[data-note]');
    if (note) playNote(Number(note.dataset.note));
});
for (const dialog of [tutorial, panel]) {
    dialog.addEventListener('close', () => {
        dialog.querySelectorAll('[data-reading="projects"] video').forEach(video => video.pause());
        if (active()) $('scene').focus();
    });
}
$('audio').onclick = () => {
    const on = toggleAudio();
    $('audio').title = on ? 'Silenciar' : 'Ativar som';
    $('audio').setAttribute('aria-pressed', String(on));
    if (active()) $('scene').focus();
};
// Painel não modal. As setas ajustam o controle de volume enquanto ele tem foco.
function setSettings(open) {
    $('settings').setAttribute('aria-expanded', String(open));
    $('sound-options').hidden = !open;
    if (open) {
        clearMovement();
        $('volume').focus();
    }
}

$('settings').onclick = () => setSettings($('sound-options').hidden);
function dismissSettings(event) {
    if (!$('sound-options').hidden && !event.target.closest('.settings')) setSettings(false);
}
document.addEventListener('pointerdown', dismissSettings);
document.addEventListener('focusin', dismissSettings);
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !$('sound-options').hidden) {
        setSettings(false);
        $('settings').focus();
    }
});

const saved = store.get('naju-volume');
if (saved !== null && Number.isFinite(Number(saved))) $('volume').value = saved;
setVolume(Number($('volume').value)/100);
$('volume').oninput = () => {
    setVolume(Number($('volume').value)/100);
    store.set('naju-volume', $('volume').value);
};

// 07 — Controles de teclado e toque.
window.addEventListener('keydown', event => {
    if (tutorial.open && event.key === 'Enter' && !['BUTTON','A','INPUT'].includes(document.activeElement?.tagName)) {
        event.preventDefault();
        advance();
        return;
    }
    if (!active() || ['INPUT','TEXTAREA','SELECT'].includes(event.target.tagName)) return;
    const key = event.key.toLowerCase();
    const d = direction[key];
    if (d) {
        // WASD funciona mesmo após clicar no HUD; setas continuam livres em inputs.
        event.preventDefault();
        if (sitting) toggleSeat();
        held.add(d);
    }
    if (key === 'e' && !event.repeat && near) {
        event.preventDefault();
        openObject(near.id);
    }
});
window.addEventListener('keyup', event => held.delete(direction[event.key.toLowerCase()]));
window.addEventListener('blur', clearMovement);
document.addEventListener('visibilitychange', clearMovement);
$('scene').addEventListener('pointerdown', event => {
    if (!event.target.closest('.object')) $('scene').focus();
});
for (const button of document.querySelectorAll('[data-dir]')) {
    button.addEventListener('pointerdown', event => {
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        if (sitting) toggleSeat();
        held.add(button.dataset.dir);
    });
    for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
        button.addEventListener(eventName, () => held.delete(button.dataset.dir));
    }
}
$('interact').onclick = () => { if (near) openObject(near.id); };

// 08 — Movimento e colisões.
function canWalk(X, Y) {
    const { left, right, top, bottom } = walkBounds;
    if (X < left || X > right || Y < top || Y > bottom) return false;
    // Os móveis decorativos ocupam espaço sem criar novos alvos de interação.
    if (furnitureBounds.some(o => X > o.x-12 && X < o.x+o.w+12 &&
        Y > o.y && Y < o.y+o.h+12)) return false;
    return !objects.some(o => o.solid &&
        Y > o.y+Math.max(0, o.h-50) && Y < o.y+o.h+12 &&
        X > o.x-12 && X < o.x+o.w+12);
}
function movePlayer(dt) {
    if (sitting) {
        updateCharacter(0, 0, dt, true);
        return;
    }
    let dx = Number(held.has('right')) - Number(held.has('left'));
    let dy = Number(held.has('down')) - Number(held.has('up'));
    // Normalização: andar na diagonal não aumenta a velocidade.
    const length = Math.hypot(dx, dy) || 1;
    const amount = characterConfig.speed*dt/length;
    dx *= amount;
    dy *= amount;
    const startX = x;
    const startY = y;
    if (canWalk(x+dx, y)) x += dx;
    if (canWalk(x, y+dy)) y += dy;
    // A animação considera somente o deslocamento permitido pela colisão.
    if (x !== startX || y !== startY) positionPlayer(x, y);
    updateCharacter(x-startX, y-startY, dt);
}

// 09 — Detecta a tecla musical sob os pés da personagem.
function checkMusicalKey() {
    const k = keyAt(x, y);
    if (k === previousKey) return;
    if (previousKey >= 0) document.querySelector(`[data-key="${previousKey}"]`)?.classList.remove('played');
    if (k >= 0) {
        document.querySelector(`[data-key="${k}"]`)?.classList.add('played');
        playNote(keys[k].midi);
        emitNote(x, y, keys[k].black);
    }
    previousKey = k;
}

// 10 — Detecta o objeto mais próximo e a borboleta.
function checkNearbyObjects(refresh = false) {
    let nearest = null;
    let distance = Infinity;
    for (const o of objects) {
        const d = Math.hypot(x-(o.x+o.w/2), y-(o.y+o.h));
        if (d < 105 && d < distance) {
            distance = d;
            nearest = o;
        }
    }
    // O sofá tem uma ação local e não entra na contagem dos painéis.
    const sofaDistance = Math.hypot(x-249, y-469);
    if (sitting || sofaDistance < Math.min(distance, 96)) nearest = sofaSeat;
    if (nearest !== near || refresh) {
        if (near) $('obj-'+near.id).classList.remove('near');
        near = nearest;
        if (near) $('obj-'+near.id).classList.add('near');
        $('hint').textContent = near === sofaSeat ? (sitting ? '[E] Levantar' : '[E] Sentar') :
            near ? `E — Explorar ${near.label}` : 'WASD / setas · E para explorar';
    }
    const closeToButterfly = Math.hypot(x-950, y-240) < 125;
    if (closeToButterfly && !wasNearButterfly) {
        const butterfly = $('butterfly');
        butterfly.classList.remove('fly');
        butterfly.getBoundingClientRect();
        butterfly.classList.add('fly');
    }
    wasNearButterfly = closeToButterfly;
}

// 11 — Loop do jogo: dt representa os segundos desde o quadro anterior.
function frame(time) {
    const dt = Math.min((time-lastTime)/1000, 0.04);
    lastTime = time;
    if (!document.hidden && !game.hidden) rotateCrystal(time);
    if (active() && !document.hidden) {
        movePlayer(dt);
        checkMusicalKey();
        checkNearbyObjects();
    }
    requestAnimationFrame(frame);
}

// 12 — Inicialização. As funções acima são executadas a partir daqui.
renderScene(openObject);
const updateCharacter = createCharacter($('avatar'));
renderQuickNav();
renderQuickSection(activeQuickSection);
positionPlayer(x, y);
showIntro();
requestAnimationFrame(frame);
