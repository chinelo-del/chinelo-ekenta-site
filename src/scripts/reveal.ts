import { reducedMotion } from './env';

/** Adds .is-in to [data-reveal] and .hl-wait elements once they scroll into view. */
export function initReveal(): void {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal], .hl-wait, [data-draw]');
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in', 'is-drawn'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in', 'is-drawn');
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.25, rootMargin: '0px 0px -8% 0px' },
  );
  els.forEach((el) => io.observe(el));
}
