// V0.3 — Controle da abertura cinematográfica.
// A animação acontece no CSS. Este módulo apenas inicia, encerra e
// permite pular a sequência, sem modificar os estados do jogo.
const intro = document.getElementById('intro');
const titleCard = document.getElementById('intro-content');
const skipButton = document.getElementById('skip-intro');
const startButton = document.getElementById('start');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let fallbackTimer;

// Encerra a sequência: a tela de boas-vindas continua disponível.
// Não altera a preferência de tutorial, nem inicia qualquer áudio.
export function stopIntro() {
    clearTimeout(fallbackTimer);
    intro.classList.remove('is-playing');
    document.body.classList.remove('intro-playing');
    skipButton.hidden = true;
}

function finishIntro() {
    const shouldFocus = document.activeElement === skipButton;
    stopIntro();
    if (shouldFocus && !intro.hidden) startButton.focus();
}

// Reproduz a abertura quando o visitante chega ou volta pelo logotipo.
export function playIntro() {
    stopIntro();
    if (reducedMotion.matches) {
        startButton.focus();
        return;
    }

    // Cada tecla recebe um atraso próprio para iluminar em sequência.
    document.querySelectorAll('#scene .key-tile').forEach((key, index) => {
        key.style.setProperty('--intro-delay', `${1.05 + index * 0.065}s`);
    });

    // Reinicia o CSS mesmo quando a animação é reproduzida novamente.
    void intro.offsetWidth;
    skipButton.hidden = false;
    document.body.classList.add('intro-playing');
    intro.classList.add('is-playing');
    skipButton.focus({ preventScroll: true });

    // Reserva: se animationend não ocorrer, a abertura ainda termina.
    fallbackTimer = setTimeout(finishIntro, 4200);
}

skipButton.addEventListener('click', finishIntro);
titleCard.addEventListener('animationend', event => {
    if (event.animationName === 'intro-title-reveal' && event.target === titleCard) {
        finishIntro();
    }
});

// Se o visitante navegar por teclado para os controles antes do fim,
// revela imediatamente o painel em vez de deixá-lo focar algo invisível.
titleCard.addEventListener('focusin', () => {
    if (intro.classList.contains('is-playing')) finishIntro();
});

reducedMotion.addEventListener('change', event => {
    if (event.matches && intro.classList.contains('is-playing')) finishIntro();
});
