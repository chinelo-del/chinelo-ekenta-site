import { sound } from './sound';
import { reducedMotion } from './env';

interface Item {
  el: HTMLElement;
  x: number;
  y: number;
  rot: number;
}

/** Draggable stickers inside a bounding hero, plus a tidy-up row. */
export function initStickers(root: HTMLElement): void {
  const bounds = root.closest<HTMLElement>('[data-sticker-bounds]') ?? root;
  const items: Item[] = Array.from(root.querySelectorAll<HTMLElement>('[data-sticker]')).map((el) => ({
    el,
    x: 0,
    y: 0,
    rot: Number(el.dataset.rotate ?? 0),
  }));
  let z = 10;

  const apply = (it: Item) => {
    it.el.style.transform = `translate(${it.x}px, ${it.y}px) rotate(${it.rot}deg)`;
  };
  items.forEach(apply);

  for (const it of items) {
    let startX = 0;
    let startY = 0;
    let baseX = 0;
    let baseY = 0;
    let moved = false;
    let limits = { minX: 0, maxX: 0, minY: 0, maxY: 0 };

    it.el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      it.el.setPointerCapture(e.pointerId);
      it.el.classList.add('is-dragging');
      it.el.style.zIndex = String(++z);
      startX = e.clientX;
      startY = e.clientY;
      baseX = it.x;
      baseY = it.y;
      moved = false;
      const b = bounds.getBoundingClientRect();
      const r = it.el.getBoundingClientRect();
      limits = {
        minX: it.x - (r.left - b.left),
        maxX: it.x + (b.right - r.right),
        minY: it.y - (r.top - b.top),
        maxY: it.y + (b.bottom - r.bottom),
      };
    });
    it.el.addEventListener('pointermove', (e) => {
      if (!it.el.hasPointerCapture(e.pointerId)) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
      it.x = Math.min(limits.maxX, Math.max(limits.minX, baseX + dx));
      it.y = Math.min(limits.maxY, Math.max(limits.minY, baseY + dy));
      apply(it);
    });
    const end = (e: PointerEvent) => {
      if (!it.el.hasPointerCapture(e.pointerId)) return;
      it.el.releasePointerCapture(e.pointerId);
      it.el.classList.remove('is-dragging');
      if (moved) {
        root.classList.remove('is-tidy');
        sound.boop();
      }
    };
    it.el.addEventListener('pointerup', end);
    it.el.addEventListener('pointercancel', end);
  }

  const btn = bounds.querySelector<HTMLButtonElement>('[data-tidy]');
  let timer = 0;
  btn?.addEventListener('click', () => {
    // neat, left-aligned rows across the top of the sticker area
    const stage = root.getBoundingClientRect();
    const gap = 8;
    const width = stage.width;
    let cx = 0;
    let cy = 0;
    let rowH = 0;
    root.classList.add('is-tidy');
    for (const it of items) {
      const prev = it.el.style.transform;
      it.el.style.transform = 'none';
      const r = it.el.getBoundingClientRect();
      it.el.style.transform = prev;
      if (cx > 0 && cx + r.width > width) {
        cx = 0;
        cy += rowH + gap;
        rowH = 0;
      }
      const targetLeft = stage.left + cx;
      const targetTop = stage.top + stage.height + 16 + cy;
      it.x = targetLeft - r.left;
      it.y = targetTop - r.top;
      it.rot = 0;
      cx += r.width + gap;
      rowH = Math.max(rowH, r.height);
      apply(it);
    }
    root.style.setProperty('--tidy-space', `${cy + rowH + 24}px`);
    if (!reducedMotion()) sound.boop();
    const label = btn.querySelector('[data-tidy-label]');
    if (label) {
      label.textContent = btn.dataset.done ?? '';
      window.clearTimeout(timer);
      timer = window.setTimeout(() => (label.textContent = btn.dataset.idle ?? ''), 3000);
    }
  });
}
