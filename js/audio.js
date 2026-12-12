// Sistema de áudio: Web Audio API, sem arquivos externos.
let context;
let enabled = true;
let volume = 0.25;

// A preferência começa ligada. O primeiro gesto libera o contexto sem tocar uma nota.
export async function unlockAudio() {
    if (!enabled) return false;
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        context ||= new AudioContext();
        if (context.state !== 'running') await context.resume();
        return context.state === 'running';
    } catch {
        return false;
    }
}

export function toggleAudio() {
    enabled = !enabled;
    if (enabled) unlockAudio();
    return enabled;
}

export function setVolume(value) {
    volume = Math.max(0, Math.min(1, value));
}

// MIDI 69 equivale ao Lá de 440 Hz. Cada semitom multiplica a frequência.
export async function playNote(midi) {
    if (!enabled || volume === 0) return;
    if (context?.state !== 'running' && !await unlockAudio()) return;
    if (!enabled || volume === 0) return;

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;

    oscillator.type = 'sine';
    oscillator.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume * 0.3, now + 0.015);
    gain.gain.linearRampToValueAtTime(0, now + 0.32);

    oscillator.connect(gain).connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.35);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
}
