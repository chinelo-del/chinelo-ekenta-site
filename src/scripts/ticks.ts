import { sound } from './sound';
import { store } from './env';

const KEY = 'chinelo-ticks';
const session = store('session');

export function initTicks(): void {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-section]'));
  const total = sections.length;
  let ticked = new Set<string>();
  try {
    const saved = JSON.parse(session.get(KEY) ?? '[]') as string[];
    if (Array.isArray(saved)) ticked = new Set(saved.filter((id) => sections.some((s) => s.id === id)));
  } catch {
    /* ignore */
  }
  let current = '';
  let ready = false;

  const render = (fresh?: string) => {
    for (const s of sections) s.classList.toggle('is-ticked', ticked.has(s.id));
    document.querySelectorAll<HTMLElement>('[data-list-item]').forEach((li) => {
      li.classList.toggle('is-ticked', ticked.has(li.dataset.listItem ?? ''));
      const box = li.querySelector('[data-list-state]');
      if (box) box.textContent = ticked.has(li.dataset.listItem ?? '') ? 'ticked' : 'not yet ticked';
    });
    const n = ticked.size;
    document.querySelectorAll<HTMLElement>('[data-progress]').forEach((el) => {
      el.textContent = `${n} of ${total} ticked`;
      (el.parentElement ?? el).style.setProperty('--p', String(n / total));
    });
    document.documentElement.classList.toggle('all-ticked', n === total);
    if (fresh && ready) {
      sound.tick();
      document.dispatchEvent(new CustomEvent('section-ticked', { detail: { id: fresh, count: n } }));
    }
  };

  const measure = () => {
    const vh = window.innerHeight;
    let best = '';
    let bestVis = 0;
    let added: string | undefined;
    for (const s of sections) {
      const r = s.getBoundingClientRect();
      const vis = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
      // 40 percent of the section in view, or 40 percent of the screen for sections taller than it
      const need = 0.4 * Math.min(r.height, vh);
      if (vis >= need && vis > 0 && !ticked.has(s.id)) {
        ticked.add(s.id);
        added = s.id;
      }
      if (vis > bestVis) {
        bestVis = vis;
        best = s.id;
      }
    }
    if (added) {
      session.set(KEY, JSON.stringify([...ticked]));
      render(added);
    }
    if (best && best !== current) {
      current = best;
      document.querySelectorAll<HTMLElement>('[data-list-item]').forEach((li) => {
        li.toggleAttribute('data-current', li.dataset.listItem === best);
      });
      if (ready && location.hash !== `#${best}` && !document.documentElement.classList.contains('intro-on')) {
        const url = best === sections[0]?.id && !location.hash ? location.pathname + location.search : `#${best}`;
        history.replaceState(history.state, '', url);
      }
    }
  };

  let raf = 0;
  const schedule = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      measure();
    });
  };
  render();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  document.addEventListener('intro-done', schedule);
  // wait one frame so restored ticks do not chime on load
  requestAnimationFrame(() => {
    measure();
    ready = true;
  });
}
