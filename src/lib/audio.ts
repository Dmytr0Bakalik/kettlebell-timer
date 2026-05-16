// Web Audio API helpers for workout cues
let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!audioCtx || audioCtx.state === 'closed') {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

export function resumeAudio() {
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function beep(
  freq: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'sine',
  delay = 0
) {
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, ctx.currentTime + delay);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + delay + 0.01);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + delay + duration);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.05);
  } catch (_) {}
}

export function playWorkStart(loud = false) {
  const vol = loud ? 0.9 : 0.6;
  beep(880, 0.12, vol, 'square');
  beep(1100, 0.12, vol, 'square', 0.15);
}

export function playRestStart(loud = false) {
  const vol = loud ? 0.9 : 0.5;
  beep(440, 0.25, vol, 'sine');
}

export function playWarning() {
  beep(660, 0.08, 0.4, 'sine');
}

export function playComplete() {
  beep(523, 0.2, 0.7, 'sine');
  beep(659, 0.2, 0.7, 'sine', 0.25);
  beep(784, 0.4, 0.8, 'sine', 0.5);
}
