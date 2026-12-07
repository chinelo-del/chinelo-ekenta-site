import { store } from './env';

const KEY = 'chinelo-sound';
const local = store('local');
let enabled = local.get(KEY) === 'on';
let ctx: AudioContext | null = null;
let master: GainNode | null = null;

function audio(): { ctx: AudioContext; out: GainNode } | null {
  if (!enabled) return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.15;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return { ctx, out: master as GainNode };
}

function noiseBuffer(c: AudioContext, seconds: number): AudioBuffer {
  const buf = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * seconds)), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.5, endFreq?: number): void {
  const a = audio();
  if (!a) return;
  const t = a.ctx.currentTime + start;
  const o = a.ctx.createOscillator();
  const g = a.ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.out);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noise(start: number, dur: number, filterFreq: number, vol: number, q = 1, type: BiquadFilterType = 'bandpass', sweepTo?: number): void {
  const a = audio();
  if (!a) return;
  const t = a.ctx.currentTime + start;
  const src = a.ctx.createBufferSource();
  src.buffer = noiseBuffer(a.ctx, dur + 0.05);
  const f = a.ctx.createBiquadFilter();
  f.type = type;
  f.frequency.setValueAtTime(filterFreq, t);
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
  f.Q.value = q;
  const g = a.ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.04, dur / 3));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(a.out);
  src.start(t);
  src.stop(t + dur + 0.05);
}

export const sound = {
  isOn: () => enabled,
  set(on: boolean) {
    enabled = on;
    local.set(KEY, on ? 'on' : 'off');
    document.querySelectorAll<HTMLButtonElement>('[data-sound-toggle]').forEach((b) => {
      b.setAttribute('aria-pressed', String(on));
      const label = b.querySelector('[data-sound-label]');
      if (label) label.textContent = on ? (b.dataset.on ?? 'Sound on') : (b.dataset.off ?? 'Sound off');
    });
    document.documentElement.classList.toggle('sound-on', on);
    if (on) this.tick();
  },
  toggle() {
    this.set(!enabled);
  },
  /** felt-tip scratch with a tiny chime */
  tick() {
    noise(0, 0.07, 3200, 0.5, 2.5);
    noise(0.06, 0.09, 4200, 0.4, 2.5);
    tone(1568, 0.12, 0.35, 'sine', 0.22);
    tone(2349, 0.15, 0.4, 'sine', 0.12);
  },
  boop() {
    tone(520, 0, 0.18, 'sine', 0.6, 300);
  },
  purr(seconds = 1.6) {
    const steps = Math.max(1, Math.round(seconds / 0.09));
    for (let i = 0; i < steps; i++) noise(i * 0.09, 0.08, 900 + (i % 2) * 150, 0.25, 4);
    tone(110, 0, seconds, 'triangle', 0.08);
  },
  click() {
    noise(0, 0.03, 1800, 0.7, 6);
    tone(880, 0, 0.04, 'square', 0.06);
  },
  whoosh() {
    noise(0, 0.55, 400, 0.6, 0.8, 'bandpass', 3800);
    tone(660, 0.3, 0.3, 'sine', 0.15, 990);
  },
};

export function initSoundToggles(): void {
  sound.set(enabled);
  document.querySelectorAll<HTMLButtonElement>('[data-sound-toggle]').forEach((b) => {
    b.addEventListener('click', () => sound.toggle());
  });
}
