export const reducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = (): boolean => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
export const isMobile = (): boolean => window.matchMedia('(max-width: 899px)').matches;

export function store(kind: 'local' | 'session') {
  return {
    get(key: string): string | null {
      try {
        return (kind === 'local' ? localStorage : sessionStorage).getItem(key);
      } catch {
        return null;
      }
    },
    set(key: string, value: string): void {
      try {
        (kind === 'local' ? localStorage : sessionStorage).setItem(key, value);
      } catch {
        /* storage unavailable, carry on without remembering */
      }
    },
  };
}

/** Runs cb once when el is at least `threshold` in view. */
export function onceInView(el: Element, cb: () => void, threshold = 0.3): void {
  if (!('IntersectionObserver' in window)) return cb();
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          io.disconnect();
          cb();
        }
      }
    },
    { threshold },
  );
  io.observe(el);
}
