const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let hl = 0;
/** Turns *italic*, ==highlight== and ((circle)) markers into safe HTML. */
export function rich(text: string): string {
  return esc(text)
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/==(.+?)==/g, (_m, t) => `<mark class="hl" style="--i:${hl++ % 3}">${t}</mark>`)
    .replace(
      /\(\((.+?)\)\)/g,
      '<span class="circled">$1<svg class="circled__ring" viewBox="0 0 120 50" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M70 6C38 2 6 10 5 26c-1 16 34 21 62 19 30-2 50-10 49-22C115 9 88 3 58 5" /></svg></span>',
    );
}
