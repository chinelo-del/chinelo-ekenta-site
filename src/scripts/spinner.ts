import { sound } from './sound';
import { reducedMotion } from './env';

/** Days until the first day of the next calendar quarter. */
export function daysToNextQuarter(now = new Date()): number {
  const q = Math.floor(now.getMonth() / 3);
  const next = new Date(now.getFullYear(), (q + 1) * 3, 1);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((next.getTime() - today.getTime()) / 86400000);
}

export function initSpinner(root: HTMLElement): void {
  const wheel = root.querySelector<SVGGElement>('[data-wheel]');
  const btn = root.querySelector<HTMLButtonElement>('[data-spin]');
  const out = root.querySelector<HTMLElement>('[data-result]');
  const countdown = root.querySelector<HTMLElement>('[data-countdown]');
  const results: string[] = JSON.parse(root.dataset.results ?? '[]');
  const cookIdx = Number(root.dataset.cook ?? 1);
  const countTpl = root.dataset.countdown ?? 'Next performance in X days.';
  if (!wheel || !btn || !out) return;
  const n = results.length;
  const seg = 360 / n;
  let rotation = 0;
  let spinning = false;

  const land = (k: number) => {
    out.textContent = results[k] ?? '';
    root.classList.add('has-result');
    root.querySelectorAll('[data-option]').forEach((li, i) => li.toggleAttribute('data-picked', i === k));
    if (countdown) {
      if (k === cookIdx) {
        const d = daysToNextQuarter();
        countdown.textContent = countTpl.replace('X days', `${d} ${d === 1 ? 'day' : 'days'}`);
        countdown.hidden = false;
      } else {
        countdown.hidden = true;
        countdown.textContent = '';
      }
    }
    btn.disabled = false;
    spinning = false;
  };

  btn.addEventListener('click', () => {
    if (spinning) return;
    spinning = true;
    btn.disabled = true;
    const k = Math.floor(Math.random() * n);
    const jitter = (Math.random() - 0.5) * seg * 0.6;
    const targetMod = (360 - (k * seg + seg / 2) + jitter + 360) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    let delta = targetMod - currentMod;
    if (delta < 0) delta += 360;
    const from = rotation;
    rotation += 360 * 5 + delta;
    if (reducedMotion()) {
      wheel.style.transform = `rotate(${rotation}deg)`;
      land(k);
      return;
    }
    const dur = 4200;
    const t0 = performance.now();
    let lastSeg = Math.floor(from / seg);
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);
    const frame = (now: number) => {
      const t = Math.min(1, (now - t0) / dur);
      const r = from + (rotation - from) * easeOut(t);
      wheel.style.transform = `rotate(${r}deg)`;
      const s = Math.floor(r / seg);
      if (s !== lastSeg) {
        lastSeg = s;
        sound.click();
      }
      if (t < 1) requestAnimationFrame(frame);
      else land(k);
    };
    requestAnimationFrame(frame);
  });
}
